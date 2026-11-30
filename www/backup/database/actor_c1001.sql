-- phpMyAdmin SQL Dump
-- version 4.4.15.10
-- https://www.phpmyadmin.net
--
-- Host: localhost
-- Generation Time: 2021-12-31 19:56:35
-- 服务器版本： 5.6.50-log
-- PHP Version: 5.6.40

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `actor_c1001`
--

DELIMITER $$
--
-- 存储过程
--
CREATE DEFINER=`root`@`localhost` PROCEDURE `addcharfriend`(in nactorid integer unsigned,in nrstype integer,in nfriendid integer unsigned,in sfriendname varchar(32),in nparam  integer unsigned)
begin
    insert into actorfriends(actorid,rstype,friendid,friendname,param) values(nactorid,nrstype,nfriendid,sfriendname,nparam);
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addcharmsg`(in nactorid integer unsigned, in nmsgtype integer,in smsg varbinary(1024))
begin
    insert into actormsg(actorid,msgtype,msg) values(nactorid,nmsgtype,smsg);
    select LAST_INSERT_ID();
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addcharmsgbyactorname`(in nsvridx integer, in sactorname varchar(32),  in nmsgtype integer,in smsg varbinary(1024))
begin
    declare actid int unsigned;
    select actorid into actid from actors where nsvridx=serverindex and actorname=sactorname;
    if (actid is not null) then
        insert into actormsg(actorid,msgtype,msg) values(actid,nmsgtype,smsg);
        select actid, LAST_INSERT_ID();
    end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addcharnewfinishrole`(in nactorid integer unsigned,in nidtime integer,in nqtime integer)
begin
   insert into repeatquest(actorid,idtime,qtime) values(nactorid,nidtime,nqtime);
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addcharnewroleitem`(in nactorid integer unsigned,
    in ntaskid integer,
    in nid integer,
    in nvalue integer)
begin
  insert into goingquest(actorid,idtask,id,value) values(nactorid,ntaskid,nid,nvalue);
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addcombatgameinfo`(in nactorid integer unsigned,
    in wtimes integer,
    in ctimes integer,
    in ntimes integer,
    in rtimes integer,
    in nrank integer,
    in naddtimes integer,
    in nshowflag integer)
begin
    insert into combatgame(actorid,winningtimes,chagangetimes,nextchagangetime,refreshtimes,awardrank,addchagneTimes,bshowflag) 
    values(nactorid,wtimes,ctimes,ntimes,rtimes,nrank,naddtimes,nshowflag);

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addcombatrecord`(in nactorid integer unsigned,
    in ntagetId integer unsigned,
    in nname varchar(32),
    in nvictory integer,
    in rtime integer,
    in nrank integer,
    in nawardtype1 integer,
    in nawardtype2 integer,
    in nawardtype3 integer,
    in nawardvalue1 integer,
    in nawardvalue2 integer,
    in nawardvalue3 integer)
begin
    insert into combatrecord(actorid,tagetId,tagetname,nvictory,ntime,nranking,nawardtype1,nawardtype2,nawardtype3,nawardvalue1,nawardvalue2,nawardvalue3) 
    values(nactorid,ntagetId,nname,nvictory,rtime,nrank,nawardtype1,nawardtype2,nawardtype3,nawardvalue1,nawardvalue2,nawardvalue3);

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addfee`(in npfid int, in nserverid int, in nactorid int, in saccount varchar(80), in sprodid varchar(48))
begin
    insert into feecallback(pfid, serverid, actorid, account, prodid) values(npfid, nserverid, nactorid, saccount, sprodid);
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addguilddepotrecord`(in gid integer unsigned,
    in ctype integer,
    in ctime integer,
    in cnum integer,
    in cotype integer,
    in conum integer,
    in aname varchar(32),
    in iname varchar(32))
begin
    insert into guildstorerecord(guildid,ntype,ntime,itemnum,cointype,coinnum,actorname,itemname) 
    values(gid,ctype,ctime,cnum,cotype,conum,aname,iname);

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addguildenvent`(in gid integer unsigned,
    in ztime integer,
    in zeventid integer,
    in zparam1 integer,
    in zparam2 integer,
    in zparam3 integer,
    in zparam4 varchar(32),
    in zparam5 varchar(32))
begin
    insert into guildevent(guildid,ntime,eventid,nparam1,nparam2,nparam3,nparam4,nparam5) 
    values(gid,ztime,zeventid,zparam1,zparam2,zparam3,zparam4,zparam5);

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addguildmember`(in ngid integer unsigned,in nactorid integer unsigned,in ntype integer,in todaygx integer,
    in nshangxtimes integer,in addtimes integer,in exploretimes integer,in exploreitemid integer,
    in chanllengetimes integer,in addchanllengetimes integer, in njointime integer)
begin
    insert into actorguild(actorid,guildid,typetk,ztodaygx,shangxtimes,naddtimes,nexploretimes,nexploreitemid,
        nchanllengetimes,naddchanllengetimes, jointime) 
    values(nactorid,ngid,ntype,todaygx,nshangxtimes,addtimes,exploretimes, exploreitemid,chanllengetimes,
        addchanllengetimes, njointime);
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addguildwar`(in ngid integer unsigned,
    in rs integer,
    in nstate integer,
    in nwarguildid integer unsigned,
    in npkcount integer,
    in ndiecount integer,
    in nnexttime integer)
begin
    insert into guildwar(guildid,relationship,state,warguildid,pkcount,diecount,nexttime) 
    values(ngid,rs,nstate,nwarguildid,npkcount,ndiecount,nnexttime);

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addguildwarhistory`(in ngid integer unsigned,in nwarguildid integer unsigned,
in npkcount integer,in ndiecount integer)
begin
  insert into guildwarhistory(guildid,warguildid,pkcount,diecount,endtime) values(ngid,nwarguildid,npkcount,ndiecount,now());
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addmail`(in nactorid integer unsigned, in nsrcid integer unsigned,in stitle varchar(200),
    in scontent varchar(600),in nitem1 integer,in nitem2 integer,in nitem3 integer,
    in nitem4 integer,in nitem5 integer, in nitem6 integer)
begin
    insert into mail(actorid,srcid,title,content,item1,item2,item3,item4,item5,item6)
        value(nactorid,nsrcid,stitle,scontent,nitem1,nitem2,nitem3,nitem4,nitem5,nitem6);
   
 end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addneedbuyitem`(in nactorid integer unsigned,
    in nmoneytype integer unsigned,
    in nmoneynum integer unsigned,
    in nitemid integer unsigned,
    in nitemcount integer,
    in napplytime integer unsigned,
    in nserverindex integer)
begin
    insert into guildevent(actorid,moneytype,moneynum,itemid,itemcount,applytime, serverindex) 
    values(nactorid,nmoneytype,nmoneynum,nitemid,nitemcount,napplytime, nserverindex);

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `addofflineguildmember`(in ngid integer unsigned,in nactorid integer unsigned,in ntype integer)
begin
declare actid int unsigned;
declare sguildname varchar(32);
select actorid into actid from actors where guildid=0 and actorid=nactorid and (status & 2)=2;
select guildname into sguildname from guildlist where guildid=ngid;
if (actid is not null) then
    update actors set guildid=ngid,guildname=sguildname where actorid=nactorid and (status & 2)=2;
     insert into actorguild(actorid,guildid,typetk) values(nactorid,ngid,ntype);
  select actors.actorid,actorname,guildexp,typetk,sex,level,job,zznext,zjnext from 
  actorguild,guildlist,actors where actorguild.guildid=ngid and actors.actorid=nactorid and actorguild.guildid=guildlist.guildid and guildlist.status>1  and actors.actorid=actorguild.actorid
  and (actors.status & 2) =2 limit 1; 
 end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `changeaccountid`(in sname varchar(80),in gid integer unsigned)
begin
    update actors set accountid=gid where accountname=sname;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `changeaccountidname`(in oldaccountid integer unsigned,
    in newaccountid integer unsigned,
    in actorid integer unsigned,
    in newaccountname varchar(80))
begin

  update actors  set `accountname` = newaccountname,`accountid` = newaccountid where `accountid`  = oldaccountid  and  `actorid`  = actorid limit 1;
  
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `changeaccountname`(IN oldname varchar(64), IN newname varchar(64))
begin

    update actors set `accountname` = newname where `accountname`  = oldname limit 1;
  
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `changetradingquota`(in nActorId integer, in nTradingQuota bigint)
BEGIN
    update actors set `tradingquota`=nTradingQuota  where `actorid`=nActorId limit 1;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanactorcustomtitle`(IN nactorid integer unsigned)
begin
    delete from actorcustomtitle where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanactornewtitle`(IN nactorid integer unsigned)
begin
    delete from actornewtitle where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanactorpets`(in nactorid bigint)
begin
   update actorpets set `actorid` = 0 where `actorid` = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanactorreviveduration`(IN nactorid integer unsigned)
begin
    delete from actorreviveduration where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanactorsoldiersoul`(in nactorid integer unsigned)
begin
    delete from actorsoldiersoul where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleancharfinishroles`(in nactorid integer unsigned)
begin
   update repeatquest set actorid=0 where `actorid`=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleancharfriends`(in nactorid integer unsigned)
begin
    update actorfriends set actorid=0 where actorid=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleancharitems`(in nactorid integer unsigned,
    in nitemtableid integer)
begin
     declare boexists integer default null;
    
 
     if nitemtableid =1 then
        update actorbagitem set `actorid` = 0 where `actorid` = nactorid;
     end if;
     if nitemtableid =2 then
         update actorequipitem set `actorid` = 0 where `actorid` = nactorid;
     
     end if;
     if nitemtableid =3 then
          update actordepotitem set `actorid` = 0 where `actorid` = nactorid;
      end if;
       if nitemtableid =5 then
          update actorpetitem set `actorid` = 0 where `actorid` = nactorid;
      end if;
      
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleancharroleitems`(in nactorid integer unsigned)
begin
    update goingquest set actorid=0 where `actorid`=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleancharskills`(in nactorid integer unsigned)
begin
   update skill set `actorid` = 0 where `actorid` = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanguildevent`(in gid integer unsigned)
begin
   delete from guildevent where guildid=gid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanjobdata`(in serveridx integer)
begin
    delete from jobcount where serverindex = serveridx;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanmail`(IN nactorid integer unsigned)
begin
    delete a from mailattach a inner join mail b on a.mailid =b.mailid and b.isdel=0 and b.actorid =nactorid;
    delete from mail where actorid = nactorid and isdel =0;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanpetskills`(in nactorid bigint)
begin
   update petskills set `actorid` = 0 where `actorid` = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanrelation`(in _actorid integer unsigned)
begin
    update actorrelation set actorid = 0
        where actorid = _actorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `cleanzydata`(in serveridx integer)
begin
    delete from zycount where serverindex=serveridx;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `clearactorrebatedata`(in actorid integer, in id integer, in timetype integer, in starttime integer, in endtime integer, in cleartime integer, in offlinetype integer, in atonce integer, in overlay integer, in ybvalue integer, in statu integer)
BEGIN
  delete from actorrebate where nClearTime=cleartime and nStartTime=starttime and nEndTime=endtime and nActorId=actorid and nId=id and nTimeType=timetype and nOfflineType=offlinetype and nAtonce=atonce and nOverlay=overlay;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `clientcreatenewcharactor`(in naccountid integer unsigned,
in saccount varchar(64),
in ip bigint unsigned,
in nactorid integer unsigned,
in sactorname varchar(32),
in nicon integer,
in nsex integer ,
in njob integer,
in nzy integer,
in nserverindex integer,
in strtoken varchar(64),
in ngid integer)
begin
 declare boexists integer default null;
 declare nowcount integer default 0;
 
 set nowcount = (select count(*) from actors where status<>0 and accountname=saccount and serverindex=nserverindex);
 
 if nowcount < 3 then
 
     insert into actors(`accountid`,`actorid`,`actorname`,`icon`,`sex`,`job`,`zy`,`updatetime`,`createtime`,`lastloginip`,`accountname`,status,serverindex,`token`,adid,oldserverindex) 
     values(naccountid,nactorid,sactorname,nicon,nsex,njob,nzy,now(),now(),ip,saccount,2,nserverindex,strtoken,ngid,nserverindex);
     insert into actorbinarydata(actorid) values(nactorid);
     insert into actorvariable(actorid) values(nactorid);

     set boexists = (select count(job)  from jobcount where `serverindex`=nserverindex and job=njob limit 1);
     if boexists = 0 then
        insert into jobcount(job,serverindex) values(njob,nserverindex);
     else
        update jobcount set usercount=usercount+1 where `serverindex`=nserverindex and job=njob;
     end if;
 
       set boexists = (select count(zy)  from zycount where `serverindex`=nserverindex and zy=nzy limit 1);
     if boexists = 0 then
        insert into zycount(zy,serverindex) values(nzy,nserverindex);
     else
        update zycount set usercount=usercount+1 where `serverindex`=nserverindex and zy=nzy;
     end if;
     
 end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `clientdeletecharactor`(in ncharid integer unsigned,
  in saccount varchar(64))
begin
  
  update actors
  set status=0
  where actorid = ncharid and accountname=saccount limit 1;
 
  
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `clientstartplay`(in nserverindex integer,
  in ncharid integer unsigned,
  in saccount varchar(64),
  in naccountid integer unsigned,
  in ip bigint unsigned)
begin
  declare boexists integer default 0;
  declare ncharstate integer default 0;

  select actorid, status into boexists, ncharstate
  from actors
  where actorid = ncharid and
    accountid = naccountid and (status & 2)=2  limit 1;
  
  
  if (boexists <> 0) then
    
    update actors
    set status = (status & 0xffffff03)
    where accountid = naccountid and
        (status & 2)=2 and
        actorid <> ncharid;
    
    update actors
    set status = (status | 4),lastloginip=ip 
    where accountid = naccountid and
        (status & 2)=2  and
        actorid = ncharid;

    select 1;
  else
    select 0;
  end if;      
 end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `createguild`(in ngid integer unsigned,
    in nactorid integer unsigned,
  in sguildname varchar(32),
  in sfoundname varchar(32),
    in nserverindex integer)
begin
    insert into guildlist(guildid,guildname,foundname,leadername,createtime,serverindex) values(ngid,sguildname,sfoundname,sfoundname,now(),nserverindex); 
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `crossserverCreate`(in naccountid integer unsigned,
in saccount varchar(64),
in ip bigint unsigned,
in nactorid integer unsigned,
in sactorname varchar(32),
in nicon integer,
in nsex integer ,
in njob integer,
in nzy integer,
in nserverindex integer,
in strtoken varchar(64),
in ngid integer)
begin
 declare boexists integer default null;
 declare nowcount integer default 0;
 
 
 insert into actors(`accountid`,`actorid`,`actorname`,`icon`,`sex`,`job`,`zy`,`updatetime`,`createtime`,`lastloginip`,`accountname`,status,serverindex,`token`,adid,oldserverindex) 
 values(naccountid,nactorid,sactorname,nicon,nsex,njob,nzy,now(),now(),ip,saccount,2,nserverindex,strtoken,ngid,nserverindex);
 insert into actorbinarydata(actorid) values(nactorid);
 insert into actorvariable(actorid) values(nactorid);

 set boexists = (select count(job)  from jobcount where `serverindex`=nserverindex and job=njob limit 1);
 if boexists = 0 then
	insert into jobcount(job,serverindex) values(njob,nserverindex);
 else
	update jobcount set usercount=usercount+1 where `serverindex`=nserverindex and job=njob;
 end if;

   set boexists = (select count(zy)  from zycount where `serverindex`=nserverindex and zy=nzy limit 1);
 if boexists = 0 then
	insert into zycount(zy,serverindex) values(nzy,nserverindex);
 else
	update zycount set usercount=usercount+1 where `serverindex`=nserverindex and zy=nzy;
 end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `dealguildapply`(in ngid integer unsigned, in nactorid integer unsigned, in ntype integer)
begin
  IF ntype = 2 THEN
    delete from guildapplylist where guildid = ngid and actorid = nactorid;
  ELSE
    insert into guildapplylist(guildid,actorid) values(ngid,nactorid); 
  END IF;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `delactorlootpet`(IN nactorid integer unsigned)
begin
  delete from actorlootpet
  where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteactordeath`(in nactorid integer unsigned)
begin
delete from actordeath where actorid = nactorid;
 end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteactordeathdrop`(in nactorid integer unsigned)
begin
delete from actordeathdrop where actorid = nactorid;
 end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteactormoney`(in _actorname varchar(20),
    in _moneytype int,
    in _moneyval int)
begin
    declare oldmoneyval int default 0;
    declare nresult int default 0;
    if _moneytype = 1 then
        select nonbindcoin into oldmoneyval from actors where actorname = _actorname limit 1;
    elseif _moneytype = 2 then
        select bindyuanbao into oldmoneyval from actors where actorname = _actorname limit 1;
    elseif _moneytype = 3 then
        select nonbindyuanbao into oldmoneyval from actors where actorname = _actorname limit 1;
    end if;
    
    if _moneyval > 0 and oldmoneyval >= _moneyval then
        if _moneytype = 1 then
            update actors set nonbindcoin = nonbindcoin - _moneyval where actorname = _actorname limit 1;
        elseif _moneytype = 2 then
            update actors set bindyuanbao = bindyuanbao - _moneyval where actorname = _actorname limit 1;    
        elseif _moneytype = 3 then
            update actors set nonbindyuanbao = nonbindyuanbao - _moneyval where actorname = _actorname limit 1;
        end if;
    else
        set nresult = 1;    
    end if;
    select nresult;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deletebrothergroup`(in ngid bigint)
begin
  delete from brothgrouplist where id=ngid;
  delete from actorbrother where id=ngid;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deletecharmsg`(IN nactorid integer unsigned, IN nmsgid bigint)
begin
     delete  from  actormsg where msgid=nmsgid and actorid=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deletecombatgame`(in nactorid integer unsigned)
begin
    delete from combatgame where actorid=nactorid;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deletecombatrecord`(in nactorid integer unsigned)
begin
    delete from combatrecord where actorid=nactorid;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteconsignmentincome`(in nactorid integer unsigned, in nserverindex integer unsigned)
begin
   
    delete  from consignmentincome  where actorid = nactorid and serverindex = nserverindex;
  
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteconsignmentitem`(in nactorid integer unsigned, in nserverindex integer unsigned)
begin
   
    delete  from consignmentitem where serverindex = nserverindex;
  
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deletefriends`(in actorid integer unsigned)
begin
delete from friends where nactorid =actorid;
 end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deletegamesetdata`(in nactorid integer unsigned)
begin
delete from gamesetdata where actorid =nactorid;
 end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteguild`(in ngid integer unsigned)
begin
update  guildlist set status=0 where guildid=ngid; 
delete from actorguild where guildid=ngid;
delete from guildstore where guildid=ngid;
delete from guildwar where  guildid=ngid;
update actors set guildid=0,guildname=NULL where guildid=ngid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteguilddepotrecord`(in ngid integer unsigned)
begin
delete from guildstorerecord where guildid=ngid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteguildskill`(in ngid integer unsigned,in nskill integer)
begin
delete from guildskill where guildid=ngid and skillid=nskill;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteguildwar`(in ngid integer unsigned)
begin
   delete from guildwar where guildid=ngid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteitembyguid`(in nitemtableid int,
    in nItemGuid bigint)
begin
  if nitemtableid =1 then
      delete from actorbagitem where itemguid = nItemGuid limit 1;
    elseif nitemtableid =2 then
        delete from actorequipitem  where itemguid = nItemGuid limit 1;
    elseif nitemtableid =3 then
        delete from actordepotitem  where itemguid = nItemGuid limit 1;
    elseif nitemtableid =5 then
        delete from actorpetitem where itemguid = nItemGuid limit 1;
    end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `deleteuseritem`(in nid bigint)
begin
    delete from useritem where id=nid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `delguildmember`(in nactorid integer unsigned)
begin
update actorguild set guildid=0 where actorid=nactorid;
update actors set guildid=0,guildname=NULL where actorid=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `getactorlastloginserverid`(in nactorid integer unsigned, in naccountid integer unsigned, in nserverid integer)
begin
    select lastloginserverid from actors where accountid=naccountid and serverindex=nserverid and actorid=nactorid limit 1;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `getcharactoridbyname`(IN sname varchar(32), in nserverindex integer)
begin
    select actorid from actors where actorname=sname and serverindex=nserverindex;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `getlessjob`(IN nserverindex integer)
begin
    select job from jobcount  where serverindex=nserverindex order by usercount asc limit 1;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `getuseritem`(in naccountid integer unsigned,in nactorid integer unsigned,in nid bigint,in nserverindex integer)
begin
    declare nitemid int default null;
    declare nbind int default 0;
    declare nquality int default 0;
    declare nstrong int default 0;
    declare ncount int default 0;
    declare smemo varchar(32) default '';
    declare nsmith1 int default 0;
    declare nsmith2 int default 0;
    declare nsmith3 int default 0;
    declare nsmith4 int default 0;
    declare nsmith5 int default 0;
    declare ninitsmith int default 0;
    select itemid,bind,strong,quality,itemcount,smith1,smith2,smith3,smith4,smith5,initsmith,memo into nitemid,nbind,nstrong,nquality,ncount,nsmith1,nsmith2,nsmith3,nsmith4,nsmith5,ninitsmith,smemo from useritem where id=nid and ((accountid=0 and actorid=nactorid) or (accountid=naccountid)) and (serverindex=0 or serverindex=nserverindex);
    if nitemid is null then
        select 0,0,0,0,0,0,0,0,0,0,0,null;
    else
        select nitemid,nbind,nstrong,nquality,ncount,nsmith1,nsmith2,nsmith3,nsmith4,nsmith5,ninitsmith,smemo;
    end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `getvalidactoridbyname`(_actorname varchar(30),_serveridx int)
begin   

select actorid from actors where actorname = _actorname and serverindex = _serveridx and (status & 2) = 2; 

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `initdb`(in nserverindex integer)
begin
    declare total integer default 0;
    set total = (select usercount from jobcount where job=2 and serverindex=nserverindex);
    if total is null then
      insert into jobcount(usercount,job,serverindex) values(0,2,nserverindex);
    end if;
    set total = (select usercount from jobcount where job=4 and serverindex=nserverindex);
    if total is null then
      insert into jobcount(usercount,job,serverindex) values(0,4,nserverindex);
    end if;
    set total = (select usercount from jobcount where job=7 and serverindex=nserverindex);
    if total is null then
      insert into jobcount(usercount,job,serverindex) values(0,7,nserverindex);
    end if;
    set total = (select usercount from jobcount where job=8 and serverindex=nserverindex);
    if total is null then
      insert into jobcount(usercount,job,serverindex) values(0,8,nserverindex);
    end if;
    set total = (select usercount from zycount where zy=1 and serverindex=nserverindex);
    if total is null then
      insert into zycount(usercount,zy,serverindex) values(0,1,nserverindex);
    end if;   
    set total = (select usercount from zycount where zy=2 and serverindex=nserverindex);
    if total is null then
      insert into zycount(usercount,zy,serverindex) values(0,2,nserverindex);
    end if;   
    set total = (select usercount from zycount where zy=3 and serverindex=nserverindex);
    if total is null then
      insert into zycount(usercount,zy,serverindex) values(0,3,nserverindex);
    end if;   
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `initguildskill`(in ngid integer unsigned, in nskillid integer,in nskilllevel integer)
begin
    insert into guildskill(guildid,skillid,skilllevel) 
    values(ngid,nskillid,nskilllevel);
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactivitydata`()
BEGIN
	select nId,nActivityType,nTimeType,nStartTime,nEndTime from activitydata;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorachieve`(in nactorid integer unsigned)
begin
    select actorid, achievetype,nValue from actorachieve where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactoractivity`(IN `nactorid` bigint)
BEGIN
	select nId,nActivityType,nExpiredTime from actoractivity WHERE `actorid` = nactorid;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorCustomInfo`(in nactorid integer unsigned)
begin
    select actorid, actorproperty from actorCustomProperty where actorid = nactorid; 
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorcustomtitle`(IN nactorid integer unsigned)
begin
  select idmakelong,remaintime from actorcustomtitle 
  where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactordeath`(in nactorid integer unsigned)
begin
  select actorid, killerid, deathtime, killername,killsceneid,type,killposx, killposy value from actordeath 
   where actorid = nactorid 
   order by deathtime asc;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactordeathdrop`(in nactorid integer unsigned)
begin
   select actorid, killerid, deathtime, dropid,dropcount value from actordeathdrop 
   where actorid = nactorid 
   order by deathtime asc;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorghost`(in nactorid integer unsigned)
begin
    select id, lv,bless from actorghost where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorguildbuilding`(in nactorid integer unsigned)
begin
  select ztodaygx,shangxtimes,naddtimes,nexploretimes,nexploreitemid,nchanllengetimes,naddchanllengetimes from 
  actorguild where actorid=nactorid; 
 end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorhallow`(in nactorid integer unsigned)
begin
    select actorid, HallowsLorder1, HallowsLorder2, HallowsLorder3, HallowsLorder4, 
								HallowsStar1, HallowsStar2, HallowsStar3, HallowsStar4, 
								HallowsLv1, HallowsLv2, HallowsLv3, HallowsLv4, 
								bestAttr1, bestAttr2, bestAttr3, bestAttr4, 
								refining1, refining2, refining3, refining4 from actorhallows where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorlistbyaccountid`(in naccountid integer unsigned,in nserverindex integer)
begin
select `actorid`,`actorname`,`icon`,`sex`,`level`,`circle`,`job`,`accountid`,`status`,`zy`,`guildname` from actors where accountid=naccountid and serverindex=nserverindex and (status & 2)=2 order by `updatetime` desc;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorlootpet`(IN nactorid integer unsigned)
begin
  select type,id,continueTime from actorlootpet 
  where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactornewtitle`(IN nactorid integer unsigned)
begin
  select idmakelong,remaintime from actornewtitle 
  where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactornextdayrebatedata`(in actorid integer, in atonce integer)
BEGIN
  select nActorId,nId,nTimeType,nStartTime,nEndTime,nClearTime,nOfflineType,nAtonce,nOverlay,nYBValue,nStatus from actorrebate 
  where nActorId = actorid and nAtonce = atonce;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorpets`(in nactorid bigint)
begin
    select exp,hp, mp,name,circle,level,ids,modelid,weaponappear,score,vocation,sex,swingappear,reserver1, reserver2,stage,bodyforce,bless from actorpets  where `actorid` = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorrebatedata`(in actorid integer)
BEGIN
  select nActorId,nId,nTimeType,nStartTime,nEndTime,nClearTime,nOfflineType,nAtonce,nOverlay,nYBValue,nStatus from actorrebate 
  where nActorId = actorid;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorreviveduration`(IN nactorid integer unsigned)
