var isshowreg = false;
$(document).ready(function(){
	if(auto_data.temp_type==1){
		$("body").on("click","#main",function(e){
			if(!isshowreg){
				$(".mask").show();
				$("#reg_outer").show();
				isshowreg = true;
				setTimeout(function(){
					$('#username').focus();
				},200);
			}
		})
	}else{
		setTimeout(function(){
			$('#username').focus();
		},200);
	}
	
	if((auto_data.bg_dynamic && auto_data.dynamic_align==0) || (auto_data.bg_img && auto_data.img_align==0)){
		// 背景居中
		var main_height = auto_data.dynamic_height>auto_data.img_height?auto_data.dynamic_height:auto_data.img_height;
		var main_top = $(window).height()-$(".footer").outerHeight()-main_height;
		if(main_top>0){
			$(".main").css({'margin-top':main_top/2+"px"});
		}
		$(".main").removeClass("hide");
		$(window).resize(function(){
		    var main_top = $(window).height()-$(".footer").outerHeight()-main_height;
		    if(main_top>0){
		    	$(".main").css({'margin-top':main_top/2+"px"});
		    }else{
				$(".main").css({'margin-top':"0px"});
			}
		});
	}else{
		$(".main").removeClass("hide");
	}
	
	if(auto_data.reg_box_position==1){
		// 注册框位置自定义
		$("#reg_outer").css({
			margin:'0',
			top:auto_data.reg_box_top+'px',
			left:auto_data.reg_box_left+'px'
		})
	}
	
    $('#username').on('blur', function(){
        Base.control('username')
    });
    $('#password').on('blur', function(){
        Base.control('password')
    });
	$('.flash_outer video, .flash_outer .bgimg').bind('contextmenu',function() { return false; });
});
