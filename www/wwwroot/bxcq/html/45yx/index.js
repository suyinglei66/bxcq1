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
window["game"] = '45yx';//游戏编号
window["pf"] = "45yx"; //平台名称
window["pfID"] = 10030; //平台Id 
window["isReport"] = 1;//是否上报后台
window["reportUrl"] = "https://tanwanreport.bigrnet.com/";//上报接口
window["orderUrl"] = "https://tanwanht.bigrnet.com/tanwan/order/save-order";
window["serviceListdUrl"] = urlHead + "tanwanrepeat.bigrnet.com//Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "tanwanrepeat.bigrnet.com//Service/GetServerList.php";
window['payUrl'] = "https://pay.45yx.com/minipay/745";
window['checkUrl'] = "https://tanwanht.bigrnet.com/ffyx/user/index";//验证URL
window['gongGaoUrl'] = "https://tanwanht.bigrnet.com/ffyx/select/find-notice";
window['versionId'] = "33";
window['userInfo'] = { uid: 123456 };
window['loginWay'] = 0;//登录方式   0:页游，1:微端
window["publicRes"] = urlHead + "ddcq-cdn.gop.yyclouds.com/publicres/";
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
        case 10030:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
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
            case 10030:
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
    this.removeIfram();
    if (orderInfo) {
        switch (window["pfID"]) {
            case 10030:
                var strUrl = "https://pay.45yx.com/minipay/745?uid=" + window['userInfo']['uid'] + "&sid=" + (orderInfo['serverId'] % 5000) + "&money=" + (orderInfo['price'] / 100) + "&product_id=" + orderInfo['prodId'] + "&product_name=" + orderInfo['itemName'] + "&game_role_id=" + orderInfo['roleId'] + "&ver=0.4317807632537931";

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
                divGrp.style.width = "630px";
                divGrp.style.height = "415px";
                divGrp.style.left = "50%";
                divGrp.style.top = "50%";
                divGrp.style.marginLeft = "-315px";
                divGrp.style.marginTop = "-207px";
                div.appendChild(divGrp);

                //创建背景
                var divBg = document.createElement("div");
                divBg.innerHTML = '<img src="res/recharge/bg_smcz.png?v=1" style="width: 100%;height: 100%;" />'
                divBg.style.position = "absolute";
                divBg.style.width = "716px";
                divBg.style.height = "510px";
                divBg.style.left = "-45px";
                divBg.style.bottom = "-20px";
                divGrp.appendChild(divBg);

                var divPay = document.createElement("div");
                divPay.innerHTML = '<iframe scrolling="no" noresize="true" frameborder="0" style="width: 100%;height: 100%;" src=' + strUrl + '></iframe>';
                divPay.style.position = "absolute";
                divPay.style.width = "630px";
                divPay.style.height = "415px";
                divGrp.appendChild(divPay);

                //创建关闭按钮
                var div2 = document.createElement("div");
                div2.innerHTML = '<img id="closeImg" src="res/recharge/smcz_close.png?v=1" height="100%" width="100%" />'
                div2.style.position = "absolute";
                div2.style.right = "-25px";
                div2.style.top = "-50px";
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
let jobAry = ["", "战士", "法师", "战士"]
function ReportingFunction(msg) {


}
//下载盒子
function downKu25Box() {
    window.open("https://sdk.45yx.com//game/newpay/wd/?player=" + window['userInfo']['uid'] + "&gid=745");
}

//防沉迷
function IdCardFunction() {
    window.open("https://sdk.45yx.com//game/newpay/fcm/?player=" + window['userInfo']['uid'] + "&gid=745");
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