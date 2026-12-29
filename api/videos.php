<?php
declare(strict_types=1);
require_once __DIR__ . '/_bootstrap.php';
function youtube_id(string $url): ?string {
    $p=parse_url($url); if(!$p||empty($p['host']))return null; $host=strtolower((string)$p['host']);$path=(string)($p['path']??'');$id='';
    if(str_contains($host,'youtu.be'))$id=trim($path,'/');
    elseif(str_contains($host,'youtube.com')){
        if($path==='/watch'){parse_str((string)($p['query']??''),$q);$id=(string)($q['v']??'');}
        elseif(str_starts_with($path,'/shorts/'))$id=trim(substr($path,8),'/');
        elseif(str_starts_with($path,'/embed/'))$id=trim(substr($path,7),'/');
    }
    $id=preg_replace('/[^A-Za-z0-9_-]/','',$id);return preg_match('/^[A-Za-z0-9_-]{6,20}$/',$id)?$id:null;
}
$method=$_SERVER['REQUEST_METHOD'];
if($method==='GET'){
    $stmt=$mysqli->prepare("SELECT id,title,description,youtube_url,thumbnail,sort_order,status,created_at FROM videos ORDER BY sort_order ASC,id DESC");$stmt->execute();$rows=$stmt->get_result()->fetch_all(MYSQLI_ASSOC);$stmt->close();
    if(($_GET['public']??'')==='1')$rows=array_values(array_filter($rows,fn($r)=>$r['status']==='active'));
    foreach($rows as &$r){$id=youtube_id((string)$r['youtube_url']);$r['youtube_id']=$id;$r['embed_url']=$id?'https://www.youtube.com/embed/'.$id.'?rel=0':null;$r['thumbnail']=$r['thumbnail']?:($id?'https://img.youtube.com/vi/'.$id.'/hqdefault.jpg':null);}unset($r);
    api_json(['success'=>true,'videos'=>$rows]);
}
admin_required();
$data=$_POST;
if($method==='POST'){
    $id=(int)($data['id']??0);$title=clean((string)($data['title']??''));$description=trim((string)($data['description']??''));$url=trim((string)($data['youtube_url']??''));$sort=(int)($data['sort_order']??0);$status=($data['status']??'active')==='inactive'?'inactive':'active';
    if($title==='')api_error('Video title is required.',422);$vid=youtube_id($url);if(!$vid)api_error('Please enter a valid YouTube URL.',422);$thumb='https://img.youtube.com/vi/'.$vid.'/hqdefault.jpg';
    if($id>0){$stmt=$mysqli->prepare('UPDATE videos SET title=?,description=?,youtube_url=?,thumbnail=?,sort_order=?,status=? WHERE id=?');$stmt->bind_param('ssssisi',$title,$description,$url,$thumb,$sort,$status,$id);}
    else{$stmt=$mysqli->prepare('INSERT INTO videos(title,description,youtube_url,thumbnail,sort_order,status) VALUES(?,?,?,?,?,?)');$stmt->bind_param('ssssss',$title,$description,$url,$thumb,$sort,$status);}
    $stmt->execute();if(!$id)$id=$stmt->insert_id;$stmt->close();api_ok(['message'=>'Video saved successfully.','id'=>$id]);
}
if($method==='DELETE'){ $id=(int)($_GET['id']??0);if(!$id)api_error('Video id is required.',422);$stmt=$mysqli->prepare('DELETE FROM videos WHERE id=?');$stmt->bind_param('i',$id);$stmt->execute();$stmt->close();api_ok(['message'=>'Video deleted successfully.']);}
api_error('Unsupported request.',405);
