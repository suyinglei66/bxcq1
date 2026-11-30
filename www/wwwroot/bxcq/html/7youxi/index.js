//资源版本
document.title = '冰雪传奇';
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
window["game"] = 'ncahlx';//游戏编号
window["pf"] = "ncahlx"; //平台名称
window["pfID"] = 10016; //平台Id 
window["isReport"] = 1;//是否上报后台
window["isReportPF"] = 0;//是否上报渠道
window["reportUrl"] = urlHead + "yyhunfureport.bigrnet.com";//上报接口
window["serviceListdUrl"] = urlHead + "yyhunfurepeat.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "yyhunfurepeat.bigrnet.com/Service/GetServerList.php";
window['payUrl'] = urlHead + "yyhunfuht.bigrnet.com/sevenyouxi/index/recharge-sign";
window['checkUrl'] = "https://yyhunfuht.bigrnet.com/platform/user/index";//验证URL
window['gongGaoUrl'] = "https://yyhunfuht.bigrnet.com/four/select/find-notice";
window['versionId'] = "33";
window['userInfo'] = { uid: 123456 };
window['loginWay'] = 0;//登录方式   0:页游，1:微端
window["publicRes"] = urlHead + "ddcq-cdn.gop.yyclouds.com/publicres/";
// window['userInfo'] = {fm:0};
/** 上报 */
function reporting(type, result) {
    if (window["isReport"] && window["reportUrl"]) {
        var loginType = window['loginWay'] ? 1 : 0;
        var msgInfo = {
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
        case 10016:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
                window['userInfo']['uid'] = window['userInfo']['account'];
                // window["game"] = window['userInfo']['platform'];
                window['loginWay'] = +window['userInfo']['client'];
            }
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
            case 10016:
                var xhr = new XMLHttpRequest();
                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                    if (xhr.readyState == 4 && xhr.status == 200) {//
                        var code = parseInt(xhr.responseText);
                        //验证成功
                        if (code == 0) {
                            reporting(10001, 1);
                            start();
                        } else if (code == -3) {
                            reporting(10001, 0);
                            alert("登录超时！请刷新游戏");
                        } else {
                            reporting(10001, 0);
                            alert("账号验证失败！");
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
            case 10016:
                var serverID = +orderInfo['serverId'] % 30000;
                // var payInfo = "?uid=" + window['userInfo']['uid'] +
                //     "&gid=" + window['userInfo']['gid'] +
                //     "&sid=" + serverID +
                //     "&amount=1" +
                //     "&rmb=" + orderInfo['price'] +
                //     "&roleId=" + orderInfo['roleId'] +
                //     "&goods_id=" + orderInfo['prodId']
                //     ;
                // var payxhr = new XMLHttpRequest();
                // payxhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                //     if (payxhr.readyState == 4 && payxhr.status == 200) {//
                //         var payObj = JSON.parse(payxhr.responseText);
                //         SQ_SDK.pay({
                //             "uid": payObj['uid'],
                //             "gid": payObj['gid'],
                //             "sid": serverID,
                //             "amount": 1,
                //             "rmb": orderInfo['price'],
                //             "extra": payObj['extra'],
                //             "goods_id": orderInfo['prodId'],
                //             "sign": payObj['sign'],
                //             "time": payObj['time']
                //         })
                //     }
                // };
                // payxhr.open("GET", window['payUrl'] + payInfo, true);//提交get请求到服务器
                // payxhr.send(null);
                var payUrl = "https://www.7youxi.com/pay/?game_id=94&server_id=" + serverID + "&username=" + window['userInfo']['uid'];
                window.open(payUrl);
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
var jobAry = ["", "战士", "法师", "道士"]
function ReportingFunction(msg) {
    // if (msg && msg['data']) {
    //     if (msg['type'] == 4 || msg['type'] == 1000) { // 登录 等级上报
    //         var reportInfo = "?uid=" + window['userInfo']['uid'] +
    //             "&gid=" + window['userInfo']['gid'] +
    //             "&sid=" + msg["data"]['serverId'] +
    //             "&rtime=" + Date.parse(new Date().toString()) / 1000 +
    //             "&role_name=" + msg["data"]['roleName'] +
    //             "&role_level=" + msg["data"]['level'] +
    //             "&role_fight=";

    //         var reportXhr = new XMLHttpRequest();
    //         reportXhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
    //             if (xhr.readyState == 4 && xhr.status == 200) {//

    //             }
    //         }
    //         reportXhr.open("GET", window['reportPFUrl'] + reportInfo, true);//提交get请求到服务器
    //         reportXhr.send(null);
    //     }
    // }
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