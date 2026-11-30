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
window["gameLogo"] = "LOGO11";
window["game"] = 'potatoxlby';//游戏编号
window["pf"] = "potatoxlby"; //平台名称
window["pfID"] = 10039; //平台Id 
window["isReport"] = 1;//是否上报后台
window["isReportPF"] = 1;//是否上报渠道
window["reportUrl"] = "https://tdbayereport.bigrnet.com/";//上报接口
window['orderUrl'] = "https://tdbayeht.bigrnet.com/tudoushunhuo/order/index";//订单URL
window["serviceListdUrl"] = "https://tdbayerepeat.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = "https://tdbayerepeat.bigrnet.com/Service/GetServerList.php";
// window['payUrl'] = "https://tudouht.bigrnet.com/tudoup/order/sign";
window['payNotice'] = "https://tdbayeht.bigrnet.com/tudoushunhuo/order/exchange";//充值URL
// window['checkUrl'] = "https://tudouht.bigrnet.com/tudoup/user/login-h5";//验证URL
window['versionId'] = "33";
window['userInfo'] = { uid: 123456 };
window['loginWay'] = 1;//登录方式   0:页游，1:微端
window["gongGaoUrl"] = "https://tdbayeht.bigrnet.com/tudoushunhuo/user/find-notice";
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


//1.平台验证
if (window["loginType"]) {
    switch (window["pfID"]) {
        case 10039:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
            }
            break;
        default:
        //测试
    }
}

//切换账号
function onClickFucntion() {
    loginFunction();
}

//2.登录验证
function loginFunction() {
    //1.平台验证
    if (window["loginType"]) {
        switch (window["pfID"]) {
            case 10039:
                // var xhr = new XMLHttpRequest();
                // xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                //     if (xhr.readyState == 4 && xhr.status == 200) {//
                //         var obj = JSON.parse(xhr.responseText);
                //         //验证成功
                //         if (obj && obj['code'] == "success") {
                //             reporting(10001, 1);
                //             start();
                //         } else {
                //             reporting(10001, 0);
                //         }
                //     }
                // };
                // xhr.open("GET", window['checkUrl'] + window.location.search, true);//提交get请求到服务器
                // xhr.send(null);
                TDH5SDK.login(function (data) {
                    // 登录完成的回调函数
                    // data = {
                    //      message:"登录成功",
                    //      status:true,
                    //      uid:466606,
                    //      token: 'xxxxxxxxxxxxxxx'
                    // }
                    console.log("登录成功了" + JSON.stringify(data));
                    if (data['status']) {
                        window['userInfo']['uid'] = data['status']['uid'];
                        start();
                        reporting(10001, 1);
                    }
                    //切换账号
                    TDH5SDK.switchAccount(function (data) {
                        if (data['state'] == "success") {
                            console.log("切换账号回调>>>>>>switchAccount:");
                            window['onLogoutPC']();
                        }
                    })
                })
                break;
        }
    }
}
//3.支付
function payFunction(orderInfo) {
    if (orderInfo) {
        switch (window["pfID"]) {
            case 10039:
                var payParam = {
                    cpOrderNo: orderInfo['orderId'],
                    money: (orderInfo['money'] / 100).toFixed(2),
                    productID: orderInfo['productId'],
                    productName: orderInfo['productName'],
                    roleID: orderInfo['roleId'],
                    roleName: orderInfo['roleName'],
                    roleLevel: orderInfo['roleLevel'],
                    serverID: orderInfo['serverId'],
                    serverName: orderInfo['serverName'],
                    productDesc: orderInfo['productDec'],
                    roleBalance: orderInfo['balance'],
                    roleVip: orderInfo['roleVip'],
                    partyName: orderInfo['partyName'],
                    notifyUrl: "",
                    extension: orderInfo['extInfo'],
                };
                TDH5SDK.pay(payParam, function (data) {
                    console.log("充值返回了：" + data)
                    // data = {
                    //     message:"等待服务器回调",
                    //     status:true
                    // }
                    //
                })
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
        if (msg['type'] == 12 || msg['type'] == 1000 || msg['type'] == 4 || msg['type'] == 1002) {
            var vipLv = 0;
            var muVipLv = msg['data']['vipLv'] ? msg['data']['vipLv'] : 0;
            for (let i = 0; i < 11; i++) {
                let state = (muVipLv >> (i + 3)) & 1;
                if (state) {
                    vipLv = i + 1;
                }
            }
            var dataType = 0;
            if (msg['type'] == 12) {
                dataType = 2;
            } else if (msg['type'] == 1000) {
                dataType = 3;
            } else if (msg['type'] == 4) {
                dataType = 1;
            }

            var roleParam = {
                roleType: dataType,
                roleID: msg['data']['roleId'],
                roleName: msg['data']['roleName'] ? msg['data']['roleName'] : "",
                roleLevel: msg['data']['level'] ? msg['data']['level'] : 1,
                roleCreated: msg['data']['roleCreateTime'] ? msg['data']['roleCreateTime'] : 0,
                serverID: +msg['data']['serverOriginaId'] % 20000,
                serverName: msg['data']['serverName'],
                roleCareer: msg['data']['job'] ? jobAry[msg['data']['job']] : "",
                roleBalance: msg['data']['moneyNums'] ? msg['data']['moneyNums'] : 0,
                roleVip: vipLv,
                partyName: msg['data']['guildName'] ? msg['data']['guildName'] : "",
                baseServerId: +msg['data']['serverId'] % 20000,
                baseServerName: "",
            }
            TDH5SDK.uploadGameRoleInfo(roleParam, function (data) {
                console.log(data)
            })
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
TDH5SDK.init("", "", false, function (status) {
    // 初始化完成逻辑
    loginFunction();
})
// 执行-----------------------------