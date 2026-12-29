<?php
declare(strict_types=1);
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
if (!empty($_SESSION['admin_id'])) { header('Location: dashboard.php'); exit; }
header('Location: ../index.html?login=error'); exit;
