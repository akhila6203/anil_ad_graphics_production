<?php
declare(strict_types=1);
require_once __DIR__ . '/_bootstrap.php';
admin_required();
$method=$_SERVER['REQUEST_METHOD'];$id=(int)$_SESSION['admin_id'];
if($method==='GET'){
 $stmt=$mysqli->prepare('SELECT id,username,email,mobile FROM admin_users WHERE id=?');$stmt->bind_param('i',$id);$stmt->execute();$admin=$stmt->get_result()->fetch_assoc();$stmt->close();
 $row=$mysqli->query("SELECT setting_value FROM site_settings WHERE setting_key='site_logo' LIMIT 1")->fetch_assoc();
 api_ok(['admin'=>$admin,'logo'=>$row['setting_value']??'assets/logo/logo.png']);
}
if($method==='POST'){
 $username=clean((string)($_POST['username']??''));$email=trim((string)($_POST['email']??''));$mobile=clean((string)($_POST['mobile']??''));$new=(string)($_POST['new_password']??'');$confirm=(string)($_POST['confirm_password']??'');
 if($username===''||!filter_var($email,FILTER_VALIDATE_EMAIL))api_error('Valid username and email are required.',422);
 $stmt=$mysqli->prepare('SELECT id FROM admin_users WHERE username=? AND id!=? LIMIT 1');$stmt->bind_param('si',$username,$id);$stmt->execute();if($stmt->get_result()->fetch_assoc()){ $stmt->close();api_error('Username already exists.',422);} $stmt->close();
 if($new!==''){if(strlen($new)<8)api_error('Password must contain at least 8 characters.',422);if($new!==$confirm)api_error('Passwords do not match.',422);$hash=password_hash($new,PASSWORD_DEFAULT);$stmt=$mysqli->prepare('UPDATE admin_users SET username=?,email=?,mobile=?,password_hash=? WHERE id=?');$stmt->bind_param('ssssi',$username,$email,$mobile,$hash,$id);}
 else{$stmt=$mysqli->prepare('UPDATE admin_users SET username=?,email=?,mobile=? WHERE id=?');$stmt->bind_param('sssi',$username,$email,$mobile,$id);}
 $stmt->execute();$stmt->close();$_SESSION['admin_username']=$username;api_ok(['message'=>'Profile updated successfully.']);
}
api_error('Unsupported request.',405);