begin
  select idmakelong,remaintime from actorreviveduration
  where actorid = nactorid
  order by remaintime asc;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorsoldiersoul`(in nactorid integer unsigned)
begin
    select soldiersoulindex,isAttach,skillLevel,starProgress from actorsoldiersoul where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadactorsoldiersoulattah`(in nactorid integer unsigned)
begin
    select soldiersoulindex from actorsoldiersoul where actorid = nactorid and isAttach=1;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadbattlepowerrank`(in nlev integer,in nserverindex integer)
begin
    select actorid,actorname,job,level,zy,battlepower,sex,icon, guildid, circle, nResInt_135, n_68, n_70 from actors where battlepower>0 and level>=nlev and (status & 2)=2 and serverindex=nserverindex order by battlepower desc limit 1000;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadbossdata`()
BEGIN
	select bossid,referTime,leftCount,bosslv from bossmgr;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcharbasicdata`(in nactorid integer unsigned)
begin
    select posx,posy,sex,job,level,icon,exp,actorname,fbhandle,sceneid, pkvalue,baggridcount,zhanhunvalue, bindyuanbao,nonbindyuanbao,nonbindcoin,b.quest,hp,mp,energy,guildid,teamid,socialmask,guildexp,createtime,lastloginip,lastlogouttime,deport2expiredtime,deport3expiredtime,deport4expiredtime,accountname,enterfbsceneid,enterfbpos,dirrelated,mountexp,accountid,b.achieveeventdata,b.achievefinishstate,csrevivepoint,fbrevivepoint,cityrevivepoint,achievepoint,b.titles,a.curtitleid,a.viplevel,a.vipdurtime,a.exptoday,a.zhanhunvaluetoday,a.almirahlv,a.fashionbattle,a.ybplant3,a.consumeyb,a.zycontrtoday,a.drawybcount,a.activity, a.lastloginserverid, a.stallgridcount,a.honourval,a.honourlv,a.honourbuffdl,a.circle,a.circlesoul,a.nmood,a.bindcoin,a.nanger,a.nidentifytimes,a.checkins,a.exploit,a.n_68,a.nResInt_135,a.n_70,a.nResInt_42,a.storepoint,a.rideexpiredtime,a.workday,a.work1day,a.work2day,a.work3day,a.swinglevel,a.n_93,a.nswingid,a.logindays,a.depotlockpwd,a.signin,a.salary,a.depotyb,a.depotcoin,a.magicpower,a.magicbattle,a.zhanxunpoint,a.vipgrade,a.vippoint,a.bagtime, a.bekillcount,a.killmonstercount,a.militaryscore,a.totalonlinesecond,a.medalexp,a.todayexploit,a.winglevel,a.pdlevel,a.pdtype, a.killscore, a.todaykillscore,deportgridcount,a.boratFlyShoes,a.recyclepoints,a.jmhjy,b.quest,a.shutUptime,a.oldserverindex,a.tradingquota from actors as a left outer join actorbinarydata as b on a.actorid=b.actorid  where a.actorid=nactorid and (a.status & 2)=2 ;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcharfinishroles`(IN nactorid INTEGER unsigned)
begin
   select idtime,qtime from repeatquest  where `actorid`=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcharfriends`(in nactorid integer unsigned)
begin
    select rstype,friendid,friendname,param from actorfriends where actorid=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcharitems`(in nactorid integer unsigned,
    in nitemtableid integer)
begin
     declare boexists integer default null;
    
 
     if nitemtableid =1 then
         select itemguid,itemidquastrong,itemduration,itemcountflag,iteminlayhole,itemtime,itemreservs,itemsmith1,itemsmith2,itemsmith3,itemsmith4,itemsmith5,itemreservs2,initsmith,bestAttr,refining,sourcename from actorbagitem  where `actorid` = nactorid;
     end if;
     if nitemtableid =2 then
         select itemguid,itemidquastrong,itemduration,itemcountflag,iteminlayhole,itemtime,itemreservs,itemsmith1,itemsmith2,itemsmith3,itemsmith4,itemsmith5,itemreservs2,initsmith,bestAttr,refining,sourcename from actorequipitem  where `actorid` = nactorid;
     end if;
     if nitemtableid =3 then
          select itemguid,itemidquastrong,itemduration,itemcountflag,iteminlayhole,itemtime,itemreservs,itemsmith1,itemsmith2,itemsmith3,itemsmith4,itemsmith5,itemreservs2,initsmith,bestAttr,refining,sourcename  from actordepotitem  where `actorid` = nactorid;
     end if;

     if nitemtableid =5 then
          select itemguid,itemidquastrong,itemduration,itemcountflag,iteminlayhole,itemtime,itemreservs,itemsmith1,itemsmith2,itemsmith3,itemsmith4,itemsmith5,itemreservs2,initsmith,bestAttr,refining,sourcename from actorpetitem where `actorid` = nactorid;
     end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcharmsglist`(in nactorid integer unsigned,in nmsgid bigint)
begin
    if nmsgid = 0 then
        select msgid,msgtype,msg from actormsg where actorid=nactorid;
    else
        select msgid,msgtype,msg from actormsg where actorid=nactorid and msgid=nmsgid;
    end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcharofflinedata`(in nactorid integer unsigned)
begin
    set @ActorProperty =( select actorproperty from actorofflinedata where actorid = nactorid);
    select a.actorname,a.sex,a.level,a.job,a.circle,g.guildname,@ActorProperty from actors as a left join guildlist as g on a.guildid = g.guildid where a.`actorid`= nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcharroleitems`(in nactorid integer unsigned)
begin
   select idtask,type,value,state,complete,usefstimes,nStartId from goingquest where `actorid`=nactorid ;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcharskills`(in nactorid integer unsigned)
begin
    select skillidlvmj,cdtime,reserve,mjexpiretime,miji  from skill  where `actorid` = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcirclecount`()
begin
    select count(1),circle from actors GROUP BY circle ORDER BY circle DESC;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcombatgameinfo`(IN nactorid integer unsigned)
begin
    select winningtimes,chagangetimes,nextchagangetime,refreshtimes,awardrank,addchagneTimes,bshowflag from combatgame where actorid=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadcombatrecord`(IN nactorid integer unsigned)
begin
    select tagetId,tagetname,nvictory,ntime,nranking,nawardtype1,nawardtype2,nawardtype3,nawardvalue1,nawardvalue2,nawardvalue3 from combatrecord where actorid=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadconsignmentincome`(in nseverindex integer unsigned)
begin
   
   select actorid,income  from consignmentincome where serverindex = nseverindex;
  
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadconsignmentitem`(in nseverindex integer unsigned)
begin
select itemguid,itemidquastrong,itemduration,itemcountflag,iteminlayhole,itemtime,itemreservs,itemsmith1,itemsmith2,itemsmith3,itemsmith4,itemsmith5,itemreservs2,initsmith,bestAttr,actorid,selltime,price,state,sourcename,autoid from consignmentitem where serverindex = nseverindex;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadfee_actor`(in nsid int, in naid int, in saccount varchar(80))
begin
		update feecallback set flag = 3 where flag = 2 and (actorid = naid OR (actorid = 0 and account = saccount));
    select id,pfid,actorid,account,prodid,num,token from feecallback where flag = 3 and (actorid = naid OR (actorid = 0 and account = saccount));
		update feecallback set flag = 4,actorid = naid where flag = 3 and (actorid = naid OR (actorid = 0 and account = saccount));
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadfee_notice`(in nsid int)
begin
	update feecallback set flag = 1 where flag = 0;
    select actorid,account from feecallback where flag = 1;
	update feecallback set flag = 2 where flag = 1;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadfilternames`()
begin
  select namestr from filternames;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadfriendcharmsg`(in nactorid integer unsigned)
begin
select tagetid,actorname,friendchatmsg.ntime,friendchatmsg.chatmsg,actors.sex,actors.level,actors.icon from 
  friendchatmsg,actors where friendchatmsg.nactorid=nactorid and actors.actorid=friendchatmsg.tagetid; 
 end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadfriendsdata`(in actorid integer unsigned)
begin
	select friendid,friends.ntype,actorname,actors.sex,actors.level,actors.job,actors.icon,actors.guildname,nintimacy,warteamid,dotime,color,actors.circle,actors.vipgrade from friends,actors where friends.nactorid=actorid and actors.actorid=friends.friendid order by dotime asc;  
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadgameothersetsdata`(IN nactorid INTEGER unsigned)
begin
   select kb from actorgameotherSets  where `actorid`=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadgamesetdata`(in nactorid integer unsigned)
begin
    select gamedata1,gamedata2,gamedata3,gamedata4,gamedata5,gamedata6,gamedata7,gamedata8,gamedata9,gamedata10,gamedata11,gamedata12,gamedata13,gamedata14,gamedata15,gamedata16 from gamesetdata where actorid=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadguildapplylists`(in ngid integer unsigned)
begin
	select actors.actorid,actors.actorname,actors.sex,actors.level,actors.circle,actors.job,actors.vipgrade from guildapplylist,actors where guildapplylist.guildid=ngid and guildapplylist.actorid=actors.actorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadguildbasicdata`(in nserverindex integer)
begin 
   select guildid,level,guildname,leadername,inmemo,outmemo,guildcoin,nbidcoin,unix_timestamp(createtime),nmask,halllevel,exerciseroomlv,assemblyhalllv,autojoinlevel,actorId, certification
   from guildlist where status=1 and serverindex=nserverindex;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadguilddepotrecord`(IN gid bigint)
begin
    select ntype,ntime,actorname,itemname,itemnum,cointype,coinnum from guildstorerecord where guildid=gid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadguildevent`(IN gid bigint)
begin
    select ntime,eventid,nparam1,nparam2,nparam3,nparam4,nparam5 from guildevent where guildid=gid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadguildmemberbasic`(in nactorid integer unsigned)
begin
  select guildid,gx,typetk,zjnext,zznext from actorguild where actorid=nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadguildmembers`(in ngid integer unsigned)
begin
	select actors.actorid,actors.actorname,guildexp,typetk,actors.sex,actors.level,actors.job,zznext,zjnext,zscore,lastlogouttime,zguildgx,actors.icon,actors.battlepower,zpostype ,nmodel,actors.nswingid,actors.vipgrade,jointime,actors.circle from actorguild,guildlist,actors where actorguild.guildid=ngid and actorguild.guildid=guildlist.guildid and guildlist.status=1  and actors.actorid=actorguild.actorid order by typetk>>16 desc; 
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadguildskill`(in ngid integer unsigned)
begin
select skillid,skilllevel from guildskill where guildid=ngid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadguildstoredata`(in nguildid integer unsigned)
begin
    select itemguid,itemidquastrong,itemduration,itemcountflag,iteminlayhole,itemtime,itemreservs,itemsmith1,itemsmith2,
        itemsmith3,itemreservs2,initsmith,actorid,ntype,nmoney,exchangeactorid,exchangeactorname,exchangetime
        from guildstore  
        where guildid = nguildid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadguildwar`(in ngid integer unsigned)
begin
  select relationship,state,warguildid,pkcount,diecount,nexttime from 
  guildwar where guildid=ngid; 
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadguildwarhistory`(in ngid integer unsigned)
begin
  select warguildid,guildname,pkcount,diecount,endtime from 
  guildwarhistory,guildlist where guildwarhistory.guildid=ngid 
  and guildlist.guildid = guildwarhistory.warguildid order by endtime desc limit 100; 
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadherocharofflinedata`(in nactorid integer unsigned,
    in nheroid integer unsigned)
begin
    select circle,level,vocation,sex,score from actorpets where `actorid`=nactorid and ((`ids`&16711680)>>16)=nheroid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadheroofflineequips`(in nactorid integer unsigned,
    in nheroid integer unsigned)
begin
    select itemguid,itemidquastrong,itemduration,itemcountflag,iteminlayhole,itemtime,itemreservs,itemsmith1,itemsmith2,itemsmith3,itemreservs2,initsmith  from actorpetitem where `actorid` = nactorid and ( (`itemreservs2`&65280)>>8)=nheroid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadjobdata`()
begin
    select * from jobcount  order by serverindex;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadmail`(IN nactorid integer unsigned)
begin
SELECT a.mailid,a.srcid,a.title,a.content,a.createdt,a.state,
b.type,b.itemguid, b.itemidquastrong, b.itemduration, b.itemcountflag,b.iteminlayhole, b.itemtime, b.itemreservs, b.itemsmith1,b.itemsmith2,b.itemsmith3,b.itemsmith4,b.itemsmith5,b.itemreservs2,b.initsmith 
FROM mail as a left join mailattach as b on a.actorid=b.actorid and a.mailid=b.mailid where a.actorid=nactorid  and a.isdel=0 and (a.createdt >= (unix_timestamp(now()) - 30*24*3600)) order by a.createdt, a.mailid;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadmainquest`(in nactorid integer unsigned)
begin
   select quest from actors where `actorid`=nactorid and (status & 2)=2  limit 1;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadnewhundredbattle`(in nbattleLimit integer,in nserverindex integer)
begin
    select actorid,actorname,battlepower from actors where battlepower>nbattleLimit and (status & 2)=2 and serverindex=nserverindex order by battlepower desc limit 1000;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadpetskills`(in nactorid bigint)
begin
    select petid,skillid,skilllevel,reserver,skillexp from petskills  where `actorid` = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadralmirah`(in nactorid integer unsigned)
begin

    select nId,nlv,ntakeon from actoralmirahitem
        where actorid = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadrank`(in nrank integer, in nserveridx integer)
begin
	select toprank.`actorid`,toprank.`rankid`,toprank.`rank`,toprank.`val`,toprank.`val2`, actors.`actorname` ,actors.job, actors.sex,actors.vipgrade,toprank.desc1,actors.viplevel from toprank inner join actors on toprank.actorid = actors.actorid where toprank.`rank` <= nrank and toprank.`serverindex` = nserveridx  group by rankid, rank asc;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadrelation`(in _actorid integer unsigned)
begin
    select a.relationtype,a.relationid,b.actorname,a.param from
        actorrelation as a,
        actors as b
        where a.actorid = _actorid
        and a.relationid = b.actorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadservermail`(IN nmaxservermailid integer)
begin
SELECT servermailid,actorid,title,content,minviplevel,maxviplevel,
        minlevel,maxlevel,minregistertime,maxregistertime,minlogintime,maxlogintime,
        online,sex,way from servermail where servermailid > nmaxservermailid and complete =0;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadservermailattach`(IN nmaxservermailid integer)
begin
SELECT b.servermailid,b.type,b.id,b.quality,b.count,b.bind,b.star,b.starlost,
        b.inscriptlevel,b.inscriptexp,b.luck,b.smith1,b.smith2,b.smith3,b.smith4,b.smith5,
        b.identifyslotnum,b.identifynum from servermail as a,servermailattach as b where a.servermailid = b.servermailid and 
        a.servermailid > nmaxservermailid and a.complete =0;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadstaticcount`(in nactorid integer unsigned)
begin
    select id, nstatictype,nvalue from actorstaticcount where id = nactorid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadstrengthen`(in nactorid integer unsigned)
BEGIN
	select ntype,npos,nlv from actorstrengthen where actorid = nactorid;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loaduseritem`(in naccountid integer unsigned,in nactorid integer unsigned,in nserverindex integer)
begin
   select id,itemid,bind,strong,quality,itemcount,smith1,smith2,smith3,smith4,smith5,initsmith,reser1,reser2 from useritem where ((accountid=0 and actorid=nactorid) or (accountid=naccountid)) and (serverindex=0 or serverindex=nserverindex);
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadwholeactivitydata`(in nserverindex integer,in ndays integer,in nvalue integer)
begin
    if ndays = 1 then
        select actorid,job,sex from actors where serverindex = nserverindex and (actors.status & 2) =2 and (level>=nvalue or circle > 0);
    end if;

    if ndays = 2 then
        select actorid,job,sex from actors where serverindex = nserverindex and (actors.status & 2) =2 and viplevel > 0 and (vipgrade & 0xffff0000) = 0 and (vipgrade & 0xffff ) >= nvalue;
    end if;


    if ndays = 3 then
        select actorid,job,sex from actors where serverindex = nserverindex and (actors.status & 2) =2 and battlepower>=nvalue;
    end if;

    if ndays = 4 then
        select actorid,job,sex from actors where serverindex = nserverindex and (actors.status & 2) =2 and n_70>=nvalue;
    end if;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `loadzydata`()
begin
    select * from zycount  order by serverindex;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `php_actor_state`(IN nactorid integer unsigned,IN nstate integer unsigned)
begin
   
   update actors set `status` = nstate where `actorid` = nactorid limit 1;
  
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `queryzylist`(in nserverindex integer)
begin
 declare total integer default 0;
   declare zy1 integer default 0;
   declare zy2 integer default 0;
   declare zy3 integer default 0;
   set total = (select sum(usercount) from zycount where serverindex=nserverindex);
   set zy1 = (select usercount from zycount where serverindex=nserverindex and zy=1);
   set zy2 = (select usercount from zycount where serverindex=nserverindex and zy=2);
   set zy3 = (select usercount from zycount where serverindex=nserverindex and zy=3);
   
   if total = 0 then
        select 1,1,1;
   else
    if zy1/total < 0.35 then
        set zy1 = 1;
     else
        set zy1 = 0;
    end if;
    if zy2/total < 0.35 then
        set zy2 = 1;
    else
        set zy2 = 0;        
    end if;
    if zy3/total < 0.35 then
        set zy3 = 1;
    else
        set zy3 = 0;
    end if;
        select zy1,zy2,zy3;
   end if;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `rankingchallenge`(in serveridx integer,
    in count integer)
begin
    set @sqlstr = concat('select actorid, actorname, sex, job, ltvicweek from actors where serverindex=',serveridx,' and ltvicweek > 0 order by ltvicweek desc limit ', count);
    prepare stmt from @sqlstr;
    execute stmt;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `rankingcoin`(in serveridx integer,
    in count integer)
begin
    set @sqlstr = concat('select actorid, actorname, sex, job, level, (bindcoin+nonbindcoin) as coin, zy from actors where serverindex=',serveridx,' and (bindcoin+nonbindcoin) > 0 order by coin desc, exp desc limit ', count);
    prepare stmt from @sqlstr;
    execute stmt;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `rankingfamecontribute`(in serveridx integer, 
    in count integer)
begin
     set @sqlstr = concat('select actorid, actorname, sex, job, zycont from actors where serverindex=',serveridx,' and zycont > 0 order by zycont desc limit ', count);
   prepare stmt from @sqlstr;
   execute stmt;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `rankingguildexp`(in serveridx integer)
begin
   select actorname, sex, job, guildexp from actors where serverindex=serveridx order by guildexp desc limit 100;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `rankingguildlevel`(in serveridx integer)
begin
   select guildname, zytype, level, foundname from guildlist where serverindex=serveridx order by level desc limit 100;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `rankingguildwar`(in serveridx integer)
begin
    select  A.guildname, A.foundname, A.zytype, sum(B.pkcount) as total_pk  from   guildwar   as   B inner join  guildlist   as   A  on   A.guildid=B.guildid  where A.serverindex = serveridx  group by B.guildid order   by   total_pk desc limit 100;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `rankinglevel`(in serveridx integer,
    in count integer)
begin
    set @sqlstr = concat('select actorid, actorname, sex, job, level, zy from actors where serverindex=',serveridx,' order by level desc, exp desc limit ', count);
    prepare stmt from @sqlstr;
    execute stmt;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `rankingzhanhunvalue`(in serveridx integer,
    in count integer)
begin
    set @sqlstr = concat('select actorid, actorname, sex, job, zhanhunvalue, zy from actors where serverindex=',serveridx,' and zhanhunvalue > 0 order by zhanhunvalue desc limit ', count);
    prepare stmt from @sqlstr;
    execute stmt;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `saveactorrebatedata`(in actorid integer, in id integer, in timetype integer, in starttime integer, in endtime integer, in cleartime integer, in offlinetype integer, in atonce integer, in overlay integer, in ybvalue integer, in statu integer)
BEGIN
  declare nCount integer default 0;
  set nCount = (select count(*) from actorrebate where nStartTime=starttime and nEndTime=endtime and nActorId=actorid and nId=id and nTimeType=timetype and nOfflineType=offlinetype and nAtonce=atonce and nOverlay=overlay);
  if nCount = 0 then
      insert into actorrebate(nActorId,nId,nTimeType,nStartTime,nEndTime,nClearTime,nOfflineType,nAtonce,nOverlay,nYBValue,nStatus) values(actorid,id,timetype,starttime,endtime,cleartime,offlinetype,atonce,overlay,ybvalue,statu);
    else
      update actorrebate set `nYBValue`=ybvalue, `nStatus`=statu, `nClearTime`=cleartime where nStartTime=starttime and nEndTime=endtime and nActorId=actorid and nId=id and nTimeType=timetype and nOfflineType=offlinetype and nAtonce=atonce and nOverlay=overlay;
    end if;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `savegamesetdata`(in nactorid integer unsigned,
    in ngamedata1 integer,
    in ngamedata2 integer,
    in ngamedata3 integer,
    in ngamedata4 integer,
    in ngamedata5 integer,
    in ngamedata6 integer,
    in ngamedata7 integer,
    in ngamedata8 integer,
    in ngamedata9 integer,
    in ngamedata10 integer,
    in ngamedata11 integer,
    in ngamedata12 integer,
    in ngamedata13 integer,
    in ngamedata14 integer,
    in ngamedata15 integer,
    in ngamedata16 integer)
begin
    insert into gamesetdata(actorid,gamedata1,gamedata2,gamedata3,gamedata4,gamedata5,gamedata6,gamedata7,gamedata8,gamedata9,gamedata10,gamedata11,gamedata12,gamedata13,gamedata14,gamedata15,gamedata16) 
    values(nactorid,ngamedata1,ngamedata2,ngamedata3,ngamedata4,ngamedata5,ngamedata6,ngamedata7,ngamedata8,ngamedata9,ngamedata10,ngamedata11,ngamedata12,ngamedata13,ngamedata14,ngamedata15,ngamedata16);

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `saverank`(in _serveridx integer)
begin
    delete from toprank where serverindex=_serveridx;
		
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 0, (@i:=@i+1) as i, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 30;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 1, (@i:=@i+1) as i, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 1 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 30;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 2, (@i:=@i+1) as i, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 2 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 30;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 3, (@i:=@i+1) as i, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 3 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 30;
    
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 4, 0, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 1 and u.sex = 0 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 4, 1, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 1 and u.sex = 1 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 4, 2, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 2 and u.sex = 0 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 4, 3, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 2 and u.sex = 1 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 4, 4, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 3 and u.sex = 0 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 4, 5, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 3 and u.sex = 1 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    
    insert into toprank(actorid, rankid, rank, serverindex, val, desc1, desc2) select u.actorid, 5, (@i:=@i+1) as i, u.serverindex,u.maxattack ,(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where u.serverindex = _serveridx and u.job = 1 and (u.status & 2) = 2 and u.level >=30 order BY u.maxattack desc, u.actorid desc limit 30;
	insert into toprank(actorid, rankid, rank, serverindex, val, desc1, desc2) select u.actorid, 6, (@i:=@i+1) as i, u.serverindex,u.maxattack,(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where u.serverindex = _serveridx and u.job = 2 and (u.status & 2) = 2 and u.level >=30 order BY u.maxattack desc, u.actorid desc limit 30;
	insert into toprank(actorid, rankid, rank, serverindex, val, desc1, desc2) select u.actorid, 7, (@i:=@i+1) as i, u.serverindex,u.maxattack, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where u.serverindex = _serveridx and u.job = 3 and (u.status & 2) = 2 and u.level >=30 order BY u.maxattack desc,u.actorid desc limit 30;
	
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 8, (@i:=@i+1) as i, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 30;
	
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 9, 0, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 1 and u.sex = 0 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 9, 1, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 1 and u.sex = 1 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 9, 2, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 2 and u.sex = 0 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 9, 3, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 2 and u.sex = 1 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 9, 4, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 3 and u.sex = 0 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) select u.actorid, 9, 5, u.serverindex, u.level, u.circle, (select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) from actors as u, (select @i:=0) as it where  u.job = 3 and u.sex = 1 and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `saverankCS`(in _serveridx integer, szNowTime varchar(100))
begin

	set @someDays = -3; 	# 三天
	set @someHours = -24;  	# 48小时

	set @inputTime = STR_TO_DATE(szNowTime, '%Y-%m-%d %H:%i:%s'); 
	
	delete from toprank where serverindex=_serveridx;
	
	/*0 等级排行榜 */
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select 
		u.actorid, 
		0, 
		(@i:=@i+1) as i, 
		u.serverindex, 
		u.level, 
		u.circle, 
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1),
		concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and  u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 30;
	
	/*1 战士等级排行榜（职业1） */
	insert into toprank(actorid, rankid, rank, serverindex, val, val2,  desc1, desc2) 
		select 
		u.actorid, 
		1, 
		(@i:=@i+1) as i, 
		u.serverindex,
		u.level, u.circle, 
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where  u.job = 1 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 30;
		
	/*2 法师等级排行榜（职业2） */
	insert into toprank(actorid, rankid, rank, serverindex, val, val2,  desc1, desc2) 
		select 
		u.actorid,
		2, 
		(@i:=@i+1) as i,
		u.serverindex, 
		u.level, u.circle, 
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype)
		from actors as u, (select @i:=0) as it where  u.job = 2 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 30;
		

	/*3 道士等级排行榜（职业3）*/
	insert into toprank(actorid, rankid, rank, serverindex, val, val2,  desc1, desc2) 
		select
		u.actorid, 
		3,
		(@i:=@i+1) as i, 
		u.serverindex, 
		u.level, 
		u.circle,
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype)
		from actors as u, (select @i:=0) as it where  u.job = 3 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR)  and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 30;
		
	/*4 膜拜排行*/ 
	insert into toprank(actorid, rankid, rank, serverindex, val, val2,  desc1, desc2) 
		select 
		u.actorid, 
		4, 
		0, 
		u.serverindex, 
		u.level, 
		u.circle,  
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where  u.job = 1 and u.sex = 0 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;

	insert into toprank(actorid, rankid, rank, serverindex, val, val2,  desc1, desc2) 
		select 
		u.actorid,
		4, 
		1, 
		u.serverindex, 
		u.level, 
		u.circle,  
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype)
		from actors as u, (select @i:=0) as it where  u.job = 1 and u.sex = 1 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
		
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select
		u.actorid, 
		4, 
		2, 
		u.serverindex,
		u.level,
		u.circle, 
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype)
		from actors as u, (select @i:=0) as it where  u.job = 2 and u.sex = 0 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
   
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select
		u.actorid, 
		4, 
		3, 
		u.serverindex, 
		u.level, u.circle,  
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where  u.job = 2 and u.sex = 1 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
   
	 
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select 
		u.actorid, 
		4, 
		4, 
		u.serverindex,
		u.level, 
		u.circle,  
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where  u.job = 3 and u.sex = 0 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select
		u.actorid, 
		4, 
		5, 
		u.serverindex,
		u.level,
		u.circle, 
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1),
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where  u.job = 3 and u.sex = 1 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    
    
	/*5 物攻*/ 
	insert into toprank(actorid, rankid, rank, serverindex, val, desc1, desc2) 
		select 
		u.actorid, 
		5, 
		(@i:=@i+1) as i,
		u.serverindex,
		u.maxattack , 
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and u.job = 1 and (u.status & 2) = 2 and u.level >=30 order BY u.maxattack desc, u.actorid desc limit 30;
	
	/*6 法功*/ 
	insert into toprank(actorid, rankid, rank, serverindex, val, desc1, desc2) 
		select 
		u.actorid, 
		6, 
		(@i:=@i+1) as i,
		u.serverindex,
		u.maxattack, 
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype)
		from actors as u, (select @i:=0) as it where u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and  u.serverindex = _serveridx and u.job = 2 and (u.status & 2) = 2 and u.level >=30 order BY u.maxattack desc, u.actorid desc limit 30;
	
	/*7 道攻*/ 
	insert into toprank(actorid, rankid, rank, serverindex, val, desc1, desc2) 
		select 
		u.actorid, 
		7, 
		(@i:=@i+1) as i, 
		u.serverindex,
		u.maxattack,  
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype)
		from actors as u, (select @i:=0) as it where u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and  u.serverindex = _serveridx and u.job = 3 and (u.status & 2) = 2 and u.level >=30 order BY u.maxattack desc,u.actorid desc limit 30;
	
	/*8 跨服排行*/ 
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select 
		u.actorid,
		8, 
		(@i:=@i+1) as i, 
		u.serverindex,
		u.level,
		u.circle, 
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1),
		concat(u.circle,',',u.level,',',u.job,',',u.battlepower,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 30;
	
	
	/*9 跨服膜拜排行*/ 
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select
		u.actorid, 
		9, 
		0, 
		u.serverindex, 
		u.level, 
		u.circle, 
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype)
		from actors as u, (select @i:=0) as it where  u.job = 1 and u.sex = 0 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and  u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select 
		u.actorid, 
		9, 
		1,
		 u.serverindex, 
		 u.level, 
		 u.circle,  
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1),
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where  u.job = 1 and u.sex = 1 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
     
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select 
		u.actorid, 
		9, 
		2,
		u.serverindex,
		u.level, 
		u.circle,  
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where  u.job = 2 and u.sex = 0 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select
		u.actorid, 
		9, 
		3, 
		u.serverindex, 
		u.level, 
		u.circle, 
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1),
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype)
		from actors as u, (select @i:=0) as it where  u.job = 2 and u.sex = 1 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and  u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select
		u.actorid, 
		9, 
		4, 
		u.serverindex, 
		u.level,
		u.circle,  
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where  u.job = 3 and u.sex = 0 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and  u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    
	insert into toprank(actorid, rankid, rank, serverindex, val, val2, desc1, desc2) 
		select 
		u.actorid,
		9, 
		5, 
		u.serverindex, 
		u.level, 
		u.circle,  
		(select g.guildname from guildlist as g where u.guildid = g.guildid limit 1), 
		concat(u.circle,',',u.level,',',u.job,',',u.sex,',',u.pdlevel,',',u.pdtype) 
		from actors as u, (select @i:=0) as it where  u.job = 3 and u.sex = 1 and u.updatetime > DATE_ADD(@inputTime, INTERVAL @someHours HOUR) and u.serverindex = _serveridx and (u.status & 2) = 2 and u.level >=30 order BY u.circle desc,u.`level` desc, u.actorid desc limit 1;
    
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `selectguildid`(in ngid integer unsigned)
begin
select guildid from actorguild where actorid=ngid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updateactorCustomInfo`(IN nactorid bigint(20),IN nactorproperty varchar(4096))
BEGIN
declare hasactor integer default null;
		set hasactor = (SELECT count(*) FROM actorCustomProperty WHERE `actorid` = nactorid);
		IF hasactor = 0 THEN
				INSERT INTO actorCustomProperty(actorid, actorproperty) VALUES(nactorid, nactorproperty);
		ELSE
				UPDATE actorCustomProperty SET `actorproperty` = nactorproperty WHERE `actorid` = nactorid;
		END IF;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updateactorhallow`(in nactorid integer,
		
					in Lorder1 integer, in Lorder2 integer, in Lorder3 integer, in Lorder4 integer, 
					in Star1 integer, in Star2 integer, in Star3 integer, in Star4 integer, 
					in LvId1 integer, in LvId2 integer, in LvId3 integer, in LvId4 integer, 
					
    in BestAttr1 varchar(50),in BestAttr2 varchar(50),in BestAttr3 varchar(50),in BestAttr4 varchar(50),
    in Refining1 varchar(50),in Refining2 varchar(50),in Refining3 varchar(50),in Refining4 varchar(50))
