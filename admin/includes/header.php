<?php
require_once __DIR__ . '/auth.php';
requireAdmin();
$admin = currentAdmin();
$pageTitle = $pageTitle ?? 'Dashboard';
?>
<header class="admin-topbar">
  <div class="admin-topbar-left">
    <button type="button" class="admin-mobile-toggle" id="adminMobileToggle">☰</button>
    <div><h1><?= htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8') ?></h1></div>
  </div>
  <div class="admin-topbar-right">
    <a href="../index.html" target="_blank" class="view-website-button">View Website</a>
    <div class="admin-user">
      <div class="admin-avatar"><?= strtoupper(substr((string)($admin['username'] ?? 'A'),0,1)) ?></div>
      <div><strong><?= htmlspecialchars((string)($admin['username'] ?? 'Admin'),ENT_QUOTES,'UTF-8') ?></strong><span>Administrator</span></div>
    </div>
  </div>
</header>
