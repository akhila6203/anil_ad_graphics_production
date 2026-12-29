<?php
declare(strict_types=1);
$pageTitle='Projects';
require_once __DIR__.'/includes/auth.php'; requireAdmin();
?>
<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Projects | Admin</title><link rel="stylesheet" href="../css/admin.css"></head>
<body class="admin-body"><div class="admin-layout"><?php require __DIR__.'/includes/sidebar.php'; ?><div class="admin-main"><?php require __DIR__.'/includes/header.php'; ?><main class="admin-content">
<div class="page-toolbar"><div><span class="admin-eyebrow">PORTFOLIO MANAGEMENT</span><h2></h2><p>Manage the project cards shown on the public Portfolio page.</p></div><button class="admin-button admin-button-primary" type="button" data-open-project-modal><span class="material-symbols-rounded">add</span>Add Project</button></div>
<div class="admin-panel"><div class="table-toolbar">
    <div><strong id="projectsCount">0 projects</strong>
</div><input class="table-search" type="search" placeholder="Search projects..." data-table-search="#projectsTable">
</div><div class="table-wrapper">
    <table class="admin-table" id="projectsTable">
    <thead>
        <tr><th>Project</th>
        <th>Category</th>
        <th>Subcategory</th>
        <th>Status</th>
        <th>Created</th>
        <th>Actions</th>
    </tr></thead>
    <tbody id="projectsRows"><tr><td colspan="6"><div class="empty-state">
        <p>Loading projects...</p></div></td></tr>
    </tbody></table>
</div></div>
</main></div></div>
<div class="admin-drawer" id="projectModal" aria-hidden="true"><div class="admin-drawer-overlay" data-close-project-modal></div><aside class="admin-drawer-panel" role="dialog" aria-modal="true"><div class="admin-drawer-header"><div><span class="admin-eyebrow">PORTFOLIO</span><h3 id="projectDrawerTitle">Add Project</h3><p>Add the image and the two names shown on the Portfolio card.</p></div><button type="button" class="drawer-close" data-close-project-modal><span class="material-symbols-rounded">close</span></button></div>
<form id="projectForm" class="drawer-form" enctype="multipart/form-data"><input type="hidden" name="id"><div class="drawer-form-grid">
<div class="admin-field"><label>Project Title <span>*</span></label><input type="text" name="title" required placeholder="School Ads"></div>
<div class="admin-field"><label>Second Name / Subtitle</label><input type="text" name="second_name" placeholder="Education Campaign"></div>
<div class="admin-field admin-field-full">

    <label>Category <span>*</span></label>

    <select
        name="category_id"
        id="projectCategory"
        required
    >
        <option value="">Select Category</option>
        <option value="industry">By Industry</option>
        <option value="work">By Works</option>
    </select>

</div>

<div class="admin-field admin-field-full">

    <label>Subcategory <span>*</span></label>

    <select
        name="subcategory_id"
        id="projectSubcategory"
        required
    >

        <option value="">
            Select subcategory
        </option>

    </select>

</div>

<div
    class="admin-field admin-field-full is-collapsed"
    id="projectOtherSubcategory"
>

    <label>
        Enter New Subcategory <span>*</span>
    </label>

    <input
        type="text"
        name="other_subcategory"
        id="projectOtherSubcategoryInput"
        placeholder="Enter your subcategory"
        maxlength="120"
    >

</div>
<!-- <div class="admin-field admin-field-full is-collapsed" id="projectOtherCategory"><label>Enter New Category <span>*</span></label><input type="text" name="other_category" placeholder="Enter your category name"></div> -->
<div class="admin-field admin-field-full"><label>Description</label><textarea name="description" rows="4" placeholder="Short description for this Portfolio item..."></textarea></div>
<div class="admin-field admin-field-full"><label>Project Image <span>* for new project</span></label><input type="file" name="image" accept="image/jpeg,image/png,image/webp" data-image-preview="#projectImagePreview"><small>JPG, PNG or WEBP. Maximum 5 MB.</small><img id="projectImagePreview" class="drawer-image-preview is-hidden" src="" alt="Project preview"></div>
<div class="admin-field"><label>Project URL</label><input type="url" name="project_url" placeholder="https://example.com"></div>
<div class="admin-field"><label>Display Order</label><input type="number" name="sort_order" value="0"></div>
<div class="admin-field"><label>Status</label><select name="status"><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
</div><div class="drawer-footer"><button type="button" class="admin-button admin-button-outline" data-close-project-modal>Cancel</button><button type="submit" class="admin-button admin-button-primary"><span class="material-symbols-rounded">save</span><span id="projectSaveText">Save Project</span></button></div></form></aside></div>
<script src="../js/admin.js"></script><script src="../js/admin-api.js"></script></body></html>
