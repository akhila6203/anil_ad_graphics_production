<?php
declare(strict_types=1);
require_once __DIR__ . '/_bootstrap.php';
$method=$_SERVER['REQUEST_METHOD'];
if($method==='GET'){
    $stmt=$mysqli->prepare("SELECT id,name,logo,website,sort_order,status,created_at FROM clients ORDER BY sort_order ASC,id DESC");$stmt->execute();$rows=$stmt->get_result()->fetch_all(MYSQLI_ASSOC);$stmt->close();
    if(($_GET['public']??'')==='1')$rows=array_values(array_filter($rows,fn($r)=>$r['status']==='active'));
    api_json(['success'=>true,'clients'=>$rows]);
}
admin_required();
if($method==='POST'){
    $id=(int)($_POST['id']??0);$name=clean((string)($_POST['name']??''));$website=trim((string)($_POST['website']??''));$sort=(int)($_POST['sort_order']??0);$status=($_POST['status']??'active')==='inactive'?'inactive':'active';
    if($name==='')api_error('Client name is required.',422);
    if($website!==''&&!filter_var($website,FILTER_VALIDATE_URL))api_error('Please enter a valid website URL.',422);
    try{
        $logo='';
        if(isset($_FILES['logo'])&&($_FILES['logo']['error']??UPLOAD_ERR_NO_FILE)!==UPLOAD_ERR_NO_FILE)$logo=upload_image($_FILES['logo'],CLIENT_UPLOAD_DIR,'client');
        if($id>0){
            if($logo!==''){$stmt=$mysqli->prepare('UPDATE clients SET name=?,logo=?,website=?,sort_order=?,status=? WHERE id=?');$stmt->bind_param('sssisi',$name,$logo,$website,$sort,$status,$id);}
            else{$stmt=$mysqli->prepare('UPDATE clients SET name=?,website=?,sort_order=?,status=? WHERE id=?');$stmt->bind_param('ssisi',$name,$website,$sort,$status,$id);}
            $stmt->execute();$stmt->close();
        }else{
            if($logo==='')api_error('Client image is required for a new client.',422);
            $stmt=$mysqli->prepare('INSERT INTO clients(name,logo,website,sort_order,status) VALUES(?,?,?,?,?)');$stmt->bind_param('sssis',$name,$logo,$website,$sort,$status);$stmt->execute();$id=$stmt->insert_id;$stmt->close();
        }
        api_ok(['message'=>'Client saved successfully.','id'=>$id]);
    }catch(Throwable $e){api_error($e->getMessage(),500);}
}
if($method==='DELETE'){
    $id=(int)($_GET['id']??0);if(!$id)api_error('Client id is required.',422);
    $stmt=$mysqli->prepare('SELECT logo FROM clients WHERE id=?');$stmt->bind_param('i',$id);$stmt->execute();$row=$stmt->get_result()->fetch_assoc();$stmt->close();
    $stmt=$mysqli->prepare('DELETE FROM clients WHERE id=?');$stmt->bind_param('i',$id);$stmt->execute();$stmt->close();
    if($row&&!empty($row['logo']))@unlink(BASE_PATH.'/'.$row['logo']);
    api_ok(['message'=>'Client deleted successfully.']);
}
api_error('Unsupported request.',405);
