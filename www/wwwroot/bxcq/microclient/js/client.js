//新用户首页注册
	function checkReg(){
		var username = $.trim($('input[name=LOGIN_ACCOUNT]').val());
		var password = $.trim($('input[name=PASSWORD]').val());
		var password1 = $.trim($('input[name=PASSWORD1]').val());
		if(username.length < 4 || !/^[A-Za-z0-9]/.test(username)){
			alert('请填写4-20位数字, 英文账号');
			$('input[name=LOGIN_ACCOUNT]').focus();
			return false;
		}
		if(!password.length){
			alert('请填写密码');
			$('input[name=PASSWORD]').focus();
			return false;
		}
		if(password1 != password){
			alert('两次密码不一致');
			$('input[name=PASSWORD]').focus();
			return false;
		}
		return true;
	}
	// 注册
	$('#reg-btn').click(function(){ $('#register-form').submit(); return false;});
	$('#register-form').submit(function(){
		if (!checkReg()) {
			return false;
		}
		try {
			var username = $.trim($('input[name=LOGIN_ACCOUNT]').val());
			var password = $.trim($('input[name=PASSWORD]').val());
			// 客户端接口 - 帐号密码登录成功后调用
			window.external.LoginSuccess(username, password);
		} catch (error) {}	
	});


// 记住帐号
	$('.checkbox').click(function(){
		$(this).toggleClass('checked');
		if($('#login_save').val() == 1){
			$('#login_save').val(0);
		}else{
			$('#login_save').val(1);
		}
	})

// 登陆注册切换
	function switchRegLog(){
		if ($('#login-box').is(':visible')) {
			$('#login-box').hide();
			$('#register-box').show();
			$('input[name=LOGIN_ACCOUNT]').focus();
		}else{
			$('#register-box').hide();
			$('#login-box').show();
			$('input[name=username]').focus().select();
		}
	}
	//if (!getCookie('Puser')) {
		// 新用户先跳注册
	//	switchRegLog();
	//}
		
	function checkLogin(){
		var username = $.trim($('input[name=username]').val());
		var password = $.trim($('input[name=password]').val());
		if (!username || username.length < 6 || !/^[A-Za-z0-9]/.test(username)) {
			alert('请填写6-20位数字, 英文账号');
			$('#username').focus();
			return false;
		};
		if (!password) {
			alert('请输入密码');
			$('#password').focus();
			return false;
		};
		return true;
	}
	function checkReg(){
		var form = $('#register-form');
		var username = $.trim(form.find('input[name=LOGIN_ACCOUNT]').val());
		var password = $.trim(form.find('input[name=PASSWORD]').val());
		var password1 = $.trim(form.find('input[name=PASSWORD1]').val());
		if(username.length < 6 || !/^[A-Za-z0-9]/.test(username)){
			alert('请填写6-20位数字, 英文账号');
			form.find('input[name=LOGIN_ACCOUNT]').focus();
			return false;
		}
		if(!password.length){
			alert('请填写密码');
			form.find('input[name=PASSWORD]').focus();
			return false;
		}
		if(password1 != password){
			alert('两次密码不一致');
			form.find('input[name=PASSWORD1]').focus();
			return false;
		}
		return true;
	}
	function initTab(hd,bd){
		$(hd).mouseover(function(){
			var index = $(this).index();
			$(this).addClass('active').siblings().removeClass('active');
			$(bd).find('ul').hide().eq(index).show();
		});
	}
	function enter_server(){
		var sid = $('#sid').val();
		if(/^[0-9]*$/.test(sid)){
			window.location.href = '?do=entergame&server='+ sid +'&client=2';
		}else{
			alert('区服输入有误！');
		}
	}
	$(function(){
		// 幻灯
		try {
			include_once('js/jquery.SuperSlide.2.1.1.js', function() {
				$("#slider").slide({titCell:".hd",mainCell:".bd",autoPage:true,effect:"left",autoPlay:true});
				$(".show").slide({titCell:".hd",mainCell:".bd",autoPage:true,effect:"left",autoPlay:true});
				$(".inBox").slide({titCell:".hd a",mainCell:".bd"});
			});
		} catch (e) {}

		//$('.btn-log-reg').click(function(){ switchRegLog(); return false; });
		$('.fast-log-reg').click(function(){
			$('.first_reg, .mod-register-wp').show();
		})

		// 登录
		$('#btn-login').click(function(){
			// setTimeout 解决IE6下点击无法正常提交问题
			setTimeout(function(){
				$('#login-form').submit(); 
			},0);
		});
		$('#login-form').submit(function(){
			if(!checkLogin()){
				return false; 
			}
			if ($('#login_save').val() == 1) {
				try {
					var username = $.trim($('input[name=username]').val());
					var password = $.trim($('input[name=password]').val());
					// 客户端接口 - 帐号密码登录成功后调用
					window.external.LoginSuccess(username, password);
				} catch (error) {}
			}
		});
		// 注册
		$('#register-form').submit(function(){
			if (!checkReg()) {
				return false; 
			}
			try {
				var username = $.trim(form.find('input[name=LOGIN_ACCOUNT]').val());
				var password = $.trim(form.find('input[name=PASSWORD]').val());
				// 客户端接口 - 帐号密码登录成功后调用
				window.external.LoginSuccess(username, password);
			} catch (error) {}	
		});
		// 新闻TAB
		initTab('#news-tab li','#news-list-box');
		// 服务器列表页TAB
		initTab('#server-type li','#server-wrap');
		// 快速选服
		$('#btn-quickenter').click(function(){
			enter_server();
		});
	});