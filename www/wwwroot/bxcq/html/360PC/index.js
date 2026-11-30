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

//360平台
// window['selectServer'] = true;//是否自己选择区服
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO3";
window["game"] = 'wan';//游戏编号
window["gkey"] = 'sbcq';//游戏编号
window["pf"] = "wan"; //平台名称
window["pfID"] = 10014; //平台Id 
window["isReport"] = 1;//是否上报后台
window["reportUrl"] = urlHead + "yyhunfureport.bigrnet.com";//上报接口
window["reportPFUrl"] = "http://game.api.1360.com/player";//上报渠道接口
window["reportPFUrl2"] = "https://yyhunfuht.bigrnet.com/threesixzero/send/send-data";//上报渠道接口--我方php转发地址
window['payUrl'] = "https://iap.g.360-api.cn/mini.html";
window['orderUrl'] = "https://newhoutai.bigrnet.com/suhai/order/index";//订单URL
window["serviceListdUrl"] = urlHead + "yyhunfurepeat.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "yyhunfurepeat.bigrnet.com/Service/GetServerList.php";
window['versionUrl'] = urlHead + "dbgamepush.bigrnet.com/version/frontend"//请求客户端版本
// window['checkUrl'] = "https://newhoutai.bigrnet.com/suhai/user/index";//验证URL
window['gongGaoUrl'] = "https://yyhunfuht.bigrnet.com/four/select/find-notice";
window["isMicro"] = 10014;
window["publicRes"] = urlHead + "ddcq-cdn.gop.yyclouds.com/publicres/";