BEGIN  
	declare hasactor integer default null;
	
	set hasactor = (SELECT count(*) FROM actorhallows WHERE `actorid`=nactorid);
	
	IF hasactor = 0 THEN
			/********************* 插入数据 *****************************/
			/**INSERT INTO actorhallows(actorid, actorproperty) VALUES(nactorid,nactorproperty);**/
			INSERT INTO actorhallows(actorid, HallowsLorder1, HallowsLorder2, HallowsLorder3, HallowsLorder4, 
								HallowsStar1, HallowsStar2, HallowsStar3, HallowsStar4, 
								HallowsLv1, HallowsLv2, HallowsLv3, HallowsLv4, 
								bestAttr1, bestAttr2, bestAttr3, bestAttr4, 
								refining1, refining2, refining3, refining4
								) VALUES(nactorid, Lorder1, Lorder2, Lorder3, Lorder4, 
											Star1, Star2, Star3, Star4, 
											LvId1, LvId2, LvId3, LvId4, 
											BestAttr1, BestAttr2, BestAttr3, BestAttr4, 
											Refining1, Refining2, Refining3, Refining4
								);
	ELSE
			/********************* 更新数据 *****************************/
			UPDATE actorhallows SET `HallowsLorder1` = Lorder1,
															`HallowsLorder2` = Lorder2,
															`HallowsLorder3` = Lorder3,
															`HallowsLorder4` = Lorder4,
															`HallowsStar1` = Star1,
															`HallowsStar2` = Star2,
															`HallowsStar3` = Star3,
															`HallowsStar4` = Star4,
															`HallowsLv1` = LvId1,
															`HallowsLv2` = LvId2,
															`HallowsLv3` = LvId3,
															`HallowsLv4` = LvId4,
															`bestAttr1` = BestAttr1,
															`bestAttr2` = BestAttr2,
															`bestAttr3` = BestAttr3,
															`bestAttr4` = BestAttr4,
															`refining1` = Refining1,
															`refining2` = Refining2,
															`refining3` = Refining3,
															`refining4` = Refining4
					WHERE `actorid` = nactorid;
	END IF;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updateactorofflinedata`(IN nactorid bigint(20),IN nactorproperty varbinary(1024))
BEGIN
declare hasactor integer default null;
set hasactor = (SELECT count(*) FROM actorofflinedata WHERE `actorid`=nactorid);
IF hasactor = 0 THEN
INSERT INTO actorofflinedata(actorid, actorproperty) VALUES(nactorid,nactorproperty);
ELSE
UPDATE actorofflinedata SET `actorproperty` = nactorproperty WHERE `actorid` = nactorid;
END IF;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updateactorrebatedata`(in actorid integer, in id integer, in timetype integer, in starttime integer, in endtime integer, in cleartime integer, in offlinetype integer, in atonce integer, in overlay integer, in ybvalue integer, in statu integer)
BEGIN
  update actorrebate set `nStatus`=statu, `nClearTime`=cleartime where nStartTime=starttime and nEndTime=endtime and nActorId=actorid and nId=id and nTimeType=timetype and nOfflineType=offlinetype and nAtonce=atonce and nOverlay=overlay;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updatechallengedata`(in _serveridx integer)
begin
    update actors set `ltvicweek`=0, `ltmaxvicweek`=0,  `itdurvictimes`=0 where `serverindex`=_serveridx;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updatecharbasicdata`(in nactorid integer unsigned,
in nposx integer,
in nposy integer,
in nsex integer ,
in njob integer,
in nlevel integer,
in nicon integer, 
in nlexp bigint,
in nfbhandle integer,
in nsceneid integer,
in npkvalue integer,
in nzhanhunvalue integer,
in nbaggridcount integer,
in ndeportgridcount integer,
in nbindyuanbao integer unsigned,
in nnonbindcoin integer unsigned,
in nnonbindyuanbao integer unsigned,
in nhp integer,
in nmp integer,
in nenergy integer,
in nguildid integer unsigned,
in sguildname varchar(32),
in nteamid integer,
in nsocialmask integer,
in nguildexp integer,
in nlastloginip bigint,
in nlastlogintime integer,
in nlastlogouttime integer,
in ndeport2expiredtime integer,
in ndeport3expiredtime integer,
in ndeport4expiredtime integer,
in nenterfbsceneid integer,
in nenterfbpos integer,
in ndirrelated integer,
in nmountexp bigint,
in csrevivepoint bigint,
in fbrevivepoint bigint,
in cityrevivepoint bigint,
in achievepoint integer,
in curtitleid integer,
in viplevel integer,
in vipdurtime integer,
in exptoday integer,
in zhanhunvaltoday integer,
in nbindcoin integer unsigned,
in nfashionbattle integer,
in ybplant3 integer,
in equipscore integer,
in consumeyb integer,
in drawybcount integer,
in activity integer,
in battlepower integer,
in lastloginserverid integer,
in nstallgridcount integer,
in nhonourval integer,
in nhonourlv integer,
in nhonourbuffdl integer,
in ncircle integer,
in ncirclesoul integer,
in mood varchar(64),
in anger integer,
in identifytimes integer,
in ncheckins integer,
in nexploit integer,
in n_68 integer,
in nResInt_135 integer,
in n_70 integer,
in nResInt_42 integer,
in nstorepoint integer,
in nRideExpiredTime integer,
in lworkday bigint,
in lwork1day bigint,
in lwork2day bigint,
in lwork3day bigint,
in nswinglevel integer,
in n_93 integer,
in swingid integer,
in nlogindays integer,
in sdepotlockpwd varchar(32),
in nsignin integer,
in nsalary integer,
in ndepotyb integer,
in ndepotcoin integer,
in nmagicpower integer,
in nmagicbattle integer,
in nzhanxunpoint integer,
in nvipgrade integer,
in nvippoint integer,
in nbagtime integer,
in nbekillcount integer,
in nkillmonstercount integer,
in nalmirahlv integer,
in nmilitaryscore integer,
in ntotalonlinesecond integer,
in nmedalexp integer,
in ntodayexploit integer,
in nwinglevel integer,
in npdlevel integer,
in npdtype integer,
in nonlinestatus integer ,
in nmaxattack integer,
in nkillscore integer,  
in ntodaykillscore integer,  
in nBoratFlyShoes integer,  
in nRecyclepoints integer, 
in njmhjy  integer,
in nShutUptime integer,
in nTradingQuota bigint,
in quest varbinary(256) ,
in achievefinishstate varbinary(750) ,
in achieveeventdata varbinary(750) ,
in titles varbinary(32))
begin
   
  update actors set `icon`=nicon,`sex`=nsex,`level`=nlevel,`job`=njob,`posx`=nposx,`posy`=nposy,`exp`=nlexp,`fbhandle`=nfbhandle,`sceneid`=nsceneid, 
  `pkvalue`=npkvalue, 
  `baggridcount`=nbaggridcount, 
  `deportgridcount`= ndeportgridcount,
  `zhanhunvalue`=nzhanhunvalue, 
  `bindyuanbao`=nbindyuanbao, 
  `nonbindyuanbao`=nnonbindyuanbao, 
  `nonbindcoin`=nnonbindcoin, 
  `hp`=nhp,
  `mp`=nmp,
  `energy`=nenergy,
  `guildid`=nguildid,
  `guildname`=sguildname,
  `teamid`=nteamid,
   `socialmask`=nsocialmask,
  `guildexp`=nguildexp,
  `lastloginip` = nlastloginip,
  `lastlogintime` = nlastlogintime,
  `lastlogouttime`=nlastlogouttime,
  `deport2expiredtime`=ndeport2expiredtime,
  `deport3expiredtime`=ndeport3expiredtime,
  `deport4expiredtime`=ndeport4expiredtime,
  `enterfbsceneid`=nenterfbsceneid,
  `enterfbpos`=nenterfbpos,
  `dirrelated`=ndirrelated,
  `mountexp`=nmountexp,
 `updatetime`=now(),
 `csrevivepoint`=csrevivepoint,
 `fbrevivepoint`=fbrevivepoint,
 `cityrevivepoint`=cityrevivepoint,
 `achievepoint`=achievepoint,
 `curtitleid`=curtitleid,
  `viplevel`=viplevel,
  `vipdurtime`=vipdurtime,
  `exptoday`=exptoday,
  `zhanhunvaluetoday`=zhanhunvaltoday,
  `bindcoin`= nbindcoin,
  `fashionbattle`=nfashionbattle,
  `ybplant3`=ybplant3,
  `equipscore`=equipscore,
  `consumeyb`=consumeyb,
  `drawybcount`=drawybcount,
  `activity`=activity,
  `battlepower`=battlepower,  
  `lastloginserverid`=lastloginserverid,
  `stallgridcount` = nstallgridcount,
  `honourval` = nhonourval,
  `honourlv` = nhonourlv,
  `honourbuffdl` = nhonourbuffdl,
  `circle` = ncircle,
  `circlesoul` = ncirclesoul,
  `nmood` = mood,
  `nanger` = anger,
  `nidentifytimes` = identifytimes,
  `checkins` = ncheckins,
  `exploit` = nexploit,
  `n_68` = n_68,
  `nResInt_135` = nResInt_135,
  `n_70` = n_70,
  `nResInt_42` = nResInt_42,
  `storepoint` = nstorepoint,
  `rideexpiredtime` = nRideExpiredTime,
  `workday` = lworkday,
  `work1day` = lwork1day,
  `work2day` = lwork2day,
  `work3day` = lwork3day,
  `swinglevel` = nswinglevel,
  `n_93` = n_93,
  `nswingid` = swingid,
  `logindays` = nlogindays,
  `depotlockpwd` = sdepotlockpwd,
  `signin` = nsignin,
  `salary` = nsalary,
  `depotyb` = ndepotyb,
  `depotcoin` = ndepotcoin,
  `magicpower` = nmagicpower,
  `magicbattle` = nmagicbattle,
  `zhanxunpoint` = nzhanxunpoint,
  `vipgrade` = nvipgrade,
  `vippoint` = nvippoint,
  `bagtime` = nbagtime,
  `bekillcount` = nbekillcount,
  `killmonstercount`= nkillmonstercount,
  `almirahlv` = nalmirahlv,
  `militaryscore`= nmilitaryscore,
  `totalonlinesecond`= `totalonlinesecond`+ntotalonlinesecond,
  `medalexp`= nmedalexp,
  `todayexploit`= ntodayexploit,
  `winglevel`= nwinglevel,
  `pdlevel` = npdlevel,
  `pdtype` = npdtype,
  `onlinestatus` = nonlinestatus,
  `maxattack` = nmaxattack,
  `killscore` = nkillscore,
  `todaykillscore` = ntodaykillscore,
  `boratFlyShoes` = nBoratFlyShoes,
  `recyclepoints` = nRecyclepoints,
  `jmhjy` = njmhjy,
	`shutUptime` = nShutUptime,
  `tradingquota` = nTradingQuota

  where `actorid`=nactorid limit 1;
  update actorbinarydata set `quest`=quest,`achievefinishstate`=achievefinishstate,`achieveeventdata`=achieveeventdata,`titles`= titles  where `actorid`=nactorid limit 1;
 
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updatecharonlinestatus`(in nactorid integer unsigned, in nonlinestatus integer)
begin
    if nactorid=0 then
        update actors set onlinestatus =nonlinestatus;
    else
        update actors set onlinestatus =nonlinestatus where actorid=nactorid;
    end if;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updatecombatgame`(in nactorid integer,in nrank integer)
begin
    update combatgame set awardrank=nrank where actorid=nactorid;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updategamesetdata`(in nactorid integer unsigned,
in ngamedata1 integer,
in ngamedata2 integer,
in ngamedata3 integer,
in ngamedata4 integer,
in ngamedata5 integer,
in ngamedata6 integer,
in ngamedata7 integer,
in ngamedata8 integer,
in ngamedata9 integer,
in ngamedata10 integer,
in ngamedata11 integer,
in ngamedata12 integer,
in ngamedata13 integer,
in ngamedata14 integer,
in ngamedata15 integer,
in ngamedata16 integer)
begin
    update gamesetdata set gamedata1=ngamedata1,gamedata2=ngamedata2,gamedata3=ngamedata3,gamedata4=ngamedata4, 
    gamedata5=ngamedata5,gamedata6=ngamedata6,gamedata7=ngamedata7,gamedata8=ngamedata8, 
    gamedata9=ngamedata9,gamedata10=ngamedata10,gamedata11=ngamedata11,gamedata12=ngamedata12, 
    gamedata13=ngamedata13,gamedata14=ngamedata14,gamedata15=ngamedata15,gamedata16=ngamedata16 where actorid=nactorid;

end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updateguildbasicdata`(in ngid integer unsigned,in sleadername varchar(32),in nlevel integer,in ncoin integer,in nbid integer,in mask integer,in sin varchar(500),in sout varchar(500),in nhalllevel integer,in nexerciseroomlv integer,in nassemblyhalllv integer,in nautojoinlevel integer, in ncertification integer)
begin
   update guildlist set leadername = sleadername, `level`=nlevel, inmemo=sin, outmemo=sout, guildcoin=ncoin, nbidcoin=nbid, nmask=mask, halllevel=nhalllevel, exerciseroomlv=nexerciseroomlv, assemblyhalllv=nassemblyhalllv, autojoinlevel=nautojoinlevel, certification = ncertification
   where guildid=ngid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updateguildmember`(in ngid integer unsigned, in nactorid integer unsigned,in ntypetk integer,in nzjnext integer unsigned, in nzznext integer unsigned,in nscore integer,in zgx integer,in npos integer,
        in todaygx integer,in nshangxtimes integer,in addtimes integer,in exploretimes integer,in exploreitemid integer,in chanllengetimes integer,in addchanllengetimes integer
        ,in nmodelid integer, in njointime integer)
begin
update actorguild set typetk=ntypetk,zjnext=nzjnext,zznext=nzznext,zscore=nscore,zguildgx=zgx,zpostype=npos,nmodel=nmodelid,
  ztodaygx=todaygx,shangxtimes=nshangxtimes,naddtimes=addtimes,nexploretimes=exploretimes,
  nexploreitemid=exploreitemid,nchanllengetimes=chanllengetimes,naddchanllengetimes=addchanllengetimes,jointime=njointime 
  where actorid=nactorid and guildid=ngid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updateguildskill`(in ngid integer unsigned, in nskillid integer,in nskilllevel integer)
begin
update guildskill set skilllevel=nskilllevel where skillid=nskillid and guildid=ngid;
end$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `updateservermail`(IN nservermailid integer)
begin
    update servermail set complete=1 where servermailid = nservermailid;
end$$

DELIMITER ;

-- --------------------------------------------------------

--
-- 表的结构 `accountpsw`
--

