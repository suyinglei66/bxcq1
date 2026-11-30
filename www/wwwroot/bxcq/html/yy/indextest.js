//资源版本

var webGameInfo = {
    resVersion: "1100565656665611",
    thmVersion: "10",
    tableVersion: "config.xml?v=10"
}
var urlHead = 'http://';
if (location.protocol.indexOf("https:") != -1) {
    urlHead = 'https://';
}
window['fontFamily'] = "Arial";
//YY 平台
window["loginType"] = 0;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO3";
window["game"] = 'DDCQ';//游戏编号
window["pf"] = "dudu"; //平台名称
window["pfID"] = 10001; //平台Id 
window["serviceListdUrl"] = urlHead + "devops.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "devops.bigrnet.com/Service/GetServerList.php";
window['gongGaoUrl'] = "https://fugameht.bigrnet.com/yychannel/select/find-notice";
window['versionId'] = "28";
window["isReport"] = 0;//是否上报后台
window["version1"] = "zjt1_png";
window["version2"] = "zjt2_png";
window["version3"] = "zjt3_png";
//window["isReportPF"] = 0;//是否上报渠道
window["isDisablePay"] = 0;//是否关闭充值
window['loginWay'] = 0;//登录方式    页游， 微端
window['userInfo'] = { uid: 123456 };
window["serverOpenDay"]=60;
window["publicRes"] = urlHead + "ddcq-cdn.gop.yyclouds.com/publicres/";
window['selectServer'] = true;//是否自己选择区服

/** 上报 */
function reporting(type,result) {
    
}

var errorTime = 0;//错误上报时间
function onerrorFunction(error, uid) {
  
}
window.onerror = function (message, url, line) {
    let str = "Message : " + message + "\nURL : " + url + "\nLine Number : " + line;
    this.onerrorFunction(str, 0);
    alert(str);
}
window['userInfo'] = { uid: 123456 };
// window['userInfo'] = {fm:0};
var urlData = window.location.search;
if (urlData.indexOf("?") != -1) {
    urlData = urlData.substr(1);
    var strs = urlData.split("&");
    for (var i = 0; i < strs.length; i++) {
        window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
    }
}
//2.登录验证
function loginFunction() {
  start();
}
//3.支付
function payFunction(orderInfo) {

}
//4.工具类
function callJsFunction(msg) {
    if (msg && msg['type']) {
        switch (msg['type']) {
            case "showGame":
                showGame();
                break;
            case "showLoadProgress":
                showLoadProgress(msg['progress'], msg['des']);
                break;
            default:
            //测试
        }
    }
}
let jobAry = ["", "战士", "法师", "战士"]
function ReportingFunction(msg) {
 

}

//6.屏蔽右键
document.onkeydown = function () {
    // var e = window.event || arguments[0];
    //F12
    // if (e.keyCode == 123) {
    //     return false;
    //     //Ctrl+Shift+I
    // } else if ((e.ctrlKey) && (e.shiftKey) && (e.keyCode == 73)) {
    //     return false;
    //     //Shift+F10
    // } else if ((e.shiftKey) && (e.keyCode == 121)) {
    //     return false;
    //     //Ctrl+U
    // } else if ((e.ctrlKey) && (e.keyCode == 85)) {
    //     return false;
    // }
};
/**
 * 反馈
 */
function feedbackFunction(info) {
  
}
//防沉迷
function IdCardFunction() {
}
//下载YY游戏大厅
function downYYGameHallFun() {
}
//开通YY会员
function openYYVip() {
}
//开超玩会员
function openChaoWanVip() {
}
function removeIfram() {
    var div = document.getElementById("iframDiv");
    if (div) {
        document.body.removeChild(div);
    }
    div = document.getElementById("btnDiv");
    if (div) {
        document.body.removeChild(div);
    }

}
/**
 * 屏蔽右键
 */
function stop() {
    return false;
}
document.oncontextmenu = stop;
//监听屏幕 方向--暂时不用
window.onorientationchange = function (e) {
    // var d = document.getElementById("screenHint");
    // if (window.orientation == 180 || window.orientation == 0) {
    //     //竖屏状态
    //     d.style.display = "none";
    // }
    // if (window.orientation == 90 || window.orientation == -90) {
    //     //横屏状态
    //     d.style.display = "block";
    // }
}
//断开游戏链接
function closeSocket() {
    Main.closesocket();
}
//加载项目工程
var loadScript = function (list, callback) {
    var loaded = 0;
    var loadNext = function () {
        loadSingleScript(list[loaded], function () {
            loaded++;
            if (loaded >= list.length) {
                callback();
            }
            else {
                loadNext();
            }
        })
    };
    loadNext();
};
var loadTimes = 0;
var jsScr = "";
window['loadScript'] = loadScript;
var loadSingleScript = function (src, callback) {
     if (jsScr != src) {
        loadTimes = 0;
    }
    jsScr = src;
    var s = document.createElement('script');
    s.async = false;
    s.src = src;
    s.addEventListener('load', function () {
        s.parentNode.removeChild(s);
        s.removeEventListener('load', arguments.callee, false);
        callback();
    }, false);
     s.addEventListener('error', function () {
        s.parentNode.removeChild(s);
        s.removeEventListener('load', arguments.callee, false);
        loadTimes++;
        if (loadTimes > 5) {
            alert("主主程序文件加载失败,请检测网络刷新游戏！ \n " + src);
        } else {
            setTimeout(function () {
                loadSingleScript(src, callback);
            }, 2000);
        }
    }, false);
    document.body.appendChild(s);
};
//开始启动游戏
function start() {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', './manifest.json?v=' + Math.random(), true);
    xhr.addEventListener("load", function () {
        var manifest = JSON.parse(xhr.response);
        var list = manifest.initial.concat(manifest.game);
        window['gameAppJS'] = manifest['gameAppJS']
        loadScript(list, function () {
            /**
             * {
             * "renderMode":, //Engine rendering mode, "canvas" or "webgl"
             * "audioType": 0 //Use the audio type, 0: default, 2: web audio, 3: audio
             * "antialias": //Whether the anti-aliasing is enabled in WebGL mode, true: on, false: off, defaults to false
             * "calculateCanvasScaleFactor": //a function return canvas scale factor
             * }
             **/
            egret.runEgret({
                renderMode: "webgl", audioType: 0, calculateCanvasScaleFactor: function (context) {
                    var backingStore = context.backingStorePixelRatio ||
                        context.webkitBackingStorePixelRatio ||
                        context.mozBackingStorePixelRatio ||
                        context.msBackingStorePixelRatio ||
                        context.oBackingStorePixelRatio ||
                        context.backingStorePixelRatio || 1;
                    return (window.devicePixelRatio || 1) / backingStore;
                }
            });
        });
    });
    xhr.send(null);
}
// 执行-----------------------------
//上报
reporting(10000,1);
loginFunction();
// 执行-----------------------------