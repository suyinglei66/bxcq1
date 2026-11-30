#! /bin/bash

if [ "$1" == "Debug" ]; then
	./loggerserver_d LoggerServerLinux.txt
else
	./loggerserver_r LoggerServerLinux.txt
fi

