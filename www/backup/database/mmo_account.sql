-- phpMyAdmin SQL Dump
-- version 4.4.15.10
-- https://www.phpmyadmin.net
--
-- Host: localhost
-- Generation Time: 2022-01-12 22:37:39
-- 服务器版本： 5.6.50-log
-- PHP Version: 5.6.40

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `mmo_account`
--

DELIMITER $$
--
-- 存储过程
--
CREATE DEFINER=`root`@`localhost` PROCEDURE `changeaccount`(IN oldname varchar(64), IN newname varchar(64))
BEGIN

  	update globaluser set `account` = newname where `account`  = oldname limit 1;
  
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `changeaccountid`(in noldid integer unsigned, in newid integer unsigned,in actorid integer unsigned)
BEGIN

  	update actors set `accountid` = newid where `accountid`  = noldid  and  `actorid`  = actorid limit 1;
  
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `createglobaluser`(in accountname  varchar(64),in pass  varchar(64),in id  varchar(64))
begin
    declare accountCount integer unsigned  default 0;
   
    select count(*) into accountCount from globaluser where  `account`=accountname limit 1;
    if accountCount =0 then  
	    insert into globaluser (`account`,`passwd`,`identity`,`createtime`) values (accountname,pass, id,now());
    else
        select "has exists.";
    end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deletecsrank`(in _serverindex integer)
begin
    if _serverindex > 0 then
        delete from csrank where serverindex=_serverindex;
    else
        delete from csrank;
    end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteuseritem`(in nid bigint)
begin
    delete from useritem where id=nid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deletevaseries`(in seriesno bigint unsigned, in uid integer, in cid integer, in actorname varchar(64))
begin
    declare _sn bigint unsigned default 0;
	declare _tp integer;
	declare _val integer;
	declare _gt datetime;
    select sn,tp,val,gt into _sn, _tp, _val, _gt from vaseries where sn=seriesno LIMIT 1;
    delete from vaseries where sn=seriesno;
    insert into vaserieslog values(_sn, _tp, _val, _gt, now(), uid, cid, actorname);
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `djimportspuser`(IN sAcc varchar(64), IN sPass varchar(64), IN nLoginServerId INTEGER, IN sCtzIDNum VARCHAR(64), IN nLoginIp bigint)
BEGIN
  declare nid integer unsigned default 0;
  declare ctzID varchar(32) default "";
  declare t_now datetime;

  select `userid`, `identity` into nid, ctzID
  from globaluser
  where `account` = sAcc limit 1;

  if nid <> 0 then
  	if ctzID <> sCtzIDNum then
  		update globaluser set `identity` = sCtzIDNum where userid = nid limit 1;
  	end if;
  	select 1;
  else
    set t_now = now();
    insert into globaluser (`account`, `passwd`, `identity`, `createtime`, `inserver`,`updateip`) 
    values (sAcc, sPass, sCtzIDNum, t_now, nLoginServerId,nLoginIp);
    
    
    select 2;
  end if;
END$$

CREATE DEFINER=`BeiJiaan`@`%` PROCEDURE `getfcmtime`(in nuserid integer unsigned)
begin
  
  declare offtime datetime default 0;
  declare nowtime datetime default 0;
  
  

  select `offlinetime` into offtime from globaluser where `userid`=nuserid  limit 1;
 
  if offtime is null then
    set offtime = now();
  end if;
  
  
  set nowtime = now();
  if TO_DAYS(offtime) <> TO_DAYS(nowtime) then 
	  update globaluser set `fcmonline` = 0 where `userid`=nuserid limit 1;
  end if ;

  select `fcmonline` from globaluser where `userid`=nuserid  limit 1;
   
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `getuseritem`(in naccountid integer,in nactorid integer,in nid bigint,in nserverindex integer)
begin
    declare nitemid int default null;
    declare nbind int default 0;
    declare nquality int default 0;
    declare nstrong int default 0;
    declare ncount int default 0;
    declare smemo varchar(32) default '';
    select itemid,bind,strong,quality,itemcount,memo into nitemid,nbind,nstrong,nquality,ncount,smemo from useritem where id=nid and ((accountid=0 and actorid=nactorid) or (accountid=naccountid)) and (serverindex=0 or serverindex=nserverindex);
    if nitemid is null then
        select 0,0,0,0,0,null;
    else
        select nitemid,nbind,nstrong,nquality,ncount,smemo;
    end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `getvaseriesinfo`(in seriesno bigint unsigned)
begin
   select sn,tp,val,gt from vaseries where (sn=seriesno) limit 1;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadadministlogintable`()
