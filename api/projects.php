<?php

declare(strict_types=1);

require_once __DIR__ . '/_bootstrap.php';


$method = $_SERVER['REQUEST_METHOD'];


/* =========================================================
   GET PROJECTS
========================================================= */

if ($method === 'GET') {

    $sql = "
        SELECT
            p.id,
            p.title,
            p.second_name,
            p.description,
            p.image,
            p.project_url,
            p.media_type,
            p.video_url,
            p.sort_order,
            p.status,
            p.created_at,

            c.id AS category_id,
            c.category_type,
            c.name AS category_name,

            s.id AS subcategory_id,
            s.name AS subcategory_name

        FROM projects p

        INNER JOIN portfolio_categories c
            ON c.id = p.category_id

        INNER JOIN portfolio_subcategories s
            ON s.id = p.subcategory_id

        ORDER BY
            p.sort_order ASC,
            p.id DESC
    ";


    $stmt = $mysqli->prepare($sql);

    $stmt->execute();

    $rows =
        $stmt
            ->get_result()
            ->fetch_all(MYSQLI_ASSOC);

    $stmt->close();


    if (
        isset($_GET['public']) &&
        $_GET['public'] === '1'
    ) {

        $rows = array_values(
            array_filter(
                $rows,
                static function ($row) {

                    return
                        $row['status'] === 'active'
                        &&
                        $row['media_type'] === 'image';

                }
            )
        );

    }


    api_json([
        'success' => true,
        'projects' => $rows
    ]);

}


/* =========================================================
   ADMIN REQUIRED
========================================================= */

admin_required();


/* =========================================================
   CREATE / UPDATE PROJECT
========================================================= */

