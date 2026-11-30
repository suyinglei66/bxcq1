/*
Navicat MySQL Data Transfer

Source Server         : 传奇的
Source Server Version : 50562
Source Host           : 127.0.0.1:3306
Source Database       : zgame_name

Target Server Type    : MYSQL
Target Server Version : 50562
File Encoding         : 65001

Date: 2021-11-13 20:01:28
*/

SET FOREIGN_KEY_CHECKS=0;

-- ----------------------------
-- Table structure for charnames
-- ----------------------------
DROP TABLE IF EXISTS `charnames`;
CREATE TABLE `charnames` (
  `charid` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '角色唯一ID',
  `charname` varchar(32) NOT NULL COMMENT '角色名称',
  `serverindex` int(11) DEFAULT '0',
  PRIMARY KEY (`charid`),
  KEY `Index_charname` (`charname`),
  KEY `Index_serverindex` (`serverindex`)
) ENGINE=MyISAM AUTO_INCREMENT=16803320 DEFAULT CHARSET=utf8 COMMENT='全局角色名称表';

-- ----------------------------
-- Table structure for filternames
-- ----------------------------
DROP TABLE IF EXISTS `filternames`;
CREATE TABLE `filternames` (
  `namestr` varchar(64) NOT NULL COMMENT '屏蔽词',
  PRIMARY KEY (`namestr`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COMMENT='名称屏蔽词表';

-- ----------------------------
-- Table structure for guildnames
-- ----------------------------
DROP TABLE IF EXISTS `guildnames`;
CREATE TABLE `guildnames` (
  `guildid` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '帮会唯一ID',
  `guildname` varchar(32) NOT NULL COMMENT '帮会名称',
  `serverindex` int(11) DEFAULT '0',
  PRIMARY KEY (`guildid`),
  KEY `Index_guildname` (`guildname`)
) ENGINE=MyISAM AUTO_INCREMENT=16778009 DEFAULT CHARSET=utf8 COMMENT='帮会ID以及名称表';

-- ----------------------------
-- Procedure structure for allocnewcharid
-- ----------------------------
DROP PROCEDURE IF EXISTS `allocnewcharid`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `allocnewcharid`(in sname varchar(32),in nserverindex integer)
begin
  declare nid integer unsigned default null;
  select charid into nid from charnames where charname = sname and serverindex=nserverindex ;
  if nid is null then
    insert into charnames (charname,serverindex) values (sname,nserverindex);
    select last_insert_id();
  else
    select null;
  end if;
end
;;
DELIMITER ;

-- ----------------------------
-- Procedure structure for allocnewguildid
-- ----------------------------
DROP PROCEDURE IF EXISTS `allocnewguildid`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `allocnewguildid`(in sname varchar(32),in nserverindex integer)
begin
  declare nid integer unsigned default null;
  select guildid into nid from guildnames where guildname = sname and serverindex=nserverindex;
  if nid is null then
    insert into guildnames (guildname,serverindex) values (sname,nserverindex);
    select last_insert_id();
  else
    select null;
  end if;
end
;;
DELIMITER ;

-- ----------------------------
-- Procedure structure for loadfilternames
-- ----------------------------
DROP PROCEDURE IF EXISTS `loadfilternames`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `loadfilternames`()
BEGIN
  select namestr from filternames;
END
;;
DELIMITER ;

-- ----------------------------
-- Procedure structure for renamechar
-- ----------------------------
DROP PROCEDURE IF EXISTS `renamechar`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `renamechar`(in ncharid integer, in snewname varchar(32))
begin
  declare nid integer unsigned default null;
  select idx into nid from charnames where charname = snewname;
  if nid is null then
    update charnames set charname = snewname where idx = ncharid;
    select 0;
  else
    select 1;
  end if;
end
;;
DELIMITER ;

-- ----------------------------
-- Procedure structure for renameguild
-- ----------------------------
DROP PROCEDURE IF EXISTS `renameguild`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `renameguild`(in ncharid integer, in snewname varchar(32))
begin
  declare nid integer unsigned default null;
  select idx into nid from guildnames where guildname = snewname;
  if nid is null then
    update guildnames set guildname = snewname where serverindex = ncharid;
    select 0;
  else
    select 1;
  end if;
end
;;
DELIMITER ;

-- ----------------------------
-- Procedure structure for v2_allocnewcharid
-- ----------------------------
DROP PROCEDURE IF EXISTS `v2_allocnewcharid`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `v2_allocnewcharid`(in sname varchar(32),in nserverindex integer)
begin
  declare nid integer unsigned default null;
  select `charid` into nid from charnames where `serverindex`=0 ;
  if nid is null then
	select null;
  else
	set nid = nid  +1;
    update charnames set `charid`= nid where `serverindex`=0;
    select nid;
  end if;
end
;;
DELIMITER ;

-- ----------------------------
-- Procedure structure for v2_allocnewguildid
-- ----------------------------
DROP PROCEDURE IF EXISTS `v2_allocnewguildid`;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `v2_allocnewguildid`(in sname varchar(32),in nserverindex integer)
begin
  declare nid integer unsigned default null;
  select `guildid` into nid from guildnames where `serverindex`=0 ;
  if nid is null then
	select null;
  else
    set nid = nid  +1;
    update guildnames set `guildid`= nid where `serverindex`=0;
    select nid;
  end if;
end
;;
DELIMITER ;
