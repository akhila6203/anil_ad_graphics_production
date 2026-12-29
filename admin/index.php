<?php
declare(strict_types=1);
session_start();
header('Location: ' . (!empty($_SESSION['admin_id']) ? 'dashboard.php' : '../index.html'));
exit;
