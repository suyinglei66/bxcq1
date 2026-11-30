#!/bin/bash
if [ -n "$1" ]; then
    dm=$1
else
    dm='_r'
fi

if [ -n "$2" ]; then
    path=$2
else
    path=`pwd`
fi

while true;
do
	echo "Begin Check"
	sleep 10

	ret=`ps x |grep $path/DBServer/dbserver$dm|grep -v grep|grep -v "/bin/bash"|wc -l`
	if [ $ret == 0 ];
	then
		$path/DBServer/dbserver$dm $path/DBServer/DBServerLinux.txt > /dev/null &
		echo "$path/DBServer/dbserver$dm $path/DBServer/DBServerLinux.txt"
	fi

	ret=`ps x |grep $path/Gateway/gateway$dm|grep -v grep|grep -v "/bin/bash"|wc -l`
	if [ $ret == 0 ];
	then
		$path/Gateway/gateway$dm $path/Gateway/GateWay.txt > /dev/null &
		echo "$path/Gateway/gateway$dm $path/Gateway/GateWay.txt"
	fi

	ret=`ps x |grep $path/LogicServer/logicserver$dm|grep -v grep|grep -v "/bin/bash"|wc -l`
	if [ $ret == 0 ];
	then
		$path/LogicServer/logicserver$dm $path/LogicServer/LogicServerLinux.txt > /dev/null &
		echo "$path/LogicServer/logicserver$dm $path/LogicServer/LogicServerLinux.txt"
	fi

done