select accounttype,rectdata from adminaccount$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcharactorserveraddress`()
select id,serverid,hostname,port from serverroute$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcsrank`()
begin
    select a.* from csrank as a where a.value = (select max(b.value) from csrank as b where b.job in (1,2,3) and b.job=a.job) group by a.job having count(a.job)>=1;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadlogicserverinfolist`()
begin
    select serverid,cserverid,servername from serverroute ;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loaduseritem`(in naccountid integer unsigned ,in nactorid integer unsigned,in nserverindex integer)
begin
   select id,itemid,bind,strong,quality,itemcount from useritem where ((accountid=0 and actorid=nactorid) or (accountid=naccountid)) and (serverindex=0 or serverindex=nserverindex);
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `logingetglobaluser`(in actorname  varchar(64))
select  userid, passwd,updatetime, offlinetime, fcmonline,updateip,gmlevel from globaluser where account = actorname$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `php_globaluser_gmlevel`(IN saccount varchar(64),IN ngmlevel integer unsigned)
BEGIN

  	update globaluser set `gmlevel` = ngmlevel where `account` = saccount limit 1;
  
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updateglobaluserlogin`(in nsessionid integer,
    
    in loginip bigint)
begin
     declare boexists integer default null;
    
     set boexists = (select count(`userid`)  from globaluser
      where `userid`=nsessionid 
             limit 1
            );
    
    if boexists = 1 then
       	update globaluser set `updatetime` = now(),`updateip`= loginip where `userid` = nsessionid;
        
    end if;
  
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updateglobaluseronlinetime`(in nsessionid integer unsigned,
    
    in nonlinesecond integer)
begin
    
    declare ntotalonlinetime integer default null;
    declare nfcmtime integer default null;
    select `totalonline`,`fcmonline` into ntotalonlinetime,nfcmtime from globaluser   where `userid`=nsessionid ;
    
  
    if ntotalonlinetime is null  then
         select "not exists.";
    else
       set ntotalonlinetime = ntotalonlinetime +  nonlinesecond;
       set nfcmtime         = nfcmtime         +  nonlinesecond;
       update globaluser set `totalonline` = ntotalonlinetime,`offlinetime`=now(),`fcmonline`= nfcmtime where `userid` = nsessionid;
    end if;
  

end$$

DELIMITER ;

-- --------------------------------------------------------

--
-- 表的结构 `adminaccount`
--

