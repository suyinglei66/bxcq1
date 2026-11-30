$(function(){
	/*
	 *  参数说明
	 *	game （当前游戏缩写名，如：qmqs）
		server （当前游戏服，如S1002 --- 注意：这里有个大写的S ）
		uid （用户id，如1547452267，如果游戏内无此参数则传""空字符串）
		money （默认充值金额，如100）
		callback （如果研发需要充值完得到当时传来的值，我们会原样回传，如daoju_123，若不需要传""空字符串）
		username （要充值的账号，如gzkwz102）
		role （角色id,如17489657513）
		rolename （角色名，如 好笑v哲彦）
		device （设备类型，从当前url当中获取同名参数值）
	 */
	 
	//打开充值窗口
	window.openPayWindow = function(game,server,uid,money,callback,username,role,rolename,device){
		if($(".fusion_dialog_wrap").length){
			$(".fusion_dialog_wrap").css("left","50%");
		}else{
			var pay_url = 'https://pay.4399.com/?from=game&gamename='+game+'&gameserver='+server+'&uid='+uid+'&gamemoney='+money+'&call_back='+callback+'&device_type=pc&username='+username+'&role='+role+'&rolename='+encodeURIComponent(rolename)+'&device='+device;
			
			$("body").prepend('<div class="fusion_dialog_wrap" style="top: 10%;width: 562px;height: 494px;z-index: 5000;left: 50%;margin-left: -281px;position: absolute;"><div class="fusion_dialog_content"><span class="pop_cose" title="关闭" style="width: 16px;height: 16px;margin: 12px 0;position:absolute;right:10px;top:0;z-index:9999;color:#000;font-size:14px;line-height:18px;font-family: Microsoft YaHei;cursor:pointer;">X</span><iframe class="fusion_dialog_frame" frameborder="no" scrolling="no" style="width:562px;height:494px;position:relative;"></iframe></div></div>'); 
			$(".fusion_dialog_frame").attr("src",pay_url);
		}
	}

	//关闭收银台弹窗
	$("body").on("click",".pop_cose",function(){
		$(".fusion_dialog_wrap").css("left","-9999px");
	});

	//切换角色的时候将新的角色参数传进来(有些游戏一个服存在多个角色可以进行切换)
	window.updatePayWindowUrl = function(game,server,uid,money,callback,username,role,rolename,device){
		var frame_url = 'https://pay.4399.com/?from=game&gamename='+game+'&gameserver='+server+'&uid='+uid+'&gamemoney='+money+'&call_back='+callback+'&device_type=pc&username='+username+'&role='+role+'&rolename='+encodeURIComponent(rolename)+'&device='+device;
		$(".fusion_dialog_frame").attr("src",frame_url);
	}
});