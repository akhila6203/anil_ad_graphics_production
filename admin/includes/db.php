<?php
declare(strict_types=1);

$host = 'localhost';
$dbname = 'helioust1_aniladgraphcs';
$username = 'helioust1_aniladgraphics1_user';
$password = 'Anil@2026';

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $mysqli = new mysqli($host, $username, $password, $dbname);
    $mysqli->set_charset('utf8mb4');
} catch (Throwable $e) {
    http_response_code(500);
    die('Database connection failed.');
}