CREATE TABLE IF NOT EXISTS `adminaccount` (
  `id` int(10) unsigned NOT NULL,
  `accounttype` int(11) DEFAULT NULL COMMENT '类型，0表示是帐号，1表示ip',
  `rectdata` varchar(124) DEFAULT NULL COMMENT 'ip或者帐号'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `csrank`
--

CREATE TABLE IF NOT EXISTS `csrank` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色ID',
  `actorname` varchar(32) DEFAULT NULL COMMENT '玩家角色',
  `sex` int(11) DEFAULT '0' COMMENT '性别',
  `job` int(11) DEFAULT '0' COMMENT '职业',
  `serverindex` int(11) DEFAULT '0' COMMENT '玩家所在的服务器的编号',
  `value` int(11) DEFAULT '0' COMMENT '排行指定值'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `globaluser`
--

CREATE TABLE IF NOT EXISTS `globaluser` (
  `userid` int(10) unsigned NOT NULL COMMENT '用户唯一ID，自增字段',
  `account` varchar(64) DEFAULT NULL COMMENT '用户帐户的字符串',
  `passwd` varchar(32) DEFAULT NULL COMMENT '玩家的密码',
  `identity` varchar(32) DEFAULT NULL COMMENT '玩家的身份证号码',
  `createtime` datetime DEFAULT NULL COMMENT '帐号的创建时间',
  `updatetime` datetime DEFAULT NULL COMMENT '上次登录时间',
  `updateip` bigint(20) DEFAULT NULL COMMENT '用户上次登录的IP地址，64位整形IP地址，支持IPV6(现在记录创账号ip)',
  `offlinetime` datetime DEFAULT NULL COMMENT '用户离线时间，用于防沉迷判断当前登录距离上次下线是否足5小时',
  `fcmonline` int(11) DEFAULT '0' COMMENT '连续在线时间，用于进行防沉迷控制',
  `totalonline` int(11) DEFAULT '0' COMMENT '账号自创建以来的累积在线时长，单位是秒',
  `gmlevel` int(11) DEFAULT '0' COMMENT '玩家的GM等级，普通玩家是0.GM等级越高表示权限越高。1-10级GM',
  `inserver` int(11) DEFAULT '0' COMMENT '玩家在的服务器的index'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `serverroute`
--

CREATE TABLE IF NOT EXISTS `serverroute` (
  `id` int(11) NOT NULL COMMENT '主键',
  `serverid` int(11) DEFAULT NULL COMMENT '服务器id',
  `hostname` varchar(124) DEFAULT NULL COMMENT '网关的ip或者名字',
  `port` int(11) DEFAULT NULL COMMENT '网关的端口',
  `cserverid` int(11) DEFAULT '0' COMMENT '连接的公共服务器Id',
  `servername` varchar(32) DEFAULT NULL COMMENT '服务器名称'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `useramount`
--

CREATE TABLE IF NOT EXISTS `useramount` (
  `userid` int(10) unsigned NOT NULL,
  `amount` int(10) unsigned DEFAULT '0' COMMENT '用户余额，单位是元宝',
  `amountsum` int(10) unsigned DEFAULT '0' COMMENT '用户总计充值元宝统计',
  `paysum` int(10) unsigned DEFAULT '0' COMMENT '用户总计充值次数，每次充值都递增此值',
  `firstpaytime` datetime DEFAULT NULL COMMENT '用户首次充值时间',
  `firstpayamount` int(10) unsigned DEFAULT '0' COMMENT '用户首次充值元宝数量',
  `lastpaytime` datetime DEFAULT NULL COMMENT '用户最后一次充值时间',
  `lastpayamount` int(10) unsigned DEFAULT '0' COMMENT '用户最后一次充值的元宝数量'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `useritem`
--

CREATE TABLE IF NOT EXISTS `useritem` (
  `id` bigint(20) NOT NULL,
  `accountid` int(10) unsigned DEFAULT '0' COMMENT '帐户id，如果是角色绑定，这个填0',
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色id，如果是账户id绑定的物品，这个写0',
  `itemid` int(11) DEFAULT '0' COMMENT '物品的id,大于100000表示金钱，100000绑定银两,100001：银两，，类推',
  `bind` tinyint(4) DEFAULT '0' COMMENT '绑定属性',
  `strong` tinyint(4) DEFAULT '0' COMMENT '强化值',
  `quality` tinyint(4) DEFAULT '0' COMMENT '品质',
  `itemcount` int(11) DEFAULT '1' COMMENT '送的物品(金钱的）数量',
  `serverindex` int(11) DEFAULT '0' COMMENT '''目标服务器ID,0表示所有，否则特定的服务器',
  `memo` varchar(32) DEFAULT NULL COMMENT '简单的注释，比如活动的名称',
  `reser1` int(11) DEFAULT '0' COMMENT '保留字段1',
  `reser2` int(11) DEFAULT '0' COMMENT '保留字段2'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `vaseries`
--

CREATE TABLE IF NOT EXISTS `vaseries` (
  `sn` bigint(20) unsigned NOT NULL COMMENT '唯一序列号',
  `tp` int(11) DEFAULT '1' COMMENT '序列号分类',
  `val` int(11) DEFAULT '1' COMMENT '序列号子类',
  `gt` datetime DEFAULT NULL COMMENT '序列号生成时间'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `vaserieslog`
--

CREATE TABLE IF NOT EXISTS `vaserieslog` (
  `sn` bigint(20) unsigned NOT NULL COMMENT '增值序列号',
  `tp` int(11) DEFAULT NULL COMMENT '序列号分类',
  `val` int(11) DEFAULT NULL COMMENT '序列号子类',
  `gt` datetime DEFAULT NULL COMMENT '序列号生成时间',
  `ut` datetime DEFAULT NULL COMMENT '序列号使用时间',
  `uid` int(10) unsigned DEFAULT NULL COMMENT '使用序列号的账号ID',
  `cid` int(10) unsigned DEFAULT NULL COMMENT '使用此序列号的角色ID',
  `username` varchar(64) DEFAULT NULL COMMENT '使用此序列号的角色名称'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `adminaccount`
--
ALTER TABLE `adminaccount`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `globaluser`
--
ALTER TABLE `globaluser`
  ADD PRIMARY KEY (`userid`),
  ADD UNIQUE KEY `AK_Key_account` (`account`) USING BTREE,
  ADD KEY `index_identity` (`identity`) USING BTREE;

--
-- Indexes for table `serverroute`
--
ALTER TABLE `serverroute`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `useramount`
--
ALTER TABLE `useramount`
  ADD PRIMARY KEY (`userid`);

--
-- Indexes for table `useritem`
--
ALTER TABLE `useritem`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `vaseries`
--
ALTER TABLE `vaseries`
  ADD PRIMARY KEY (`sn`);

--
-- Indexes for table `vaserieslog`
--
ALTER TABLE `vaserieslog`
  ADD PRIMARY KEY (`sn`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `adminaccount`
--
ALTER TABLE `adminaccount`
  MODIFY `id` int(10) unsigned NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `globaluser`
--
ALTER TABLE `globaluser`
  MODIFY `userid` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '用户唯一ID，自增字段';
--
-- AUTO_INCREMENT for table `serverroute`
--
ALTER TABLE `serverroute`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT '主键';
--
-- AUTO_INCREMENT for table `useramount`
--
ALTER TABLE `useramount`
  MODIFY `userid` int(10) unsigned NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `useritem`
--
ALTER TABLE `useritem`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
