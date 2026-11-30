//资源版本
document.title = '复古冰雪';
var webGameInfo = {
    resVersion: "1100565656665611",
    thmVersion: "10",
    tableVersion: "config.xml?v=10"
}
var urlHead = 'http://';
if (location.protocol.indexOf("https:") != -1) {
    urlHead = 'https://';
}
window['fontFamily'] = "Arial";
//YY 平台
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO3";
window["game"] = 'DDCQ';//游戏编号
window["pf"] = "qqhalltest"; //平台名称
window["pfID"] = 0; //平台Id 
window["serviceListdUrl"] = urlHead + "dbdevops.tqydgame.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "dbdevops.tqydgame.com/Service/GetServerList.php";
window["reportUrl"] = urlHead + "shuangbeichuanqipush.tqydgame.com";//上报接口  
window["errorReportUrl"] = urlHead + "fugamepush.bigrnet.com/index/error";//错误上报接口
window['checkUrl'] = urlHead + "shuangbeichuanqipush.tqydgame.com/qq/get-info.php";//验证URL
window['versionUrl'] = urlHead + "fugamepush.bigrnet.com/version/frontend"//请求客户端版本
window['textFiltering'] = urlHead + "shuangbeichuanqipush.tqydgame.com/qq/uic-filter.php?"//敏感文本过滤接口
window['Verified'] = urlHead + "shuangbeichuanqipush.tqydgame.com/qq/gameapi-real-name-query.php?";//大厅实名查询接口
window['payUrl'] = urlHead + "shuangbeichuanqipush.tqydgame.com/qq/buy-goods.php";
window['payImgURL'] = urlHead + "shuangbeichuanqi.tqydgame.com/serverImg/";
window['versionId'] = "28";
window["isReport"] = 0;//是否上报后台
window["loginView"] = "app.MainLoginQQHallView";
window["version1"] = "zjt1_png";
window["version2"] = "zjt2_png";
window["version3"] = "zjt3_png";
//window["isReportPF"] = 0;//是否上报渠道
window["isDisablePay"] = 1;//是否关闭充值
window['userInfo'] = { uid: 123456 };
window["serverOpenDay"] = 60;
var errorTime = 0;//错误上报时间
function onerrorFunction(error, uid) {
    var timestamp = (new Date()).getTime();
    if (timestamp - errorTime > 600000) {
        errorTime = errorTime;
        var xhr = new XMLHttpRequest();
        xhr.open("POST", window['checkUrl'] + window.location.search, true);//提交get请求到服务器
        xhr.setRequestHeader('Content-Type', 'application/json');
        let params = "pfID=" + window["pfID"] + "&uid=" + uid + "&error=" + error;
        xhr.open("GET", window['errorReportUrl'] + "?" + params, true);//提交get请求到服务器
        xhr.send(null);
    }
}
window.onerror = function (message, url, line) {
    let str = "Message : " + message + "\nURL : " + url + "\nLine Number : " + line;
    this.onerrorFunction(str, 0);
    alert(str);
}


// //设置游戏主页标题文字和图标的JS接口。
// GameAPI.SNSBrowser.SetTitle("", "复古冰雪");
// GameAPI.SNSBrowser.SetTab3("//pay.qq.com/ipay/index.shtml?n=3&c=xxzxgj,xxqgame&aid=VIP.APP1111615700.PLATqqgame&ch=qdqb,kj", '开通蓝钻');


function getParameter(name) {
    // var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)");
    var reg = new RegExp("(\\?|#|&)" + name + "=([^&#]*)(&|#|$)");
    var r = window.location.search.substr(1).match(reg);
    if (r != null) return unescape(r[2]); return null;
}


