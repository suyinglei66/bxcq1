/*
Navicat MySQL Data Transfer

Source Server         : 传奇的
Source Server Version : 50562
Source Host           : 127.0.0.1:3306
Source Database       : zgame_amdb

Target Server Type    : MYSQL
Target Server Version : 50562
File Encoding         : 65001

Date: 2021-11-13 20:00:19
*/

SET FOREIGN_KEY_CHECKS=0;

-- ----------------------------
-- Table structure for am
-- ----------------------------
DROP TABLE IF EXISTS `am`;
CREATE TABLE `am` (
  `userid` int(10) unsigned NOT NULL,
  `actorid` int(10) unsigned NOT NULL,
  `account` varchar(64) NOT NULL DEFAULT '',
  `amount` double NOT NULL DEFAULT '0',
  `updatetime` datetime NOT NULL,
  KEY `userid` (`userid`),
  KEY `actorid` (`actorid`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- ----------------------------
-- Table structure for amorder
-- ----------------------------
DROP TABLE IF EXISTS `amorder`;
CREATE TABLE `amorder` (
  `userid` int(10) unsigned NOT NULL DEFAULT '0',
  `consume` int(10) NOT NULL DEFAULT '0',
  `remain` int(10) NOT NULL DEFAULT '0',
  `srvid` int(10) NOT NULL DEFAULT '0',
  `actorid` int(10) unsigned DEFAULT '0',
  `charname` varchar(32) NOT NULL DEFAULT '',
  `comment` varchar(32) NOT NULL DEFAULT '',
  `recdate` datetime NOT NULL,
  KEY `userid` (`userid`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- ----------------------------
-- Table structure for payorder
-- ----------------------------
DROP TABLE IF EXISTS `payorder`;
CREATE TABLE `payorder` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `orderid` varchar(32) DEFAULT NULL,
  `account` varchar(60) DEFAULT NULL,
  `actorid` int(10) unsigned DEFAULT '0',
  `actorname` varchar(64) DEFAULT NULL,
  `money` decimal(10,0) DEFAULT NULL,
  `level` int(11) DEFAULT '0',
  `serverid` int(10) NOT NULL DEFAULT '0',
  `orderdate` datetime DEFAULT NULL,
  `state` tinyint(4) DEFAULT NULL,
  `yunying` varchar(10) DEFAULT NULL,
  `channel` varchar(32) DEFAULT NULL,
  `paygift` varchar(20) DEFAULT NULL,
  `rmb` float DEFAULT NULL,
  `paygift2` varchar(20) DEFAULT NULL,
  `type` int(11) NOT NULL DEFAULT '1',
  `paygift3` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `orderid` (`orderid`),
  KEY `index_orderdate` (`orderdate`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- ----------------------------
-- Procedure structure for Consume
-- ----------------------------
DROP PROCEDURE IF EXISTS `Consume`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `Consume`(IN nUserId int unsigned, IN nConsume INT,IN nActorId INT unsigned , IN sActorName VARCHAR(32), 
IN nServerId INT, IN nLevel INT)
BEGIN
 declare nAmount INT default 0;
 declare sAccount VARCHAR(64);
 declare nAmountActorId INT unsigned default 0;
 select `amount`,`account`,`actorid` into nAmount, sAccount,nAmountActorId from am where (`userid` = nUserId and `actorid`= nActorId) or (`userid` = nUserId and `actorid`=0) limit 1;

 if nConsume > 0 and nAmount >= nConsume then
  update am set `amount` = `amount` - nConsume where `userid` = nUserId and `amount` >= nConsume and `actorid`= nAmountActorId limit 1;
  set nAmount = nAmount - nConsume;
  insert into amorder values (nUserId, nConsume, nAmount, nServerId, nActorId, sActorName, "g2xhCAV-peek", now());
  
  if nAmountActorId = 0 then
   update payorder set `actorid` = nActorId, `actorname` = sActorName,`level` = nLevel where `account`= sAccount and `actorid`= nAmountActorId;
 end if;
  select 0, nAmount;
 else
  select -1, nAmount;
 end if;
END
;;
DELIMITER ;

-- ----------------------------
-- Procedure structure for HistoryPay
-- ----------------------------
DROP PROCEDURE IF EXISTS `HistoryPay`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `HistoryPay`()
BEGIN
  declare nY INT default 0;
  declare sM varchar(2);
  declare sMinDate varchar(20);
  declare sMaxDate varchar(20);
  select nYear,sMonth into nY,sM from (select distinct year(orderdate) as nYear,DATE_FORMAT(orderdate,'%m') as sMonth from payorder ) tmp where CONCAT(nYear,'-',sMonth)<>CONCAT(year(NOW()),'-',DATE_FORMAT(NOW(),'%m')) limit 1;
	if sM is not null then
		set @sqlstr=CONCAT("
		CREATE TABLE IF NOT EXISTS payorder_",nY,sM," 
		(
		`id` int(11) NOT NULL AUTO_INCREMENT,
		`orderid` varchar(32) DEFAULT NULL,
		`account` varchar(60) DEFAULT NULL,
		`money` decimal(10,0) DEFAULT NULL,
		`serverid` int(10) NOT NULL DEFAULT 0,
		`orderdate` datetime DEFAULT NULL,
		`state` tinyint(4) DEFAULT NULL,
		`yunying` varchar(10) DEFAULT NULL,
		`paygift` varchar(20) DEFAULT NULL,
		`rmb` float DEFAULT NULL,
		`paygift2` varchar(20) DEFAULT NULL,
		`type` int(11) NOT NULL DEFAULT '1',
		`paygift3` varchar(20) DEFAULT NULL,
		PRIMARY KEY (`id`),
		KEY `orderid` (`orderid`)
		) ENGINE=MyISAM DEFAULT CHARSET=UTF8");
		prepare stmt from @sqlstr;
		execute stmt;
    set sMinDate = CONCAT(nY,"-",sM,"-01 00:00:00");
    set @sDate = CONCAT(nY,"-",sM,"-01 23:59:59");
		set sMaxDate = date_add(date_add(@sDate,interval 1 month),interval -1 day);
		set @sqlstr = CONCAT("INSERT INTO payorder_",nY,sM," SELECT * FROM payorder WHERE orderdate>='",sMinDate,"' AND orderdate<='",sMaxDate,"'");
		prepare stmt from @sqlstr;
		execute stmt;
		delete from payorder where orderdate>=sMinDate and orderdate<=sMaxDate;
	end if;
END
;;
DELIMITER ;

-- ----------------------------
-- Procedure structure for QueryAmount
-- ----------------------------
DROP PROCEDURE IF EXISTS `QueryAmount`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `QueryAmount`(IN nUserId INT unsigned, IN nServerId INT, IN nActorId INT unsigned)
BEGIN
 declare nAmount INT default 0;
 declare nAmountActorId INT unsigned default 0;
 select `amount`,`actorid` into nAmount,nAmountActorId from am where (`userid` = nUserId and `actorid`= nActorId) or (`userid` = nUserId and `actorid`=0) limit 1;
 select nAmount,nAmountActorId;
END
;;
DELIMITER ;

-- ----------------------------
-- Procedure structure for UserPayment
-- ----------------------------
DROP PROCEDURE IF EXISTS `UserPayment`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `UserPayment`(IN sOPID VARCHAR(32), IN sAccount VARCHAR(64), IN nMoneyChg DOUBLE, IN nRawAmount DOUBLE, 
	IN sServer VARCHAR(32), IN sSPID VARCHAR(8), IN nOPType INT, IN nActorId INT unsigned, IN sActorName VARCHAR(64), IN nLevel INT, IN sChannel VARCHAR(64))
BEGIN
	declare nOPIdx INT default 0;
	declare nId INT unsigned default null;
	declare Result INT DEFAULT 0;
	declare sAcc VARCHAR(64) default null;
	declare nRemain INT default 0;
	
	
	select `id` into nOPIdx from payorder where `orderid` = sOPID limit 1;
	if nOPIdx > 0 then
		set Result = 3;
	else
	  
		select `userid` into nId from am where `account` = sAccount and `actorid` = nActorId limit 1;
	  
		if nId is null then
			select `userid`, `account` into nId, sAcc from zgame_account.globaluser where `account` = sAccount limit 1;
			
			if (nId is null) then
				set Result = 1;
			else 
				
				if nMoneyChg < 0 then
					set Result = 2;
				else
					
					insert into am (`userid`, `account`, `actorid`,`amount`, `updatetime`) values (nId, sAcc, nActorId,nMoneyChg, now());
				end if;
			end if;
		
		else
			
			if nMoneyChg < 0 then
				select `amount` into nRemain from am where `userid` = nId and `actorid` = nActorId limit 1;
				if nRemain < -nMoneyChg then
					set Result = 2;
				end if;
			end if;
			
			if Result = 0 then
				update am set `amount` = `amount` + nMoneyChg, `updatetime` = now() where `userid` = nId and `actorid`= nActorId limit 1;
			end if;
		end if;
		
		
		if Result = 0 then
			insert into payorder (`orderid`, `account`, `actorid`,`actorname`,`money`,`level`, `rmb`, `serverid`, `orderdate`, `state`, `yunying`, `type`,`channel`)
			values (sOPID, sAccount, nActorId, sActorName,nMoneyChg, nLevel,nRawAmount, sServer, now(), 1, concat("_", sSPID), nOPType, sChannel);
		end if;
	end if;
	select Result,nId;
END
;;
DELIMITER ;
