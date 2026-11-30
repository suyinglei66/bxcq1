//资源版本
document.title = '怒斩屠龙';
window.onerror = function (message, url, line) {
    alert("Message : " + message + "\nURL : " + url + "\nLine Number : " + line);
}
var urlHead = 'http://';
if (location.protocol.indexOf("https:") != -1) {
    urlHead = 'https://';
}



window['selectServer'] = true;
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO8";
window["game"] = 'potatobxsc';//游戏编号
window["pf"] = "potatobxsc"; //平台名称
window["pfID"] = 10029; //平台Id 
window["isReport"] = 1;//是否上报后台
window["isReportPF"] = 1;//是否上报渠道
window["reportUrl"] = "https://tudoureport.bigrnet.com/";//上报接口
window['orderUrl'] = "https://tudouht.bigrnet.com/tudoup/order/index";//订单URL
window["serviceListdUrl"] = "https://tudourepeat.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = "https://tudourepeat.bigrnet.com/Service/GetServerList.php";
window['payUrl'] = "https://tudouht.bigrnet.com/tudoup/order/sign";
window['checkUrl'] = "https://tudouht.bigrnet.com/tudoup/user/login-h5";//验证URL
window['versionId'] = "33";
window['userInfo'] = { uid: 123456 };
window['loginWay'] = 1;//登录方式   0:页游，1:微端
window["gongGaoUrl"] = "https://tudouht.bigrnet.com/tudoup/user/find-notice";
window["isShowGongGao"] = true;
window["isAutoShowGongGao"] = true;
window["publicRes"] = urlHead + "fuguziyuan.bigrnet.com/fuguyeyou/publicres/";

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

brGameSdk = window.BRGameSdk;//获取 SDK 对象
var initParams = {
    appId: "e4eb5a767d770d81f1d10a50d483aa95",
    appKey: "86b5ce98f5809f595330a40f96802c4a",
};
brGameSdk.initConf(initParams); //初始化


//1.平台验证
if (window["loginType"]) {
    switch (window["pfID"]) {
        case 10029:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
            }
            window['userInfo']['uid'] = window['userInfo']['userId'];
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
            case 10029:
                var xhr = new XMLHttpRequest();
                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                    if (xhr.readyState == 4 && xhr.status == 200) {//
                        var obj = JSON.parse(xhr.responseText);
                        //验证成功
                        if (obj && obj['code'] == "success") {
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
            case 10029:
                let signStr = "";
                for (let key in orderInfo) {
                    signStr += key + "=" + orderInfo[key] + "&";
                }
                signStr = signStr.substring(0, signStr.length - 1);
                var payxhr = new XMLHttpRequest();
                payxhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                    if (payxhr.readyState == 4 && payxhr.status == 200) {//
                        var payObj = JSON.parse(payxhr.responseText);
                        brGameSdk.gamePay({
                            appId: window['userInfo']['appId'],
                            userId: window['userInfo']['uid'],
                            money: orderInfo['money'],
                            productId: orderInfo['productId'],
                            productName: orderInfo['productName'],
                            productDec: orderInfo['productDec'],
                            currencyName: "元宝",
                            exchangeRate: 10,
                            serverId: orderInfo['serverId'],
                            serverName: orderInfo['serverName'],
                            roleId: orderInfo['roleId'],
                            roleName: orderInfo['roleName'],
                            roleLevel: orderInfo['roleLevel'],
                            balance: orderInfo['balance'],
                            roleVip: orderInfo['roleVip'],
                            partyName: orderInfo['partyName'],
                            extInfo: orderInfo['extInfo'],
                            time: payObj['time'],
                            sign: payObj['sign']
                        })
                    }
                };
                payxhr.open("GET", window['payUrl'] + "?" + signStr, true);//提交get请求到服务器
                payxhr.send(null);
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
            var vipLv = 0;
            var muVipLv = msg['data']['vipLv'] ? msg['data']['vipLv'] : 0;
            for (let i = 0; i < 11; i++) {
                let state = (muVipLv >> (i + 3)) & 1;
                if (state) {
                    vipLv = i + 1;
                }
            }
            var dataType = 2;
            if (msg['type'] == 12) {
                dataType = 3;
            } else if (msg['type'] == 1000) {
                dataType = 4;
            }

            var roleParam = {
                appId: window['userInfo']['appId'],
                userId: window['userInfo']['uid'],
                serverId: +msg['data']['serverOriginaId'] % 20000,//区服 ID
                serverName: msg['data']['serverName'],//区服名称
                roleId: msg['data']['roleId'],//角色 ID
                roleName: msg['data']['roleName'] ? msg['data']['roleName'] : "",//角色名称
                roleLevel: msg['data']['level'] ? msg['data']['level'] : 1,//角色等级
                roleVip: vipLv,//VIP 等级
                balance: msg['data']['moneyNums'] ? msg['data']['moneyNums'] : 0,//余额
                fightingCapacity: "0",//战力
                partyName: msg['data']['guildName'] ? msg['data']['guildName'] : "无帮派",//帮派
                reincarnation: msg['data']['zsLevel'] ? msg['data']['zsLevel'] : 0,//转生
                profession: msg['data']['job'] ? jobAry[msg['data']['job']] : "",//职业
                sex: msg['data']['sex'] ? msg['data']['sex'] : 0,//性别[0=未知,1=男,2=女]
                uploadType: dataType
            }
            brGameSdk.gameRole(roleParam);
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