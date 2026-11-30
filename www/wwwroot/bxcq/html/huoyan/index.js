//资源版本
document.title = '怒斩屠龙';
window.onerror = function (message, url, line) {
    alert("Message : " + message + "\nURL : " + url + "\nLine Number : " + line);
}
var urlHead = 'http://';
if (location.protocol.indexOf("https:") != -1) {
    urlHead = 'https://';
}

//火炎  平台
window['selectServer'] = true;
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO13";
window["gameLoginImg"] = "mp_xfjm_nztl";
window["game"] = 'huoyan';//游戏编号
window["pf"] = "huoyan"; //平台名称
window["pfID"] = 10046; //平台Id 
window["isReport"] = 1;//是否上报后台
window["isReportPF"] = 1;//是否上报渠道
window["reportUrl"] = "https://suhaiupload.bigrnet.com/";//上报接口
window["serviceListdUrl"] = "https://suhaizhuanfa.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = "https://suhaizhuanfa.bigrnet.com/Service/GetServerList.php";
window["orderUrl"] = "https://suhaiht.bigrnet.com/huoyan/order/index";
window['payUrl'] = "https://suhaiht.bigrnet.com/huoyan/user/pay-report";
window['checkUrl'] = "https://suhaiht.bigrnet.com/huoyan/user/h5-login";//验证URL
window['gongGaoUrl'] = "https://suhaiht.bigrnet.com/huoyan/select/find-notice";
window['reportSign'] = "https://suhaiht.bigrnet.com/huoyan/user/role-report";
window['versionId'] = "33";
window['userInfo'] = { uid: 123456 };
window['loginWay'] = 0;//登录方式   0:页游，1:微端
window["publicRes"] = urlHead + "fuguziyuan.bigrnet.com/fuguyeyou/publicres/";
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
        case 10046:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
                window['userInfo']['uid'] = window['userInfo']['user_id'];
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
            case 10046:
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
            case 10046:
                var payJson = {
                    "amount": orderInfo['money'],
                    "channelExt": window['userInfo']['channelExt'],
                    "game_appid": window['userInfo']['game_appid'],
                    "props_name": orderInfo['productName'],
                    "trade_no": orderInfo['orderID'],
                    "user_id": window['userInfo']['uid'],
                    "timestamp": orderInfo['time'],
                    "sign": orderInfo['sign'],
                    "server_id": orderInfo['serverId'],
                    "server_name": orderInfo['serverName'],
                    "role_id": orderInfo['roleId'],
                    "role_name": orderInfo['roleName'],
                    "role_level": orderInfo['roleLevel'],
                };
                XG_H5_GAME_SDK.pay(payJson, function (data) { console.log(data); });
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
    if (msg && msg['data']) {
        if (msg['type'] == 12 || msg['type'] == 1000 || msg['type'] == 4) {
            var time = Date.parse(new Date().toString()) / 1000;
            var reportSign = "?user_id=" + window['userInfo']['uid'] +
                "&game_appid=" + window['userInfo']['game_appid'] +
                "&server_id=" + (+msg['data']['serverOriginaId'] % 1000) +
                "&server_name=" + msg['data']['serverName'] +
                "&role_id=" + msg['data']['roleId'] +
                "&role_name=" + (msg['data']['roleName'] ? msg['data']['roleName'] : "") +
                "&role_level=" + (msg['data']['level'] ? msg['data']['level'] : 1) +
                "&combat_number=0&channelExt=" + window['userInfo']['channelExt'] +
                "&timestamp=" + time;

            var reportXhr = new XMLHttpRequest();
            reportXhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                if (reportXhr.readyState == 4 && reportXhr.status == 200) {//
                    var reportJson = {
                        "user_id": window['userInfo']['uid'],
                        "game_appid": window['userInfo']['game_appid'],
                        "server_id": +msg['data']['serverOriginaId'] % 1000,
                        "server_name": msg['data']['serverName'],
                        "role_id": msg['data']['roleId'],
                        "role_name": msg['data']['roleName'] ? msg['data']['roleName'] : "",
                        "role_level": msg['data']['level'] ? msg['data']['level'] : 1,
                        "combat_number": 0,
                        "channelExt": window['userInfo']['channelExt'],
                        "timestamp": time,
                        "sign": reportXhr.responseText
                    }
                    XG_H5_GAME_SDK.role(reportJson, function (data) { console.log(data); });
                }
            };
            reportXhr.open("GET", window['reportSign'] + reportSign, true);//提交get请求到服务器
            reportXhr.send(null);
        }
    }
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