<?php
header('Content-Type: text/plain; charset=utf-8');

$actorid = isset($_REQUEST['actorid']) ? intval($_REQUEST['actorid']) : 0;
$prodid = isset($_REQUEST['productId']) ? trim($_REQUEST['productId']) : '';
$amount = isset($_REQUEST['amount']) ? intval($_REQUEST['amount']) : 0;

$byAmount = array(
    10 => 'com.game191.icelegend10',
    30 => 'com.game191.icelegend30',
    50 => 'com.game191.icelegend50',
    100 => 'com.game191.icelegend100',
    300 => 'com.game191.icelegend300',
    500 => 'com.game191.icelegend500',
    1000 => 'com.game191.icelegend1000',
    3000 => 'com.game191.icelegend3000',
);
$known = array_flip($byAmount);
if (!isset($known[$prodid])) {
    if (isset($byAmount[$amount])) {
        $prodid = $byAmount[$amount];
    } else {
        $prodid = 'com.game191.icelegend10';
    }
}
if ($actorid <= 0) {
    header('HTTP/1.1 400 Bad Request');
    echo '充值失败';
    exit;
}

$mysqli = new mysqli('127.0.0.1', 'root', '123456', '', 3306);
if ($mysqli->connect_errno) {
    header('HTTP/1.1 500 Internal Server Error');
    echo '充值失败';
    exit;
}
$mysqli->set_charset('utf8');

$row = null;
$dbName = '';
foreach (array('actor_c1001', 'actor_c1002') as $name) {
    $mysqli->select_db($name);
    $stmt = $mysqli->prepare('select actorid, accountname, serverindex, oldserverindex from actors where actorid=? limit 1');
    $stmt->bind_param('i', $actorid);
    $stmt->execute();
    $result = $stmt->get_result();
    $found = $result->fetch_assoc();
    $result->close();
    $stmt->close();
    if ($found) {
        $row = $found;
        $dbName = $name;
        break;
    }
}
if (!$row) {
    header('HTTP/1.1 404 Not Found');
    echo '充值失败';
    exit;
}

$mysqli->select_db($dbName);
$pfid = '10003';
$account = $row['accountname'] ? $row['accountname'] : '';
$serverid = intval($row['serverindex']);
$oldserverid = intval($row['oldserverindex']);
$token = '';
$num = 1;
$flag = 0;
$amt = 0;
$stmt = $mysqli->prepare('insert into feecallback(pfid,serverid,actorid,account,prodid,num,token,flag,created_at,amt,oldserverid) values(?,?,?,?,?,?,?,?,now(),?,?)');
$stmt->bind_param('siissiisii', $pfid, $serverid, $actorid, $account, $prodid, $num, $token, $flag, $amt, $oldserverid);
$stmt->execute();
$ok = $stmt->affected_rows > 0;
$stmt->close();
$mysqli->close();

if (!$ok) {
    header('HTTP/1.1 500 Internal Server Error');
    echo '充值失败';
    exit;
}
echo '充值成功';
