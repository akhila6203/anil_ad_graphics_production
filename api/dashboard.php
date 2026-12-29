<?php
declare(strict_types=1);
require_once __DIR__ . '/_bootstrap.php';
admin_required();
$stats=[];
foreach(['projects','videos','clients','social_links'] as $table){$row=$mysqli->query("SELECT COUNT(*) c FROM $table WHERE status='active'")->fetch_assoc();$stats[$table]=(int)$row['c'];}
api_ok(['stats'=>$stats]);
