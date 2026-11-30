<?php
error_reporting(E_ERROR | E_PARSE);
session_start();
$data=$_POST;
//file_put_contents('reg.log',json_encode($data).PHP_EOL,FILE_APPEND);
$DB=array(
	'DB_HOST'=>'127.0.0.1',
	'DB_PORT'=>3306,
	'DB_NAME'=>'bx_web',
	'DB_USER'=>'root',
	'DB_PSWD'=>'123456'
);
/*以下函数用于替换exit*/
function exit_notice($data){
	$msg=$data['msg'];
	$msg=str_replace('\'','\\\'',$msg);
	$msg=str_replace('\"','\\\"',$msg);
	if($data['code']==0){
		echo "<script>alert('{$msg}');window.location.href='../index.html';</script>";
	}else{
		$url=$data['url'];
		$url=str_replace('\'','\\\'',$url);
		$url=str_replace('\"','\\\"',$url);
		echo "<script>alert('{$msg}');window.location.href='{$url}';</script>";
	}
	exit();
}
function get_real_ip(){
    $ip=FALSE;
    //客户端IP 或 NONE
    if(!empty($_SERVER["HTTP_CLIENT_IP"])){
        $ip = $_SERVER["HTTP_CLIENT_IP"];
    }
    //多重代理服务器下的客户端真实IP地址（可能伪造）,如果没有使用代理，此字段为空
    if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $ips = explode (", ", $_SERVER['HTTP_X_FORWARDED_FOR']);
        if ($ip) { array_unshift($ips, $ip); $ip = FALSE; }
        for ($i = 0; $i < count($ips); $i++) {
            if (!eregi ("^(10│172.16│192.168).", $ips[$i])) {
                $ip = $ips[$i];
                break;
            }
        }
    }
    //客户端IP 或 (最后一个)代理服务器 IP
    return ($ip ? $ip : $_SERVER['REMOTE_ADDR']);
}
$rtn=array('code'=>0,'msg'=>'error');
$username=trim($data['username']);
$password=trim($data['password']);
if(!$username || !$password) exit_notice(array('code'=>0,'msg'=>'账号或密码不能为空'));
$password=md5($password);
$url='../../index1.html?user='.$username.'&pswd='.$password;
$ip=get_real_ip();
$date=date('Y-m-d H:i:s');
$mysqli=new mysqli($DB['DB_HOST'],$DB['DB_USER'],$DB['DB_PSWD'],$DB['DB_NAME'],$DB['DB_PORT']);
if ($mysqli->connect_errno) exit_notice(array('code'=>0,'msg'=>$mysqli->connect_error));
$mysqli->set_charset('utf8mb4');
$stmt = $mysqli->prepare('select * from user where username=?');
$stmt->bind_param("s",$username);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_array();
$result->close();
if(!$row){//创建账号
	$stmt1=$mysqli->prepare('insert into user values(null,?,?,?,?)');
	$stmt1->bind_param("ssss",$username,$password,$ip,$date);
	$stmt1->execute();
	if($stmt1->affected_rows){
		exit_notice(array('code'=>1,'msg'=>'账号创建成功','url'=>$url));
	}else{
		exit_notice(array('code'=>0,'msg'=>'账号创建失败'));
	}
	$stmt1->close();
}else{//核对账号
	if($password !== $row['password']){
		exit_notice(array('code'=>0,'msg'=>'密码错误'));
	}else{
		exit_notice(array('code'=>1,'msg'=>'登陆成功','url'=>$url));
	}
}
$stmt->close();