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

	ret=`ps x |grep $path/GateServer/gateserver$dm|grep -v grep|grep -v "/bin/bash"|wc -l`
	if [ $ret == 0 ];
	then
		$path/GateServer/gateserver$dm $path/GateServer/GateServerLinux.txt > /dev/null &
		echo "$path/GateServer/gateserver$dm $path/GateServer/GateServerLinux.txt"
	fi

	ret=`ps x |grep $path/LogicServer/logicserver$dm|grep -v grep|grep -v "/bin/bash"|wc -l`
	if [ $ret == 0 ];
	then
		$path/LogicServer/logicserver$dm $path/LogicServer/LogicServerLinux.txt > /dev/null &
		echo "$path/LogicServer/logicserver$dm $path/LogicServer/LogicServerLinux.txt"
	fi

	ret=`ps x |grep $path/SessionServer/sessionserver$dm|grep -v grep|grep -v "/bin/bash"|wc -l`
	if [ $ret == 0 ];
	then
		$path/SessionServer/sessionserver$dm $path/SessionServer/SessionServerLinux.txt > /dev/null &
		echo "$path/SessionServer/sessionserver$dm $path/SessionServer/SessionServerLinux.txt"
	fi

done