CREATE TABLE IF NOT EXISTS `accountpsw` (
  `accountid` int(10) unsigned DEFAULT '0',
  `serverindex` int(11) DEFAULT '0',
  `psw` varchar(32) DEFAULT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

--
-- 转存表中的数据 `accountpsw`
--

INSERT INTO `accountpsw` (`accountid`, `serverindex`, `psw`) VALUES
(1, 1, '123');

-- --------------------------------------------------------

--
-- 表的结构 `activitydata`
--

CREATE TABLE IF NOT EXISTS `activitydata` (
  `nId` int(11) NOT NULL,
  `nActivityType` int(11) NOT NULL,
  `nTimeType` int(11) NOT NULL,
  `nStartTime` int(11) NOT NULL,
  `nEndTime` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 ROW_FORMAT=COMPACT;

--
-- 转存表中的数据 `activitydata`
--

INSERT INTO `activitydata` (`nId`, `nActivityType`, `nTimeType`, `nStartTime`, `nEndTime`) VALUES
(20, 16, 1, 347155200, 410227140),
(10098, 10015, 3, 376963200, 377049540),
(10182, 10009, 3, 376963200, 377049540),
(10260, 10009, 1, 376790400, 377049540),
(10261, 10009, 1, 376790400, 377049540),
(10273, 10015, 3, 376790400, 377049540),
(10319, 10009, 3, 376963200, 377049540),
(10348, 10009, 1, 376790400, 377049540),
(10356, 10018, 1, 376790400, 377049540),
(10370, 10009, 1, 376790400, 377049540),
(10371, 10009, 1, 376790400, 377049540),
(10372, 10009, 1, 376790400, 377049540),
(10374, 10015, 1, 376790400, 377049540),
(10375, 10009, 1, 376790400, 377049540),
(10376, 10009, 1, 376790400, 377049540),
(10416, 10017, 1, 376790400, 377049540),
(10426, 10009, 1, 376790400, 377049540);

-- --------------------------------------------------------

--
-- 表的结构 `actorachieve`
--

CREATE TABLE IF NOT EXISTS `actorachieve` (
  `actorid` int(10) NOT NULL DEFAULT '0' COMMENT '玩家id',
  `achievetype` int(10) NOT NULL DEFAULT '0' COMMENT '成就id  成就类型*1000+子成就类型',
  `nValue` bigint(20) NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `actoractivity`
--

CREATE TABLE IF NOT EXISTS `actoractivity` (
  `actorid` bigint(20) NOT NULL,
  `nId` int(11) NOT NULL,
  `nActivityType` int(11) NOT NULL,
  `nExpiredTime` int(11) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actoralmirahitem`
--

CREATE TABLE IF NOT EXISTS `actoralmirahitem` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色ID',
  `nId` int(11) DEFAULT NULL COMMENT '衣橱类型',
  `nlv` int(10) unsigned DEFAULT NULL COMMENT '等级',
  `ntakeon` int(11) DEFAULT NULL COMMENT '是否穿在身上'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorapplyguildresult`
--

CREATE TABLE IF NOT EXISTS `actorapplyguildresult` (
  `actorid` int(10) NOT NULL DEFAULT '0' COMMENT '玩家id',
  `guildid` int(10) NOT NULL DEFAULT '0' COMMENT '工会id'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `actorbagitem`
--

CREATE TABLE IF NOT EXISTS `actorbagitem` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色ID',
  `itemguid` bigint(20) DEFAULT '0' COMMENT '物品的Guid是',
  `itemidquastrong` int(11) DEFAULT '0' COMMENT '物品的ID，品质等级，强化等级',
  `itemduration` int(11) DEFAULT '0' COMMENT '物品的耐久以及耐久上限',
  `itemcountflag` int(11) DEFAULT '0' COMMENT '物品的数量以及标记',
  `iteminlayhole` int(11) DEFAULT '0' COMMENT '物品的打孔信息',
  `itemtime` int(11) DEFAULT '0' COMMENT '物品的过期时间',
  `itemreservs` int(11) DEFAULT '0' COMMENT '保留',
  `itemsmith1` int(11) DEFAULT '0' COMMENT '极品属性1',
  `itemsmith2` int(11) DEFAULT '0' COMMENT '极品属性2',
  `itemsmith3` int(11) DEFAULT '0' COMMENT '极品属性3',
  `itemsmith4` int(11) DEFAULT '0' COMMENT '极品属性4',
  `itemsmith5` int(11) DEFAULT '0' COMMENT '极品属性5',
  `itemreservs2` int(11) DEFAULT '0' COMMENT '保留字节2',
  `initsmith` int(11) DEFAULT '0' COMMENT '初始化的精锻属性',
  `bestAttr` varchar(50) NOT NULL DEFAULT '' COMMENT '极品属性',
  `itemtype` int(4) NOT NULL COMMENT '道具类型',
  `refining` varchar(50) NOT NULL DEFAULT '' COMMENT '洗炼属性',
  `sourcename` varchar(200) NOT NULL DEFAULT '' COMMENT '归属name'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorbinarydata`
--

CREATE TABLE IF NOT EXISTS `actorbinarydata` (
  `actorid` bigint(20) unsigned NOT NULL COMMENT '玩家的actorid',
  `quest` varbinary(256) DEFAULT NULL COMMENT '任务数据',
  `achievefinishstate` varbinary(750) DEFAULT NULL COMMENT '成就完成和是否领取奖励的字段',
  `achieveeventdata` varbinary(750) DEFAULT NULL COMMENT '成就事件的触发次数字段',
  `titles` varbinary(32) DEFAULT NULL COMMENT '玩家的称号列表'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `actorCustomProperty`
--

CREATE TABLE IF NOT EXISTS `actorCustomProperty` (
  `actorid` bigint(20) unsigned NOT NULL COMMENT '玩家的actorid',
  `actorproperty` varchar(4096) DEFAULT NULL COMMENT '玩家自定义属性集'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `actorcustomtitle`
--

CREATE TABLE IF NOT EXISTS `actorcustomtitle` (
  `actorid` int(10) unsigned DEFAULT '0',
  `idmakelong` int(10) unsigned DEFAULT '0',
  `remaintime` int(10) unsigned DEFAULT '0'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actordeath`
--

CREATE TABLE IF NOT EXISTS `actordeath` (
  `actorid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '玩家ID',
  `killerid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '击杀者ID',
  `deathtime` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '死亡时间',
  `killername` varchar(32) NOT NULL COMMENT '击杀者Name',
  `killsceneid` int(11) NOT NULL DEFAULT '0' COMMENT '击杀场景',
  `killposx` int(11) DEFAULT '0' COMMENT '击杀位置x',
  `killposy` int(11) DEFAULT '0' COMMENT '击杀位置y',
  `type` int(4) NOT NULL DEFAULT '0' COMMENT '类型'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `actordeathdrop`
--

CREATE TABLE IF NOT EXISTS `actordeathdrop` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '玩家ID',
  `killerid` int(10) unsigned DEFAULT '0' COMMENT '凶手ID（0-怪,>0玩家）',
  `deathtime` int(10) unsigned DEFAULT '0' COMMENT '死亡时间',
  `dropid` int(11) DEFAULT '0' COMMENT '掉落道具ID',
  `dropcount` int(11) DEFAULT '0' COMMENT '掉落道具数量'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actordepotitem`
--

CREATE TABLE IF NOT EXISTS `actordepotitem` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色ID',
  `itemguid` bigint(20) DEFAULT '0' COMMENT '物品的Guid是',
  `itemidquastrong` int(11) DEFAULT '0' COMMENT '物品的ID，品质等级，强化等级',
  `itemduration` int(11) DEFAULT '0' COMMENT '物品的耐久以及耐久上限',
  `itemcountflag` int(11) DEFAULT '0' COMMENT '物品的数量以及标记',
  `iteminlayhole` int(11) DEFAULT '0' COMMENT '物品的打孔信息',
  `itemtime` int(11) DEFAULT '0' COMMENT '物品的过期时间',
  `itemreservs` int(11) DEFAULT '0' COMMENT '保留',
  `itemsmith1` int(11) DEFAULT '0' COMMENT '极品属性1',
  `itemsmith2` int(11) DEFAULT '0' COMMENT '极品属性2',
  `itemsmith3` int(11) DEFAULT '0' COMMENT '极品属性3',
  `itemsmith4` int(11) DEFAULT '0' COMMENT '极品属性4',
  `itemsmith5` int(11) DEFAULT '0' COMMENT '极品属性5',
  `itemreservs2` int(11) DEFAULT '0' COMMENT '保留字节2',
  `initsmith` int(11) DEFAULT '0' COMMENT '初始化的精锻属性',
  `bestAttr` varchar(50) NOT NULL DEFAULT '' COMMENT '极品属性',
  `refining` varchar(50) NOT NULL DEFAULT '' COMMENT '洗炼属性',
  `sourcename` varchar(200) NOT NULL DEFAULT '' COMMENT '归属name'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorequipitem`
--

CREATE TABLE IF NOT EXISTS `actorequipitem` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色ID',
  `itemguid` bigint(20) DEFAULT '0' COMMENT '物品的Guid是',
  `itemidquastrong` int(11) DEFAULT '0' COMMENT '物品的ID，品质等级，强化等级',
  `itemduration` int(11) DEFAULT '0' COMMENT '物品的耐久以及耐久上限',
  `itemcountflag` int(11) DEFAULT '0' COMMENT '物品的数量以及标记',
  `iteminlayhole` int(11) DEFAULT '0' COMMENT '物品的打孔信息',
  `itemtime` int(11) DEFAULT '0' COMMENT '物品的过期时间',
  `itemreservs` int(11) DEFAULT '0' COMMENT '保留',
  `itemsmith1` int(11) DEFAULT '0' COMMENT '极品属性1',
  `itemsmith2` int(11) DEFAULT '0' COMMENT '极品属性2',
  `itemsmith3` int(11) DEFAULT '0' COMMENT '极品属性3',
  `itemsmith4` int(11) DEFAULT '0' COMMENT '极品属性4',
  `itemsmith5` int(11) DEFAULT '0' COMMENT '极品属性5',
  `itemreservs2` int(11) DEFAULT '0' COMMENT '保留字节2',
  `initsmith` int(11) DEFAULT '0' COMMENT '初始化的精锻属性',
  `bestAttr` varchar(50) NOT NULL DEFAULT '' COMMENT '极品属性',
  `refining` varchar(50) NOT NULL DEFAULT '' COMMENT '洗炼属性',
  `sourcename` varchar(200) NOT NULL DEFAULT '' COMMENT '归属name'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorfriends`
--

CREATE TABLE IF NOT EXISTS `actorfriends` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色id',
  `rstype` int(11) DEFAULT NULL COMMENT '关系类型，如0表示伴侣，1表示师父',
  `friendid` int(10) unsigned DEFAULT NULL COMMENT '对方的id，如关系是师徒，则这个是师傅的角色id\r\n            ',
  `friendname` varchar(32) DEFAULT NULL COMMENT '角色名，对应Friendid字段',
  `param` int(10) unsigned DEFAULT '0' COMMENT '用于操作的参数值'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `actorgameotherSets`
--

CREATE TABLE IF NOT EXISTS `actorgameotherSets` (
  `actorid` int(10) NOT NULL DEFAULT '0',
  `kb` varchar(500) CHARACTER SET utf8 DEFAULT NULL COMMENT '快捷键',
  `setting` mediumblob
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `actorghost`
--

CREATE TABLE IF NOT EXISTS `actorghost` (
  `actorid` int(10) NOT NULL DEFAULT '0' COMMENT '玩家id',
  `id` int(10) NOT NULL DEFAULT '0' COMMENT 'id',
  `lv` int(10) NOT NULL COMMENT '等级',
  `bless` int(10) NOT NULL DEFAULT '0' COMMENT '祝福值'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `actorguild`
--

CREATE TABLE IF NOT EXISTS `actorguild` (
  `actorid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '角色id',
  `guildid` int(10) unsigned DEFAULT '0' COMMENT '帮派的id',
  `typetk` int(11) DEFAULT '0' COMMENT '帮派地位和堂口id，高16位是帮派地位值，低16位表示所属堂口',
  `zjnext` int(10) unsigned DEFAULT '0' COMMENT '下次可领取 召集令的 时间',
  `zznext` int(10) unsigned DEFAULT '0' COMMENT '下次可升职（降职）的 时间',
  `zscore` int(11) DEFAULT '0' COMMENT '封号序号',
  `zguildgx` int(11) DEFAULT '0' COMMENT '帮派累计贡献',
  `zpostype` int(11) DEFAULT '0' COMMENT '沙巴克城的职位',
  `nmodel` int(11) DEFAULT '0',
  `ztodaygx` int(11) DEFAULT '0' COMMENT '今天所得贡献',
  `shangxtimes` int(11) DEFAULT '0',
  `naddtimes` int(11) DEFAULT '0',
  `nexploretimes` int(11) DEFAULT '0',
  `nexploreitemid` int(11) DEFAULT '0',
  `nchanllengetimes` int(11) DEFAULT '0',
  `naddchanllengetimes` int(11) DEFAULT '0',
  `jointime` int(11) unsigned DEFAULT '0' COMMENT '加入行会的时间'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorhallows`
--

CREATE TABLE IF NOT EXISTS `actorhallows` (
  `actorid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '角色ID',
  `HallowsStar1` int(11) DEFAULT '0' COMMENT '圣物兵魂升星1',
  `HallowsStar2` int(11) DEFAULT '0' COMMENT '圣物兵魂升星2',
  `HallowsStar3` int(11) DEFAULT '0' COMMENT '圣物兵魂升星3',
  `HallowsStar4` int(11) DEFAULT '0' COMMENT '圣物兵魂升星3',
  `HallowsLorder1` int(11) DEFAULT '0' COMMENT '圣物兵魂升阶1',
  `HallowsLorder2` int(11) DEFAULT '0' COMMENT '圣物兵魂升阶2',
  `HallowsLorder3` int(11) DEFAULT '0' COMMENT '圣物兵魂升阶3',
  `HallowsLorder4` int(11) DEFAULT '0' COMMENT '圣物兵魂升阶4',
  `HallowsLv1` int(11) DEFAULT '0' COMMENT '圣物兵魂升级1',
  `HallowsLv2` int(11) DEFAULT '0' COMMENT '圣物兵魂升级2',
  `HallowsLv3` int(11) DEFAULT '0' COMMENT '圣物兵魂升级3',
  `HallowsLv4` int(11) DEFAULT '0' COMMENT '圣物兵魂升级4',
  `bestAttr1` varchar(50) NOT NULL DEFAULT '' COMMENT '圣物极品属性1',
  `bestAttr2` varchar(50) NOT NULL DEFAULT '' COMMENT '圣物极品属性2',
  `bestAttr3` varchar(50) NOT NULL DEFAULT '' COMMENT '圣物极品属性3',
  `bestAttr4` varchar(50) NOT NULL DEFAULT '' COMMENT '圣物极品属性4',
  `refining1` varchar(50) NOT NULL DEFAULT '' COMMENT '圣物洗炼属性1',
  `refining2` varchar(50) NOT NULL DEFAULT '' COMMENT '圣物洗炼属性2',
  `refining3` varchar(50) NOT NULL DEFAULT '' COMMENT '圣物洗炼属性3',
  `refining4` varchar(50) NOT NULL DEFAULT '' COMMENT '圣物洗炼属性4'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorlootpet`
--

CREATE TABLE IF NOT EXISTS `actorlootpet` (
  `actorid` int(10) NOT NULL DEFAULT '0' COMMENT '玩家id',
  `type` int(10) NOT NULL DEFAULT '0' COMMENT '类型',
  `id` int(10) NOT NULL DEFAULT '0' COMMENT 'id',
  `continueTime` int(10) NOT NULL COMMENT '时间'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actormsg`
--

CREATE TABLE IF NOT EXISTS `actormsg` (
  `msgid` bigint(20) NOT NULL,
  `actorid` int(10) unsigned DEFAULT NULL COMMENT '消息对应的角色id，表示这个消息要发送的对象',
  `msgtype` int(11) DEFAULT NULL COMMENT '消息的类型',
  `msg` varbinary(1024) DEFAULT NULL COMMENT '消息的内容，二进制数据'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `actornewtitle`
--

CREATE TABLE IF NOT EXISTS `actornewtitle` (
  `actorid` int(10) unsigned DEFAULT '0',
  `idmakelong` int(10) unsigned DEFAULT '0',
  `remaintime` int(10) unsigned DEFAULT '0'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorofflinedata`
--

CREATE TABLE IF NOT EXISTS `actorofflinedata` (
  `actorid` bigint(20) unsigned NOT NULL COMMENT '玩家的actorid',
  `actorproperty` varbinary(1024) DEFAULT NULL COMMENT '离线数据，玩家属性集'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `actorpetitem`
--

CREATE TABLE IF NOT EXISTS `actorpetitem` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色ID',
  `itemguid` bigint(20) DEFAULT '0' COMMENT '物品的Guid是',
  `itemidquastrong` int(11) DEFAULT '0' COMMENT '物品的ID，品质等级，强化等级',
  `itemduration` int(11) DEFAULT '0' COMMENT '物品的耐久以及耐久上限',
  `itemcountflag` int(11) DEFAULT '0' COMMENT '物品的数量以及标记',
  `iteminlayhole` int(11) DEFAULT '0' COMMENT '物品的打孔信息',
  `itemtime` int(11) DEFAULT '0' COMMENT '物品的过期时间',
  `itemreservs` int(11) DEFAULT '0' COMMENT '保留',
  `itemsmith1` int(11) DEFAULT '0' COMMENT '极品属性1',
  `itemsmith2` int(11) DEFAULT '0' COMMENT '极品属性2',
  `itemsmith3` int(11) DEFAULT '0' COMMENT '极品属性3',
  `itemsmith4` int(11) DEFAULT '0' COMMENT '极品属性4',
  `itemsmith5` int(11) DEFAULT '0' COMMENT '极品属性5',
  `itemreservs2` int(11) DEFAULT '0' COMMENT '保留字节2',
  `initsmith` int(11) DEFAULT '0' COMMENT '初始化的精锻属性',
  `bestAttr` varchar(50) NOT NULL DEFAULT '' COMMENT '极品属性',
  `refining` varchar(50) NOT NULL DEFAULT '' COMMENT '洗炼属性',
  `sourcename` varchar(200) NOT NULL DEFAULT '' COMMENT '归属name'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorpets`
--

CREATE TABLE IF NOT EXISTS `actorpets` (
  `actorid` bigint(20) unsigned DEFAULT NULL COMMENT '玩家的actorid',
  `exp` bigint(20) unsigned DEFAULT '0' COMMENT '经验',
  `hp` int(10) unsigned DEFAULT '0' COMMENT '当前的血',
  `mp` int(10) unsigned DEFAULT '0' COMMENT '当前的蓝',
  `name` char(32) DEFAULT NULL COMMENT '名字',
  `circle` int(10) unsigned DEFAULT '0' COMMENT '转数',
  `level` int(10) unsigned DEFAULT '0' COMMENT '等级',
  `ids` int(11) DEFAULT '0' COMMENT '英雄的id,状态，头像合并起来的',
  `modelid` int(11) DEFAULT '0' COMMENT '模型id',
  `weaponappear` int(11) DEFAULT '0' COMMENT '武器的外观',
  `score` int(11) DEFAULT '0' COMMENT '评分',
  `vocation` int(11) DEFAULT '0' COMMENT '职业',
  `sex` int(11) DEFAULT '0' COMMENT '性别',
  `swingappear` int(11) DEFAULT '0' COMMENT '翅膀的外观',
  `reserver1` int(11) DEFAULT '0' COMMENT '保留的',
  `reserver2` int(11) DEFAULT '0' COMMENT '预留的2',
  `stage` int(11) DEFAULT '0' COMMENT '英雄阶',
  `bodyforce` int(11) DEFAULT '0' COMMENT '英雄体力',
  `bless` int(11) DEFAULT '0' COMMENT '英雄祝福值'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorrebate`
--

CREATE TABLE IF NOT EXISTS `actorrebate` (
  `nIndex` int(10) NOT NULL COMMENT '索引',
  `nActorId` int(10) NOT NULL COMMENT '玩家Id',
  `nId` int(10) NOT NULL COMMENT '返利序号',
  `nTimeType` int(10) NOT NULL COMMENT '时间类型',
  `nStartTime` int(10) NOT NULL COMMENT '开始时间',
  `nEndTime` int(10) NOT NULL COMMENT '结束时间',
  `nClearTime` int(10) NOT NULL COMMENT '从数据库中删除的时间',
  `nOfflineType` int(10) NOT NULL COMMENT '活动类型',
  `nAtonce` int(10) NOT NULL COMMENT '立刻发放奖励',
  `nOverlay` int(10) NOT NULL COMMENT '是否可叠加',
  `nYBValue` int(10) NOT NULL COMMENT '累计充值元宝数',
  `nStatus` int(10) NOT NULL COMMENT '领取状态'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorrelation`
--

CREATE TABLE IF NOT EXISTS `actorrelation` (
  `actorid` int(10) unsigned DEFAULT '0',
  `relationtype` int(11) DEFAULT '0',
  `relationid` int(11) DEFAULT '0',
  `param` int(11) DEFAULT '0'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorreviveduration`
--

CREATE TABLE IF NOT EXISTS `actorreviveduration` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色ID',
  `idmakelong` int(10) unsigned DEFAULT '0' COMMENT '复活特权ID',
  `remaintime` int(10) unsigned DEFAULT '0' COMMENT '持续时间'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actors`
--

CREATE TABLE IF NOT EXISTS `actors` (
  `actorid` int(10) unsigned NOT NULL COMMENT '角色ID',
  `accountid` int(10) unsigned DEFAULT NULL COMMENT '账户ID',
  `actorname` varchar(32) DEFAULT NULL COMMENT '玩家名字',
  `icon` int(11) DEFAULT '0' COMMENT '头像ID',
  `sex` int(11) DEFAULT '0' COMMENT '性别',
  `level` int(11) DEFAULT '0' COMMENT '等级',
  `job` int(11) DEFAULT '0' COMMENT '职业',
  `posx` int(11) DEFAULT '0' COMMENT '位置x',
  `posy` int(11) DEFAULT '0' COMMENT '位置y',
  `exp` bigint(20) DEFAULT '0' COMMENT '玩家的经验',
  `fbhandle` int(11) DEFAULT '0' COMMENT '副本的handle',
  `sceneid` int(11) DEFAULT '0' COMMENT '场景id',
  `pkvalue` int(11) DEFAULT '0' COMMENT '玩家的PK值',
  `baggridcount` int(11) DEFAULT '0' COMMENT '背包的格子数量:道具,装备,材料',
  `deportgridcount` int(11) DEFAULT '0' COMMENT '仓库每页格子数量',
  `zhanhunvalue` int(11) DEFAULT '0' COMMENT '战魂值',
  `bindcoin` int(11) unsigned DEFAULT '0' COMMENT '绑定金钱',
  `bindyuanbao` int(11) unsigned DEFAULT '0' COMMENT '绑定元宝',
  `nonbindyuanbao` int(11) unsigned DEFAULT '0' COMMENT '非绑定元宝',
  `nonbindcoin` int(11) unsigned DEFAULT '0' COMMENT '非绑定金钱',
  `bekillcount` int(11) DEFAULT '0' COMMENT '玩家的死亡次数',
  `status` int(11) DEFAULT '1' COMMENT '0位:已删除,1位:已禁用,2位:有效,3位:首选',
  `hp` int(11) DEFAULT '1' COMMENT '玩家的血',
  `mp` int(11) DEFAULT '1' COMMENT '玩家的内力',
  `energy` int(11) DEFAULT '0' COMMENT '玩家的活力，挂机用的',
  `qianlongling` int(11) DEFAULT '0' COMMENT '潜龙令，一种代币，战场获得',
  `guildid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '玩家的帮派ID',
  `guildname` varchar(32) DEFAULT NULL COMMENT '行会名称',
  `teamid` int(11) DEFAULT '0' COMMENT '队伍的ID',
  `socialmask` int(11) DEFAULT '0' COMMENT '玩家的社会关系，按位存储的',
  `guildexp` int(11) DEFAULT '0' COMMENT '玩家的工会贡献度',
  `createtime` datetime DEFAULT NULL COMMENT '角色的创建时间',
  `lastloginip` bigint(20) unsigned DEFAULT '0' COMMENT '上次登录的ip',
  `updatetime` datetime DEFAULT NULL COMMENT '服务器的存盘时间，在这个点最后一次更新db',
  `deport2expiredtime` int(11) DEFAULT '0' COMMENT '第2个仓库背包的过期时间',
  `deport3expiredtime` int(11) DEFAULT '0' COMMENT '第3个仓库背包的过期时间',
  `deport4expiredtime` int(11) DEFAULT '0' COMMENT '第4个仓库背包的过期时间',
  `accountname` varchar(80) DEFAULT NULL COMMENT '账户的名字',
  `enterfbsceneid` int(11) DEFAULT '0' COMMENT '进入副本前的场景的ID',
  `enterfbpos` int(11) DEFAULT '0' COMMENT '进入副本前的位置(X,y合并起来)',
  `dirrelated` int(11) DEFAULT '0' COMMENT '玩家的朝向相关',
  `mountexp` bigint(20) DEFAULT '0' COMMENT '未使用的多倍经验',
  `lastlogintime` int(11) DEFAULT '0' COMMENT '上次登录时间',
  `lastlogouttime` int(11) DEFAULT '0' COMMENT '上次从逻辑服务器的退出时间,minitime格式的',
  `serverindex` int(11) DEFAULT '0' COMMENT '玩家所在的服务器的编号',
  `jumppower` int(11) DEFAULT '0' COMMENT '跳跃体力和最大跳跃体力',
  `ltvicweek` int(11) DEFAULT '0' COMMENT '本周的擂台胜利次数',
  `ltmaxvicweek` int(11) DEFAULT '0' COMMENT '本周擂台最大连胜数',
  `itdurvictimes` int(11) DEFAULT '0' COMMENT '擂台战连胜数',
  `csrevivepoint` bigint(20) DEFAULT '0' COMMENT '普通场景的复活点，是场景id,x,y的组合',
  `fbrevivepoint` bigint(20) DEFAULT '0' COMMENT '副本复活点,场景id,x,y的复合体',
  `cityrevivepoint` bigint(20) DEFAULT '0' COMMENT '城镇的复活点，是场景id，x,y的复合体',
  `achievepoint` int(11) DEFAULT '0' COMMENT '玩家的成就点',
  `zycont` int(11) DEFAULT '0' COMMENT '阵营的贡献度',
  `curtitleid` int(11) DEFAULT '0' COMMENT '玩家当前的称号的ID',
  `viplevel` int(11) DEFAULT '0' COMMENT 'vip的等级',
  `vipdurtime` int(10) unsigned DEFAULT '0' COMMENT '本级vip已经持续的时间',
  `vipcreatetime` int(10) unsigned DEFAULT '0' COMMENT '成为本机vip的时间',
  `exptoday` int(11) DEFAULT '0' COMMENT '玩家当天获得的经验的数值',
  `zhanhunvaluetoday` int(11) DEFAULT '0' COMMENT '当日累计获取的战魂值',
  `zy` int(11) DEFAULT '0' COMMENT '玩家的阵营',
  `almirahlv` int(11) DEFAULT '0' COMMENT '衣橱等级，低位时装，高位翅膀',
  `fashionbattle` int(11) DEFAULT '0' COMMENT '时装战力',
  `ybplant3` int(11) DEFAULT '0' COMMENT '元宝的种植3',
  `equipscore` int(10) unsigned DEFAULT '0' COMMENT '装备的总分',
  `consumeyb` int(10) unsigned DEFAULT '0' COMMENT '消费的元宝',
  `n_51` int(10) unsigned DEFAULT '0',
  `zycontrtoday` int(11) DEFAULT '0' COMMENT '今天获得的阵营贡献',
  `drawybcount` int(11) DEFAULT '0' COMMENT '玩家提取的元宝的数目',
  `activity` int(11) DEFAULT '0' COMMENT '活跃度',
  `battlepower` int(11) DEFAULT '0' COMMENT '战力',
  `lastloginserverid` int(11) DEFAULT '0' COMMENT '最后一次上线所在的服务器Id',
  `stallgridcount` int(11) DEFAULT '0' COMMENT '摊位的格子数',
  `honourval` int(11) DEFAULT '0' COMMENT '荣誉值',
  `honourlv` int(11) DEFAULT '0' COMMENT '低16位荣誉等级\r\n            高16buff等级',
  `honourbuffdl` int(11) DEFAULT '0' COMMENT '过期时间 dealine',
  `circle` int(11) DEFAULT '0' COMMENT '玩家的转生次数',
  `circlesoul` int(11) DEFAULT '0' COMMENT '玩家的转生灵魄',
  `nmood` varchar(64) DEFAULT NULL COMMENT '心情',
  `nanger` int(11) DEFAULT '0' COMMENT '怒气',
  `nidentifytimes` int(11) DEFAULT '0' COMMENT '身上装备鉴定数',
  `checkins` int(11) DEFAULT '0' COMMENT '签到次数',
  `exploit` int(11) DEFAULT '0' COMMENT '功勋值',
  `n_68` int(11) DEFAULT '0' COMMENT '坐骑等级',
  `nResInt_135` int(11) DEFAULT '0',
  `n_70` int(11) DEFAULT '0',
  `nResInt_42` int(11) DEFAULT '0',
  `rideexpiredtime` int(11) DEFAULT '0' COMMENT '时效坐骑过期时间',
  `storepoint` int(11) DEFAULT '0' COMMENT '商城积分',
  `workday` bigint(20) DEFAULT '0' COMMENT '活动与副本当日未完成次数',
  `work1day` bigint(20) DEFAULT '0' COMMENT '活动与副本第1日未完成次数',
  `work2day` bigint(20) DEFAULT '0' COMMENT '活动与副本第2日未完成次数',
  `work3day` bigint(20) DEFAULT '0' COMMENT '活动与副本第3日未完成次数',
  `swinglevel` int(11) DEFAULT '0' COMMENT '翅膀档次',
  `n_93` int(11) DEFAULT '0',
  `nswingid` int(11) DEFAULT '0' COMMENT '翅膀的id',
  `logindays` int(11) DEFAULT '0' COMMENT '登陆的天数',
  `token` varchar(64) DEFAULT NULL COMMENT '运营商渠道',
  `adid` int(11) DEFAULT '0' COMMENT '广告id',
  `depotlockpwd` varchar(32) DEFAULT NULL COMMENT '仓库锁密码',
  `signin` int(11) DEFAULT '0' COMMENT '每日签到标识',
  `salary` int(11) DEFAULT '0' COMMENT '工资点数',
  `depotyb` int(11) DEFAULT '0' COMMENT '仓库元宝',
  `depotcoin` int(11) DEFAULT '0' COMMENT '仓库金币',
  `magicpower` int(11) DEFAULT '0' COMMENT '灵力',
  `magicbattle` int(11) DEFAULT '0' COMMENT '法宝战力',
  `zhanxunpoint` int(11) DEFAULT '0',
  `vipgrade` int(11) DEFAULT '0',
  `vippoint` int(11) DEFAULT '0',
  `bagtime` int(11) DEFAULT '0' COMMENT '背包在线时间累积',
  `killmonstercount` int(11) DEFAULT '0' COMMENT '玩家杀怪总数',
  `militaryscore` int(11) DEFAULT '0' COMMENT '战绩',
  `totalonlinesecond` int(11) DEFAULT '0' COMMENT '玩家在线时长秒',
  `medalexp` int(11) DEFAULT '0' COMMENT '战章经验',
  `todayexploit` int(11) DEFAULT '0' COMMENT '上次登录对应所在服的开服天数',
  `winglevel` int(11) DEFAULT '0' COMMENT '翅膀等级',
  `onlinestatus` int(11) DEFAULT '0' COMMENT '在线标识',
  `pdlevel` int(11) DEFAULT '0' COMMENT '紫钻等级',
  `pdtype` int(11) DEFAULT '0' COMMENT '紫钻类型',
  `maxattack` int(11) DEFAULT '0' COMMENT '玩家最大攻击力，只保存给排行榜查询',
  `killscore` int(11) DEFAULT '0' COMMENT '战绩',
  `todaykillscore` int(11) DEFAULT '0' COMMENT '今日战绩',
  `boratFlyShoes` int(10) NOT NULL DEFAULT '0' COMMENT '喇叭数量和飞鞋数量',
  `recyclepoints` int(10) NOT NULL DEFAULT '0' COMMENT '回收积分数值',
  `jmhjy` bigint(20) NOT NULL DEFAULT '0' COMMENT '经脉',
  `shutUptime` int(10) NOT NULL COMMENT '‌禁言时间',
  `oldserverindex` int(10) NOT NULL DEFAULT '0' COMMENT '原区服serverid',
  `tradingquota` bigint(20) NOT NULL DEFAULT '0' COMMENT '交易额度'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `actorsoldiersoul`
--

CREATE TABLE IF NOT EXISTS `actorsoldiersoul` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '玩家id',
  `soldiersoulindex` int(11) DEFAULT '0' COMMENT '兵魂索引',
  `isAttach` int(11) DEFAULT '0' COMMENT '是否附身',
  `skillLevel` int(11) DEFAULT '0' COMMENT '兵魂技能等级',
  `starProgress` int(11) DEFAULT '0' COMMENT '兵魂星星进度'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `actorstaticcount`
--

CREATE TABLE IF NOT EXISTS `actorstaticcount` (
  `id` int(10) NOT NULL DEFAULT '0' COMMENT '玩家id',
  `nstatictype` int(10) NOT NULL DEFAULT '0' COMMENT '计数器id',
  `nvalue` bigint(20) NOT NULL DEFAULT '0' COMMENT '值'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `actorstrengthen`
--

CREATE TABLE IF NOT EXISTS `actorstrengthen` (
  `actorid` int(10) NOT NULL DEFAULT '0' COMMENT '玩家id',
  `ntype` int(4) NOT NULL DEFAULT '0' COMMENT '类型',
  `npos` int(10) NOT NULL DEFAULT '0' COMMENT '位置',
  `nlv` int(10) NOT NULL DEFAULT '0' COMMENT '等级'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `actorvariable`
--

CREATE TABLE IF NOT EXISTS `actorvariable` (
  `actorid` bigint(20) NOT NULL COMMENT '玩家的角色id',
  `variable` mediumblob
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `bossmgr`
--

CREATE TABLE IF NOT EXISTS `bossmgr` (
  `bossid` int(10) NOT NULL DEFAULT '0' COMMENT 'bossid',
  `referTime` int(10) NOT NULL DEFAULT '0' COMMENT '刷新时间',
  `leftCount` int(10) NOT NULL DEFAULT '0' COMMENT '剩余个数',
  `bosslv` int(10) NOT NULL DEFAULT '0' COMMENT 'boss等级'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `brothgrouplist`
--

CREATE TABLE IF NOT EXISTS `brothgrouplist` (
  `id` bigint(20) NOT NULL DEFAULT '0' COMMENT '战队id',
  `gname` varchar(32) DEFAULT NULL COMMENT '战队名称',
  `serverindex` int(11) DEFAULT '0' COMMENT '逻辑服的索引号',
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '队长id',
  `score` int(11) DEFAULT '0' COMMENT '战队积分',
  `reser` int(11) DEFAULT '0' COMMENT '保留字段'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `clickcreaterole`
--

CREATE TABLE IF NOT EXISTS `clickcreaterole` (
  `accountname` varchar(32) DEFAULT NULL COMMENT '用户账号',
  `logtime` datetime DEFAULT NULL COMMENT '日志创建的时间',
  `loginip` varchar(32) DEFAULT NULL COMMENT '登录ip',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器id'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `combatgame`
--

CREATE TABLE IF NOT EXISTS `combatgame` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '玩家id',
  `winningtimes` int(11) DEFAULT '0' COMMENT '连胜次数',
  `chagangetimes` int(11) DEFAULT '0' COMMENT '今日已挑战的次数',
  `nextchagangetime` int(11) DEFAULT '0' COMMENT '下次可以挑战的时间',
  `refreshtimes` int(11) DEFAULT '0' COMMENT '今天银两刷新的次数',
  `awardrank` int(11) DEFAULT '0' COMMENT '领取奖励的排名',
  `addchagneTimes` int(11) DEFAULT '0' COMMENT '增加的挑战次数',
  `bshowflag` int(11) DEFAULT '0' COMMENT '是否显示提示',
  `reserver` int(11) DEFAULT '0' COMMENT '预留'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `combatinfo`
--

CREATE TABLE IF NOT EXISTS `combatinfo` (
  `actorid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '角色id',
  `currank` int(11) NOT NULL DEFAULT '0' COMMENT '当前排名',
  `maxrank` int(11) NOT NULL DEFAULT '0' COMMENT '最高排名',
  `lastrank` int(11) NOT NULL DEFAULT '0' COMMENT '上次排名',
  `combatscore` int(11) NOT NULL DEFAULT '0' COMMENT '战力积分',
  `challegenum` int(11) NOT NULL DEFAULT '0' COMMENT '挑战次数',
  `picknum` int(11) NOT NULL DEFAULT '0' COMMENT '筛选次数',
  `cleartime` int(11) NOT NULL DEFAULT '0' COMMENT '清零时间',
  `cdflag` int(2) NOT NULL DEFAULT '0' COMMENT 'cd标志'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `combatlog`
--

CREATE TABLE IF NOT EXISTS `combatlog` (
  `actorid` int(10) unsigned NOT NULL DEFAULT '0',
  `type` int(11) NOT NULL DEFAULT '0',
  `result` int(11) NOT NULL DEFAULT '0',
  `targetid` int(11) NOT NULL DEFAULT '0',
  `targetname` varchar(32) NOT NULL DEFAULT '0',
  `rank` int(11) NOT NULL DEFAULT '0'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `combatrecord`
--

CREATE TABLE IF NOT EXISTS `combatrecord` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '玩家id',
  `tagetId` int(10) unsigned DEFAULT '0' COMMENT '对方的id',
  `tagetname` varchar(32) DEFAULT NULL COMMENT '对方的姓名',
  `nvictory` int(11) DEFAULT '0' COMMENT '胜负关系',
  `ntime` int(11) DEFAULT '0' COMMENT '挑战的时间',
  `nranking` int(11) DEFAULT '0' COMMENT '挑战后的排名',
  `nawardtype1` int(11) DEFAULT '0' COMMENT '奖励的参数类型1',
  `nawardtype2` int(11) DEFAULT '0' COMMENT '奖励的参数类型2',
  `nawardtype3` int(11) DEFAULT '0' COMMENT '奖励的参数类型3',
  `nawardvalue1` int(11) DEFAULT '0' COMMENT '奖励的值1',
  `nawardvalue2` int(11) DEFAULT '0' COMMENT '奖励的值2',
  `nawardvalue3` int(11) DEFAULT '0' COMMENT '奖励的值3',
  `reserver` int(11) DEFAULT '0' COMMENT '预留'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `consignmentincome`
--

CREATE TABLE IF NOT EXISTS `consignmentincome` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '玩家id',
  `income` int(10) unsigned DEFAULT '0' COMMENT '寄卖收益',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器id'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `consignmentitem`
--

CREATE TABLE IF NOT EXISTS `consignmentitem` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色ID',
  `itemguid` bigint(20) DEFAULT '0' COMMENT '物品的Guid',
  `itemidquastrong` int(11) DEFAULT '0' COMMENT '物品的ID',
  `itemduration` int(11) DEFAULT '0' COMMENT '物品的星级',
  `itemcountflag` int(11) DEFAULT '0' COMMENT '物品的数量',
  `iteminlayhole` int(11) DEFAULT '0' COMMENT '物品的打孔信息',
  `itemtime` int(11) DEFAULT '0' COMMENT '物品的过期时间',
  `itemreservs` int(11) DEFAULT '0' COMMENT '保留',
  `itemsmith1` int(11) DEFAULT '0' COMMENT '极品属性1',
  `itemsmith2` int(11) DEFAULT '0' COMMENT '极品属性2',
  `itemsmith3` int(11) DEFAULT '0' COMMENT '极品属性3',
  `itemsmith4` int(11) DEFAULT '0' COMMENT '极品属性4',
  `itemsmith5` int(11) DEFAULT '0' COMMENT '极品属性5',
  `itemreservs2` int(11) DEFAULT '0' COMMENT '保留字节2',
  `initsmith` int(11) DEFAULT '0' COMMENT '初始化的精锻属性',
  `selltime` int(10) unsigned DEFAULT '0' COMMENT '寄卖的时间',
  `price` int(11) DEFAULT '0' COMMENT '物品单价',
  `state` int(11) DEFAULT '0' COMMENT '状态',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器id',
  `bestAttr` varchar(50) NOT NULL DEFAULT '' COMMENT '极品属性',
  `sourcename` varchar(200) NOT NULL DEFAULT '' COMMENT '归属name',
  `autoid` int(10) NOT NULL DEFAULT '0' COMMENT '是否是系统'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `createrolesuc`
--

CREATE TABLE IF NOT EXISTS `createrolesuc` (
  `accountname` varchar(32) DEFAULT NULL COMMENT '用户账号',
  `actorid` int(10) unsigned DEFAULT NULL COMMENT '角色id',
  `logtime` datetime DEFAULT NULL COMMENT '日志创建的时间',
  `loginip` varchar(32) DEFAULT NULL COMMENT '登录ip',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器id'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `entercreaterole`
--

CREATE TABLE IF NOT EXISTS `entercreaterole` (
  `accountname` varchar(32) DEFAULT NULL COMMENT '账号',
  `logtime` datetime DEFAULT NULL COMMENT '日志创建的时间',
  `loginip` varchar(32) DEFAULT NULL COMMENT '登录ip',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器id'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `entergame`
--

CREATE TABLE IF NOT EXISTS `entergame` (
  `actorid` int(10) unsigned DEFAULT NULL COMMENT '角色id',
  `accountname` varchar(32) DEFAULT NULL COMMENT '用户账号',
  `logtime` datetime DEFAULT NULL COMMENT '日志创建的时间',
  `loginip` varchar(32) DEFAULT NULL COMMENT '登录ip',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器id'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `enterplatform`
--

CREATE TABLE IF NOT EXISTS `enterplatform` (
  `accountname` varchar(32) DEFAULT NULL COMMENT '用户账号',
  `logtime` datetime DEFAULT NULL COMMENT '日志时间',
  `loginip` varchar(32) DEFAULT NULL COMMENT '登录ip',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器id'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `feecallback`
--

CREATE TABLE IF NOT EXISTS `feecallback` (
  `id` int(10) unsigned NOT NULL,
  `pfid` varchar(32) NOT NULL COMMENT '平台id',
  `serverid` int(11) NOT NULL DEFAULT '0' COMMENT '服务器id',
  `actorid` int(11) NOT NULL DEFAULT '0' COMMENT '角色id',
  `account` varchar(80) NOT NULL COMMENT '账户名',
  `prodid` varchar(48) NOT NULL DEFAULT '0' COMMENT '商品id',
  `num` int(8) NOT NULL,
  `token` varchar(64) NOT NULL COMMENT '验证',
  `flag` int(11) DEFAULT '0' COMMENT '检测标志, 0待通知，1通知中，2已通知，3充值中，4已充值',
  `created_at` datetime DEFAULT NULL COMMENT '记录时间',
  `amt` float NOT NULL DEFAULT '0' COMMENT '折扣后充值金额',
  `oldserverid` int(11) NOT NULL DEFAULT '0' COMMENT '原服serverid'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `filternames`
--

CREATE TABLE IF NOT EXISTS `filternames` (
  `namestr` varchar(64) COLLATE utf8_bin NOT NULL COMMENT '屏蔽词'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_bin ROW_FORMAT=DYNAMIC;

--
-- 转存表中的数据 `filternames`
--

INSERT INTO `filternames` (`namestr`) VALUES
(' '),
('*'),
('+'),
('37wan'),
('37玩'),
('3P'),
('4399'),
('8仙'),
('91wan'),
('ADMIN'),
('AIDS'),
('AIDs'),
('AIdS'),
('AIds'),
('ASS'),
('AV电影下载'),
('AV電影下載'),
('Administrator'),
('AiDS'),
('AiDs'),
('AidS'),
('Aids'),
('BITCh'),
('BITch'),
('BItCh'),
('BItch'),
('BLOW'),
('BLOw'),
('BLoW'),
('BLow'),
('BT'),
('BiTCh'),
('BiTch'),
('BitCh'),
('Bitch'),
('BlOW'),
('BlOw'),
('BloW'),
('Blow'),
('Bt'),
('CAO'),
('CAo'),
('CHINA'),
('CHINa'),
('CHInA'),
('CHIna'),
('CHiNA'),
('CHiNa'),
('CHinA'),
('CHina'),
('CaO'),
('Cao'),
('ChINA'),
('ChINa'),
('ChInA'),
('ChIna'),
('ChiNA'),
('ChiNa'),
('ChinA'),
('China'),
('Client'),
('DICK'),
('Dick'),
('FUCK'),
('FUCk'),
('FUcK'),
('FUck'),
('Freetibet'),
('FuCK'),
('FuCk'),
('FucK'),
('Fuck'),
('GAMEMASTER'),
('GM'),
('Gm'),
('H'),
('ID'),
('ISIS'),
('ISIs'),
('ISiS'),
('ISis'),
('IsIS'),
('IsIs'),
('IsiS'),
('Isis'),
('J8'),
('JB'),
('Jb'),
('KEFU'),
('KEFu'),
('KEfU'),
('KEfu'),
('KISS'),
('KISs'),
('KIsS'),
('KIss'),
('KeFU'),
('KeFu'),
('KefU'),
('Kefu'),
('KiSS'),
('KiSs'),
('KisS'),
('Kiss'),
('K他命'),
('ML'),
('NMD'),
('NMd'),
('NND'),
('NNd'),
('NPC'),
('NPc'),
('NmD'),
('Nmd'),
('NnD'),
('Nnd'),
('NpC'),
('Npc'),
('SB'),
('SEX'),
('SEx'),
('SHIT'),
('SHIt'),
('SHiT'),
('SHit'),
('SM'),
('SUCK'),
('SUCk'),
('SUcK'),
('SUck'),
('Sb'),
('SeX'),
('Server'),
('Sex'),
('ShIT'),
('ShIt'),
('ShiT'),
('Shit'),
('Sm'),
('SuCK'),
('SuCk'),
('SucK'),
('Suck'),
('TMD'),
('TMd'),
('TNND'),
('TNNd'),
('TNnD'),
('TNnd'),
('TmD'),
('Tmd'),
('TnND'),
('TnNd'),
('TnnD'),
('Tnnd'),
('U-R'),
('U/R'),
('WEB'),
('aIDS'),
('aIDs'),
('aIdS'),
('aIds'),
('aiDS'),
('aiDs'),
('aidS'),
('aids'),
('bITCh'),
('bITch'),
('bItCh'),
('bItch'),
('bLOW'),
('bLOw'),
('bLoW'),
('bLow'),
('bT'),
('biTCh'),
('biTch'),
('bitCh'),
('bitch'),
('blOW'),
('blOw'),
('bloW'),
('blow'),
('bt'),
('cAO'),
('cAo'),
('cHINA'),
('cHINa'),
('cHInA'),
('cHIna'),
('cHiNA'),
('cHiNa'),
('cHinA'),
('cHina'),
('caO'),
('cao'),
('chINA'),
('chINa'),
('chInA'),
('chIna'),
('chiNA'),
('chiNa'),
('chinA'),
('china'),
('cn'),
('com'),
('dick'),
('fUCK'),
('fUCk'),
('fUcK'),
('fUck'),
('fuCK'),
('fuCk'),
('fucK'),
('fuck'),
('funshion'),
('gM'),
('game'),
('gm'),
('gongchandang'),
('h'),
('iSIS'),
('iSIs'),
('iSiS'),
('iSis'),
('id'),
('isIS'),
('isIs'),
('isiS'),
('isil'),
('isis'),
('j8'),
('jB'),
('jb'),
('kEFU'),
('kEFu'),
('kEfU'),
('kEfu'),
('kISS'),
('kISs'),
('kIsS'),
('kIss'),
('kao'),
('keFU'),
('keFu'),
('kefU'),
('kefu'),
('kiSS'),
('kiSs'),
('kisS'),
('kiss'),
('k粉'),
('master'),
('nMD'),
('nMd'),
('nND'),
('nNd'),
('nPC'),
('nPc'),
('nmD'),
('nmd'),
('nnD'),
('nnd'),
('npC'),
('npc'),
('penis'),
('rivals'),
('sB'),
('sEX'),
('sEx'),
('sHIT'),
('sHIt'),
('sHiT'),
('sHit'),
('sM'),
('sUCK'),
('sUCk'),
('sUcK'),
('sUck'),
('sb'),
('seX'),
('sex'),
('shIT'),
('shIt'),
('shiT'),
('shit'),
('sm'),
('suCK'),
('suCk'),
('sucK'),
('suck'),
('tMD'),
('tMd'),
('tNND'),
('tNNd'),
('tNnD'),
('tNnd'),
('taobao'),
('tmD'),
('tmd'),
('tnND'),
('tnNd'),
('tnnD'),
('tnnd'),
('ur'),
('urban'),
('urban-rivals'),
('webgame'),
('weelaa'),
('　'),
('一中一台'),
('一党专制'),
('一党专政'),
('一国两制'),
('一國兩制'),
('一夜情'),
('一貫道'),
('一贯道'),
('一边一国'),
('一邊一國'),
('一陀糞'),
('一黨專制'),
('一黨專政'),
('丁关根'),
('丁子霖'),
('丁關根'),
('万税'),
('三K黨'),
('三個代表'),
('三去車侖'),
('三去車侖工力'),
('三去车仑'),
('三唑仑'),
('三唑侖'),
('三民主义'),
('三民主義'),
('三班仆人派'),
('三班僕人派'),
('三級片'),
('三级片'),
('三陪'),
('上你'),
('上妳'),
('上海孤兒院'),
('上海幫'),
('上訪'),
('下注'),
('下賤'),
('下體'),
('不滅帝王'),
('不爽不要錢'),
('不玩'),
('专制'),
('专政'),
('世界以利亚福音宣教会'),
('世界以利亞福音宣教會'),
('世界經濟導報'),
('世界維吾爾大會'),
('世界维吾尔大会'),
('丘垂貞'),
('东亚病夫'),
('东北独立'),
('东升'),
('东方闪电'),
('东条英机'),
('东正教'),
('东突'),
('两个中国'),
('两国论'),
('两腿之间'),
('严方军'),
('中俄邊界'),
('中共'),
('中华大陆行政执事站'),
('中华民国'),
('中南海'),
('中国之春'),
('中國之春'),
('中國共産黨'),
('中國和平'),
('中國問題論壇'),
('中國威脅論'),
('中國孤兒院'),
('中國復興論壇'),
('中國猪'),
('中國真實內容'),
('中國社會論壇'),
('中國社會進步黨'),
('中國移動通信'),
('中國論壇'),
('中央委员'),
('中央委員'),
('中央電視臺'),
('中奖'),
('中宣部'),
('中毒圖騰'),
('中毒的圖騰'),
('中獎'),
('中華人民實話實說'),
('中華人民正邪'),
('中華大地'),
('中華大衆'),
('中華大陸行政執事站'),
('中華時事'),
('中華民國'),
('中華真實報道'),
('中華講清'),
('中華養生益智功'),
('主席'),
('主攻指揮官'),
('主神教'),
('主義'),
('乌克兰分离'),
('乔石'),
('习dada'),
('习仲勋'),
('习大大'),
('习近平'),
('习远平'),
('乡巴佬'),
('买毒品'),
('乱交'),
('乱伦'),
('乳交'),
('乳头'),
('乳峰'),
('乳晕'),
('乳暈'),
('乳頭'),
('亂交'),
('亂倫'),
('亂輪'),
('事實獨立'),
('二乙基酰胺发抡'),
('二乙基醯胺發掄'),
('二奶'),
('于幼軍'),
('于永湛'),
('五星紅旗'),
('五星红旗'),
('亚历山大'),
('亞歷山大'),
('交媾'),
('交通部'),
('交配'),
('产权局'),
('亲民党'),
('人人網'),
('人人网'),
('人代会'),
('人代會'),
('人体炸弹'),
('人大'),
('人弹'),
('人彈'),
('人權'),
('人民'),
('人民之聲論壇'),
('人民內情真相'),
('人民報'),
('人民大會堂'),
('人民报'),
('人民真實'),
('人體炸彈'),
('仆街'),
('他嗎的'),
('他妈的'),
('他娘'),
('他媽'),
('他媽的'),
('他干'),
('他幹'),
('他母親'),
('任泽民'),
('任澤民'),
('伊拉克'),
('伊斯兰'),
('伊斯兰国'),
('伊斯蘭'),
('伊斯蘭亞格林尼斯'),
('伊斯蘭國'),
('伊朗'),
('伊莎貝爾'),
('伟哥'),
('伺服器'),
('佈雷爾'),
('佔領中環'),
('何候华'),
('何候華'),
('余英時'),
('佛展千手法'),
('佛教'),
('佛祖'),
('佛蘭克林'),
('作愛'),
('作爱'),
('作秀'),
('你妈'),
('你妈了妹'),
('你妈逼'),
('你娘'),
('你媽'),
('你媽了妹'),
('你媽比'),
('你媽的'),
('你媽逼'),
('你爺 '),
('你說我說論壇'),
('來幹'),
('來插我'),
('來爽我'),
('侍從倫斯韋'),
('侍從貝赫爾特'),
('侧那'),
('侨办'),
('俄國 '),
('保密局'),
('保监会'),
('保監會'),
('保釣'),
('保钓'),
('俞正声'),
('俞正聲'),
('信用危機'),
('修煉'),
('倪育賢'),
('倫功'),
('假庆林'),
('假慶林'),
('假青林'),
('偉哥'),
('做愛'),
('做爱'),
('側那'),
('偷窥'),
('偷窺'),
('傅作义'),
('傅作義'),
('傅鵬'),
('傅鹏'),
('催情药'),
('催情藥'),
('傳染性病'),
('傻B'),
('傻子'),
('傻比'),
('傻逼'),
('傻鳥'),
('僑辦'),
('僕街'),
('僵賊'),
('僵賊民'),
('僵贼民'),
('儂著卵拋'),
('儂著岡巒'),
('元宝'),
('元寶'),
('元老蘭提(沃德）'),
('先奸后杀'),
('先奸後殺'),
('克勞森'),
('克林頓'),
('克林顿'),
('克萊恩'),
('克萊特'),
('兌獎'),
('兑奖'),
('党中央'),
('党主席'),
('內衣'),
('內褲'),
('全國人大'),
('全國兩會'),
('全範圍教會'),
('全能神'),
('全范围教会'),
('兩個中國'),
('兩國論'),
('兩岸三地論壇'),
('兩岸關係'),
('兩會'),
('兩會報道'),
('兩會新聞'),
('兩腿之間'),
('八九'),
('八九風波'),
('八九风波'),
('公安'),
('六合彩'),
('六四'),
('六四运动'),
('六四運動'),
('共产主义'),
('共产党'),
('共党'),
('共匪'),
('共榮圈'),
('共產主義'),
('共產黨'),
('共産'),
('共産主義'),
('共産黨'),
('共軍'),
('共黨'),
('兴奋剂'),
('冈村宁次'),
('冈村秀树'),
('冊那'),
('册那'),
('册那娘餓比'),
('再奸'),
('军国主义'),
('军长发威'),
('农业部'),
('冰後'),
('冰毒'),
('冰粉'),
('凱奧勒尼什'),
('凱爾本'),
('凱爾雷斯'),
('凱特切爾'),
('出售'),
('分裂'),
('分裂中国'),
('分裂中國'),
('分裂祖国'),
('分裂祖國'),
('分隊長施蒂文'),
('切七'),
('列宁'),
('列寧'),
('刘云山'),
('刘伯承'),
('刘军'),
('刘少奇'),
('刘延东'),
('刘淇'),
('删号'),
('刪號'),
('則民'),
('剛比'),
('剛比樣子'),
('劉伯承'),
('劉俊國'),
('劉凱中'),
('劉剛'),
('劉千石'),
('劉國凱'),
('劉士賢'),
('劉少奇'),
('劉山青'),
('劉延東'),
('劉文勝'),
('劉文雄'),
('劉曉波'),
('劉曉竹'),
('劉永川'),
('劉淇'),
('劉華清'),
('劉賓深'),
('劉賓雁'),
('劉軍'),
('劉雲山'),
('劉青'),
('办理文凭'),
('办理证件'),
('助手威爾特'),
('劳动保障部'),
('劳拉'),
('劳教所'),
('動亂'),
('勞動保障部'),
('勞動教養所'),
('勞改'),
('勞教'),
('勞教所'),
('包皮'),
('北京之春'),
('北京當局'),
('北大三角地論壇'),
('北美自由論壇'),
('北韓'),
('十八摸'),
('十年动乱石进'),
('十年動亂石進'),
('升天'),
('午夜'),
('华国锋'),
('华建敏'),
('华盛顿'),
('卓伯源'),
('卖号'),
('卖毒品'),
('卖淫'),
('卖逼'),
('南华早报'),
('南大自由論壇'),
('南联盟'),
('南聯盟'),
('南華早報'),
('南蛮'),
('南蛮子'),
('南蠻'),
('南蠻子'),
('博訊'),
('博讯'),
('占中'),
('占领中环'),
('卡斯楚'),
('卡斯特罗'),
('卫生部'),
('原子弹'),
('原子彈'),
('原子能机构'),
('原子能機構'),
('去你媽的'),
('参事室'),
('參事室'),
('友好的魯德'),
('双峰微颤'),
('双飞'),
('反人類'),
('反党'),
('反共'),
('反动'),
('反動'),
('反华'),
('反封鎖'),
('反封鎖技術'),
('反恐委员会'),
('反恐委員會'),
('反政府'),
('反日'),
('反社會'),
('反腐敗論壇'),
('反華'),
('反革命'),
('反黨'),
('发伦'),
('发伦功'),
('发奖'),
('发展与改革委员会'),
('发展和改革委员会'),
('发抡功'),
('发改委'),
('发票'),
('发论'),
('发论公'),
('发论功'),
('发轮'),
('发骚'),
('受虐狂'),
('变态'),
('口交'),
('古柯碱'),
('古柯鹼'),
('古龍祭壇'),
('叫床'),
('叫春'),
('可卡叶'),
('可卡因'),
('可卡葉'),
('可待因'),
('台办'),
('台湾'),
('台湾党'),
('台湾共产党'),
('台湾国'),
('台湾岛国'),
('台湾帝国'),
('台湾民国'),
('台湾狗'),
('台湾独立'),
('台独'),
('台独万岁'),
('台独分子'),
('台獨'),
('台獨分子'),
('台獨萬歲'),
('台联'),
('台聯'),
('台辦'),
('史萊姆'),
('史萊姆王'),
('史達林'),
('叶剑英'),
('司徒華'),
('司法部'),
('司馬晋'),
('司馬璐'),
('叼你媽'),
('吃大便'),
('吃屎'),
('吉跋猫'),
('吉跋貓'),
('同一教'),
('后庭'),
('吕秀莲'),
('吗啡'),
('吗比'),
('吗的'),
('吟稻雁'),
('吳仁華'),
('吳儀'),
('吳學燦'),
('吳學璨'),
('吳宏達'),
('吳官正'),
('吳幫國'),
('吳弘達'),
('吳志芳'),
('吳懿'),
('吳敦義'),
('吳方城'),
('吳淑珍'),
('吳百益'),
('吳育升'),
('吳邦國'),
('吴仪'),
('吴官正'),
('吴帮国'),
('吴懿'),
('吴邦国'),
('吸收的圖騰'),
('吸毒'),
('吸血獸'),
('吹喇叭'),
('吹箫'),
('吹簫'),
('呂京花'),
('呂秀蓮'),
('呆卵'),
('周健康'),
('周守訓 '),
('周小康'),
('周总理'),
('周恩來'),
('周恩来'),
('周永康'),
('周總理'),
('周鋒鎖'),
('呼喊派'),
('和鍋槍'),
('和锅枪'),
('哈爾羅尼'),
('唐家璇'),
('唐家璿'),
('唐柏橋'),
('商务部'),
('商務部'),
('啊無卵'),
('善惡有報'),
('喬伊'),
('喬石'),
('喷你'),
('嗎啡'),
('嗎比'),
('嗎的'),
('嗑药'),
('嗑藥'),
('噴你'),
('嚴家其'),
('嚴家祺'),
('嚴方軍'),
('四人帮'),
('四人幫'),
('四川獨'),
('四川獨立'),
('回回'),
('回教'),
('回族人'),
('回族人吃猪'),
('回族人吃猪肉'),
('回族人吃豬'),
('回族人吃豬肉'),
('回民'),
('回民吃猪'),
('回民吃猪肉'),
('回民吃豬'),
('回民吃豬肉'),
('回民暴動'),
('回良玉'),
('国内动态清样'),
('国内动态详情'),
('国务委员'),
('国务院'),
('国安局'),
('国家主席'),
('国家主要部委'),
('国家发展与改革委员会'),
('国家发展和改革委员会'),
('国家民委'),
('国民党'),
('国管局'),
('国防科工委'),
('国防部'),
('国际法院'),
('圆满'),
('國內動態清樣'),
('國內動態詳情'),
('國務委員'),
('國務院'),
('國安局'),
('國家主席'),
('國家主要部委'),
('國家安全'),
('國家機密'),
('國家民委'),
('國家發展和改革委員會'),
('國家發展與改革委員會'),
('國民黨'),
('國管局'),
('國賊'),
('國軍'),
('國防科工委'),
('國防部'),
('國際法院'),
('圓滿'),
('圖書管理員卡特'),
('團員馬爾汀'),
('團長戈登'),
('圣女峰'),
('圣战'),
('圣母'),
('地下教會'),
('地藏'),
('坐台'),
('坐庄'),
('坐莊'),
('垃圾'),
('埃斯萬'),
('埃裏克蘇特勤'),
('基地組織'),
('基地组织'),
('基督'),
('基督教'),
('塔內'),
('塔利班'),
('塔烏'),
('塞白'),
('墨索里尼'),
('士兵管理員瓦爾臣'),
('处女'),
('处男'),
('外交與方略'),
('外交論壇'),
('外交部'),
('外挂'),
('外掛'),
('多維'),
('多维'),
('夜情'),
('夜話紫禁城'),
('夢遺'),
('大中國論壇'),
('大中華論壇'),
('大便'),
('大卫教'),
('大参考'),
('大參考'),
('大史紀'),
('大史記'),
('大奶媽'),
('大家論壇'),
('大师'),
('大師'),
('大東亞'),
('大東亞共榮'),
('大法'),
('大波波'),
('大玩'),
('大紀元'),
('大紀元新聞網'),
('大紀園'),
('大纪元'),
('大纪元新闻网'),
('大血比'),
('大衆真人真事'),
('大衛教'),
('大鶏巴'),
('大麻'),
('天主教'),
('天安門'),
('天安門一代'),
('天安門事件'),
('天安門屠殺'),
('天安門錄影帶'),
('天安门事件'),
('天父的儿女'),
('天父的兒女'),
('天皇陛下'),
('天閹'),
('太子党'),
('太监'),
('太監'),
('夫妻床上激情自拍'),
('央視內部晚會'),
('奥巴马'),
('奥马尔'),
('奧倫'),
('奧克拉'),
('奧利弗'),
('奧巴馬'),
('奧拉德'),
('奧特蘭'),
('奧馬爾'),
('奧魯奇'),
('女主人羅姬馬莉'),
('女幹'),
('奴隸魔族士兵'),
('奶'),
('奶娘'),
('奶子'),
('奶頭'),
('奸'),
('她娘'),
('她媽'),
('如來'),
('如来'),
('妈'),
('妈比'),
('妈的'),
('妓'),
('妳妈'),
('妳娘'),
('妳娘的'),
('妳媽'),
('妳老母的'),
('姚文元'),
('姚月謙'),
('姚羅'),
('姣西'),
('姥'),
('姬勝德'),
('威而柔'),
('威而鋼'),
('威而钢'),
('娘'),
('娘餓比'),
('婆'),
('婊'),
('婊子養的 '),
('媽'),
('媽B'),
('媽批'),
('媽比'),
('媽的'),
('嫖娼'),
('嫖客'),
('嫩b'),
('子女任职名单'),
('子女任職名單'),
('子宫'),
('子宮'),
('孙中山'),
('孙文'),
('孙逸仙'),
('学潮'),
('学运'),
('孫中山'),
('孫大千'),
('孫文'),
('孫逸仙'),
('學潮'),
('學聯'),
('學自聯'),
('學運'),
('宇明網'),
('安倍晉三'),
('安倍晋三'),
('安全局'),
('安南'),
('安培晉三'),
('安培晋三'),
('安非他命'),
('宋書元'),
('宋楚瑜'),
('宋祖英'),
('宗教'),
('官商勾結'),
('官商勾结'),
('官方'),
('官逼民反'),
('实际神'),
('审查'),
('客.服'),
('客戶服務'),
('客户服务'),
('客服'),
('宾周'),
('密宗'),
('密洞'),
('寇晓伟'),
('寇曉偉'),
('富兰克林'),
('實際神'),
('審查'),
('寶石商人'),
('导弹'),
('封印的靈魂騎士'),
('封從德'),
('封殺'),
('射了還說要'),
('射精'),
('將則民'),
('專制'),
('專政'),
('尉健行'),
('導師'),
('導彈'),
('小B樣'),
('小参考'),
('小參考'),
('小姐'),
('小姐兼职'),
('小姐兼職'),
('小比樣'),
('小泉'),
('小泉純一郎'),
('小穴'),
('小靈通'),
('小鶏鶏'),
('尖閣列島'),
('尖阁列岛'),
('尤比亞'),
('尹慶民'),
('尻'),
('尼克松'),
('尼克森'),
('尼奧夫'),
('尾申鯨'),
('尾申鲸'),
('屁眼'),
('屄'),
('届中央政治局委員'),
('屠杀'),
('屠殺'),
('山口組'),
('山本五十六'),
('岡巒'),
('岡村寧次'),
('岡村秀樹'),
('崗哨士兵'),
('巡查'),
('工自聯'),
('巨槌騎兵'),
('巨鐵角哈克'),
('巴倫侍從'),
('巴倫坦'),
('布什'),
('布朗'),
('布莱尔'),
('布萊爾'),
('布雷尔'),
('布雷爾'),
('希拉克'),
('希望之声'),
('希望之聲'),
('希特勒'),
('帝国主义'),
('帝國主義'),
('帝順'),
('帝顺'),
('帳號'),
('常勁'),
('常受教'),
('幹bi'),
('幹一家'),
('幹他'),
('幹你'),
('幹你娘'),
('幹你老母'),
('幹你老比'),
('幹全家'),
('幹她'),
('幹幹幹'),
('幹死'),
('幹死你'),
('幹比'),
('幹的你'),
('幹逼'),
('幼齒'),
('幼龍'),
('广电总局'),
('废物'),
('庭院警衛兵'),
('廉政大論壇'),
('廖錫龍 '),
('廢墟守護者'),
('廢物'),
('廣聞'),
('廣電總局'),
('建國黨'),
('开房'),
('异型叛軍'),
('异見人士'),
('异議人士'),
('弓虽女干'),
('弓雖'),
('弓雖女幹'),
('引導'),
('张国栋'),
('张小平'),
('张德江'),
('张春桥'),
('张朝阳'),
('张潮阳'),
('张磊'),
('张立昌'),
('张高丽'),
('張伯笠'),
('張偉國'),
('張健'),
('張博雅'),
('張國棟'),
('張小平'),
('張德江'),
('張志清'),
('張春橋'),
('張昭富'),
('張朝陽'),
('張林'),
('張清芳'),
('張溫鷹'),
('張潮陽'),
('張磊'),
('張立昌'),
('張鋼'),
('張高麗'),
('強姦'),
('強姦犯'),
('強效失意藥'),
('強暴'),
('強硬發言'),
('強衛'),
('强卫'),
('强奸'),
('强奸犯'),
('强效失意药'),
('强暴'),
('强硬发言'),
('彈劾'),
('彭mama'),
('彭丽媛'),
('彭德怀'),
('彭德懷'),
('彭真'),
('彭麗媛'),
('彭麻麻'),
('後庭'),
('徐光春'),
('徐向前'),
('徐國舅'),
('徐才厚'),
('徒弟会'),
('徒弟會'),
('德維爾'),
('思科羅'),
('性事'),
('性交'),
('性奴'),
('性愛'),
('性欲'),
('性無能'),
('性爱'),
('性病'),
('性虐'),
('性虐待'),
('性高潮'),
('总局'),
('总理'),
('恐怖'),
('恐怖主義'),
('恩格斯'),
('情婦'),
('情獸'),
('情色'),
('意志不堅的圖騰'),
('愛液'),
('愛滋'),
('愛滋病'),
('慶紅'),
('憂鬱的艾拉'),
('懂文华'),
('懂文華'),
('懒教'),
('懶教'),
('懷特'),
('戈揚'),
('戈瑞爾德'),
('成人'),
('成人影片'),
('我咧干'),
('我咧幹'),
('我奸'),
('我干'),
('我幹'),
('我操'),
('我日'),
('我日你'),
('战牌'),
('戰牌'),
('戳你'),
('戳那嗎B'),
('戳那嗎比'),
('戳那嗎逼'),
('戴晶'),
('戴海静'),
('戴海靜'),
('戴相龍'),
('戴維教'),
('戴维教'),
('房事'),
('手淫'),
('扎卡維是英雄'),
('扎卡维'),
('打倒共产党'),
('打倒共產黨'),
('打倒国民党'),
('打倒國民黨'),
('打炮'),
('打飛機'),
('抑制剂'),
('抑制劑'),
('投毒杀人'),
('投毒殺人'),
('抢劫'),
('押大'),
('押小'),
('押注'),
('抽你丫的'),
('抽头'),
('抽奖'),
('抽獎'),
('抽頭'),
('拉姆斯菲尔德'),
('拉姆斯菲爾德'),
('拉登'),
('拉皮條'),
('拍肩神药'),
('拍肩神藥'),
('拐卖'),
('拐賣'),
('招鶏'),
('拿破仑'),
('拿破崙'),
('持不同政見 '),
('指导员'),
('指導員'),
('指點江山論壇'),
('挨球'),
('捏你鶏巴'),
('换妻'),
('掄功'),
('排泄'),
('推油'),
('插你媽'),
('插你爺爺'),
('插深些'),
('插那嗎B'),
('插那嗎比'),
('插那嗎逼'),
('換妻'),
('揭批書'),
('援交'),
('援交妹'),
('搖頭丸'),
('搖頭玩'),
('搞基'),
('搞栗棒'),
('搶劫'),
('摇头丸'),
('摇头玩'),
('摩門教'),
('摩门教'),
('摸你鶏巴'),
('摸咪咪'),
('撒切尔'),
('撸管'),
('擇民'),
('擊倒圖騰'),
('擊傷的圖騰'),
('操'),
('操你媽'),
('操你爺爺'),
('操那嗎B'),
('操那嗎比'),
('操那嗎逼'),
('操鶏'),
('擼管'),
('支那'),
('放蕩'),
('政变'),
('政府'),
('政權'),
('政治'),
('政治反对派'),
('政治反對派'),
('政治犯'),
('政變'),
('教育部'),
('教養院'),
('數據中國'),
('文化部'),
('文殊'),
('文物局'),
('斧头镰刀'),
('斧頭鐮刀'),
('斯大林'),
('斯皮爾德'),
('斯諾'),
('新党'),
('新手訓練營'),
('新生網'),
('新疆7.5'),
('新疆7.5事件'),
('新疆75'),
('新疆75事件'),
('新疆分裂'),
('新疆国'),
('新疆國'),
('新疆独立'),
('新疆獨'),
('新疆獨立'),
('新約教會'),
('新约教会'),
('新義安'),
('新聞出版總署'),
('新聞出版署'),
('新聞封鎖'),
('新聞管制'),
('新華內情'),
('新華舉報'),
('新華通論壇'),
('新觀察論壇'),
('新語絲'),
('新闻出版总署'),
('新闻出版署'),
('新闻管制'),
('新黨'),
('方勵之'),
('於永湛'),
('旅游局'),
('旅遊局'),
('无帮国'),
('无帮过'),
('无界浏览器'),
('无邦国'),
('日'),
('日你'),
('日你媽'),
('日你爺爺'),
('日內瓦金融'),
('日本帝国'),
('日本帝國'),
('日朱駿'),
('日死'),
('日軍'),
('早泄'),
('早洩'),
('昆圖'),
('明慧網'),
('明慧网'),
('昏药'),
('昏藥'),
('昏迷圖騰'),
('易丹軒'),
('春夏自由論壇'),
('春药'),
('春藥'),
('時事論壇'),
('時代論壇'),
('晚年周恩來'),
('普京'),
('普賢'),
('普贤'),
('暗黑法師'),
('暴乱'),
('暴亂'),
('暴动'),
('暴動'),
('暴徒'),
('暴熱的戰士'),
('暴躁的城塔野獸'),
('暴躁的警衛兵靈魂'),
('暴躁的馬杜克'),
('暴風亡靈'),
('曹刚川'),
('曹剛川'),
('曹長青'),
('曼德拉'),
('曾培炎'),
('曾庆红'),
('曾慶紅'),
('月經'),
('月经'),
('服务器'),
('服务天使'),
('服务管理'),
('服務天使'),
('服務管理'),
('朝鮮'),
('朝鲜'),
('木子論壇'),
('本·拉登'),
('朱容基'),
('朱容雞'),
('朱容鸡'),
('朱德'),
('朱总理'),
('朱溶剂'),
('朱溶劑'),
('朱熔基'),
('朱立倫'),
('朱總理'),
('朱鎔基'),
('朱镕基'),
('朱雀堂'),
('朱駿'),
('朱鳳芝'),
('机八'),
('机叭'),
('机巴'),
('机掰'),
('杀'),
('杀人'),
('杀人犯'),
('杂种'),
('李先念'),
('李克強'),
('李克强'),
('李大师'),
('李大師'),
('李大釗'),
('李大钊'),
('李宏志'),
('李宏旨'),
('李小鵬'),
('李山'),
('李岚清'),
('李嵐清'),
('李弘旨'),
('李志綏'),
('李慶安'),
('李慶華'),
('李旺陽'),
('李月月鳥'),
('李洪寬'),
('李洪志'),
('李淑嫻'),
('李源潮'),
('李瑞环'),
('李瑞環'),
('李登輝'),
('李登辉'),
('李磕墙'),
('李磕牆'),
('李祿'),
('李紅志'),
('李紅痔'),
('李總理'),
('李總統'),
('李繼耐'),
('李红志'),
('李老師'),
('李肇星'),
('李蘭菊'),
('李錄'),
('李鐵映'),
('李铁映'),
('李長春'),
('李长春'),
('李閩榕'),
('李闽榕'),
('李鵬'),
('李鹏'),
('杜冷丁'),
('杜魯門'),
('杜鲁门'),
('来干'),
('来插我'),
('来爽我'),
('杨尚昆'),
('杨牧之'),
('東亞'),
('東亞病夫'),
('東北獨立'),
('東升'),
('東南西北論談'),
('東土耳其斯坦'),
('東方時空'),
('東方紅時空'),
('東方閃電'),
('東條'),
('東條英機'),
('東正教'),
('東社'),
('東突'),
('東突暴動'),
('東突獨立'),
('東西南北論壇'),
('東部地下水路'),
('東院看守'),
('林业局'),
('林佳龍'),
('林保華'),
('林信義'),
('林彪'),
('林業局'),
('林正勝'),
('林肯'),
('林重謨'),
('林長盛'),
('枪决'),
('枪支弹药'),
('柯建銘'),
('柯賜海'),
('柴契爾'),
('柴玲'),
('校內網'),
('校内网'),
('核工业基地'),
('核工業基地'),
('核武器'),
('核潛艇'),
('核潜艇'),
('格雷(關卡排名管理者)'),
('格魯'),
('格魯(城鎮移動)'),
('桂晓风'),
('桂曉風'),
('档案局'),
('梅毒'),
('梅花網'),
('梅花网'),
('梦遗'),
('楊周'),
('楊尚昆'),
('楊巍'),
('楊建利'),
('楊懷安'),
('楊月清'),
('楊牧之'),
('槍支彈藥'),
('槍決'),
('樊金源'),
('橋侵襲兵'),
('機八'),
('機叭'),
('機巴'),
('機掰'),
('檔案局'),
('欠人騎'),
('欠人骑'),
('欠干'),
('欠幹'),
('欠騎'),
('欠骑'),
('欲火焚身'),
('欽本立'),
('歌功頌德'),
('正義黨論壇'),
('正見網'),
('殺'),
('殺人'),
('殺人犯'),
('殺你一家'),
('殺你全家'),
('毀滅射手'),
('毀滅步兵'),
('毀滅騎士'),
('母'),
('毒品'),
('比樣'),
('毛XX'),
('毛一鮮'),
('毛一鲜'),
('毛主席'),
('毛厕洞'),
('毛厠洞'),
('毛廁洞'),
('毛泽东'),
('毛澤東'),
('毛片'),
('毛盘'),
('毛盤'),
('毛賊'),
('毛賊東'),
('毛贼东'),
('民主'),
('民主党'),
('民主墻'),
('民主潮'),
('民主黨'),
('民国'),
('民國'),
('民意論壇'),
('民政部'),
('民聯'),
('民航局'),
('民运'),
('民进党'),
('民進黨'),
('民運'),
('民陣'),
('气象局'),
('氢弹'),
('氣象局'),
('氫彈'),
('水利部'),
('水去車侖'),
('水去车仑'),
('江Core'),
('江主席'),
('江八'),
('江八點'),
('江則民'),
('江戏子'),
('江戲子'),
('江折民'),
('江择民'),
('江擇民'),
('江核心'),
('江泽民'),
('江澤慧'),
('江澤民'),
('江独裁'),
('江猪'),
('江獨裁'),
('江綿恒'),
('江羅'),
('江豬'),
('江賊'),
('江賊民'),
('江贼民'),
('江青'),
('汪洋'),
('沃尔开西'),
('沃爾開西'),
('沈仁干'),
('沈仁幹'),
('沉睡圖騰'),
('河殇'),
('河殤'),
('法(輪)功'),
('法(轮)功'),
('法~倫'),
('法~淪'),
('法~綸'),
('法~論'),
('法~輪'),
('法仑'),
('法侖'),
('法克魷'),
('法克鱿'),
('法制办'),
('法制辦'),
('法功'),
('法十輪十功'),
('法国'),
('法國'),
('法愣'),
('法掄'),
('法掄功'),
('法淪'),
('法爾卡'),
('法綸'),
('法西斯'),
('法謫'),
('法謫功'),
('法輪'),
('法輪功'),
('法輪大法'),
('法轮'),
('法轮功'),
('法轮大法'),
('泡沫經濟'),
('波霸'),
('泰奴橋掠奪者'),
('泰奴橋警衛兵'),
('洗脑班'),
('洗腦'),
('洗腦班'),
('洛克菲爾特'),
('洪傳'),
('洪兴'),
('洪哲勝'),
('洪志'),
('洪興'),
('活动管理员'),
('活動 '),
('活動管理員'),
('流氓'),
('测拿'),
('测绘局'),
('海洛因'),
('淋病'),
('淘宝'),
('淘寶'),
('淩鋒'),
('淫'),
('淫乱'),
('淫亂'),
('淫娃'),
('淫水'),
('淫汁'),
('淫洞'),
('淫液'),
('淫湿'),
('淫濕'),
('淫秽'),
('淫穢'),
('淫穴'),
('淫蕩'),
('淫貨'),
('淫賤'),
('混亂的圖騰'),
('混沌决'),
('混沌決'),
('渣波波'),
('温假饱'),
('温加宝'),
('温家保'),
('温家宝'),
('温家饱'),
('温总理'),
('温馨'),
('測拿'),
('測繪局'),
('港澳办'),
('港澳辦'),
('港独'),
('游戏'),
('游戏管理员'),
('游戲管理員'),
('游蕩爪牙'),
('游蕩的僵尸'),
('游蕩的士兵'),
('游行'),
('游錫坤'),
('湖岸哨兵隊長'),
('湖岸警衛兵'),
('湖岸護衛兵'),
('湯光中'),
('湿了'),
('溫B'),
('溫假飽'),
('溫元凱'),
('溫加寶'),
('溫家保'),
('溫家寶'),
('溫家飽'),
('溫比'),
('溫總理'),
('溫逼'),
('溫馨'),
('滥交'),
('滾那嗎'),
('滾那嗎B'),
('滾那嗎瘟比'),
('滾那嗎老比'),
('滾那嗎錯比'),
('漁夫菲斯曼'),
('漢奸'),
('潑婦'),
('潘國平'),
('潛烈蟹'),
('潜烈蟹'),
('澤夫'),
('澤民'),
('澳洲光明網'),
('澳洲光明网'),
('激情'),
('濕了'),
('濕了還說不要'),
('濕了還說要'),
('濫B'),
('濫交'),
('濫比'),
('濫貨'),
('濫逼'),
('火棒'),
('灵仙真佛宗'),
('灵灵教'),
('烂人'),
('烂货'),
('烂逼'),
('烂鸟'),
('烏克蘭分離'),
('烟草局'),
('热比娅'),
('热那亚'),
('無幫國'),
('無幫過'),
('無界流覽器'),
('無界瀏覽器'),
('無邦國'),
('煉功'),
('煙草局'),
('煞笔'),
('煞筆'),
('熱比婭'),
('熱站政論網'),
('熱那亞'),
('燕玲論壇'),
('燕玲论坛'),
('爛B'),
('爛人'),
('爛比'),
('爛袋'),
('爛貨'),
('爛逼'),
('爛鳥'),
('爭鳴論壇'),
('爱液'),
('爱滋'),
('爷'),
('爸'),
('爹'),
('爺'),
('爽你'),
('牛B'),
('牛头马面'),
('牛比'),
('牛逼'),
('牛頭馬面'),
('特朗普'),
('狗娘养的'),
('狗娘養的'),
('狗杂种'),
('狗狼養的'),
('狗誠'),
('狗雜種'),
('狗養'),
('狡猾的達夫'),
('独立'),
('独立台湾会'),
('猥亵'),
('猥琐'),
('猥瑣'),
('猥褻'),
('猪容基'),
('猪操'),
('猪猡'),
('猪聋畸'),
('猪聾畸'),
('獨夫'),
('獨立'),
('獨立臺灣會'),
('獨裁'),
('獨裁政治'),
('獻祭的圖騰'),
('玄武堂'),
('玉杵'),
('王世勛'),
('王世堅'),
('王丹'),
('王乐泉'),
('王兆国'),
('王兆國'),
('王光美'),
('王八蛋'),
('王刚'),
('王剛'),
('王太华'),
('王太華'),
('王宝森'),
('王寶森'),
('王岐山'),
('王昊'),
('王樂泉'),
('王洪文'),
('王涵萬'),
('王滬寧'),
('王潤生'),
('王秀麗'),
('王立军'),
('王立軍'),
('王超華'),
('王軍濤'),
('王輔臣'),
('王震'),
('班禅'),
('班禪'),
('現金'),
('現金交易'),
('瑞士金融大學'),
('瑪雅'),
('瑪麗亞'),
('生命分流的圖騰'),
('生孩子沒屁眼'),
('產權局'),
('田紀雲'),
('田纪云'),
('由喜貴'),
('甲庆林'),
('甲慶林'),
('电监会'),
('疆独'),
('疆獨'),
('痴拈'),
('痴鳩'),
('瘟家宝'),
('瘟家寶'),
('瘸腿帮'),
('瘸腿幫'),
('登輝'),
('發倫'),
('發倫功'),
('發展和改革委員會'),
('發展與改革委員會'),
('發掄'),
('發掄功'),
('發改委'),
('發楞'),
('發正念'),
('發獎'),
('發票'),
('發論'),
('發論公'),
('發論功'),
('發輪'),
('發騷'),
('白夢'),
('白痴'),
('白癡'),
('白皮書'),
('白立樸'),
('白粉'),
('白莲教'),
('白蓮教'),
('白虎堂'),
('皇軍'),
('皮条'),
('皮條'),
('皮條客'),
('监狱'),
('监督'),
('监管'),
('盗窃犯'),
('盛華仁'),
('盜竊犯'),
('監獄'),
('監督'),
('監管'),
('監視塔'),
('監視塔哨兵'),
('監視塔哨兵隊長'),
('盧卡'),
('盧西德'),
('看下'),
('看中國'),
('真主安拉'),
('真善忍'),
('真理教'),
('瞞報'),
('矯健的馬努爾'),
('石化圖騰'),
('石宗源'),
('石峰'),
('石拳戰鬥兵'),
('砍翻一條街'),
('破坏'),
('破壞'),
('破鞋'),
('硬挺'),
('硬直圖騰'),
('碎片製造商人蘇克'),
('碎片製造商人馬克'),
('示威'),
('社會主義'),
('社科院'),
('祖宗'),
('神婆'),
('神汉'),
('神漢'),
('神社'),
('神經病'),
('神经病'),
('神通加持法'),
('禁书'),
('禁書'),
('福利'),
('离长春'),
('禽獸'),
('私?服'),
('私人伺服器'),
('私人服务器'),
('私服'),
('私處'),
('科萊爾'),
('稅力'),
('稅務總局'),
('程凱'),
('程鐵軍'),
('税务总局'),
('穆斯林'),
('穆罕默德'),
('積克館'),
('空氣精靈'),
('空虛之地'),
('空虛的伊坤'),
('突尼斯'),
('窃听器'),
('竊聽器'),
('章孝嚴'),
('笨蛋'),
('筹码'),
('管理'),
('管理员'),
('管理員'),
('簡肇棟'),
('籌碼'),
('粉飾太平'),
('粥健康'),
('粥永康'),
('粮食局'),
('精子'),
('精液'),
('糞便'),
('糧食局'),
('系統'),
('系統公告'),
('系统'),
('糾察員'),
('約炮'),
('紅炎猛獸'),
('紅燈區'),
('紅色恐怖'),
('紅衛兵'),
('納粹'),
('純一郎'),
('紮卡維'),
('絕望之地'),
('統戰'),
('統獨'),
('統獨論壇'),
('經文'),
('經濟社會理事會'),
('經社理事會'),
('經血'),
('維吾爾大會'),
('維護'),
('網特'),
('網禪'),
('網管'),
('綿恒'),
('締順'),
('緣圈圈'),
('總局'),
('總理'),
('纠察员'),
('红卫兵'),
('约炮'),
('纯一郎'),
('纳粹'),
('经济社会理事会'),
('经社理事会'),
('维吾尔大会'),
('维护'),
('缔顺'),
('罂粟'),
('罂粟壳'),
('罌粟'),
('罌粟殼'),
('网管'),
('罗干'),
('罗荣桓'),
('羅幹'),
('羅志明'),
('羅文嘉'),
('羅榮桓'),
('羅福助'),
('羅禮詩'),
('美利坚'),
('美利堅'),
('美国'),
('美国之音'),
('美國'),
('美國之音'),
('美國佬'),
('美國參考'),
('群P'),
('群交'),
('習dada'),
('習仲勳'),
('習大大'),
('習近平'),
('習遠平'),
('老土'),
('老毛子'),
('老虎机'),
('老虎機'),
('耶和华'),
('耶和華'),
('耶稣'),
('耶穌'),
('耶苏'),
('耶蘇'),
('聂荣臻'),
('联合国'),
('联大'),
('联易'),
('聖女峰'),
('聖射手'),
('聖戰'),
('聖母'),
('聯合國'),
('聯大'),
('聯易'),
('聯總'),
('聶榮臻'),
('肉体'),
('肉壶'),
('肉壺'),
('肉棒'),
('肉欲'),
('肉體'),
('肏'),
('肘永康'),
('肛'),
('肛門'),
('胡主席'),
('胡乔木'),
('胡喬木'),
('胡志明'),
('胡总书记'),
('胡惊涛'),
('胡景涛'),
('胡景濤'),
('胡紧套'),
('胡紧掏'),
('胡紧涛'),
('胡緊套'),
('胡緊掏'),
('胡緊濤'),
('胡總書記'),
('胡耀邦'),
('胡錦淘'),
('胡錦滔'),
('胡錦濤'),
('胡锦涛'),
('胡锦淘'),
('胡驚濤'),
('能樣'),
('膏药旗'),
('膏藥旗'),
('自制手枪'),
('自已的故事'),
('自慰'),
('自杀'),
('自殺'),
('自民党'),
('自民黨'),
('自治机关'),
('自治機關'),
('自焚'),
('自由民主論壇'),
('自由民主论坛'),
('自製手槍'),
('臭机'),
('臭机八'),
('臭機'),
('臭機八'),
('臭西'),
('臭雞'),
('臭雞巴'),
('臭鸡'),
('臭鸡巴'),
('臺灣'),
('臺灣共產黨'),
('臺灣共産黨'),
('臺灣國'),
('臺灣島國'),
('臺灣帝國'),
('臺灣建國運動組織'),
('臺灣政論區'),
('臺灣民國'),
('臺灣狗'),
('臺灣獨'),
('臺灣獨立'),
('臺灣自由聯盟'),
('臺灣青年獨立聯盟'),
('臺灣黨'),
('臺盟'),
('興奮劑'),
('舊斗篷哨兵'),
('舔西'),
('色情'),
('艾森豪'),
('艾森豪威尔'),
('艾滋病'),
('艾麗絲'),
('花柳'),
('苏家屯'),
('苯比'),
('英雄紀念碑'),
('英雄纪念碑'),
('茉莉花'),
('茉莉花革命'),
('茎'),
('草你媽'),
('草擬媽'),
('草泥馬'),
('草泥马'),
('荊棘護衛兵 '),
('荡妇'),
('莖候佳陰'),
('莫偉强'),
('莫索裡尼'),
('莫索里尼'),
('菊花蚕'),
('菊花蠶'),
('華國鋒'),
('華夏文摘'),
('華岳時事論壇'),
('華建敏'),
('華盛頓'),
('華語世界論壇'),
('華通時事論壇'),
('萊特'),
('萨达姆'),
('萨马兰奇'),
('萬曉東'),
('萬潤南'),
('萬稅'),
('萬維讀者論壇'),
('萬里'),
('葉劍英'),
('葉菊蘭'),
('董建华'),
('董建華'),
('董文华'),
('董文華'),
('董賤華'),
('董贱华'),
('蒂順'),
('蒂顺'),
('蒋中正'),
('蒋介石'),
('蒋经国'),
('蒋达德'),
('蒙古独立'),
('蒙古獨'),
('蒙古獨立'),
('蒙古达子'),
('蒙古達子'),
('蒙古鞑子'),
('蒙古韃子'),
('蒙塵藥'),
('蒙尘药'),
('蒙独'),
('蒙獨'),
('蔡啓芳'),
('蔡崇國'),
('蔡英文'),
('蔣中正'),
('蔣介石'),
('蔣經國'),
('蔣達德'),
('蕩婦'),
('薄一波'),
('薄熙來'),
('薄熙来'),
('薑春雲'),
('薛偉'),
('薩達姆'),
('薩馬蘭奇'),
('藏复'),
('藏妇会'),
('藏婦會'),
('藏独'),
('藏獨'),
('藏複'),
('藏青'),
('藏青会'),
('藏青會'),
('藥材商人蘇耐得'),
('藥水'),
('蘇南成'),
('蘇家屯'),
('蘇拉'),
('蘇曉康'),
('蘇特勒守護兵'),
('蘇特勤'),
('蘇特勤護衛兵'),
('蘇特勤魔法師'),
('蘇盈貴'),
('蘇紹智'),
('蘇菲爾'),
('蘇貞昌'),
('蘭迪'),
('蘿拉'),
('虎門'),
('虎门'),
('虐待'),
('處女'),
('處女膜'),
('處男'),
('虛弱圖騰'),
('虛無的飽食者'),
('蠢猪'),
('蠢豬'),
('血腥'),
('街头对抗'),
('街頭對抗'),
('衛生部'),
('被立王'),
('袭近平'),
('裏菲斯'),
('襲近平'),
('西哈努克'),
('西藏'),
('西藏314'),
('西藏314事件'),
('西藏分裂'),
('西藏国'),
('西藏國'),
('西藏独立'),
('西藏獨'),
('西藏獨立'),
('西藏自由'),
('視頻'),
('親日'),
('親民黨'),
('親美'),
('覽叫'),
('觀世音'),
('觀音法門'),
('观世音'),
('观音法门'),
('览叫'),
('計生委'),
('設備'),
('許信良'),
('許家屯'),
('許財利'),
('論壇管理員'),
('諾姆'),
('謀殺'),
('講法'),
('謝中之'),
('謝深山'),
('謝選駿'),
('謝長廷'),
('警匪一家'),
('議員斯格文德'),
('議長阿茵斯塔'),
('護法'),
('變態'),
('讓你操'),
('计生委'),
('设备'),
('谋杀'),
('豐饒的果實'),
('豬容基'),
('豬玀'),
('貝尤爾'),
('貝肉'),
('貞操'),
('財政部'),
('販毒'),
('貫通兩極法'),
('買毒品'),
('費良勇'),
('費鴻泰'),
('賀國強'),
('賀國强'),
('賀過牆'),
('賀龍'),
('資本主義'),
('賈廷安'),
('賈慶林'),
('賈育台'),
('賊民'),
('賓周'),
('賣國'),
('賣毒品'),
('賣比'),
('賣淫'),
('賣號'),
('賣逼'),
('賣騷'),
('賤'),
('賤B'),
('賤bi'),
('賤人'),
('賤比'),
('賤種'),
('賤貨'),
('賤逼'),
('賬號'),
('賭博'),
('賭球'),
('賭馬'),
('賴士葆'),
('賴昌星'),
('贝肉'),
('财政部'),
('账号'),
('贩毒'),
('贪玩'),
('贺国强'),
('贺过墙'),
('贺龙'),
('贾庆林'),
('赌博'),
('赌球'),
('赌马'),
('赖昌星'),
('赤匪'),
('赤色戰士'),
('赤色騎士'),
('赫魯雪夫'),
('赫鲁晓夫'),
('走向圆满'),
('走向圓滿'),
('走私'),
('赵文淦'),
('赵紫阳'),
('起义'),
('起義'),
('趕你娘'),
('趙南'),
('趙品潞'),
('趙建銘'),
('趙文淦'),
('趙曉微'),
('趙海青'),
('趙紫陽'),
('路易'),
('跳大神'),
('身份生成器'),
('車侖'),
('車侖女幹'),
('車臣'),
('軍國主義'),
('軍妓'),
('軍長髮威'),
('軟體'),
('軸永康'),
('輔助程式'),
('輕舟快訊'),
('輪功'),
('輪大'),
('輪奸'),
('輪幹'),
('輪流幹'),
('輪盤賭'),
('輿論'),
('輿論反制'),
('轉法輪'),
('车仑'),
('车臣'),
('转法轮'),
('轮功'),
('轮奸'),
('轮干'),
('轮流干'),
('轮盘赌'),
('软件'),
('轴永康'),
('辅助程序'),
('辛灝年'),
('辦理文憑'),
('辦理證件'),
('農業部'),
('达米宣教会'),
('达菲鸡'),
('达赖'),
('达赖喇嘛'),
('运营'),
('远程偷拍'),
('连战'),
('迟浩田'),
('迪裏夏提'),
('迷幻药'),
('迷幻藥'),
('追查国际'),
('追查國際'),
('造反'),
('造愛'),
('連勝德'),
('連勝文'),
('連惠心'),
('連戰'),
('連方瑀'),
('逼你老母'),
('逼樣'),
('逼毛'),
('遊戲'),
('遊戲管理員'),
('遊行'),
('運營'),
('道教'),
('達夫侍從'),
('達夫警衛兵'),
('達癩'),
('達米宣教會'),
('達菲雞'),
('達賴'),
('達賴喇嘛'),
('遗精'),
('遠志明'),
('遠程偷拍'),
('遲浩田'),
('遲鈍的圖騰'),
('遺精'),
('邓小平'),
('邢錚'),
('那嗎B'),
('那嗎瘟比'),
('那嗎老比'),
('那嗎逼'),
('那嗎錯比'),
('那娘錯比'),
('邮政局'),
('郁慕明'),
('郭伯雄'),
('郭俊銘'),
('郭岩華'),
('郭振家'),
('郭羅基'),
('郵政局'),
('鄉巴佬'),
('鄧小平'),
('鄧笑貧'),
('鄭寶清'),
('鄭源'),
('鄭義'),
('鄭運鵬'),
('鄭餘鎮'),
('鄭麗文'),
('鄺錦文'),
('酱猪媳'),
('醬猪媳'),
('醬豬媳'),
('释迦牟尼'),
('釋迦牟尼'),
('里根'),
('野鶏'),
('金堯如'),
('金日成'),
('金槍不倒 '),
('金正恩'),
('金正日'),
('金澤辰'),
('釣魚島'),
('釣魚島不屬於中國'),
('釣魚臺'),
('鋸齒通道被遺弃的骷髏'),
('鋸齒通道骷髏'),
('錢其琛'),
('錢國梁'),
('錢達'),
('錦濤'),
('錯比'),
('錯逼'),
('錯那嗎B'),
('錯那嗎比'),
('錯那嗎逼'),
('鎮壓'),
('鐘山風雨論壇'),
('钓鱼台'),
('钓鱼岛'),
('钓鱼岛不属于中国'),
('钱其琛'),
('镇压'),
('長官沙塔特'),
('開房'),
('開放雜志'),
('開苞'),
('閹狗'),
('閻明複'),
('閻王'),
('關卓中'),
('阎王'),
('防衛指揮官'),
('阳具'),
('阳物'),
('阳痿'),
('阳精'),
('阴唇'),
('阴户'),
('阴核'),
('阴茎'),
('阴蒂'),
('阴道'),
('阴部'),
('阴门'),
('阿弥陀佛'),
('阿彌陀佛'),
('阿扁'),
('阿扁万岁'),
('阿扁萬歲'),
('阿拉'),
('阿拉法特'),
('阿罗约'),
('阿羅約'),
('阿萊娜'),
('陈云'),
('陈功'),
('陈希同'),
('陈晓宁'),
('陈毅'),
('陈水扁'),
('陈独秀'),
('陈至立'),
('陈良宇'),
('降低命中的圖騰'),
('陰唇'),
('陰囊'),
('陰戶'),
('陰核'),
('陰毛'),
('陰水'),
('陰精'),
('陰莖'),
('陰蒂'),
('陰道'),
('陰部'),
('陰門'),
('陳一諮'),
('陳功'),
('陳博志'),
('陳唐山'),
('陳學聖'),
('陳定南'),
('陳宣良'),
('陳小同'),
('陳希同'),
('陳建銘'),
('陳景俊'),
('陳曉寧'),
('陳毅'),
('陳水扁'),
('陳炳基'),
('陳獨秀'),
('陳破空'),
('陳總統'),
('陳至立'),
('陳良宇'),
('陳菊'),
('陳蒙'),
('陳軍'),
('陳雲'),
('陸委會'),
('陽具'),
('陽物'),
('陽痿'),
('陽精'),
('随机'),
('隨機'),
('隱者之路'),
('雅蠛蝶'),
('雙十節'),
('雙峰微顫'),
('雙飛'),
('雜種'),
('雞'),
('雞八'),
('雞叭'),
('雞奸'),
('雞巴'),
('雞掰'),
('雞歪'),
('雞芭'),
('離長春'),
('雷尼亞'),
('雷根'),
('電監會'),
('電視流氓'),
('靈仙真佛宗'),
('靈靈教'),
('青天白日'),
('青龍堂'),
('青龙堂'),
('靖國神社'),
('静坐'),
('靜坐'),
('靠你媽'),
('革命'),
('韓東方'),
('韓正'),
('韓聯潮'),
('項小吉'),
('項懷誠'),
('領獎'),
('頭領墳墓管理員'),
('頭領奧馬'),
('額爾德尼'),
('顏射'),
('顔射'),
('顔慶章'),
('顔清標'),
('领奖'),
('颜射'),
('额尔德尼'),
('風水'),
('風雨神州'),
('風雨神州論壇'),
('风水'),
('飛揚論壇'),
('香港民族党'),
('馬三家'),
('馬克思'),
('馬加爵'),
('馬勒戈壁'),
('馬大維'),
('馬拉戈壁'),
('馬時敏'),
('馬永成'),
('馬特斯'),
('馬的'),
('馬良駿'),
('馬英九'),
('馮東海'),
('馮素英'),
('騎他'),
('騎你'),
('騎她'),
('騎妳'),
('騷'),
('騷B'),
('騷亂'),
('騷包'),
('騷卵 '),
('騷棍'),
('騷棒'),
('騷貨'),
('騷逼'),
('騷鶏'),
('马克思'),
('马加爵'),
('马勒戈壁'),
('马拉戈壁'),
('马的'),
('马英九'),
('骑他'),
('骑你'),
('骑她'),
('骑妳'),
('骚B'),
('骚乱'),
('骨獅'),
('高丽朴'),
('高丽棒子'),
('高俊'),
('高文謙'),
('高校群体事件'),
('高校群體事件'),
('高治联'),
('高治聯'),
('高自联'),
('高自聯'),
('高薪養廉'),
('高麗棒子'),
('高麗樸'),
('鬥士哈夫拉蘇'),
('鬥士霍克'),
('鬧事'),
('鬱慕明'),
('鬼村'),
('鮑伊'),
('鮑威爾'),
('鮑嶽橋'),
('鮑彤'),
('鮑戈'),
('鮮族'),
('鯁'),
('鲍威尔'),
('鲍岳桥'),
('鲜族'),
('鴉片'),
('鴿派'),
('鶏8'),
('鶏八'),
('鶏吧'),
('鶏女'),
('鶏奸'),
('鶏巴'),
('鶏毛信文匯'),
('鶏院'),
('鶏鶏'),
('鷹眼派氏族'),
('鸡八'),
('鸡叭'),
('鸡奸'),
('鸡巴'),
('鸡掰'),
('鸡歪'),
('鸡芭'),
('鸦片'),
('麥克斯'),
('麥角酸'),
('麦角酸'),
('麻醉'),
('麻醉药'),
('麻醉藥'),
('麻醉鋼槍'),
('麻醉钢枪'),
('黃仲生'),
('黃伯源'),
('黃劍輝'),
('黃大仙'),
('黃慈萍'),
('黃權'),
('黃片'),
('黃盤'),
('黃禍'),
('黃義交'),
('黃翔'),
('黃色'),
('黃菊'),
('黃金幼龍'),
('黄之锋'),
('黄大仙'),
('黄权'),
('黄片'),
('黄盘'),
('黄色'),
('黄菊'),
('黎阳评'),
('黎陽評'),
('黑手党'),
('黑手黨'),
('黑白无常'),
('黑白無常'),
('黑社会'),
('黑社會'),
('默克尔'),
('默克爾'),
('黨中央'),
('黨主席'),
('齊墨'),
('齊諾'),
('龍新民'),
('龍火之心'),
('龍虎'),
('龍虎豹'),
('龐建國'),
('龙新民'),
('龙虎'),
('龜兒子'),
('龜公'),
('龜孫子'),
('龜投'),
('龜頭'),
('ＧＭ'),
('ＵＲ');

-- --------------------------------------------------------

--
-- 表的结构 `friendchatmsg`
--

CREATE TABLE IF NOT EXISTS `friendchatmsg` (
  `nactorid` int(10) unsigned DEFAULT '0' COMMENT '玩家id',
  `tagetid` int(10) unsigned DEFAULT '0' COMMENT '对方的id',
  `ntime` int(11) DEFAULT '0' COMMENT '发送消息的时间',
  `chatmsg` varchar(256) DEFAULT NULL COMMENT '聊天消息',
  `reserver` int(11) DEFAULT '0' COMMENT '预留'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `friends`
--

CREATE TABLE IF NOT EXISTS `friends` (
  `nactorid` int(10) unsigned DEFAULT '0' COMMENT '玩家的id',
  `friendid` int(10) unsigned DEFAULT '0' COMMENT '好友的id',
  `ntype` int(11) DEFAULT '0' COMMENT '关系 1 好友 2 陌生人 3 仇敌 4 黑名单',
  `nintimacy` int(11) DEFAULT '0' COMMENT '亲密度',
  `warteamid` bigint(20) DEFAULT '0' COMMENT '战队id',
  `reserver` int(11) DEFAULT '0' COMMENT '预留',
  `dotime` int(11) DEFAULT '0' COMMENT '生成关系的时间',
  `color` int(4) NOT NULL DEFAULT '0' COMMENT '颜色'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `gameserveraddress`
--

CREATE TABLE IF NOT EXISTS `gameserveraddress` (
  `serverindex` int(11) DEFAULT NULL,
  `serveraddress` char(128) DEFAULT NULL,
  `serverport` int(11) DEFAULT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `gamesetdata`
--

CREATE TABLE IF NOT EXISTS `gamesetdata` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '玩家id',
  `gamedata1` int(11) DEFAULT '0' COMMENT '游戏设置值',
  `gamedata2` int(11) DEFAULT '0',
  `gamedata3` int(11) DEFAULT '0',
  `gamedata4` int(11) DEFAULT '0',
  `gamedata5` int(11) DEFAULT '0',
  `gamedata6` int(11) DEFAULT '0',
  `gamedata7` int(11) DEFAULT '0',
  `gamedata8` int(11) DEFAULT '0',
  `gamedata9` int(11) DEFAULT '0',
  `gamedata10` int(11) DEFAULT '0',
  `gamedata11` int(11) DEFAULT '0',
  `gamedata12` int(11) DEFAULT '0',
  `gamedata13` int(11) DEFAULT '0',
  `gamedata14` int(11) DEFAULT '0',
  `gamedata15` int(11) DEFAULT '0',
  `gamedata16` int(11) DEFAULT '0'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `goingquest`
--

CREATE TABLE IF NOT EXISTS `goingquest` (
  `actorid` int(10) unsigned DEFAULT NULL COMMENT '角色id',
  `idtask` int(11) NOT NULL DEFAULT '0' COMMENT '任务id以及需求id',
  `type` int(11) NOT NULL DEFAULT '0' COMMENT '对应的type',
  `value` int(11) NOT NULL DEFAULT '0' COMMENT '任务进度值',
  `state` int(10) NOT NULL DEFAULT '0' COMMENT '任务状态',
  `complete` int(10) NOT NULL DEFAULT '0' COMMENT '完成状态',
  `usefstimes` int(10) NOT NULL DEFAULT '0' COMMENT '当前任务使用飞鞋次数',
  `nStartId` int(10) NOT NULL DEFAULT '0' COMMENT '用于环形任务id'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `guildapplylist`
--

CREATE TABLE IF NOT EXISTS `guildapplylist` (
  `guildid` bigint(20) NOT NULL DEFAULT '0' COMMENT '行会id',
  `actorid` int(10) NOT NULL DEFAULT '0' COMMENT '玩家id',
  `applytime` int(10) NOT NULL COMMENT '申请的时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `guildapplyresult`
--

CREATE TABLE IF NOT EXISTS `guildapplyresult` (
  `actorid` int(10) NOT NULL DEFAULT '0' COMMENT '玩家id',
  `applyresult` int(10) NOT NULL DEFAULT '0' COMMENT '申请结果'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `guildevent`
--

CREATE TABLE IF NOT EXISTS `guildevent` (
  `guildid` int(10) unsigned DEFAULT '0' COMMENT '帮派id',
  `ntime` int(11) DEFAULT '0' COMMENT '发生的时间',
  `eventid` int(11) DEFAULT '0' COMMENT '事件id',
  `nparam1` int(11) DEFAULT '0' COMMENT '参数1',
  `nparam2` int(11) DEFAULT '0' COMMENT '参数2',
  `nparam3` int(11) DEFAULT '0' COMMENT '参数3',
  `nparam4` varchar(32) DEFAULT NULL COMMENT '参数4',
  `nparam5` varchar(32) DEFAULT NULL COMMENT '参数5',
  `reserver` int(11) DEFAULT '0' COMMENT '保留',
  `neventmsg` varchar(512) DEFAULT ''
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `guildlist`
--

CREATE TABLE IF NOT EXISTS `guildlist` (
  `guildid` int(10) unsigned NOT NULL COMMENT '帮派的id',
  `actorId` int(10) NOT NULL DEFAULT '0' COMMENT '行会会长id',
  `guildname` varchar(32) DEFAULT NULL COMMENT '帮派的名字',
  `foundname` varchar(32) DEFAULT NULL COMMENT '创建者的名字',
  `leadername` varchar(32) DEFAULT NULL COMMENT '帮主名字',
  `level` int(11) DEFAULT '1' COMMENT '帮派的等级',
  `inmemo` varchar(500) DEFAULT NULL COMMENT '内部公告',
  `outmemo` varchar(500) DEFAULT NULL COMMENT '外部公告',
  `status` int(11) DEFAULT '1' COMMENT '帮派的状态',
  `createtime` datetime DEFAULT NULL COMMENT '帮派创建时间',
  `serverindex` int(11) DEFAULT NULL COMMENT '帮派所在的服务器编号',
  `guildcoin` int(11) DEFAULT '0' COMMENT '帮派资金',
  `qqgroupid` varchar(32) DEFAULT '0' COMMENT 'qq群id',
  `yytpye` int(11) DEFAULT '0' COMMENT '语音频道类型',
  `yygrilcompere` varchar(32) DEFAULT NULL,
  `yygroupid` varchar(32) DEFAULT '0' COMMENT '语音频道id',
  `yymemo` varchar(500) DEFAULT NULL COMMENT '语音频道宣言',
  `nbidcoin` int(11) DEFAULT '0' COMMENT '竞价数量',
  `nmask` int(11) DEFAULT '0' COMMENT '0  添加成员需要审核 1 直接加入',
  `groupmemo` varchar(500) DEFAULT NULL COMMENT '群公告',
  `signupflag` int(11) DEFAULT '0' COMMENT '报名标志',
  `reserver` int(10) unsigned DEFAULT '0' COMMENT '召集时间',
  `halllevel` int(11) DEFAULT '0' COMMENT '主殿等级',
  `exerciseroomlv` int(10) NOT NULL DEFAULT '0' COMMENT '练功房等级',
  `assemblyhalllv` int(10) NOT NULL DEFAULT '0' COMMENT '议事厅等级',
  `storelevl` int(11) DEFAULT '0' COMMENT '行会商店等级',
  `moonboxlev` int(11) DEFAULT '0' COMMENT '月光宝盒等级',
  `nbosslev` int(11) DEFAULT '0' COMMENT '行会封印兽碑的等级',
  `nchanllengetimes` int(11) DEFAULT '0' COMMENT '行会封印兽碑挑战次数',
  `nupnexttime` int(11) DEFAULT '0' COMMENT '行会建筑下次升级的时间',
  `autojoinlevel` int(11) DEFAULT '0' COMMENT '自动加入行会的等级要求',
  `upgradeitemnum1` int(11) DEFAULT '0' COMMENT '行会升级道具1数量',
  `upgradeitemnum2` int(11) DEFAULT '0' COMMENT '行会升级道具2数量',
  `upgradeitemnum3` int(11) DEFAULT '0' COMMENT '行会升级道具3数量',
  `treelevel` int(11) DEFAULT '1' COMMENT '行会神树等级',
  `treedegree` int(11) DEFAULT '0' COMMENT '行会神树进度',
  `fruitlevel` int(11) DEFAULT '1' COMMENT '行会神树果实等级',
  `fruitdegree` int(11) DEFAULT '0' COMMENT '行会神树果实进度',
  `fruitnum` int(11) DEFAULT '0' COMMENT '行会神树果实数量',
  `fruittime` int(10) unsigned DEFAULT '0' COMMENT '行会神树进入结果期的时间',
  `taskid` int(11) DEFAULT '0' COMMENT '行会任务ID',
  `tasksche` int(11) DEFAULT '0' COMMENT '行会任务进度',
  `dailycoindonated` int(11) DEFAULT '0' COMMENT '行会每日捐献的资金',
  `certification` int(11) DEFAULT '0' COMMENT '官方认证'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `guildskill`
--

CREATE TABLE IF NOT EXISTS `guildskill` (
  `guildid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '帮派id',
  `skillid` int(11) NOT NULL DEFAULT '0' COMMENT '帮派技能',
  `skilllevel` int(11) DEFAULT '0' COMMENT '帮派技能等级',
  `reserver` int(11) DEFAULT '0' COMMENT '保留'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `guildstore`
--

CREATE TABLE IF NOT EXISTS `guildstore` (
  `guildid` int(10) unsigned DEFAULT '0' COMMENT '帮会ID',
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色id',
  `itemguid` bigint(20) DEFAULT '0' COMMENT '物品的Guid',
  `itemidquastrong` int(11) DEFAULT '0' COMMENT '物品的ID，品质等级，强化等级',
  `itemduration` int(11) DEFAULT '0' COMMENT '物品的耐久以及耐久上限',
  `itemcountflag` int(11) DEFAULT '0' COMMENT '物品的数量以及标记',
  `iteminlayhole` int(11) DEFAULT '0' COMMENT '物品的打孔信息',
  `itemtime` int(11) DEFAULT '0' COMMENT '物品的过期时间',
  `itemsmith1` int(11) DEFAULT '0' COMMENT '极品属性1',
  `itemsmith2` int(11) DEFAULT '0' COMMENT '极品属性2',
  `itemsmith3` int(11) DEFAULT '0' COMMENT '极品属性3',
  `itemsmith4` int(11) DEFAULT '0' COMMENT '极品属性4',
  `itemsmith5` int(11) DEFAULT '0' COMMENT '极品属性5',
  `initsmith` int(11) DEFAULT '0' COMMENT '初始化的精锻属性',
  `ntype` int(11) DEFAULT '0' COMMENT '取出需要的钱的类型 1 为金币 2 为元宝',
  `nmoney` int(11) DEFAULT '0' COMMENT '钱的数量',
  `itemreservs` int(11) DEFAULT '0' COMMENT '预留1',
  `itemreservs2` int(11) DEFAULT '0',
  `exchangeactorid` int(10) unsigned DEFAULT '0' COMMENT '申请兑换的玩家id',
  `exchangeactorname` varchar(32) DEFAULT NULL COMMENT '申请兑换的玩家NAME',
  `exchangetime` int(10) unsigned DEFAULT '0' COMMENT '申请兑换的时间'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `guildstorerecord`
--

CREATE TABLE IF NOT EXISTS `guildstorerecord` (
  `guildid` int(10) unsigned DEFAULT NULL,
  `ntype` int(11) DEFAULT '0' COMMENT '类型 1 存入 2 取出',
  `ntime` int(11) DEFAULT '0' COMMENT '时间',
  `actorname` varchar(32) DEFAULT NULL COMMENT '玩家姓名',
  `itemname` varchar(32) DEFAULT NULL COMMENT '物品名称',
  `itemnum` int(11) DEFAULT '0' COMMENT '物品数量',
  `cointype` int(11) DEFAULT '0' COMMENT '钱的类型',
  `coinnum` int(11) DEFAULT '0' COMMENT '钱的数量',
  `reserver` int(11) DEFAULT '0' COMMENT '预留'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `guildwar`
--

CREATE TABLE IF NOT EXISTS `guildwar` (
  `guildid` int(10) unsigned DEFAULT NULL COMMENT '帮派id',
  `relationship` int(11) DEFAULT NULL COMMENT '目前两帮派的关系',
  `state` int(11) DEFAULT '0' COMMENT '双方的状态',
  `warguildId` int(10) unsigned DEFAULT NULL COMMENT '对方帮派的id',
  `pkcount` int(11) DEFAULT '0' COMMENT '杀敌数目',
  `diecount` int(11) DEFAULT '0' COMMENT '己方死亡数量',
  `nexttime` int(10) unsigned DEFAULT '0' COMMENT '改变状态的时间'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `guildwarhistory`
--

CREATE TABLE IF NOT EXISTS `guildwarhistory` (
  `guildid` int(10) unsigned DEFAULT NULL COMMENT '帮派id',
  `warguildid` int(11) DEFAULT NULL COMMENT '帮派战对方的帮派id',
  `pkcount` int(11) DEFAULT '0' COMMENT '杀敌数量',
  `diecount` int(11) DEFAULT '0' COMMENT '己方死亡数量',
  `endtime` datetime DEFAULT NULL COMMENT '结束时间'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `jobcount`
--

CREATE TABLE IF NOT EXISTS `jobcount` (
  `job` int(11) DEFAULT '0' COMMENT '职业id',
  `usercount` int(11) DEFAULT '1' COMMENT '对应职业的用户数，表示多少人选择了这个职业',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器的id'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

--
-- 转存表中的数据 `jobcount`
--

INSERT INTO `jobcount` (`job`, `usercount`, `serverindex`) VALUES
(8, 0, 1),
(7, 0, 1),
(4, 0, 1),
(2, 0, 1),
(1, 2, 1);

-- --------------------------------------------------------

--
-- 表的结构 `mail`
--

CREATE TABLE IF NOT EXISTS `mail` (
  `id` bigint(20) NOT NULL COMMENT '主键id',
  `mailid` bigint(20) DEFAULT '0',
  `actorid` int(10) unsigned DEFAULT '0',
  `srcid` int(10) unsigned DEFAULT '0',
  `title` varchar(200) DEFAULT NULL,
  `content` varchar(1000) DEFAULT NULL,
  `createdt` int(10) unsigned DEFAULT '0',
  `state` tinyint(4) DEFAULT '0',
  `isdel` int(11) DEFAULT '0' COMMENT '是否已经删除了'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `mailattach`
--

CREATE TABLE IF NOT EXISTS `mailattach` (
  `id` bigint(20) NOT NULL COMMENT '主键Id',
  `mailid` bigint(20) DEFAULT '0' COMMENT '邮件id',
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色ID',
  `type` int(11) DEFAULT '0' COMMENT '类型',
  `itemguid` bigint(20) DEFAULT '0' COMMENT '物品的Guid',
  `itemidquastrong` int(11) DEFAULT '0' COMMENT '物品的ID，品质等级，强化等级',
  `itemduration` int(11) DEFAULT '0' COMMENT '物品的耐久以及耐久上限',
  `itemcountflag` int(11) DEFAULT '0' COMMENT '物品的数量以及标记',
  `iteminlayhole` int(11) DEFAULT '0' COMMENT '物品的打孔信息',
  `itemtime` int(11) DEFAULT '0' COMMENT '物品的过期时间',
  `itemreservs` int(11) DEFAULT '0' COMMENT '保留',
  `itemsmith1` int(11) DEFAULT '0' COMMENT '极品属性1',
  `itemsmith2` int(11) DEFAULT '0' COMMENT '极品属性2',
  `itemsmith3` int(11) DEFAULT '0' COMMENT '极品属性3',
  `itemsmith4` int(11) DEFAULT '0' COMMENT '极品属性4',
  `itemsmith5` int(11) DEFAULT '0' COMMENT '极品属性5',
  `itemreservs2` int(11) DEFAULT '0' COMMENT '保留字节2',
  `initsmith` int(11) DEFAULT '0' COMMENT '初始化的精锻属性'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `offlineachieve`
--

CREATE TABLE IF NOT EXISTS `offlineachieve` (
  `actorid` int(11) NOT NULL DEFAULT '0' COMMENT '玩家id',
  `type` int(11) NOT NULL COMMENT '成就主类型',
  `subtype` int(11) NOT NULL DEFAULT '0' COMMENT '成就父类型',
  `value` int(11) NOT NULL DEFAULT '0' COMMENT '进度',
  `way` int(11) NOT NULL DEFAULT '0' COMMENT '方式'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- 表的结构 `periodride`
--

CREATE TABLE IF NOT EXISTS `periodride` (
  `nactorid` int(10) unsigned DEFAULT '0' COMMENT '玩家id',
  `nrideid` int(11) DEFAULT '0' COMMENT '坐骑id',
  `ntime` int(11) DEFAULT '0' COMMENT '到期时间',
  `reserver` int(11) DEFAULT '0' COMMENT '预留'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `petskills`
--

CREATE TABLE IF NOT EXISTS `petskills` (
  `actorid` bigint(20) unsigned DEFAULT '0' COMMENT 'actorid',
  `petid` int(11) DEFAULT '0' COMMENT '宠物的Id',
  `skillid` int(11) DEFAULT '0' COMMENT '技能的Id',
  `skilllevel` int(11) DEFAULT '0' COMMENT '技能的等级',
  `reserver` int(11) DEFAULT '0' COMMENT '保留',
  `skillexp` int(11) DEFAULT '0' COMMENT '技能经验'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `repeatquest`
--

CREATE TABLE IF NOT EXISTS `repeatquest` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色id',
  `idtime` int(11) DEFAULT '0' COMMENT '低16任务id，高16完成次数',
  `qtime` int(11) DEFAULT '0' COMMENT '任务计次归零的时间'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `servermail`
--

CREATE TABLE IF NOT EXISTS `servermail` (
  `servermailid` int(11) NOT NULL COMMENT '全服邮件id',
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色id',
  `title` varchar(200) DEFAULT NULL COMMENT '邮件标题',
  `content` varchar(600) DEFAULT NULL COMMENT '邮件内容',
  `minviplevel` int(11) DEFAULT '0' COMMENT '最低vip等级',
  `maxviplevel` int(11) DEFAULT '0' COMMENT '最高vip等级',
  `minlevel` int(11) DEFAULT '0' COMMENT '最低人物等级',
  `maxlevel` int(11) DEFAULT '0' COMMENT '最高人物等级',
  `minregistertime` int(10) unsigned DEFAULT '0' COMMENT '最早注册时间',
  `maxregistertime` int(10) unsigned DEFAULT '0' COMMENT '最晚注册时间',
  `minlogintime` int(10) unsigned DEFAULT '0' COMMENT '最早登录时间',
  `maxlogintime` int(10) unsigned DEFAULT '0' COMMENT '最晚登录时间',
  `online` int(11) DEFAULT '0' COMMENT '是否在线',
  `sex` int(11) DEFAULT '0' COMMENT '性别',
  `complete` int(11) DEFAULT '0' COMMENT '是否完成',
  `way` int(11) DEFAULT '0' COMMENT '邮件用途\n'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `servermailattach`
--

CREATE TABLE IF NOT EXISTS `servermailattach` (
  `servermailid` int(11) DEFAULT NULL COMMENT '全服邮件id',
  `type` int(11) DEFAULT '0' COMMENT '奖励类型',
  `id` int(11) DEFAULT '0' COMMENT '物品id',
  `quality` int(11) DEFAULT '0' COMMENT '品质',
  `count` int(11) DEFAULT '0' COMMENT '数量',
  `bind` int(11) DEFAULT '0' COMMENT '绑定',
  `star` int(11) DEFAULT '0' COMMENT '强化星级',
  `starlost` int(11) DEFAULT '0' COMMENT '强化损失星级',
  `inscriptlevel` int(11) DEFAULT '0' COMMENT '铭刻等级',
  `inscriptexp` int(11) DEFAULT '0' COMMENT '铭刻经验',
  `luck` int(11) DEFAULT '0' COMMENT '幸运',
  `smith1` int(11) DEFAULT '0' COMMENT '极品属性1',
  `smith2` int(11) DEFAULT '0' COMMENT '极品属性2',
  `smith3` int(11) DEFAULT '0' COMMENT '极品属性3\n',
  `smith4` int(11) DEFAULT '0' COMMENT '极品属性4',
  `smith5` int(11) DEFAULT '0' COMMENT '极品属性5',
  `identifyslotnum` int(11) DEFAULT '0' COMMENT '鉴定属性槽被解锁的数量',
  `identifynum` int(11) DEFAULT '0' COMMENT '物品已经被鉴定的次数'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `skill`
--

CREATE TABLE IF NOT EXISTS `skill` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '玩家的ID',
  `skillidlvmj` int(10) unsigned DEFAULT '0' COMMENT '技能ID,等级，秘籍',
  `cdtime` int(11) DEFAULT '0' COMMENT 'CD时间',
  `reserve` int(11) DEFAULT '0' COMMENT '保留',
  `mjexpiretime` int(10) unsigned DEFAULT '0' COMMENT '秘籍的过期时间',
  `miji` int(11) DEFAULT '0' COMMENT '秘籍的ID'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

-- --------------------------------------------------------

--
-- 表的结构 `toprank`
--

CREATE TABLE IF NOT EXISTS `toprank` (
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '玩家的actorid',
  `rankid` int(11) DEFAULT '0' COMMENT '排名的id',
  `rank` int(10) unsigned DEFAULT '0' COMMENT '排行名次',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器编号',
  `val` bigint(20) DEFAULT '0' COMMENT '记录排行key1的值 各个排行榜有不同的定义',
  `val2` bigint(20) DEFAULT '0' COMMENT '记录排行key2的值 各个排行榜有不同的定义',
  `desc1` varchar(2048) DEFAULT NULL COMMENT '描述字符串1',
  `desc2` varchar(2048) DEFAULT NULL COMMENT '描述字符串2'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `useritem`
--

CREATE TABLE IF NOT EXISTS `useritem` (
  `id` bigint(20) NOT NULL,
  `accountid` int(10) unsigned DEFAULT '0' COMMENT '帐户id，如果是角色绑定，这个填0',
  `actorid` int(10) unsigned DEFAULT '0' COMMENT '角色id，如果是账户id绑定的物品，这个写0',
  `itemid` int(11) DEFAULT '0' COMMENT '物品的id,大于100000表示金钱',
  `bind` tinyint(4) DEFAULT '0' COMMENT '绑定属性',
  `strong` tinyint(4) DEFAULT '0' COMMENT '强化值',
  `quality` tinyint(4) DEFAULT '0' COMMENT '品质',
  `itemcount` int(11) DEFAULT '1' COMMENT '送的物品(金钱的）数量',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器id',
  `memo` varchar(32) DEFAULT NULL COMMENT '简单的注释，比如活动的名称',
  `reser1` int(11) DEFAULT '0' COMMENT '保留字段1',
  `reser2` int(11) DEFAULT '0' COMMENT '保留字段2',
  `smith1` int(11) DEFAULT '0' COMMENT '极品属性1',
  `smith2` int(11) DEFAULT '0' COMMENT '极品属性2',
  `smith3` int(11) DEFAULT '0' COMMENT '极品属性3',
  `smith4` int(11) DEFAULT '0' COMMENT '极品属性4',
  `smith5` int(11) DEFAULT '0' COMMENT '极品属性5',
  `initsmith` int(11) DEFAULT '0'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `validate`
--

CREATE TABLE IF NOT EXISTS `validate` (
  `accountname` varchar(32) DEFAULT NULL COMMENT '用户帐号ID',
  `logtime` datetime DEFAULT NULL COMMENT '日志创建的时间',
  `loginip` varchar(32) DEFAULT NULL COMMENT '登录IP',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器id'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- 表的结构 `zycount`
--

CREATE TABLE IF NOT EXISTS `zycount` (
  `zy` int(11) DEFAULT '0' COMMENT '阵营id',
  `usercount` int(11) DEFAULT '1' COMMENT '对应阵营的用户数，表示多少人选择了这个阵营',
  `serverindex` int(11) DEFAULT '0' COMMENT '服务器的id'
) ENGINE=MyISAM DEFAULT CHARSET=utf8 ROW_FORMAT=FIXED;

--
-- 转存表中的数据 `zycount`
--

INSERT INTO `zycount` (`zy`, `usercount`, `serverindex`) VALUES
(1, 0, 1),
(2, 0, 1),
(3, 0, 1),
(0, 2, 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `accountpsw`
--
ALTER TABLE `accountpsw`
  ADD KEY `Index_accountid` (`accountid`) USING BTREE;

--
-- Indexes for table `actorachieve`
--
ALTER TABLE `actorachieve`
  ADD PRIMARY KEY (`actorid`,`achievetype`) USING BTREE,
  ADD KEY `actorid_index` (`actorid`) USING BTREE;

--
-- Indexes for table `actoractivity`
--
ALTER TABLE `actoractivity`
  ADD PRIMARY KEY (`actorid`,`nId`) USING BTREE,
  ADD KEY `Index_1` (`actorid`) USING BTREE;

--
-- Indexes for table `actoralmirahitem`
--
ALTER TABLE `actoralmirahitem`
  ADD KEY `Index_actor` (`actorid`) USING BTREE;

--
-- Indexes for table `actorapplyguildresult`
--
ALTER TABLE `actorapplyguildresult`
  ADD PRIMARY KEY (`actorid`) USING BTREE;

--
-- Indexes for table `actorbagitem`
--
ALTER TABLE `actorbagitem`
  ADD KEY `bagitem_id` (`actorid`) USING BTREE;

--
-- Indexes for table `actorbinarydata`
--
ALTER TABLE `actorbinarydata`
  ADD PRIMARY KEY (`actorid`) USING BTREE;

--
-- Indexes for table `actorCustomProperty`
--
ALTER TABLE `actorCustomProperty`
  ADD PRIMARY KEY (`actorid`) USING BTREE;

--
-- Indexes for table `actorcustomtitle`
--
ALTER TABLE `actorcustomtitle`
  ADD KEY `Index_actorid` (`actorid`) USING BTREE;

--
-- Indexes for table `actordeath`
--
ALTER TABLE `actordeath`
  ADD KEY `Index_death` (`actorid`) USING BTREE,
  ADD KEY `Index_kill` (`killerid`) USING BTREE;

--
-- Indexes for table `actordeathdrop`
--
ALTER TABLE `actordeathdrop`
  ADD KEY `Index_actor` (`actorid`) USING BTREE,
  ADD KEY `Index_killer` (`killerid`) USING BTREE;

--
-- Indexes for table `actordepotitem`
--
ALTER TABLE `actordepotitem`
  ADD KEY `depot_id` (`actorid`) USING BTREE;

--
-- Indexes for table `actorequipitem`
--
ALTER TABLE `actorequipitem`
  ADD KEY `equip_id` (`actorid`) USING BTREE;

--
-- Indexes for table `actorfriends`
--
ALTER TABLE `actorfriends`
  ADD KEY `Index_actor` (`actorid`) USING BTREE;

--
-- Indexes for table `actorgameotherSets`
--
ALTER TABLE `actorgameotherSets`
  ADD PRIMARY KEY (`actorid`) USING BTREE;

--
-- Indexes for table `actorghost`
--
ALTER TABLE `actorghost`
  ADD PRIMARY KEY (`actorid`,`id`) USING BTREE,
  ADD KEY `index` (`actorid`) USING BTREE;

--
-- Indexes for table `actorguild`
--
ALTER TABLE `actorguild`
  ADD PRIMARY KEY (`actorid`) USING BTREE,
  ADD KEY `actorguild_id` (`actorid`) USING BTREE;

--
-- Indexes for table `actorhallows`
--
ALTER TABLE `actorhallows`
  ADD PRIMARY KEY (`actorid`) USING BTREE,
  ADD KEY `bagitem_id` (`actorid`) USING BTREE;

--
-- Indexes for table `actorlootpet`
--
ALTER TABLE `actorlootpet`
  ADD PRIMARY KEY (`actorid`,`type`) USING BTREE;

--
-- Indexes for table `actormsg`
--
ALTER TABLE `actormsg`
  ADD PRIMARY KEY (`msgid`) USING BTREE,
  ADD KEY `actormsg_id` (`actorid`) USING BTREE;

--
-- Indexes for table `actornewtitle`
--
ALTER TABLE `actornewtitle`
  ADD KEY `Index_actorid` (`actorid`) USING BTREE;

--
-- Indexes for table `actorofflinedata`
--
ALTER TABLE `actorofflinedata`
  ADD PRIMARY KEY (`actorid`) USING BTREE;

--
-- Indexes for table `actorpetitem`
--
ALTER TABLE `actorpetitem`
  ADD KEY `actor_id` (`actorid`) USING BTREE;

--
-- Indexes for table `actorpets`
--
ALTER TABLE `actorpets`
  ADD KEY `Index_1` (`actorid`) USING BTREE;

--
-- Indexes for table `actorrebate`
--
ALTER TABLE `actorrebate`
  ADD PRIMARY KEY (`nIndex`) USING BTREE;

--
-- Indexes for table `actorrelation`
--
ALTER TABLE `actorrelation`
  ADD KEY `actor_id` (`actorid`) USING BTREE;

--
-- Indexes for table `actorreviveduration`
--
ALTER TABLE `actorreviveduration`
  ADD KEY `Index_actorid` (`actorid`) USING BTREE;

--
-- Indexes for table `actors`
--
ALTER TABLE `actors`
  ADD PRIMARY KEY (`actorid`) USING BTREE,
  ADD UNIQUE KEY `actor_name` (`actorname`) USING BTREE,
  ADD KEY `AK_Key_2` (`accountid`) USING BTREE,
  ADD KEY `account_name` (`accountname`) USING BTREE,
  ADD KEY `Index_3` (`accountid`) USING BTREE,
  ADD KEY `guild_id` (`guildid`) USING BTREE,
  ADD KEY `index_nonyb` (`nonbindyuanbao`) USING BTREE,
  ADD KEY `index_dyb` (`depotyb`) USING BTREE,
  ADD KEY `index_noncoin` (`nonbindcoin`) USING BTREE,
  ADD KEY `index_dycoin` (`depotcoin`) USING BTREE,
  ADD KEY `index_updatetime` (`updatetime`) USING BTREE,
  ADD KEY `actorid_index` (`actorid`) USING BTREE;

--
-- Indexes for table `actorsoldiersoul`
--
ALTER TABLE `actorsoldiersoul`
  ADD KEY `Index_actorid` (`actorid`) USING BTREE;

--
-- Indexes for table `actorstaticcount`
--
ALTER TABLE `actorstaticcount`
  ADD PRIMARY KEY (`id`,`nstatictype`) USING BTREE,
  ADD KEY `index_id` (`id`) USING BTREE;

--
-- Indexes for table `actorstrengthen`
--
ALTER TABLE `actorstrengthen`
  ADD KEY `index_id` (`actorid`) USING BTREE;

--
-- Indexes for table `actorvariable`
--
ALTER TABLE `actorvariable`
  ADD PRIMARY KEY (`actorid`) USING BTREE;

--
-- Indexes for table `bossmgr`
--
ALTER TABLE `bossmgr`
  ADD PRIMARY KEY (`bossid`) USING BTREE,
  ADD KEY `bossId_index` (`bossid`) USING BTREE;

--
-- Indexes for table `brothgrouplist`
--
ALTER TABLE `brothgrouplist`
  ADD KEY `index_corpsid` (`id`) USING BTREE;

--
-- Indexes for table `clickcreaterole`
--
ALTER TABLE `clickcreaterole`
  ADD KEY `Index_logtime` (`logtime`) USING BTREE;

--
-- Indexes for table `combatgame`
--
ALTER TABLE `combatgame`
  ADD KEY `index_actorid` (`actorid`) USING BTREE;

--
-- Indexes for table `combatinfo`
--
ALTER TABLE `combatinfo`
  ADD PRIMARY KEY (`actorid`) USING BTREE;

--
-- Indexes for table `combatlog`
--
ALTER TABLE `combatlog`
  ADD KEY `combatlog_id` (`actorid`) USING BTREE;

--
-- Indexes for table `combatrecord`
--
ALTER TABLE `combatrecord`
  ADD KEY `index_actorid` (`actorid`) USING BTREE;

--
-- Indexes for table `consignmentincome`
--
ALTER TABLE `consignmentincome`
  ADD UNIQUE KEY `consignincome_id` (`actorid`) USING BTREE;

--
-- Indexes for table `consignmentitem`
--
ALTER TABLE `consignmentitem`
  ADD KEY `consignItem_id` (`actorid`) USING BTREE;

--
-- Indexes for table `createrolesuc`
--
ALTER TABLE `createrolesuc`
  ADD KEY `Index_logtime` (`logtime`) USING BTREE;

--
-- Indexes for table `entercreaterole`
--
ALTER TABLE `entercreaterole`
  ADD KEY `Index_logtime` (`logtime`) USING BTREE;

--
-- Indexes for table `entergame`
--
ALTER TABLE `entergame`
  ADD KEY `Index_logtime` (`logtime`) USING BTREE;

--
-- Indexes for table `enterplatform`
--
ALTER TABLE `enterplatform`
  ADD KEY `Index_logtime` (`logtime`) USING BTREE;

--
-- Indexes for table `feecallback`
--
ALTER TABLE `feecallback`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `filternames`
--
ALTER TABLE `filternames`
  ADD PRIMARY KEY (`namestr`) USING BTREE;

--
-- Indexes for table `friendchatmsg`
--
ALTER TABLE `friendchatmsg`
  ADD KEY `Index_actorid` (`nactorid`) USING BTREE;

--
-- Indexes for table `friends`
--
ALTER TABLE `friends`
  ADD KEY `Index_actorid` (`nactorid`) USING BTREE;

--
-- Indexes for table `gamesetdata`
--
ALTER TABLE `gamesetdata`
  ADD KEY `AK_key_actorid` (`actorid`) USING BTREE,
  ADD KEY `index_actorid` (`actorid`) USING BTREE;

--
-- Indexes for table `goingquest`
--
ALTER TABLE `goingquest`
  ADD KEY `AK_Key_1` (`actorid`) USING BTREE;

--
-- Indexes for table `guildapplylist`
--
ALTER TABLE `guildapplylist`
  ADD PRIMARY KEY (`guildid`,`actorid`) USING BTREE,
  ADD KEY `guild_acrot_index` (`guildid`,`actorid`) USING BTREE,
  ADD KEY `guildapply_index` (`guildid`) USING BTREE;

--
-- Indexes for table `guildapplyresult`
--
ALTER TABLE `guildapplyresult`
  ADD PRIMARY KEY (`actorid`) USING BTREE;

--
-- Indexes for table `guildlist`
--
ALTER TABLE `guildlist`
  ADD KEY `index_guildid` (`guildid`) USING BTREE;

--
-- Indexes for table `guildstore`
--
ALTER TABLE `guildstore`
  ADD KEY `index_guildid` (`guildid`) USING BTREE;

--
-- Indexes for table `guildstorerecord`
--
ALTER TABLE `guildstorerecord`
  ADD KEY `index_guildid` (`guildid`) USING BTREE;

--
-- Indexes for table `mail`
--
ALTER TABLE `mail`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `Index_actorid` (`actorid`) USING BTREE,
  ADD KEY `Index_mailid` (`mailid`) USING BTREE;

--
-- Indexes for table `mailattach`
--
ALTER TABLE `mailattach`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `mailattach_id` (`actorid`) USING BTREE,
  ADD KEY `mailattach_mailid` (`mailid`) USING BTREE;

--
-- Indexes for table `periodride`
--
ALTER TABLE `periodride`
  ADD KEY `index_actorid` (`nactorid`) USING BTREE;

--
-- Indexes for table `petskills`
--
ALTER TABLE `petskills`
  ADD KEY `Index_actorid` (`actorid`) USING BTREE;

--
-- Indexes for table `repeatquest`
--
ALTER TABLE `repeatquest`
  ADD KEY `AK_Key_1` (`actorid`) USING BTREE;

--
-- Indexes for table `servermail`
--
ALTER TABLE `servermail`
  ADD PRIMARY KEY (`servermailid`) USING BTREE,
  ADD KEY `index_actorid` (`actorid`) USING BTREE;

--
-- Indexes for table `servermailattach`
--
ALTER TABLE `servermailattach`
  ADD KEY `index_servermailid` (`servermailid`) USING BTREE;

--
-- Indexes for table `skill`
--
ALTER TABLE `skill`
  ADD KEY `skill_id` (`actorid`) USING BTREE;

--
-- Indexes for table `toprank`
--
ALTER TABLE `toprank`
  ADD KEY `Index_1` (`actorid`) USING BTREE;

--
-- Indexes for table `useritem`
--
ALTER TABLE `useritem`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `useritem_accountid` (`accountid`) USING BTREE,
  ADD KEY `useritem_actorid` (`actorid`) USING BTREE;

--
-- Indexes for table `validate`
--
ALTER TABLE `validate`
  ADD KEY `Index_logtime` (`logtime`) USING BTREE;

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `actormsg`
--
ALTER TABLE `actormsg`
  MODIFY `msgid` bigint(20) NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `actorrebate`
--
ALTER TABLE `actorrebate`
  MODIFY `nIndex` int(10) NOT NULL AUTO_INCREMENT COMMENT '索引';
--
-- AUTO_INCREMENT for table `actors`
--
ALTER TABLE `actors`
  MODIFY `actorid` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '角色ID';
--
-- AUTO_INCREMENT for table `feecallback`
--
ALTER TABLE `feecallback`
  MODIFY `id` int(10) unsigned NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `mail`
--
ALTER TABLE `mail`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键id';
--
-- AUTO_INCREMENT for table `mailattach`
--
ALTER TABLE `mailattach`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键Id';
--
-- AUTO_INCREMENT for table `servermail`
--
ALTER TABLE `servermail`
  MODIFY `servermailid` int(11) NOT NULL AUTO_INCREMENT COMMENT '全服邮件id';
--
-- AUTO_INCREMENT for table `useritem`
--
ALTER TABLE `useritem`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