window['userInfo'] = { uid: 123456 };
window['loginWay'] = 0;//登录方式   0:页游，1:微端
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
        case 10014:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                    console.log(strs[i].split("=")[0] + "：" + unescape(strs[i].split("=")[1]))
                }
            }
            window['loginWay'] = window['userInfo']['client'] == "pc";
            window['userInfo']['uid'] = window['userInfo']['qid'];
            window['userInfo']['server'] = window['userInfo']['server_id'];
            window['userInfo']['cm'] = window['userInfo']['isAdult'];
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
            case 10014:
                start();
                // var xhr = new XMLHttpRequest();
                // xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                //     console.log("2.登录验证返回>>>>>" + "   xhr.readyState:" + xhr.readyState + "   xhr.status：" + xhr.status + "  xhr.responseText：" + xhr.responseText);
                //     if (xhr.readyState == 4 && xhr.status == 200) {//
                //         // var obj = JSON.parse(xhr.responseText);
                //         //验证成功
                //         if (xhr.responseText == "success") {
                //             console.log("验证成功");
                //             reporting(10001, 1);
                //             start();
                //         } else {
                //             console.log("验证失败");
                //             reporting(10001, 0);
                //         }
                //     }
                // };
                // console.log("开始验证>>>>>>" + "   checkUrl:" + window['checkUrl'] + "   search:" + window.location.search);
                // xhr.open("GET", window['checkUrl'] + window.location.search, true);//提交get请求到服务器
                // xhr.send(null);
                break;
        }
    }
}
//3.支付
function payFunction(orderInfo) {
    this.removeIfram();
    if (orderInfo) {
        switch (window["pfID"]) {
            case 10014:
                console.log("3.支付payFunction>>>>>>>");
                var msgInfo = {
                    "uid": window['userInfo']['uid'],
                    "platform": "wan",
                    "gkey": window["gkey"],
                    "skey": window['userInfo']["server_id"],
                    "amount": (orderInfo['price'] / 100),
                    "is_new": "yes",
                    "rid": orderInfo.roleId,
                    "pid": orderInfo.prodId,
                }

                var msgStr = "?";
                var signStr = "";
                var keys = ["uid", "platform", "gkey", "skey", "amount", "is_new", "rid", "pid"];
                var signkeys = ["uid", "gkey", "skey", "amount", "rid", "pid"];
                for (var i = 0; i < keys.length; i++) {
                    msgStr += keys[i] + "=" + encodeURIComponent(msgInfo[keys[i]]) + "&";
                }
                for (var i = 0; i < signkeys.length; i++) {
                    signStr += msgInfo[signkeys[i]];
                }
                signStr += "IjRO9EZADRDS0kIPu30bDwTA9p0aUv8n";
                var sign = new md5().hex_md5(signStr);
                msgStr += "sign=" + sign;

                var strUrl = window['payUrl'] + msgStr;

                var div = document.createElement("div");
                div.id = "iframDiv";
                div.style.position = "relative";
                div.style.width = "100%";
                div.style.height = "100%";
                div.style.background = "rgba(0, 0, 0, 0.5)";
                document.body.appendChild(div);

                var divGrp = document.createElement("div");
                divGrp.id = "payDiv";
                divGrp.style.position = "absolute";
                divGrp.style.width = "660px";
                divGrp.style.height = "430px";
                divGrp.style.left = "50%";
                divGrp.style.top = "50%";
                divGrp.style.marginLeft = "-330px";
                divGrp.style.marginTop = "-215px";
                div.appendChild(divGrp);

                //创建背景
                var divBg = document.createElement("div");
                divBg.innerHTML = '<img src="res/recharge/bg_smcz.png?v=1" style="width: 100%;height: 100%;" />'
                divBg.style.position = "absolute";
                divBg.style.width = "746px";
                divBg.style.height = "525px";
                divBg.style.left = "-45px";
                divBg.style.bottom = "-20px";
                divGrp.appendChild(divBg);

                var divPay = document.createElement("div");
                divPay.innerHTML = '<iframe scrolling="no" noresize="true" frameborder="0" style="width: 100%;height: 100%;" src=' + strUrl + '></iframe>';
                divPay.style.position = "absolute";
                divPay.style.width = "660px";
                divPay.style.height = "430px";
                divGrp.appendChild(divPay);

                //创建关闭按钮
                var div2 = document.createElement("div");
                div2.innerHTML = '<img id="closeImg" src="res/recharge/smcz_close.png?v=1" height="100%" width="100%" />'
                div2.style.position = "absolute";
                div2.style.right = "-25px";
                div2.style.top = "-40px";
                div2.style.width = "50px";
                div2.style.height = "50px";
                divGrp.appendChild(div2);
                var closeImg = document.getElementById("closeImg");
                closeImg.onclick = removeIfram;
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
var jobAry = ["", "战士", "法师", "战士"]
function ReportingFunction(msg) {
    if (msg && msg['data']) {
        if (msg['type'] == 12 || msg['type'] == 1000 || msg['type'] == 4 || msg['type'] == "changeName") {
            var msgInfo = {
                "qid": window['userInfo']['uid'],
                "server_id": window['userInfo']['server_id'],
                "gkey": window["gkey"],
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
function ReportingFunction2(msg) {
    if (msg && msg['data']) {
        if (msg['type'] == 12 || msg['type'] == 4) {
            var oldsid = msg['data']['serverOriginaId'] ? "S" + msg['data']['serverOriginaId'] : window['userInfo']['server_id']
            var msgInfo = {
                "interface": "",
                "gid": 751,
                "sid": window['userInfo']['server_id'],
                "oldsid": oldsid,
                "user": window['userInfo']['uid'] + '',
                "roleid": msg['data']['roleId'] + '',
                "dept": 38,
                "time": Date.parse(new Date().toString()) / 1000,
                "gname": window["gkey"],
            }
            if (msg['type'] == 12) {
                msgInfo.interface = "create_role";
                msgInfo.rolename = msg['data']['roleName'];
                msgInfo.channel = 0;
                msgInfo.poster = 0;
                msgInfo.site = 0;
                // msgInfo.ip = 0;
                msgInfo.prof = msg['data']['sex'];
                console.log("上报渠道：ReportingFunction》》》》》》" + "interface:>>>");
            } else if (msg['type'] == 4) {
                msgInfo.interface = "login";
                msgInfo.level = msg['data']['level'];
                // msgInfo.ip = 0;
                msgInfo.map_id = msg['data']['mapID'];
                console.log("上报渠道：ReportingFunction》》》》》》" + "login:>>>");
            }

            var msgStr = "?";
            for (var i in msgInfo) {
                msgStr += i + "=" + encodeURIComponent(msgInfo[i]) + "&";
            }
            msgStr = msgStr.substring(0, msgStr.length - 1);

            msgStr = msgStr;
            console.log("msgStr>>>>>>     " + msgStr);
            var httpReq = new XMLHttpRequest();
            httpReq.open("GET", window["reportPFUrl2"] + msgStr, true);//提交get请求到服务器
            httpReq.send(null);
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
//防沉迷
function ActorInfoFunction() {
    window.open('http://wan.360.cn/reg_fcm/');
}
//大玩家特权
function openDawanjia() {
    window.open('https://dawanjia.wan.360.cn/game.html?gkey=' + window["gkey"]);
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
//上报
reporting(10000, 1);
loginFunction();
// 执行-----------------------------