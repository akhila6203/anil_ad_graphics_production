<?php
declare(strict_types=1);
require_once __DIR__ . '/_bootstrap.php';
$rows=$mysqli->query("SELECT name FROM portfolio_categories WHERE status='active' ORDER BY sort_order ASC,name ASC")->fetch_all(MYSQLI_ASSOC);
$defaults=['Campaigns','Digital','Print','Video'];
$names=$defaults;
foreach($rows as $r){$n=trim((string)$r['name']);if($n!==''&&!in_array($n,$names,true))$names[]=$n;}
$res=$mysqli->query("SELECT DISTINCT category FROM projects WHERE category<>'' ORDER BY category")->fetch_all(MYSQLI_ASSOC);
foreach($res as $r){$n=trim((string)$r['category']);if($n!==''&&!in_array($n,$names,true))$names[]=$n;}
api_json(['success'=>true,'categories'=>$names]);
