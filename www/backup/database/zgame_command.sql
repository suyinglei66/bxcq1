/*
Navicat MySQL Data Transfer

Source Server         : 传奇的
Source Server Version : 50562
Source Host           : 127.0.0.1:3306
Source Database       : zgame_command

Target Server Type    : MYSQL
Target Server Version : 50562
File Encoding         : 65001

Date: 2021-11-13 20:00:24
*/

SET FOREIGN_KEY_CHECKS=0;

-- ----------------------------
-- Table structure for commandhistory
-- ----------------------------
DROP TABLE IF EXISTS `commandhistory`;
CREATE TABLE `commandhistory` (
  `id` int(10) NOT NULL,
  `serverindex` int(10) DEFAULT NULL,
  `operindex` int(10) DEFAULT NULL,
  `strcom` varchar(1024) DEFAULT NULL,
  `nstate` int(10) DEFAULT NULL,
  `username` varchar(32) DEFAULT NULL,
  `logdate` datetime NOT NULL,
  `reser1` int(10) DEFAULT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- ----------------------------
-- Table structure for notice
-- ----------------------------
DROP TABLE IF EXISTS `notice`;
CREATE TABLE `notice` (
  `id` int(10) NOT NULL,
  `serverindex` int(10) DEFAULT NULL,
  `operindex` int(10) DEFAULT NULL,
  `strmsg` varchar(1024) DEFAULT NULL,
  `reser` int(10) DEFAULT NULL,
  `starttime` int(10) DEFAULT '0',
  `endtime` int(10) DEFAULT '0',
  `mins` int(10) DEFAULT '0',
  `pos` int(10) DEFAULT '0'
) ENGINE=MyISAM DEFAULT CHARSET=utf8;
