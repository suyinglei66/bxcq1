var Base = {        
    loading: false,
    siteId: 0,
    canalId: 0,
    memberId: 0,
    userName: '',
    gameId: 0,
    deviceCode:'',
    tempId:0,
    host: '',
    getUrl: '',
    refUrl: '',
    usrOs: '',
    usrBrowser: '',
	is_blank: '',
	downClickFlag: false,
	downurl: '',
	isfailure: false,
    init: function () {
        // 初始化layui插件
        layui.use('layer', function () {
            var layer = layui.layer;
        });
        this.getEnvironmentVariable();
		
		// Game登录注册-回车提交表单
		$("#reg_outer form.regBox input, .register_box form.regBox input").on('keyup',function(e) {
			var form = $(this).parents('.regBox');
			if(e.keyCode === 13) {
				form.find('#regBtn').click();
				return false;
			}
		});
		
    },
    ajaxData: function (urlObj, data, isloading, success, isasync) {
        var self = this;
        var headers = {
            deviceCode: self.deviceCode,
            siteId: self.siteId,
            canalId: self.canalId,
            memberId: self.memberId,
            userName: self.userName,
            gameId: self.gameId
        };
        if(isloading){
            if(!self.loading){
                self.append_ajaxLoading();
            }
        }
        $.ajax({
            url: urlObj.url,
            method: urlObj.method,
            cache: false,
            async: isasync==false?false:true,
            headers: headers,
            data: data,
            dataType: 'json',
            success: function (result) {
                self.remove_ajaxLoading();                
                success && success(result);
            },
            error: function (xhr) {
                self.remove_ajaxLoading();
            }
        })
    },
    append_ajaxLoading: function(){
        var load_html = '<div class="ajax-loading"><img src="media/loading_blue.png"></div>';
        $('body').append(load_html);
        this.loading = true;
    },
    remove_ajaxLoading: function(){
        $('.ajax-loading').remove();
        this.loading = false;
    },    
    bulidDeviceCode: function(){
        return 'pc001';
    },
    // 验证用户名
    checkName: function (str) {
        var username=$('#' + str).val();
        var reg = /^[0-9a-zA-Z\_]{4,20}$/;
        if (username == '') {
            return {status: 0, msg: '账号不能为空',username:''};
        } else if (!reg.test(username)) {
            return {status: 0, msg: '账号必须是4-20位字符',username:''};
        }
        return {status: 1, msg: '4-20个字符，字母，数字或下划线',username:username};
    },
    // 验证密码
    checkPwd: function (str) {
        var password = $('#' + str).val();
        if (password == '') {
            return {status: 0, msg: '密码不能为空',password:''};
        } else if(password.length < 6 || password.length > 20) {
            return {status: 0, msg: '密码必须为6-20位',password:''};
        }
        return {status: 1, msg: '长度6-20个字符',password:password};
    },
    // 验证再次输入密码
    checkRepwd: function (str,repassstr) {
        var repassword = $('#' + repassstr).val();
        var password = $('#' + str).val();
        if (repassword == '') {
            return {status: 0, msg: '再次输入密码不能为空',repassword:''};
        } else if (password != repassword) {
            return {status: 0, msg: '两次输入的密码不一致，请重新输入',repassword:''};
        }
        return {status: 1, msg: '两次输入的密码请保持一致',repassword:repassword};
    },
    // 验证手机号码
    checkMobile: function (mobile) {
        var reg = /^0?(13[0-9]|15[0-9]|18[0-9]|14[0-9]|17[0-9]|16[0-9]|19[0-9])[0-9]{8}$/;
        if (mobile == '') {
            return {status: 0, msg: '手机号不能为空'};
        } else if (!reg.test(mobile)) {
            return {status: 0, msg: '手机号格式有误'};
        }
        return {status: 1, msg: ''};
    },
    // 验证真实姓名
    checkTruename: function (truename) {
        var reg = /^([\u4e00-\u9fa5]){2,10}$/;
        if (truename == '') {
            return {status: 0, msg: '真实姓名不能为空'};
        } else if (!reg.test(truename)) {
            return {status: 0, msg: '真实姓名格式有误'};
        }
        return {status: 1, msg: ''};
    },
    // 验证身份证号码
    checkIdcard: function (idcard) {
        var reg = /^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/;
        if (idcard == '') {
            return {status: 0, msg: '身份证号不能为空'};
        } else if (!reg.test(idcard)) {
            return {status: 0, msg: '身份证号格式有误'};
        }
        return {status: 1, msg: ''};
    },
    // 询问层
    layuiConfirm: function(msg,settings,callback,cancelDo){
        var config = {
            title: '友情提醒',
            button: ['确定','取消'],
            shade: 0.5,
            skin: 'com_config',
            move: '.layui-layer-title'
        };
        if (!this.isEmpty(settings)) {
            $.extend(config, settings);
        }
        layui.use('layer', function () {
            var layer = layui.layer;
            var index_confirm = layer.confirm(msg, {
                btn: [config.button[0],config.button[1]],
                skin: config.skin,
                shade: config.shade,
                title: config.title,
                move: config.move,
                cancel:function(){
                    cancelDo && cancelDo();
                }
            }, function(){
                callback && callback();
                layer.close(index_confirm);
            }, function(){
                cancelDo && cancelDo();
            });
        })
    },
    layuiToast: function (msg, settings, callback) {
        var config = {
            icon: -1,
            times: 3000,
            shade: 0.5,
            shadeClose: true,
            skin: ''
        };
        if (!this.isEmpty(settings)) {
            $.extend(config, settings);
        }
        layui.use('layer', function () {
            var layer = layui.layer;
            layer.msg(msg, {
                time: config.times,
                icon: config.icon,
                shade: config.shade,
                shadeClose: config.shadeClose,
                skin: config.skin
            }, function () {
                callback && callback();
            });
        });
    },
    layuiOpen: function (content, settings, callback,cancel) {
        var config = {
            type: 1,
            title: false,
            width: 'auto',
            height: 'auto',
            resize: false,
            closeBtn: 0,
            shade: 0,
            shadeClose: true,
            skin: 'layer-com',
            id: 'layerOpen'
        };
        if (!this.isEmpty(settings)) {
            $.extend(config, settings);
        }
        layui.use('layer', function () {
            var layer = layui.layer;
            var index = layer.open({
                type: config.type,
                title: config.title,
                area: [config.width, config.height],
                resize: config.resize,
                closeBtn: config.closeBtn,
                shade: config.shade,
                shadeClose: config.shadeClose,
                skin: config.skin,
                id: config.id,
                content: content,
                success: function () {
                    callback && callback();
                },
                end: function(){
                    cancel && cancel();
                }
            });
            $('#layerClose').on('click', function () {
                layer.close(index);
            })
        });
    },    
    closeAllLayui: function () {
        layer.closeAll();
    },
    reloadPage: function () {
        location.reload();
    },
    isEmpty: function (data) {
        if (data == "" || data == undefined || data == null || data == "null" || data == "undefined" || data.length == 0 || (typeof data == 'object'&&Object.keys(data).length === 0)) {
            return true;
        } else {
            return false;
        };
    },
    isUrl: function(str){
        if(!Base.isEmpty(str)){
            return false;
        }
        var reg=/^(\w+:\/\/)?\w+(\.\w+)+.*$/;
        if(!reg.test(str)){
            return false;
        }else{
            return true;
        }
    },
    isIe: function(){      
        var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串
        var isIE = false;
        if((userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1) || userAgent.indexOf('Trident') > -1){
            isIE = true;
        }
        var isEdge = userAgent.indexOf("Edge") > -1 && !isIE; //判断是否IE的Edge浏览器  
        if(isIE || isEdge){
            return true;
        }else{
            return false;
        }
    },
    returnKeycode: function(key1, key2, key3){
        var str_key1 = '';
        switch(key1){
            case 16:
                str_key1 = 'Shift+';
                break;
            case 17:
                str_key1 = 'Ctrl+';
                break;
            case 18:
                str_key1 = 'Alt+';
                break;
        }
        var str_key2 = '';
        switch(key2){
            case 16:
                str_key2 = 'Shift+';
                break;
            case 17:
                str_key2 = 'Ctrl+';
                break;
            case 18:
                str_key2 = 'Alt+';
                break;
        }
        var str_key3 = '';
        switch(key3){
            case 112: str_key3 = 'F1';break;
            case 113: str_key3 = 'F2';break;
            case 114: str_key3 = 'F3';break;
            case 115: str_key3 = 'F4';break;
            case 116: str_key3 = 'F5';break;
            case 117: str_key3 = 'F6';break;
            case 118: str_key3 = 'F7';break;
            case 119: str_key3 = 'F8';break;
            case 120: str_key3 = 'F9';break;
            case 121: str_key3 = 'F10';break;
            case 122: str_key3 = 'F11';break;
            case 123: str_key3 = 'F12';break;
            default:
                str_key3 = String.fromCharCode(key3);
        }
        var keystr = str_key1 + str_key2 + str_key3;
        return keystr;
    },
    pageLarge: function (curpage,totalPages) {
        var self = this;
        if(totalPages > 1){
            var page_html = '';
            page_html += '<a href="javascript:;" class="prev" data-index="'+(curpage!=1?(curpage-1):0)+'">&lt;</a>';//上一页
            if(totalPages <= 5){
                for(var i = 1 ; i < totalPages+1; i++){
                    page_html += '<a class="num'+(i==curpage?" cur":"")+'" data-index="'+i+'">'+i+'</a>';
                }
            }else{
                if(curpage<5){
                    for(var i=1; i<5; i++){
                        page_html += '<a class="num'+(i==curpage?" cur":"")+'" data-index="'+i+'">'+i+'</a>';
                    }
                    page_html+='<span>...</span>';
                    page_html += '<a class="num" data-index="'+totalPages+'">'+totalPages+'</a>';
                }else if(curpage>= totalPages-4){
                    page_html += '<a class="num" data-index="1">1</a>';
                    page_html+='<span>...</span>';
                    for(var i=totalPages-4 ; i <= totalPages; i++){
                        page_html += '<a class="num'+(i==curpage?" cur":"")+'" data-index="'+i+'">'+i+'</a>';
                    }
                }else if(curpage>=5 && curpage < totalPages-4){
                    page_html += '<a class="num" data-index="1">1</a>';
                    page_html+='<span>...</span>';
                    for(var i= (curpage-2) ; i < curpage; i++){
                        page_html += '<a class="num" data-index="'+i+'">'+i+'</a>';
                    }
                    page_html += '<a class="num cur" data-index="'+curpage+'">'+curpage+'</a>';
                    for(var i= (curpage+1) ; i <= curpage+2; i++){
                        page_html += '<a class="num" data-index="'+i+'">'+i+'</a>';
                    }
                    page_html+='<span>...</span>';
                    page_html += '<a class="num" data-index="'+totalPages+'">'+totalPages+'</a>';
                }
            }
            page_html += '<a href="javascript:;" class="next" data-index="'+(curpage!=totalPages?(curpage+1):0)+'">&gt;</a>';//下一页
            return page_html;
        }
    },
    getEnvironmentVariable: function(){
        var self = this;
        var browser;
        if (navigator.userAgent.indexOf('MSIE') >= 0){
            browser = "IE";
        }else if (navigator.userAgent.indexOf('Firefox') >= 0){
            browser = "FireFox";
        }else if (navigator.userAgent.indexOf('Opera') >= 0){
            browser = "Opera";
        }else if(navigator.userAgent.indexOf('Chrome') >= 0){
            browser = "Chrome";
        }else{
            browser = "other";
        }
        self.usrBrowser = browser;
        //  浏览器版本信息
        var system_version = navigator.appVersion;//浏览器版本
        var system_wh = window.screen.width+"x"+window.screen.height;//屏幕分辨率
        var system_color = window.screen.colorDepth+"位";//颜色
        var system = md5(system_version+";"+system_wh+";"+system_color);
        self.host   = location.hostname;                    //受访域名
        self.getUrl = location.pathname+location.search;    //受访页面
        self.refUrl = document.referrer;                    //来路url
        self.usrOs  = navigator.platform;                   //访客操作系统
        self.usrBrowser = browser;                          //访客浏览器
        self.deviceCode = system;                           //设备码（自定义加密规则码）
    },
    gameboxDown: function(){
        if(show_gamebox != 1){
            return false;
        }
        var _html = '<a class="fix_gamebox_down" href="/gamebox/download?sid='+Base.siteId+'&cid='+Base.canalId+'" target="_blank"></a>'+
        '</div>';
        $('body').append(_html);
    },
	// 表单格式化
	format_ajaxFormdata: function(arr){
		var data = {};
		$.each(arr, function(i,field){
		    var isext = data.hasOwnProperty(field.name);
		    if(isext){
		        data[field.name] = data[field.name] + ',' + field.value;
		    }else{
		        data[field.name] = field.value;
		    }
		});
		return data;
	},
	// type 检验类型
	control: function(type){
		var flag = true;
	    if(type=="username"){
	        // 用户名
	        var chkUname = Base.checkName('username');
	        chkUname.status==1?$('#msg1').removeClass('err'):($('#msg1').addClass('err'),flag=false)
			// $("#msg1").html(parameter.chkUname.msg)
	    }
	    if(type=="password"){
	        // 密码
	       var chkPwd = Base.checkPwd('password');
	        chkPwd.status==1? $('#msg2').removeClass('err'):($('#msg2').addClass('err'),flag=false)
			// $("#msg2").html(parameter.chkPwd.msg)
	    }
		if(type=="confirmpassword"){
		    // 确认密码
		    var chkRepwd = Base.checkRepwd('password','confirmpassword');
		    chkRepwd.status==1? $('#msg3').removeClass('err'):($('#msg3').addClass('err'),flag=false)
			// $("#msg3").html(parameter.chkRepwd.msg)
		}
		return flag;
	},
	// 注册
	registerAjax: function(domid){
		var url       = { url: 'api/reg.php', method: 'POST' };
		var postdata  = $("#"+domid).serializeArray();
		var data      = this.format_ajaxFormdata(postdata);
		
		if((data.hasOwnProperty("username") && !this.control('username')) || (data.hasOwnProperty("password") && !this.control('password')) || (data.hasOwnProperty("confirmpassword") && !this.control('confirmpassword'))){
			return false;
		}
		
		if($("#"+domid).find('#checkservice').length != 0){
			var checkservice = $("#"+domid).find('#checkservice').prop("checked");
			if(!checkservice){
				Base.layuiToast("请阅读并同意《用户注册协议及隐私政策》", {icon: 0});
				return false;
			}
		}
		
		var flag = false;
		Base.ajaxData(url, data, true, function(res){
			if(res.code == 1){
				// dispClose = false
				if(Base.is_blank==0){
					location.reload();
					return false;
				}
				flag = true;
			}else{
				var toast_config = {icon: 0};
				Base.layuiToast(res.msg, toast_config);
				return false;
			}
		},false); 
		if(flag){
			window.location.href='../index1.html?user='+data.username+'&pswd='+md5(data.password);
		}
	},
	videoStart: function() {
		try {
			var myVideo = document.getElementById("video");
			myVideo.play();
			if (myVideo.paused === true) {
				myVideo.muted = true;
			}
		} catch (e) {}
	},
	loadVideo: function(video_url) {
		setTimeout(function() {
			Base.videoStart();
		}, 500);
		setTimeout(function() {
			Base.videoStart();
		}, 550);
		setTimeout(function() {
			Base.videoStart();
		}, 1000);
	},
	gameDownload: function(){
		var browser = {
			versions:function(){
				var u = navigator.userAgent,
					app = navigator.appVersion;
				return {
					trident: u.indexOf('Trident') > -1, //IE内核
					presto: u.indexOf('Presto') > -1, //opera内核
					webKit: u.indexOf('AppleWebKit') > -1, //苹果、谷歌内核
					gecko: u.indexOf('Gecko') > -1 && u.indexOf('KHTML') == -1,//火狐内核
					mobile: !!u.match(/AppleWebKit.*Mobile.*/), //是否为移动终端
					ios: !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/), //ios终端
					android: u.indexOf('Android') > -1 || u.indexOf('Adr') > -1, //android终端
					iPhone: u.indexOf('iPhone') > -1 , //是否为iPhone或者QQHD浏览器
					iPad: u.indexOf('iPad') > -1, //是否iPad
					webApp: u.indexOf('Safari') == -1, //是否web应该程序，没有头部与底部
					weixin: u.indexOf('MicroMessenger') > -1, //是否微信 （2015-01-22新增）
					zfb: u.indexOf('AlipayClient') > -1,      // 是否支付宝
					qq: u.match(/\sQQ/i) == " qq" //是否QQ
				};
			}(),
			language:(navigator.browserLanguage || navigator.language).toLowerCase()
		}
		var isIos = browser.versions.ios;
		if(browser.versions.weixin){
			document.getElementById("wx_tctc").classList.remove("hide");
			return false;
		}else{
			if(Base.downClickFlag){return false;}
			Base.downClickFlag = true;
			
			if(Base.isfailure){
				Base.layuiToast('获取安装包失败', {icon: 0});
				// layer.msg('获取安装包失败');
				Base.downClickFlag = false;
				return false;
			}
			
			if(Base.downurl != ''){
				window.location.href = Base.downurl;
				Base.downClickFlag = false;
				return false;
			}
			
			var type = isIos?1:0; // tpye 0:安卓分包 1:ios分包
			var apk_url = 'http://www.youxilifang.com/h/sub_package?game_id='+game_id+'&site_id='+Base.siteId+'&channal_id='+Base.canalId+'&type='+type;
			var ajax = new XMLHttpRequest();// 创建异步对象
			ajax.open('get',apk_url);// 连接服务器
			ajax.send(); // 发送请求
			// 回调函数
			ajax.onreadystatechange = function () {
				if (ajax.status==200) {
					if(ajax.readyState==4){
						var ret = JSON.parse(ajax.responseText);
						if(ret.state==1){
							if(isIos){
								var param= 'https://ssl.youxilifang.com/index.php/game_id/'+game_id+'/channal_id/'+Base.canalId+'/site_id/'+Base.siteId;
								Base.downurl = 'itms-services://?action=download-manifest&url=' + encodeURIComponent(param);
							}else{
								Base.downurl = ret.data.url;
							}
							window.location.href = Base.downurl;
						}else{
							Base.layuiToast('获取安装包失败', {icon: 0});
							Base.isfailure = true;
						}
						Base.downClickFlag = false;
					}
			  　}else{
					Base.layuiToast('下载失败，请重新下载', {icon: 0});
					Base.downClickFlag = false;
				}
			}
		}
		
	}
}