//1.平台验证
if (window["loginType"]) {
    switch (window["pfID"]) {
        case 10006:
            var urlData = window.location.search;
            console.log("链接：" + urlData);
            if (urlData.indexOf("?") != -1 || urlData.indexOf("#") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
            }
            window['userInfo']['uid'] = window['userInfo']['openid'];
            window['userInfo']['server'] = window['userInfo']['serverid'];
            console.log("Info：" + window['userInfo']);
            break;
        default:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
            }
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
    //1.平台验证
    if (window["loginType"]) {
        switch (window["pfID"]) {
            case 10006:
                var xhr = new XMLHttpRequest();
                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                    console.log("readyState" + xhr.readyState);
                    console.log("status" + xhr.status);
                    console.log("info" + JSON.stringify(xhr.responseText));
                    console.log("openid:" + window['userInfo']['openid']);
                    console.log("openkey:" + window['userInfo']['openkey']);
                    if (xhr.readyState == 4 && xhr.status == 200) {//
                        var obj = JSON.parse(xhr.responseText);
                        //验证成功
                        if (obj && obj['ret'] == 0) {
                            window['userInfo']['blueDiamond'] = obj;
                            console.log("蓝钻信息：" + JSON.stringify(window['userInfo']['blueDiamond']));
                            // window['checkFunction']();//检测上报
                            // window['checkSuccess']();
                            reporting(10001, 1);
                            start();
                        } else {
                            // window['showTipsStr']("签名验证失败");
                            reporting(10001, 0);
                        }
                    }
                };
                xhr.open("GET", window['checkUrl'] + window.location.search, true);//提交get请求到服务器
                xhr.send(null);
                break;
            default:
                reporting(10001, 1);
                start();
        }
    } else {
        // window['checkFunction']();//检测上报
        // window['checkSuccess']();
        reporting(10001, 1);
        start();
    }
}
//3.支付
function payFunction(orderInfo) {
    if (orderInfo) {
        switch (window["pfID"]) {
            case 10006:
                //充值的时候把参数全部转发给刘明
                GameAPI.BuyBox.show(1111615700, orderInfo, 0, "充值", closeFun, buyFun);
                break;
            default:
        }
    }
}


//打开蓝钻特权首页
function openQQBlueDiamond() {
    window.open('http://gamevip.qq.com/?ADTAG=VIP.WEB.SBCQ');
}

function closeFun() {
    console.log("关闭充值界面了");
}

function buyFun() {
    console.log("充值成功了");
}

//开通蓝钻
function openBlueFunction() {
    GameAPI.NewOpenGameVIPService.show(1111615700, openBlueCloseFun, "VIP.APP1111615700.PLATqqgamemini", 3);
}

function openBlueCloseFun() {
    console.log("关闭开通蓝钻对话框了");
}

//跳转QQ加QQ群  
function addQQGrp() {
    window.open('https://qm.qq.com/cgi-bin/qm/qr?k=Xw_AO0m69ibUMrhxQcm8leSUO3koAU73&authKey=uAYp5qXHVGwOkyCotHrP%2Fxe%2FCOEdaSD%2BYBTk4MPC2MZtsuhY9WRHNg%3D%3D&group_code=451200204&qrcode=1');
}

function reporting(type, result = 1) {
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
    // if (msg && msg) {
    //     if (msg['type'] == 12 || msg['type'] == 1000) { //等级上报
    //         //创建xhr对象 
    //         let reportingUrl = "https://stat.game.yy.com/data.do";
    //         reportingUrl += "?udbid=" + encodeURIComponent(1024009155 + "");
    //         reportingUrl += "&gam=" + encodeURIComponent(window["game"] + "");
    //         reportingUrl += "&act=" + encodeURIComponent("/game_profile");
    //         reportingUrl += "&pas=";
    //         reportingUrl += "&gse=" + encodeURIComponent("s1");
    //         reportingUrl += "&pro=" + encodeURIComponent("logingame");
    //         reportingUrl += "&ya_appid=" + encodeURIComponent("udblogin");
    //         let json_data = {
    //             game_event: msg['type'] == 12 ? "new_role" : "level_change",
    //             role_name: msg.data['roleName'],
    //             role_level: msg.data['level'] + "",
    //             fight_cap: "",
    //             sex: msg.data['sex'] > 0 ? "f" : "m",
    //             job: jobAry[msg.data['job']],
    //             partner: "",
    //             equip: msg.data['guildName']
    //         }
    //         json_data = JSON.stringify(json_data);
    //         reportingUrl += "&json_data=" + encodeURIComponent(json_data);
    //         // json_data = { "role_level": "11", "role_name": "s1.虞鹏天", "game_event": "level_change", "fight_cap": "1371", "job": "1" }

    //         var xhr = new XMLHttpRequest();
    //         xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
    //             if (xhr.readyState == 4 && xhr.status == 200) {//
    //                 var obj = JSON.parse(xhr.responseText);

    //             }
    //         };
    //         xhr.open("GET", reportingUrl, true);//提交get请求到服务器
    //         xhr.send(null);
    //     }
    // }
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
reporting(10000);
loginFunction();