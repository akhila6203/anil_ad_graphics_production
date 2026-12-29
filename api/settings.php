<?php
declare(strict_types=1);
require_once __DIR__ . '/_bootstrap.php';
$method=$_SERVER['REQUEST_METHOD'];
if($method==='GET'){
 $keys=['site_logo','site_name','site_tagline','phone','email','address'];$out=[];
 foreach($keys as $key){$stmt=$mysqli->prepare('SELECT setting_value FROM site_settings WHERE setting_key=? LIMIT 1');$stmt->bind_param('s',$key);$stmt->execute();$r=$stmt->get_result()->fetch_assoc();$stmt->close();$out[$key]=$r['setting_value']??'';}
 api_json(['success'=>true,'settings'=>$out]);
}
admin_required();
if($method==='POST'){
 if(!isset($_FILES['logo']))api_error('Logo file is required.',422);
 try{$path=upload_image($_FILES['logo'],SETTINGS_UPLOAD_DIR,'site-logo');$stmt=$mysqli->prepare("INSERT INTO site_settings(setting_key,setting_value) VALUES('site_logo',?) ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value)");$stmt->bind_param('s',$path);$stmt->execute();$stmt->close();@copy(BASE_PATH.'/'.$path,BASE_PATH.'/assets/logo/logo.png');api_ok(['message'=>'Logo updated successfully.','logo'=>$path]);}catch(Throwable $e){api_error($e->getMessage(),500);}
}
api_error('Unsupported request.',405);
