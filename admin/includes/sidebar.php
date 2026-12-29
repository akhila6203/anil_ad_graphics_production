<?php

declare(strict_types=1);
$currentPage = basename($_SERVER['SCRIPT_NAME']);
?>
<aside class="admin-sidebar" id="adminSidebar">
    <div class="admin-brand">
        <a href="dashboard.php">
            <img src="../assets/logo/logo.png" alt="Anil Ad Graphics">
            <span><strong>Anil Ad Graphics</strong><small>Admin Panel</small></span>
        </a>
    </div>

    <nav class="admin-navigation" aria-label="Admin navigation">
        <a href="dashboard.php" class="<?= $currentPage === 'dashboard.php' ? 'active' : '' ?>">
            <span class="sidebar-icon material-symbols-rounded">dashboard</span>Dashboard
        </a>
        <a href="projects.php" class="<?= $currentPage === 'projects.php' ? 'active' : '' ?>">
            <span class="sidebar-icon material-symbols-rounded">work_history</span>Projects
        </a>
        <a href="videos.php" class="<?= $currentPage === 'videos.php' ? 'active' : '' ?>">
            <span class="sidebar-icon material-symbols-rounded">smart_display</span>Videos
        </a>
        <a href="clients.php" class="<?= $currentPage === 'clients.php' ? 'active' : '' ?>">
            <span class="sidebar-icon material-symbols-rounded">groups</span>Clients
        </a>
        <a href="links.php" class="<?= $currentPage === 'links.php' ? 'active' : '' ?>">
            <span class="sidebar-icon material-symbols-rounded">link</span>Links
        </a>
        <a href="profile.php" class="<?= $currentPage === 'profile.php' ? 'active' : '' ?>">
            <span class="sidebar-icon material-symbols-rounded">manage_accounts</span>Profile
        </a>
    </nav>

    <div class="sidebar-bottom">
        <a href="../index.html" target="_blank" class="view-site-link">
            <span class="sidebar-icon material-symbols-rounded">language</span>View Website
        </a>
        <a href="#" class="logout-link" data-admin-logout>
            <span class="sidebar-icon material-symbols-rounded">logout</span>Logout
        </a>
    </div>
</aside>
