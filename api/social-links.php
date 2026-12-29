<?php
declare(strict_types=1);
require_once __DIR__ . '/_bootstrap.php';
$method=$_SERVER['REQUEST_METHOD'];
if($method==='GET'){
    $rows=$mysqli->query("SELECT id,platform,url,icon,sort_order,status FROM social_links ORDER BY sort_order ASC,id ASC")->fetch_all(MYSQLI_ASSOC);
    if(($_GET['public']??'')==='1')$rows=array_values(array_filter($rows,fn($r)=>$r['status']==='active'));
    api_json(['success'=>true,'links'=>$rows]);
}
admin_required();
$data=input_json();
if($method==='POST'){
    $id=(int)($data['id']??0);$platform=clean((string)($data['platform']??''));$url=trim((string)($data['url']??''));$sort=(int)($data['sort_order']??0);$status=($data['status']??'active')==='inactive'?'inactive':'active';
    if($platform===''||$url==='')api_error('Link name and URL are required.',422);if(!filter_var($url,FILTER_VALIDATE_URL))api_error('Please enter a valid URL.',422);
    $icons=['Facebook'=>'facebook','Instagram'=>'instagram','LinkedIn'=>'linkedin','YouTube'=>'youtube','Pinterest'=>'pinterest','Threads'=>'threads','Twitter / X'=>'twitter','WhatsApp'=>'whatsapp'];$icon=$icons[$platform]??'link';
    if($id>0){$stmt=$mysqli->prepare('UPDATE social_links SET platform=?,url=?,icon=?,sort_order=?,status=? WHERE id=?');$stmt->bind_param('sssisi',$platform,$url,$icon,$sort,$status,$id);}
    else{$stmt=$mysqli->prepare('INSERT INTO social_links(platform,url,icon,sort_order,status) VALUES(?,?,?,?,?)');$stmt->bind_param('sssis',$platform,$url,$icon,$sort,$status);}
    $stmt->execute();if(!$id)$id=$stmt->insert_id;$stmt->close();api_ok(['message'=>'Link saved successfully.','id'=>$id]);
}
if($method==='DELETE'){ $id=(int)($_GET['id']??0);if(!$id)api_error('Link id is required.',422);$stmt=$mysqli->prepare('DELETE FROM social_links WHERE id=?');$stmt->bind_param('i',$id);$stmt->execute();$stmt->close();api_ok(['message'=>'Link deleted successfully.']);}
api_error('Unsupported request.',405);
