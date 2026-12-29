<?php
declare(strict_types=1);

if (session_status() !== PHP_SESSION_ACTIVE) session_start();

require_once __DIR__ . '/../admin/includes/db.php';
require_once __DIR__ . '/../admin/includes/config.php';

header('Content-Type: application/json; charset=utf-8');

function api_json(mixed $data, int $status = 200): never {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}
function api_error(string $message, int $status = 400): never {
    api_json(['success'=>false,'message'=>$message], $status);
}
function api_ok(array $data = []): never {
    api_json(array_merge(['success'=>true], $data));
}
function admin_required(): void {
    if (empty($_SESSION['admin_id'])) api_error('Authentication required.', 401);
}
function input_json(): array {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw ?: '{}', true);
    return is_array($data) ? $data : [];
}
function clean(string $value): string {
    return trim(str_replace(["\r","\n"], ' ', $value));
}
function upload_image(array $file, string $directory, string $prefix): string {
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        throw new RuntimeException('Image upload failed.');
    }
    if (($file['size'] ?? 0) > 5 * 1024 * 1024) throw new RuntimeException('Image must be 5 MB or smaller.');
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($file['tmp_name']);
    $allowed = ['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp'];
    if (!isset($allowed[$mime])) throw new RuntimeException('Only JPG, PNG and WEBP images are allowed.');
    $name = $prefix . '_' . bin2hex(random_bytes(8)) . '.' . $allowed[$mime];
    if (!move_uploaded_file($file['tmp_name'], $directory . $name)) throw new RuntimeException('Unable to save image.');
    return str_starts_with($directory, BASE_PATH) ? str_replace('\\','/',substr($directory . $name, strlen(BASE_PATH)+1)) : $name;
}
