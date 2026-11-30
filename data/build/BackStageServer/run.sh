#! /bin/bash

if [ "$1" == "Debug" ]; then
	./backstageserver_d BackStageServerLinux.txt
else
	./backstageserver_r BackStageServerLinux.txt
fi