//资源版本
document.title = '双倍传奇';
window.onerror = function (message, url, line) {
    alert("Message : " + message + "\nURL : " + url + "\nLine Number : " + line);
}
var urlHead = 'http://';
if (location.protocol.indexOf("https:") != -1) {
    urlHead = 'https://';
}

//F1 平台
// window['selectServer'] = true;
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO5";
window["game"] = '2144game';//游戏编号
window["pf"] = "2144game"; //平台名称
window["pfID"] = 10033; //平台Id 
window["isReport"] = 1;//是否上报后台
window["reportUrl"] = "https://tanwanreport.bigrnet.com/";//上报接口
window["orderUrl"] = "https://tanwanht.bigrnet.com/tojs/notice/find-order";
window["serviceListdUrl"] = urlHead + "tanwanrepeat.bigrnet.com//Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "tanwanrepeat.bigrnet.com//Service/GetServerList.php";
window['payUrl'] = "https://web.2144.cn/orders/index";
window['payUrl2'] = "http://web.2144.cn/wap/order/qrcode";
window['payQRcode'] = "https://tanwanht.bigrnet.com/tojs/select/file-url";
window['checkUrl'] = "https://tanwanht.bigrnet.com/tojs/user/index";//验证URL
window['gongGaoUrl'] = "https://tanwanht.bigrnet.com/tojs/select/find-notice";
window['versionId'] = "33";
window['userInfo'] = { uid: 123456 };
window['loginWay'] = 0;//登录方式   0:页游，1:微端
window["publicRes"] = urlHead + "ddcq-cdn.gop.yyclouds.com/publicres/";
window["isMicro"] = 10033;
// window['userInfo'] = {fm:0};
/** 上报 */
function reporting(type, result) {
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
//1.平台验证
if (window["loginType"]) {
    switch (window["pfID"]) {
        case 10033:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
                if (window['userInfo']['exts']) {//base64解码
                    var userData = window.atob(window['userInfo']['exts']);
                    var userStrs = JSON.parse(userData);
                    for (var j in userStrs) {
                        window['userInfo'][j] = unescape(userStrs[j]);
                    }
                }
            }
            window['userInfo']['uid'] = window['userInfo']['account'];
            window["game"] = window['userInfo']['platform'];
            window['loginWay'] = +window['userInfo']['client'];
            break;
        default:
        //测试
    }
}

//2.登录验证
function loginFunction() {
    //1.平台验证
    if (window["loginType"]) {
        switch (window["pfID"]) {
            case 10033:
                var xhr = new XMLHttpRequest();
                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                    if (xhr.readyState == 4 && xhr.status == 200) {//
                        // var obj = JSON.parse(xhr.responseText);
                        //验证成功
                        if (parseInt(xhr.responseText) == 0) {
                            reporting(10001, 1);
                            start();
                        } else {
                            alert("账号验证失败：" + xhr.responseText);
                            reporting(10001, 0);
                        }
                    }
                };
                xhr.open("GET", window['checkUrl'] + window.location.search, true);//提交get请求到服务器
                xhr.send(null);
                break;
        }
    }
}
//3.支付
function payFunction(orderInfo) {
    if (orderInfo) {
        switch (window["pfID"]) {
            case 10033:
                var payInfo = {
                    gid: 361,
                    ssid: (orderInfo['serverId'] % 25000),
                    token: window['userInfo']['callback_info'],
                };
                var signStr = "";
                for (var key in payInfo) {
                    signStr += "/" + key + "/" + payInfo[key];
                }
                window.open(window['payUrl'] + signStr);
                break;
            default:
            //测试
        }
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
//绑定手机
function BindPhoneFunction() {
    window.open('https://my.2144.cn/safe/protect');
}
//完善个人资料
function ActorInfoFunction() {
    window.open('http://my.2144.cn/safe/realname');
}

function removeIfram() {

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
        alert("主程序文件加载失败,请检测网络刷新游戏！ \n " + src);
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
reporting(10000, 1);
loginFunction();
// 执行-----------------------------