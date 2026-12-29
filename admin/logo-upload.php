<?php
declare(strict_types=1);
// Legacy form endpoint retained for compatibility.
// All current Admin CRUD operations use AJAX JSON APIs in /api.
require_once __DIR__ . '/includes/auth.php';
if (function_exists('isAdminLoggedIn') && !isAdminLoggedIn()) {
    header('Location: profile.php'); exit;
}
header('Location: profile.php');
exit;
