//资源版本
document.title = '双倍传奇';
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

//37平台
// window['selectServer'] = true;//是否自己选择区服
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO3";
window["game"] = '37huyu';//游戏编号
window["pf"] = "37huyu"; //平台名称
window["pfID"] = 10021; //平台Id 
window["isReport"] = 1;//是否上报后台
window["isReportPF"] = 0;//是否上报渠道
window["reportUrl"] = "https://ldsreport.bigrnet.com";//上报接口
window["reportPFUrl"] = "";//上报渠道接口
window['payUrl'] = "https://ldsht.bigrnet.com/threeseven/index/qr-code";
window['orderUrl'] = "";//订单URL
window["serviceListdUrl"] = urlHead + "ldsrepeat.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "ldsrepeat.bigrnet.com/Service/GetServerList.php";
window['checkUrl'] = "https://ldsht.bigrnet.com/threeseven/index/login";//验证URL
window['payRealName'] = urlHead + "ldsht.bigrnet.com/threeseven/index/real-name";//
// window['checkUrl'] = "https://newhoutai.bigrnet.com/suhai/user/index";//验证URL
window['verification'] = "https://ldsht.bigrnet.com/threeseven/index/check-chat";
window['guildCheckUrl'] = "https://ldsht.bigrnet.com/threeseven/index/check-guild";
window['gongGaoUrl'] = "https://ldsht.bigrnet.com/platform/select/find-notice";
window["publicRes"] = urlHead + "ddcq-cdn.gop.yyclouds.com/publicres/";
window['userInfo'] = { uid: 123456 };
window['loginWay'] = 0;//登录方式   0:页游，1:微端
window["serverType"] = 1;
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
    console.log("1.平台验证>>>>>" + "   pfID:" + window["pfID"]);
    switch (window["pfID"]) {
        case 10021:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                    console.log(strs[i].split("=")[0] + "：" + unescape(strs[i].split("=")[1]))
                }
            }
            window['loginWay'] = window['userInfo']['client'] != 1;
            window['userInfo']['uid'] = window['userInfo']['user_name'];
            window['userInfo']['server'] = +window['userInfo']['server_id'] + 20000;
            window['userInfo']['loginWay'] = window['userInfo']['client'];
            window['userInfo']['cm'] = window['userInfo']['is_adult'];
            window['userInfo']['pfVip'] = window['userInfo']['pt_vip'];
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
            case 10021:
                var xhr = new XMLHttpRequest();
                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                    if (xhr.readyState == 4 && xhr.status == 200) {//
                        // var obj = JSON.parse(xhr.responseText);
                        //验证成功
                        if (xhr.responseText == "success") {
                            reporting(10001, 1);
                            start();
                        } else {
                            reporting(10001, 0);
                            alert("账号验证失败！");
                        }
                    }
                };
                xhr.open("GET", window['checkUrl'] + window.location.search + "&counter=" + window["pfID"], true);//提交get请求到服务器
                xhr.send(null);
                break;
        }
    }
}
//3.支付
function payFunction(orderInfo) {
    this.removeIfram();
    if (orderInfo) {
        switch (window["pfID"]) {
            case 10021:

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
var jobAry = ["", "战士", "法师", "战士"]
function ReportingFunction(msg) {
    if (msg && msg['data']) {
        if (msg['type'] == 12 || msg['type'] == 1000 || msg['type'] == 4 || msg['type'] == "changeName") {
            var msgInfo = {
                "qid": window['userInfo']['uid'],
                "server_id": window['userInfo']['server_id'],
                "gkey": window["game"],
                "level": msg['data']['level'],
                "name": msg['data']['roleName'],
                "gender": msg['data']['sex'],
                // "head": '',
                // "toptype": '',
                // "topvalue": '',
                // "marry": '',
                "job": msg["data"]['job'],
                // "rank": '',

            }

            var msgStr = "?";
            var keys = ["gender", "gkey", "head", "job", "level", "marry", "name", "playid", "qid", "server_id", "toptype", "topvalue"];
            var signStr = "";
            for (var i = 0; i < keys.length; i++) {
                if (!!msgInfo[keys[i]]) {
                    msgStr += keys[i] + "=" + encodeURIComponent(msgInfo[keys[i]]) + "&";
                    signStr += msgInfo[keys[i]];
                }
            }
            signStr += "uyTs8udOvowF3KAMsPbe3f1Kvfsyww1L";
            var sign = new md5().hex_md5(signStr);
            msgStr += "sign=" + sign;
            console.log("msgStr  >>>>  " + msgStr);
            console.log("signStr  >>>>  " + signStr);
            console.log("sign  >>>>>>  " + sign);

            var httpReq = new XMLHttpRequest();
            httpReq.open("POST", window["reportPFUrl"] + msgStr, true);//提交get请求到服务器
            httpReq.send(null);

            if (window["isReportPF2"]) {
                this.ReportingFunction2();
            }
        }
    }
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
//绑定手机
function BindPhoneFunction(msg) {
    var msgInfo = {
        "game_id": 800,
        "sid": window['userInfo']['server_id'],
        "username": window["userInfo"]['user_name'],
        "actor": msg['roleId'],
        "time": Date.parse(new Date().toString()) / 1000
    }

    var msgStr = "?c=phone_bind&a=game_redirect_platform&";
    var keys = ["game_id", "sid", "username", "actor", "time"];
    var signKeys = ["sid", "username", "actor", "time"];
    var signStr = "";
    for (var i = 0; i < keys.length; i++) {
        msgStr += keys[i] + "=" + encodeURIComponent(msgInfo[keys[i]]) + "&";
    }
    for (var i = 0; i < signKeys.length; i++) {
        signStr += msgInfo[signKeys[i]];
    }
    signStr += "VgvCLoGkwMdLsUPFnvAVr8QGvXBKLxRr";
    var sign = new md5().hex_md5(signStr);
    msgStr += "sign=" + sign;
    window.open('http://gametask.37.com/index.php' + msgStr);
}
//完善个人资料
function ActorInfoFunction() {
    window.open('http://my.37.com/user/');
}
//微端下载
function MicroDownFunction() {
    window.open('http://d.wanyouxi7.com/37/gamebox/sbcq/37gamebox.exe');
}
//开通37vip
function open37Vip() {
    window.open('https://vip.37.com/');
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