<?php
declare(strict_types=1);
require_once __DIR__ . '/_bootstrap.php';

$action = $_GET['action'] ?? $_POST['action'] ?? 'me';

if ($action === 'login') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') api_error('POST required.',405);
    $username = clean((string)($_POST['username'] ?? ''));
    $password = (string)($_POST['password'] ?? '');
    if ($username === '' || $password === '') api_error('Username and password are required.',422);

    $stmt = $mysqli->prepare('SELECT id, username, password_hash FROM admin_users WHERE username = ? LIMIT 1');
    $stmt->bind_param('s',$username); $stmt->execute();
    $admin = $stmt->get_result()->fetch_assoc(); $stmt->close();

    if (!$admin || !password_verify($password,(string)$admin['password_hash'])) {
        api_error('Invalid username or password.',401);
    }
    session_regenerate_id(true);
    $_SESSION['admin_id']=(int)$admin['id'];
    $_SESSION['admin_username']=$admin['username'];
    api_ok(['redirect'=>'admin/dashboard.php','admin'=>['id'=>(int)$admin['id'],'username'=>$admin['username']]]);
}
if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params=session_get_cookie_params();
        setcookie(session_name(),'',['expires'=>time()-42000,'path'=>$params['path'],'domain'=>$params['domain'],'secure'=>$params['secure'],'httponly'=>$params['httponly'],'samesite'=>$params['samesite'] ?? 'Lax']);
    }
    session_destroy();
    api_ok(['redirect'=>'../index.html']);
}
if ($action === 'me') {
    if (empty($_SESSION['admin_id'])) api_error('Not logged in.',401);
    $id=(int)$_SESSION['admin_id'];
    $stmt=$mysqli->prepare('SELECT id,username,email,mobile FROM admin_users WHERE id=? LIMIT 1');
    $stmt->bind_param('i',$id); $stmt->execute();
    $admin=$stmt->get_result()->fetch_assoc(); $stmt->close();
    if(!$admin) api_error('Admin account not found.',401);
    api_ok(['admin'=>$admin]);
}
api_error('Unknown action.',400);
