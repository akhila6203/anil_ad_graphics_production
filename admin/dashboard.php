<?php
declare(strict_types=1);
$pageTitle='Dashboard';
require_once __DIR__.'/includes/auth.php';
requireAdmin();
$admin=currentAdmin();
?>
<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Dashboard | Anil Ad Graphics</title><link rel="stylesheet" href="../css/admin.css"></head>
<body class="admin-body"><div class="admin-layout"><?php require __DIR__.'/includes/sidebar.php'; ?><div class="admin-main"><?php require __DIR__.'/includes/header.php'; ?>
<main class="admin-content">
<div class="dashboard-welcome"><div><span class="admin-eyebrow">ADMINISTRATION</span><h2>Welcome back, <?= htmlspecialchars((string)$admin['username'],ENT_QUOTES,'UTF-8') ?></h2><p>Manage projects, clients, social links and website settings from one place.</p></div><a href="projects.php?action=add" class="admin-button admin-button-primary">+ Add Project</a></div>
<div class="admin-stats">
<a href="projects.php" class="admin-stat-card"><span class="admin-stat-icon material-symbols-rounded">work_history</span><div><span>Projects</span><strong id="statProjects">0</strong></div></a>
<a href="videos.php" class="admin-stat-card"><span class="admin-stat-icon material-symbols-rounded">smart_display</span><div><span>Videos</span><strong id="statVideos">0</strong></div></a>
<a href="clients.php" class="admin-stat-card"><span class="admin-stat-icon material-symbols-rounded">groups</span><div><span>Clients</span><strong id="statClients">0</strong></div></a>
<a href="links.php" class="admin-stat-card"><span class="admin-stat-icon material-symbols-rounded">link</span><div><span>Social Links</span><strong id="statLinks">0</strong></div></a>
<a href="profile.php" class="admin-stat-card"><span class="admin-stat-icon material-symbols-rounded">manage_accounts</span><div><span>Profile</span><strong>1</strong></div></a>
</div>
<div class="admin-dashboard-grid">
<section class="admin-panel"><div class="admin-panel-heading"><div><h3>Quick Actions</h3><p>Manage your website content.</p></div></div>
<div class="quick-actions"><a href="projects.php?action=add"><strong>+ Add Project</strong><span>Add a new portfolio project</span></a><a href="videos.php?action=add"><strong>+ Add Video</strong><span>Add a YouTube video</span></a><a href="clients.php?action=add"><strong>+ Add Client</strong><span>Add a client logo</span></a><a href="links.php?action=add"><strong>+ Add Link</strong><span>Add a footer/social link</span></a><a href="profile.php"><strong>✎ Edit Profile</strong><span>Update login information</span></a></div></section>
<section class="admin-panel"><div class="admin-panel-heading"><div><h3>Website</h3><p>Open the public website.</p></div></div><div class="website-preview-box"><img src="../assets/logo/logo.png" alt="Anil Ad Graphics"><strong>Anil Ad Graphics</strong><span>Creativity For All</span><a href="../index.html" target="_blank" class="admin-button admin-button-outline">Open Website →</a></div></section>
</div>
</main></div></div><script src="../js/admin.js"></script><script src="../js/admin-api.js"></script></body></html>
