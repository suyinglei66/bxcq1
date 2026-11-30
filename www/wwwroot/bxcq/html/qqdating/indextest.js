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
window['selectServer'] = true;//是否自己选择区服
//YY 平台
window["loginType"] = 0;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO3";
window["game"] = 'DDCQ';//游戏编号
window["pf"] = "qqhall"; //平台名称
window["pfID"] = 10006; //平台Id 
window["serviceListdUrl"] = "https://dbdevops.tqydgame.com/Service/GetServerList.php";
window["setServiceListdUrl"] = "https://dbdevops.tqydgame.com/Service/GetServerList.php";
window['gongGaoUrl'] = "https://shuangbeichuanqiht.tqydgame.com/qq/select/find-notice";
window['versionId'] = "28";
window["isReport"] = 0;//是否上报后台
window["version1"] = "zjt1_png";
window["version2"] = "zjt2_png";
window["version3"] = "zjt3_png";
//window["isReportPF"] = 0;//是否上报渠道
window["isDisablePay"] = 0;//是否关闭充值
window['userInfo'] = { uid: 123456 };
window["serverOpenDay"] = 60;
window['loginWay'] = 1;//登录方式    页游， 微端
var errorTime = 0;//错误上报时间
function onerrorFunction(error, uid) {
    var timestamp = (new Date()).getTime();
    if (timestamp - errorTime > 600000) {
        errorTime = errorTime;
        var xhr = new XMLHttpRequest();
        xhr.open("POST", window['checkUrl'] + window.location.search, true);//提交get请求到服务器
        xhr.setRequestHeader('Content-Type', 'application/json');
        let params = "pfID=" + window["pfID"] + "&uid=" + uid + "&error=" + error;
        xhr.open("GET", window['errorReportUrl'] + "?" + params, true);//提交get请求到服务器
        xhr.send(null);
    }
}
window.onerror = function (message, url, line) {
    let str = "Message : " + message + "\nURL : " + url + "\nLine Number : " + line;
    this.onerrorFunction(str, 0);
    alert(str);
}


// //设置游戏主页标题文字和图标的JS接口。
// GameAPI.SNSBrowser.SetTitle("", "复古冰雪");
// GameAPI.SNSBrowser.SetTab3("//pay.qq.com/ipay/index.shtml?n=3&c=xxzxgj,xxqgame&aid=VIP.APP1111615700.PLATqqgame&ch=qdqb,kj", '开通蓝钻');


function getParameter(name) {
    // var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)");
    var reg = new RegExp("(\\?|#|&)" + name + "=([^&#]*)(&|#|$)");
    var r = window.location.search.substr(1).match(reg);
    if (r != null) return unescape(r[2]); return null;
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


//打开蓝钻特权首页
function openQQBlueDiamond() {
}

function closeFun() {
    console.log("关闭充值界面了");
}

function buyFun() {
    console.log("充值成功了");
}

//开通蓝钻
function openBlueFunction() {
}

function openBlueCloseFun() {
    console.log("关闭开通蓝钻对话框了");
}

//跳转QQ加QQ群  
function addQQGrp() {
}

function reporting(type, result = 1) {
    if (window["isReport"] && window["reportUrl"]) {
        let loginType = window['loginWay'] ? 1 : 0;
        let msgInfo = {
            type: type,
            counter: window["pfID"],
            env: window["game"] + "|" + loginType + "",
            time: Date.parse(new Date().toString()) / 1000,
            result: result
        };
        msgInfo['data'] = { uid: window['userInfo']['uid'], serverAlias: window['userInfo']['server'] };
        var str = JSON.stringify(msgInfo);

        var xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
            if (xhr.readyState == 4 && xhr.status == 200) {//

            }
        };
        xhr.open("GET", window["reportUrl"] + "?msg=" + str, true);//提交get请求到服务器
        xhr.send(null);
    }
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
    
};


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
reporting(10000);
loginFunction();