//资源版本
document.title = '双倍传奇测试版';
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

//游戏猫 平台
window['selectServer'] = true;//是否自己选择区服
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["game"] = 'DDCQ';//游戏编号
window["pf"] = "gameCat"; //平台名称
window["pfID"] = 10010; //平台Id 
window["isReport"] = 1;//是否上报后台
window["isReportPF"] = 1;//是否上报渠道
window["serviceListdUrl"] = "https://fireguilddevops.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = "https://fireguilddevops.bigrnet.com/Service/GetServerList.php";
window["reportUrl"] = urlHead + "fireguildpush.bigrnet.com";//上报接口
window['orderUrl'] = "https://fireguildht.bigrnet.com/gamecat/order/index";//订单URL
window['payNotice'] = "https://fireguildht.bigrnet.com/gamecat/order/notice";//发货URL
// window['payUrl'] = urlHead+"gameproxy.gpay.duowan.com/webgame/loadpay.do";
window['versionUrl'] = urlHead + "dbgamepush.bigrnet.com/version/frontend"//请求客户端版本
window['versionId'] = "32";
window["gameLoadImg"] = "loadingGameCat";
window["gameLoginImg"] = "loginGameCat";
window['loginWay'] = 1;//登录方式    页游， 微端
window["gongGaoUrl"] = "https://fireguildht.bigrnet.com/gamecat/select/find-notice";
window["isShowGongGao"] = true;
window["isAutoShowGongGao"] = true;

//初始化，需要调用SDK，后续操作需要SDK初始化成功
function initSDK() {
    EUH5SDK.init('', '', true, function () {
        // 初始化完成逻辑
        console.log("初始化完成逻辑>>>>>>initSDK:");
        loginFunction();

        EUH5SDK.switchAccount(function (data) {
            console.log("切换账号回调>>>>>>switchAccount:");
            if (window['onLogoutPC']) {
                window['onLogoutPC']();
            }
        })
    })
}
function onClickFucntion() {
    EUH5SDK.login(function (data) {
        // 登录完成的回调函数
        console.log("login登录完成的回调函数>>>>>>>>>");
        if (data.status) {
            console.log("login成功>>>>>>>>>" + " data:\n" + "  data.status:" + data.status + "  userId:" + data['userId']);
            window['userInfo']['uid'] = data['userId'];
            window['logoutPCInfo']();
        } else {
            console.log("login失败>>>>>>>>>" + " data:\n" + "data.message:" + data.message);
        }
    })
}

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
        msgInfo['data'] = { uid: window['userInfo']['uid'] };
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


window["loginView"] = "app.MainLoginView";
window['userInfo'] = { uid: 123456 };
// window['userInfo'] = {fm:0};
//1.平台验证
if (window["loginType"]) {
    switch (window["pfID"]) {
        case 10010:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
            }
            // window['userInfo']['uid'] = window['userInfo']['account'];
            // let userInfo = window['userInfo'];
            // window["game"] = window['userInfo']['game'];//游戏编号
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
            case 10010:
                reporting(10001, 1);
                console.log("login调用>>>>>>>>>");
                EUH5SDK.login(function (data) {
                    // 登录完成的回调函数
                    console.log("login登录完成的回调函数>>>>>>>>>");
                    if (data.status) {
                        console.log("login成功>>>>>>>>>" + " data:\n" + "  data.status:" + data.status + "  userId:" + data['userId']);
                        window['userInfo']['uid'] = data['userId'];
                        start();
                    } else {
                        console.log("login失败>>>>>>>>>" + " data:\n" + "data.message:" + data.message);
                    }
                })
                break;
            default:
                reporting(10001, 1);
                start();
        }
    } else {
        reporting(10001, 1);
        EUH5SDK.login(function (data) {
            // 登录完成的回调函数
            if (data.status) {
                // console.log("login成功>>>>>>>>>" + " data:\n" + "data.message:" + data.status);
                window['userInfo']['uid'] = data['userId'];
                start();
            } else {
                // console.log("login失败>>>>>>>>>" + " data:\n" + "data.message:" + data.message);
            }
        })
    }
}

function logout() {
    console.log("logout调用>>>>>>>>>");
}

//3.支付
function payFunction(orderInfo) {
    if (orderInfo) {
        switch (window["pfID"]) {
            case 10010:
                EUH5SDK.pay({
                    money: orderInfo.money,
                    productId: orderInfo.productId,
                    goodsDesc: orderInfo.goodsDesc,
                    productType: orderInfo.productType,
                    notifyUrl: orderInfo.notifyUrl,
                    roleId: orderInfo.roleId,
                    roleName: orderInfo.roleName,
                    serverName: orderInfo.serverName,
                    serverId: orderInfo.serverId,
                    extension: orderInfo.extension,
                    roleLevel: orderInfo.roleLevel
                }, function (data) {
                    //  支付完成回调（这个只是前端回调，一切以服务端的回调通知为主）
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
let jobAry = ["", "战士", "法师", "战士"]
function ReportingFunction(msg) {
    if (msg && msg['data']) {
        if (msg['type'] == 12 || msg['type'] == 1000 || msg['type'] == 4 || msg['type'] == "changeName") {
            let roleCreateTime = msg['data']['roleCreateTime'];
            console.log("ReportingFunction>>>>>>>>"
                + "  type:" + msg['type']
                + "  roleId:" + msg["data"]['roleId']
                + "  roleName:" + msg["data"]['roleName']
                + "  serverId:" + msg["data"]['serverId']
                + "  serverName:" + msg["data"]['serverName']
                + "  level:" + msg["data"]['level']
                + "  roleCreateTime:" + roleCreateTime);
            // roleCreateTime = roleCreateTime.slice(-13);
            var params = {
                roleId: msg["data"]["roleId"],
                roleName: msg["data"]["roleName"],
                serverId: msg["data"]["serverId"],
                serverName: msg["data"]["serverName"],
                roleLevel: msg['data']['level'],
                // sceneID: '1：创建角色  2：选择角色，进入游戏 3：等级提升  4：修改角色名称',
                roleCreateTime: roleCreateTime
            }
            //"&sign=" + new md5().hex_md5(("yTff86k7Lwpx" + msg['data']['uid'] + Date.parse(new Date().toString()) / 1000)) +
            if (msg['type'] == 12) { //创角上报
                params.sceneID = 1;
            } else if (msg['type'] == 4) { //选择角色，进入游戏
                params.sceneID = 2;
            } else if (msg['type'] == 1000) { //等级上报
                params.sceneID = 3;
            } else if (msg['type'] == "changeName") { //修改角色名称
                params.sceneID = 4;
            }
            EUH5SDK.uploadGameRoleInfo(params, function (data) {
                console.log(data)
            })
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

function removeIfram() {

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
reporting(10000);
initSDK();
// loginFunction();
// 执行-----------------------------