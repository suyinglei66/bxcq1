<?php
include 'config.php';
include 'items.php';
$itemarr=array();
foreach($items as $v){
	array_push($itemarr,array('id'=>$v['id'],'name'=>$v['name']));
}
$chargearr=array();
foreach($charges as $k=>$v){
	array_push($chargearr,array('id'=>$k,'name'=>$v));
}
$quarr=array();
foreach($qus as $k=>$v){
	array_push($quarr,array('id'=>$k,'name'=>$v['name']));
}
exit(json_encode(array('items'=>$itemarr,'charges'=>$chargearr,'qus'=>$quarr),JSON_UNESCAPED_UNICODE));
