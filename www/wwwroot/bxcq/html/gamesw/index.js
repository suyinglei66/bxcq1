//资源版本
document.title = '双倍传奇';
window.onerror = function (message, url, line) {
    alert("Message : " + message + "\nURL : " + url + "\nLine Number : " + line);
}
var urlHead = 'http://';
if (location.protocol.indexOf("https:") != -1) {
    urlHead = 'https://';
}

//顺网 平台
// window['selectServer'] = true;
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO5";
window["game"] = 'shunwang';//游戏编号
window["pf"] = "shunwang"; //平台名称
window["pfID"] = 10036; //平台Id 
window["isReport"] = 1;//是否上报后台
window["orderUrl"] = "https://fugameht.bigrnet.com/shunwang/order/index";
window["reportUrl"] = urlHead + "dbgamepush.bigrnet.com";//上报接口
window["serviceListdUrl"] = urlHead + "devops.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "devops.bigrnet.com/Service/GetServerList.php";
window['payUrl'] = "https://fugameht.bigrnet.com/shunwang/order/qr-code";
window['checkUrl'] = "https://fugameht.bigrnet.com/shunwang/user/user-login";//验证URL
window['gongGaoUrl'] = "https://fugameht.bigrnet.com/shunwang/user/find-notice";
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
        case 10036:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
            }
            window['userInfo']['uid'] = window['userInfo']['guid'];
            window['loginWay'] = window['userInfo']['play_type'] == "box";
            window['userInfo']['server'] = window['userInfo']['server_code'];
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
            case 10036:
                var xhr = new XMLHttpRequest();
                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                    if (xhr.readyState == 4 && xhr.status == 200) {//
                        // var obj = JSON.parse(xhr.responseText);
                        //验证成功
                        if (xhr.responseText == "success") {
                            reporting(10001, 1);
                            start();
                        } else {
                            alert("账号验证失败");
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
            case 10036:

                break;
            default:
            //测试
        }
    }
}

//生成二维码
function getQrcode(url, width, height) {
    var div = document.createElement('div');
    var code = new QRCode(div, {
        text: url,
        width: width,
        height: height,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    })
    //这里如果需要在页面上展示的话，就将div节点给添加到dom树上去；node.appendChild(div)
    var canvas = code._el.querySelector("canvas");//获取生成二维码中的canvas，并将canvas转换成base64
    var base64Text = canvas.toDataURL("image/png");
    return base64Text;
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

//盒子下载
function BoxDownFunction() {
    window.open('https://download.swjoy.com/ugame/UGameBoxSetup.exe');
}
//绑定手机
function BindPhoneFunction() {
    var msgInfo = {
        "guid": window['userInfo']['uid'],
        "gameId": 5607,
        "serverIdx": window['userInfo']['server_idx'],
        "cardType": 1,
        "time": Date.parse(new Date().toString()) / 1000,
    }

    var msgStr = "?";
    var keys = ["gameId", "guid", "cardType", "serverIdx", "time"];
    keys.sort()
    var signStr = "";
    for (var i = 0; i < keys.length; i++) {
        if (!!msgInfo[keys[i]]) {
            msgStr += keys[i] + "=" + encodeURIComponent(msgInfo[keys[i]]) + "&";
            signStr += msgInfo[keys[i]] + "|";
        }
    }
    signStr += "5607";
    var sign = new md5().hex_md5(signStr);
    msgStr += "sign=" + sign;
    console.log("msgStr  >>>>  " + msgStr);
    console.log("signStr  >>>>  " + signStr);
    console.log("sign  >>>>>>  " + sign);
    window.open('https://gamesite.swjoy.com/front/5607/take_bag.do' + msgStr);
}
//实名认证
function ActorInfoFunction() {
    window.open('https://www.swjoy.com/adult.shtml');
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