if ($method === 'POST') {

    $id =
        (int)($_POST['id'] ?? 0);


    $title =
        clean(
            (string)(
                $_POST['title'] ?? ''
            )
        );


    $second =
        clean(
            (string)(
                $_POST['second_name'] ?? ''
            )
        );


    $categoryType =
        strtolower(
            trim(
                (string)(
                    $_POST['category_id'] ?? ''
                )
            )
        );


    $subcategory =
        trim(
            (string)(
                $_POST['subcategory_id'] ?? ''
            )
        );


    $otherSubcategory =
        clean(
            (string)(
                $_POST['other_subcategory'] ?? ''
            )
        );


    $description =
        trim(
            (string)(
                $_POST['description'] ?? ''
            )
        );


    $url =
        trim(
            (string)(
                $_POST['project_url'] ?? ''
            )
        );


    $sort =
        (int)(
            $_POST['sort_order'] ?? 0
        );


    $status =
        (
            ($_POST['status'] ?? 'active')
            === 'inactive'
        )
        ? 'inactive'
        : 'active';


    /* =====================================================
       VALIDATION
    ===================================================== */

    if ($title === '') {

        api_error(
            'Project title is required.',
            422
        );

    }


    if (
        !in_array(
            $categoryType,
            ['industry', 'work'],
            true
        )
    ) {

        api_error(
            'Please select By Industry or By Works.',
            422
        );

    }


    if ($subcategory === '') {

        api_error(
            'Please select a subcategory.',
            422
        );

    }


    if ($subcategory === 'Other') {

        if ($otherSubcategory === '') {

            api_error(
                'Please enter the new subcategory.',
                422
            );

        }

        $subcategoryName =
            $otherSubcategory;

    } else {

        $subcategoryName =
            clean($subcategory);

    }


    if (
        $url !== ''
        &&
        !filter_var(
            $url,
            FILTER_VALIDATE_URL
        )
    ) {

        api_error(
            'Please enter a valid project URL.',
            422
        );

    }


    try {

        /* =================================================
           FIND MAIN CATEGORY
        ================================================= */

        $stmt = $mysqli->prepare("
            SELECT id
            FROM portfolio_categories
            WHERE category_type = ?
              AND status = 'active'
            LIMIT 1
        ");

        $stmt->bind_param(
            's',
            $categoryType
        );

        $stmt->execute();

        $categoryRow =
            $stmt
                ->get_result()
                ->fetch_assoc();

        $stmt->close();


        if (!$categoryRow) {

            api_error(
                'Selected category does not exist.',
                422
            );

        }


        $categoryId =
            (int)$categoryRow['id'];


        /* =================================================
           FIND / CREATE SUBCATEGORY
        ================================================= */

        $stmt = $mysqli->prepare("
            SELECT id
            FROM portfolio_subcategories
            WHERE category_id = ?
              AND LOWER(name) = LOWER(?)
            LIMIT 1
        ");

        $stmt->bind_param(
            'is',
            $categoryId,
            $subcategoryName
        );

        $stmt->execute();

        $subcategoryRow =
            $stmt
                ->get_result()
                ->fetch_assoc();

        $stmt->close();


        if ($subcategoryRow) {

            $subcategoryId =
                (int)$subcategoryRow['id'];

        } else {

            /*
             * This happens when admin selects Other
             * and enters a custom subcategory.
             */

            $stmt = $mysqli->prepare("
                SELECT
                    COALESCE(
                        MAX(sort_order),
                        0
                    ) + 10 AS next_order
                FROM portfolio_subcategories
                WHERE category_id = ?
            ");

            $stmt->bind_param(
                'i',
                $categoryId
            );

            $stmt->execute();

            $orderRow =
                $stmt
                    ->get_result()
                    ->fetch_assoc();

            $stmt->close();


            $nextOrder =
                (int)(
                    $orderRow['next_order'] ?? 10
                );


            $stmt = $mysqli->prepare("
                INSERT INTO portfolio_subcategories
                (
                    category_id,
                    name,
                    sort_order,
                    status
                )
                VALUES (?, ?, ?, 'active')
            ");

            $stmt->bind_param(
                'isi',
                $categoryId,
                $subcategoryName,
                $nextOrder
            );

            $stmt->execute();

            $subcategoryId =
                $stmt->insert_id;

            $stmt->close();

        }


        /* =================================================
           IMAGE
        ================================================= */

        $image = '';


        if (
            isset($_FILES['image'])
            &&
            (
                $_FILES['image']['error']
                ??
                UPLOAD_ERR_NO_FILE
            )
            !== UPLOAD_ERR_NO_FILE
        ) {

            $image =
                upload_image(
                    $_FILES['image'],
                    PROJECT_UPLOAD_DIR,
                    'project'
                );

        }


        /* =================================================
           UPDATE
        ================================================= */

        if ($id > 0) {

            if ($image !== '') {

                $stmt = $mysqli->prepare("
                    UPDATE projects
                    SET
                        title = ?,
                        second_name = ?,
                        category_id = ?,
                        subcategory_id = ?,
                        description = ?,
                        image = ?,
                        project_url = ?,
                        sort_order = ?,
                        status = ?
                    WHERE id = ?
                ");

                $stmt->bind_param(
                    'ssiisssisi',
                    $title,
                    $second,
                    $categoryId,
                    $subcategoryId,
                    $description,
                    $image,
                    $url,
                    $sort,
                    $status,
                    $id
                );

            } else {

                $stmt = $mysqli->prepare("
                    UPDATE projects
                    SET
                        title = ?,
                        second_name = ?,
                        category_id = ?,
                        subcategory_id = ?,
                        description = ?,
                        project_url = ?,
                        sort_order = ?,
                        status = ?
                    WHERE id = ?
                ");

                $stmt->bind_param(
                    'ssiissisi',
                    $title,
                    $second,
                    $categoryId,
                    $subcategoryId,
                    $description,
                    $url,
                    $sort,
                    $status,
                    $id
                );

            }


            $stmt->execute();

            $stmt->close();


        } else {

            /* =============================================
               NEW PROJECT
            ============================================= */

            if ($image === '') {

                api_error(
                    'Project image is required for a new project.',
                    422
                );

            }


            $stmt = $mysqli->prepare("
                INSERT INTO projects
                (
                    title,
                    second_name,
                    category_id,
                    subcategory_id,
                    description,
                    image,
                    project_url,
                    media_type,
                    sort_order,
                    status
                )
                VALUES
                (
                    ?,
                    ?,
                    ?,
                    ?,
                    ?,
                    ?,
                    ?,
                    'image',
                    ?,
                    ?
                )
            ");


            $stmt->bind_param(
                'ssiisssis',
                $title,
                $second,
                $categoryId,
                $subcategoryId,
                $description,
                $image,
                $url,
                $sort,
                $status
            );


            $stmt->execute();

            $id =
                $stmt->insert_id;

            $stmt->close();

        }


        api_ok([
            'message' =>
                'Project saved successfully.',

            'id' => $id
        ]);


    } catch (Throwable $e) {

        api_error(
            $e->getMessage(),
            500
        );

    }

}


/* =========================================================
   DELETE
========================================================= */

if ($method === 'DELETE') {

    $id =
        (int)(
            $_GET['id'] ?? 0
        );


    if (!$id) {

        api_error(
            'Project id is required.',
            422
        );

    }


    $stmt =
        $mysqli->prepare(
            'SELECT image FROM projects WHERE id=?'
        );

    $stmt->bind_param(
        'i',
        $id
    );

    $stmt->execute();

    $row =
        $stmt
            ->get_result()
            ->fetch_assoc();

    $stmt->close();


    $stmt =
        $mysqli->prepare(
            'DELETE FROM projects WHERE id=?'
        );

    $stmt->bind_param(
        'i',
        $id
    );

    $stmt->execute();

    $stmt->close();


    if (
        $row
        &&
        !empty($row['image'])
    ) {

        @unlink(
            BASE_PATH . '/' . $row['image']
        );

    }


    api_ok([
        'message' =>
            'Project deleted successfully.'
    ]);

}


api_error(
    'Unsupported request.',
    405
);