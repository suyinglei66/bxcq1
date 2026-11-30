//资源版本

window.onerror = function (message, url, line) {
    alert("Message : " + message + "\nURL : " + url + "\nLine Number : " + line);
}
var webGameInfo = {
    resVersion: "1100565656665611",
    thmVersion: "10",
    tableVersion: "config.xml?v=10"
}
var urlHead = 'http://';
if (location.protocol.indexOf("https:") != -1) {
    urlHead = 'https://';
}

//360平台
// window['selectServer'] = true;//是否自己选择区服
window["loginType"] = 0;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO3";
window["game"] = 'wan';//游戏编号
window["gkey"] = 'sbcq';//游戏编号
window["pf"] = "wan"; //平台名称
window["pfID"] = 10014; //平台Id 
window["isReport"] = 0;//是否上报后台
window["reportPFUrl2"] = "https://yyhunfuht.bigrnet.com/threesixzero/send/send-data";//上报渠道接口--我方php转发地址
window['payUrl'] = "https://iap.g.360-api.cn/mini.html";
window["serviceListdUrl"] = urlHead + "yyhunfurepeat.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "yyhunfurepeat.bigrnet.com/Service/GetServerList.php";
window['gongGaoUrl'] = "https://yyhunfuht.bigrnet.com/four/select/find-notice";
window["isMicro"] = 10014;
window["publicRes"] = urlHead + "ddcq-cdn.gop.yyclouds.com/publicres/";
window['selectServer'] = true;//是否自己选择区服


window['userInfo'] = { uid: 123456 };
window['loginWay'] = 0;//登录方式   0:页游，1:微端
// window['userInfo'] = {fm:0};

/** 上报 */
function reporting(type, result) {
   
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
var jobAry = ["", "战士", "法师", "战士"]
function ReportingFunction(msg) {
  
}
function ReportingFunction2(msg) {
   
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
function feedbackFunction() {

}
//防沉迷
function ActorInfoFunction() {
   
}
//大玩家特权
function openDawanjia() {
   
}
function removeIfram() {
    var div = document.getElementById("payDiv");
    if (div) {
        var childs = div.childNodes;
        for (var i = 0; i < childs.length; i++) {
            div.removeChild(childs[i]);
        }
        div.parentNode.removeChild(div);
    }
    div = document.getElementById("iframDiv");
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
window['loadScript'] = loadScript;
var loadSingleScript = function (src, callback) {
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
        alert("主主程序文件加载失败,请检测网络刷新游戏！ \n " + src);
    }, false);
    document.body.appendChild(s);
};
//开始启动游戏
function start() {
    console.log("开始启动游戏>>>>>>>>>>");
    var xhr = new XMLHttpRequest();
    xhr.open('GET', './manifest.json?v=' + Math.random(), true);
    xhr.addEventListener("load", function () {
        console.log("开始启动游戏22222>>>>>>>>>>");
        var manifest = JSON.parse(xhr.response);
        var list = manifest.initial.concat(manifest.game);
        window['gameAppJS'] = manifest['gameAppJS']
        loadScript(list, function () {
            console.log("开始启动游戏33333333333>>>>>>>>>>");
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
loginFunction();
// 执行-----------------------------