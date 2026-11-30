//资源版本
document.title = '冰城傳說';
window.onerror = function (message, url, line) {
    alert("Message : " + message + "\nURL : " + url + "\nLine Number : " + line);
}
var urlHead = 'http://';
if (location.protocol.indexOf("https:") != -1) {
    urlHead = 'https://';
}

//F1 平台
window['selectServer'] = true;//是否自己选择区服
window['isTraditional'] = true;//是否文字是繁体
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO4";
window["game"] = '10007';//游戏编号
window["pf"] = "F1"; //平台名称
window["pfID"] = 10007; //平台Id 
window["isReport"] = 1;//是否上报后台
window["isReportPF"] = 1;//是否上报渠道
window["reportUrl"] = "https://bxcqpush.freetop1.com";//上报接口
window["roleInfoUrl"] = urlHead + "bxcqpush.freetop1.com/lcelnow/role.php";//2.角色資料接口
window["serviceListdUrl"] = urlHead + "devops.freetop1.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "devops.freetop1.com/Service/GetServerList.php";
window['payUrl'] = urlHead + "bxcqht.freetop1.com/lcelnow/notice/getsign";
window['checkUrl'] = urlHead + "bxcqpush.freetop1.com/lcelnow/login.php";//验证URL
window['versionId'] = "33";
window["version1"] = "zjt1_png";
window["version2"] = "zjt2_png";
window["version3"] = "zjt3_png";
window['userInfo'] = { uid: 123456 };
window['loginWay'] = 0;//登录方式   0:页游，1:微端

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
        case 10007:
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
    // window['userInfo']['serverInfo'] = serverInfo;
    //1.平台验证
    if (window["loginType"]) {
        switch (window["pfID"]) {
            case 10007:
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
            case 10007:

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
    if (msg && msg) {
        //"&sign=" + new md5().hex_md5(("yTff86k7Lwpx" + msg['data']['uid'] + Date.parse(new Date().toString()) / 1000)) +
        if (msg['type'] == 12) { //创角上报
            let createTime = format_2();
            let msgInfo = "?user_id=" + msg['data']['uid'] +
                "&game_id=60" +
                "&server_id=" + msg['data']['serverId'] +
                "&role_id=" + msg.data['roleId'] +
                "&role_name=" + msg.data['roleName'] +
                "&create_date=" + createTime +
                "&ts=" + Date.parse(new Date().toString()) / 1000;
            var httpReq = new XMLHttpRequest();
            httpReq.open("GET", window["roleInfoUrl"] + msgInfo, true);//提交get请求到服务器
            httpReq.send(null);

            if (window['test']) {
                window['test']();
            }
        }
    }
}

function format_2() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1; 	//返回的月份从0-11；
    let day = date.getDate();
    let hours = date.getHours();
    let minute = date.getMinutes();
    let second = date.getSeconds();
    return year + "-" + formatTimeNum(month) + "-" + formatTimeNum(day) + " " + formatTimeNum(hours) + ":" + formatTimeNum(minute) + ":" + formatTimeNum(second);
}

function formatTimeNum(t, k = 1) {
    return t >= 10 ? t.toString() : (k == 0 ? t.toString() : "0" + t);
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
        alert("主程序文件加載失敗,請檢測網絡刷新遊戲！ \n " + src);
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