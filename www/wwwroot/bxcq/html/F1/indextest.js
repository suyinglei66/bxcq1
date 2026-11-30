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
window["gameLogo"] = "LOGO4";
window["game"] = '10007';//游戏编号
window["pf"] = "F1"; //平台名称
window["pfID"] = 10007; //平台Id 
window["serviceListdUrl"] = urlHead + "devops.freetop1.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "devops.freetop1.com/Service/GetServerList.php";
window['versionId'] = "33";
window["version1"] = "zjt1_png";
window["version2"] = "zjt2_png";
window["version3"] = "zjt3_png";
window['userInfo'] = { uid: 123456 };
window['loginWay'] = 0;//登录方式   0:页游，1:微端

// window['userInfo'] = {fm:0};
/** 上报 */
function reporting(type, result) {
    
}
window['userInfo'] = { uid: 123456 };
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
let jobAry = ["", "战士", "法师", "战士"]
function ReportingFunction(msg) {
   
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