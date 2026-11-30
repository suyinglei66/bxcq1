-- MySQL dump 10.13  Distrib 5.6.50, for Linux (x86_64)
--
-- Host: localhost    Database: log_s1
-- ------------------------------------------------------
-- Server version	5.6.50-log

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `activity_202111`
--

DROP TABLE IF EXISTS `activity_202111`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `activity_202111` (
  `time` int(8) NOT NULL,
  `atv_id` int(32) NOT NULL,
  `atv_type` int(8) NOT NULL DEFAULT '1',
  `status` tinyint(8) NOT NULL,
  `accountname` varchar(80) NOT NULL,
  `actorid` int(10) NOT NULL,
  `actorname` varchar(32) NOT NULL,
  `date` datetime NOT NULL,
  `srvid` int(8) NOT NULL DEFAULT '0',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  KEY `time` (`time`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `activity_202111`
--

LOCK TABLES `activity_202111` WRITE;
/*!40000 ALTER TABLE `activity_202111` DISABLE KEYS */;
/*!40000 ALTER TABLE `activity_202111` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `activity_202112`
--

DROP TABLE IF EXISTS `activity_202112`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `activity_202112` (
  `time` int(8) NOT NULL,
  `atv_id` int(32) NOT NULL,
  `atv_type` int(8) NOT NULL DEFAULT '1',
  `status` tinyint(8) NOT NULL,
  `accountname` varchar(80) NOT NULL,
  `actorid` int(10) NOT NULL,
  `actorname` varchar(32) NOT NULL,
  `date` datetime NOT NULL,
  `srvid` int(8) NOT NULL DEFAULT '0',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  KEY `time` (`time`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `activity_202112`
--

LOCK TABLES `activity_202112` WRITE;
/*!40000 ALTER TABLE `activity_202112` DISABLE KEYS */;
/*!40000 ALTER TABLE `activity_202112` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `currency_202111`
--

DROP TABLE IF EXISTS `currency_202111`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `currency_202111` (
  `time` int(8) NOT NULL,
  `log_id` int(64) NOT NULL,
  `log_type` tinyint(8) NOT NULL,
  `currency_type` tinyint(8) NOT NULL,
  `amount` int(8) NOT NULL,
  `balance` int(8) NOT NULL,
  `is_shop` tinyint(8) NOT NULL DEFAULT '2',
  `accountname` varchar(80) NOT NULL,
  `actorid` int(10) NOT NULL,
  `actorname` varchar(32) NOT NULL,
  `date` datetime NOT NULL,
  `srvid` int(8) NOT NULL DEFAULT '0',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  KEY `time` (`time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `currency_202111`
--

LOCK TABLES `currency_202111` WRITE;
/*!40000 ALTER TABLE `currency_202111` DISABLE KEYS */;
/*!40000 ALTER TABLE `currency_202111` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `currency_202112`
--

DROP TABLE IF EXISTS `currency_202112`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `currency_202112` (
  `time` int(8) NOT NULL,
  `log_id` int(64) NOT NULL,
  `log_type` tinyint(8) NOT NULL,
  `currency_type` tinyint(8) NOT NULL,
  `amount` int(8) NOT NULL,
  `balance` int(8) NOT NULL,
  `is_shop` tinyint(8) NOT NULL DEFAULT '2',
  `accountname` varchar(80) NOT NULL,
  `actorid` int(10) NOT NULL,
  `actorname` varchar(32) NOT NULL,
  `date` datetime NOT NULL,
  `srvid` int(8) NOT NULL DEFAULT '0',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  KEY `time` (`time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `currency_202112`
--

LOCK TABLES `currency_202112` WRITE;
/*!40000 ALTER TABLE `currency_202112` DISABLE KEYS */;
/*!40000 ALTER TABLE `currency_202112` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `item_202111`
--

DROP TABLE IF EXISTS `item_202111`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `item_202111` (
  `time` int(8) NOT NULL,
  `item_id` int(40) NOT NULL,
  `item_type` int(8) NOT NULL,
  `item_num` int(8) NOT NULL,
  `oper_type` int(8) NOT NULL DEFAULT '1',
  `reason` varchar(64) NOT NULL,
  `accountname` varchar(80) NOT NULL,
  `actorid` int(10) NOT NULL,
  `actorname` varchar(32) NOT NULL,
  `date` datetime NOT NULL,
  `srvid` int(8) NOT NULL DEFAULT '0',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  KEY `time` (`time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `item_202111`
--

LOCK TABLES `item_202111` WRITE;
/*!40000 ALTER TABLE `item_202111` DISABLE KEYS */;
/*!40000 ALTER TABLE `item_202111` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `item_202112`
--

DROP TABLE IF EXISTS `item_202112`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `item_202112` (
  `time` int(8) NOT NULL,
  `item_id` int(40) NOT NULL,
  `item_type` int(8) NOT NULL,
  `item_num` int(8) NOT NULL,
  `oper_type` int(8) NOT NULL DEFAULT '1',
  `reason` varchar(64) NOT NULL,
  `accountname` varchar(80) NOT NULL,
  `actorid` int(10) NOT NULL,
  `actorname` varchar(32) NOT NULL,
  `date` datetime NOT NULL,
  `srvid` int(8) NOT NULL DEFAULT '0',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  KEY `time` (`time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `item_202112`
--

LOCK TABLES `item_202112` WRITE;
/*!40000 ALTER TABLE `item_202112` DISABLE KEYS */;
/*!40000 ALTER TABLE `item_202112` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recharge_all`
--

DROP TABLE IF EXISTS `recharge_all`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `recharge_all` (
  `id` bigint(11) NOT NULL AUTO_INCREMENT,
  `order_id` varchar(64) COLLATE utf8_bin DEFAULT '' COMMENT '订单号',
  `role_id` varchar(32) COLLATE utf8_bin DEFAULT '' COMMENT '角色id',
  `rolename` varchar(32) COLLATE utf8_bin DEFAULT '' COMMENT '角色名',
  `uid` varchar(32) COLLATE utf8_bin DEFAULT '' COMMENT '玩家游戏账号',
  `charge_time` int(11) DEFAULT '0' COMMENT '时间戳(充值时间)',
  `charge_currency` int(11) DEFAULT '0' COMMENT '游戏币总数(物品总数)',
  `money` int(11) DEFAULT '0' COMMENT '充值的人民币(分)',
  `currency_type` tinyint(4) DEFAULT '1' COMMENT '币种类型',
  `level` int(11) DEFAULT '0' COMMENT '充值等级',
  `channel` varchar(32) COLLATE utf8_bin DEFAULT '' COMMENT '充值渠道名称',
  `type` int(11) DEFAULT '1' COMMENT '充值类型(1:正常充值,2:充值测试,3:发放福利)',
  `status` tinyint(4) DEFAULT '1' COMMENT '1:成功,2:角色不存在,3:失败',
  `last_update_time` int(11) DEFAULT '0' COMMENT '默认值等于charge_time',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `last_update_time` (`last_update_time`),
  KEY `order_id` (`order_id`),
  KEY `role_id` (`role_id`,`rolename`,`uid`),
  KEY `channel` (`channel`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recharge_all`
--

LOCK TABLES `recharge_all` WRITE;
/*!40000 ALTER TABLE `recharge_all` DISABLE KEYS */;
/*!40000 ALTER TABLE `recharge_all` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role_all`
--

DROP TABLE IF EXISTS `role_all`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `role_all` (
  `id` bigint(11) NOT NULL AUTO_INCREMENT,
  `type` int(11) DEFAULT '0' COMMENT '上报类型',
  `uid` varchar(32) COLLATE utf8_bin DEFAULT '' COMMENT '用户帐号ID',
  `role_id` varchar(32) COLLATE utf8_bin DEFAULT '' COMMENT '角色ID',
  `log_time` int(11) DEFAULT '0' COMMENT '上报时间戳',
  `ip` varchar(32) COLLATE utf8_bin DEFAULT '' COMMENT '请求ip地址',
  PRIMARY KEY (`id`),
  KEY `type` (`type`),
  KEY `log_time` (`log_time`),
  KEY `uid` (`uid`,`role_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role_all`
--

LOCK TABLES `role_all` WRITE;
/*!40000 ALTER TABLE `role_all` DISABLE KEYS */;
/*!40000 ALTER TABLE `role_all` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shop_202111`
--

DROP TABLE IF EXISTS `shop_202111`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `shop_202111` (
  `time` int(8) NOT NULL,
  `shop_type` int(8) NOT NULL DEFAULT '2',
  `item_id` int(40) NOT NULL,
  `item_type` int(8) NOT NULL,
  `item_num` int(8) NOT NULL,
  `currency_type` tinyint(8) NOT NULL,
  `consume_num` int(8) NOT NULL,
  `accountname` varchar(80) NOT NULL,
  `actorid` int(10) NOT NULL,
  `actorname` varchar(32) NOT NULL,
  `date` datetime NOT NULL,
  `srvid` int(8) NOT NULL DEFAULT '0',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  KEY `time` (`time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shop_202111`
--

LOCK TABLES `shop_202111` WRITE;
/*!40000 ALTER TABLE `shop_202111` DISABLE KEYS */;
/*!40000 ALTER TABLE `shop_202111` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shop_202112`
--

DROP TABLE IF EXISTS `shop_202112`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `shop_202112` (
  `time` int(8) NOT NULL,
  `shop_type` int(8) NOT NULL DEFAULT '2',
  `item_id` int(40) NOT NULL,
  `item_type` int(8) NOT NULL,
  `item_num` int(8) NOT NULL,
  `currency_type` tinyint(8) NOT NULL,
  `consume_num` int(8) NOT NULL,
  `accountname` varchar(80) NOT NULL,
  `actorid` int(10) NOT NULL,
  `actorname` varchar(32) NOT NULL,
  `date` datetime NOT NULL,
  `srvid` int(8) NOT NULL DEFAULT '0',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  KEY `time` (`time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shop_202112`
--

LOCK TABLES `shop_202112` WRITE;
/*!40000 ALTER TABLE `shop_202112` DISABLE KEYS */;
/*!40000 ALTER TABLE `shop_202112` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `task_202111`
--

DROP TABLE IF EXISTS `task_202111`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `task_202111` (
  `time` int(8) NOT NULL,
  `task_id` int(64) NOT NULL,
  `task_type` tinyint(8) NOT NULL DEFAULT '1',
  `status` tinyint(8) NOT NULL,
  `accountname` varchar(80) NOT NULL,
  `actorid` int(10) NOT NULL,
  `actorname` varchar(32) NOT NULL,
  `date` datetime NOT NULL,
  `srvid` int(8) NOT NULL DEFAULT '0',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  KEY `time` (`time`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `task_202111`
--

LOCK TABLES `task_202111` WRITE;
/*!40000 ALTER TABLE `task_202111` DISABLE KEYS */;
/*!40000 ALTER TABLE `task_202111` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `task_202112`
--

DROP TABLE IF EXISTS `task_202112`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `task_202112` (
  `time` int(8) NOT NULL,
  `task_id` int(64) NOT NULL,
  `task_type` tinyint(8) NOT NULL DEFAULT '1',
  `status` tinyint(8) NOT NULL,
  `accountname` varchar(80) NOT NULL,
  `actorid` int(10) NOT NULL,
  `actorname` varchar(32) NOT NULL,
  `date` datetime NOT NULL,
  `srvid` int(8) NOT NULL DEFAULT '0',
  `oldsrvid` int(10) unsigned DEFAULT '0',
  `arg1` int(10) unsigned DEFAULT '0',
  `arg2` int(10) unsigned DEFAULT '0',
  `arg3` int(10) unsigned DEFAULT '0',
  `arg4` int(10) unsigned DEFAULT '0',
  KEY `time` (`time`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `task_202112`
--

LOCK TABLES `task_202112` WRITE;
/*!40000 ALTER TABLE `task_202112` DISABLE KEYS */;
/*!40000 ALTER TABLE `task_202112` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'log_s1'
--

--
-- Dumping routines for database 'log_s1'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2021-12-28 22:43:22
