//资源版本
document.title = '复古冰雪';
// window['isDebug'] = true;
window['userInfo'] = {};
let host = "fugametest.bigrnet.com";
var webGameInfo = {
    resVersion: "sdfdsfdsf",
    thmVersion: "10",
    tableVersion: "config.xml?v=10"
}
var urlHead = 'http://';
if (location.protocol.indexOf("https:") != -1) {
    urlHead = 'https://';
}
// window['selectServer']=true;
window['fontFamily'] = "Arial";
window["loginType"] = 0;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO3";
window["game"] = 'DDCQ';//游戏编号
window["pf"] = "interflowtest"; //平台名称
window["pfID"] = 10004; //平台Id 
window["serviceListdUrl"] = urlHead + "fgtest.bigrnet.com/H5CQ/develop/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "fgtest.bigrnet.com/H5CQ/develop/Service/GetServerList.php";
window["reportUrl"] = urlHead + host;//上报接口
window['checkUrl'] = urlHead + host + "/login-check-yy.php";//验证URL
window['versionUrl'] = "https://fugametest.bigrnet.com/version/frontend"//请求客户端版本
window['versionId'] = "38";
window['payUrl'] = "";
window["isReport"] = 0;//是否上报后台
window["isReportPF"] = 0;//是否上报渠道
window["isDisablePay"] = 0;//是否关闭充值
window["loginView"] = "app.MainLoginView"
window["version1"] = "zjt1_png";
window["version2"] = "zjt2_png";
window["version3"] = "zjt3_png";
// window['selectServer'] = true;//是否自己选择区服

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

function onerrorFunction(error, uid) {
    // var xhr = new XMLHttpRequest();
    // xhr.open("POST", window['checkUrl'] + window.location.search, true);//提交get请求到服务器
    // xhr.setRequestHeader('Content-Type', 'application/json');
    // let params = "pfID=" + window["pfID"] + "&uid=" + uid + "&error=" + error;
    // xhr.open("GET", window['errorReportUrl'] + "?" + params, true);//提交get请求到服务器
    // xhr.send(null);
}

window.onerror = function (message, url, line) {
    let str = "Message : " + message + "\nURL : " + url + "\nLine Number : " + line;
    this.onerrorFunction(str, 0);
    alert(str);

}
//1.平台参数格式化
if (window["loginType"]) {
    switch (window["pfID"]) {
        case 10001:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
            }
            window['userInfo']['uid'] = window['userInfo']['account'];
            let userInfo = window['userInfo'];
            window["game"] = window['userInfo']['game'];//游戏编号
            break;
        default:
        //测试
    }
} else {
    var urlData = window.location.search;
    if (urlData.indexOf("?") != -1) {
        urlData = urlData.substr(1);
        var strs = urlData.split("&");
        for (var i = 0; i < strs.length; i++) {
            window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
        }
    }
}


//2.登录验证
function loginFunction() {
    // window['userInfo']['serverInfo'] = serverInfo;
    //1.平台验证

    if (window["loginType"]) {
        switch (window["pfID"]) {
            case 10001:
                var xhr = new XMLHttpRequest();
                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                    if (xhr.readyState == 4 && xhr.status == 200) {//
                        // var obj = JSON.parse(xhr.responseText);
                        //验证成功
                        if (xhr.responseText == "success") {
                            reporting(10001, 1);
                            start();
                            //成功
                        } else {
                            reporting(10001, 0);
                        }
                    }
                };
                xhr.open("GET", window['checkUrl'] + window.location.search, true);//提交get请求到服务器
                xhr.send(null);
                break;
        }
    } else {
        reporting(10001, 1);
        start();
        // window['checkFunction']();//检测上报
        // window['checkSuccess']();
    }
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
    s.type = 'text/javascript';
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

