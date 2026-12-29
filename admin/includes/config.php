<?php
declare(strict_types=1);

define('BASE_PATH', dirname(__DIR__, 2));
define('PROJECT_UPLOAD_DIR', BASE_PATH . '/uploads/projects/');
define('CLIENT_UPLOAD_DIR', BASE_PATH . '/uploads/clients/');
define('SETTINGS_UPLOAD_DIR', BASE_PATH . '/uploads/settings/');

foreach ([PROJECT_UPLOAD_DIR, CLIENT_UPLOAD_DIR, SETTINGS_UPLOAD_DIR] as $dir) {
    if (!is_dir($dir)) @mkdir($dir, 0755, true);
}
