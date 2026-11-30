//资源版本
document.title = '怒斩屠龙';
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

//谡海平台
window['selectServer'] = true;//是否自己选择区服
window["loginType"] = 1;//登录类型0:测试；//1:正式
// window["gameLogo"] = "LOGO3";
window["game"] = 'huowu';//游戏编号
window["pf"] = "huowu"; //平台名称
window["pfID"] = 10011; //平台Id 
window["isReport"] = 1;//是否上报后台
window["isReportPF"] = 1;//是否上报渠道
window["reportUrl"] = urlHead + "huowuupload.bigrnet.com";//上报接口
window['payNotice'] = "https://huowuht.bigrnet.com/mai/order/notice";//充值URL
window['orderUrl'] = "https://huowuht.bigrnet.com/mai/order";//订单URL
window["serviceListdUrl"] = urlHead + "huowuzhuanfa.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "huowuzhuanfa.bigrnet.com/Service/GetServerList.php";
window['versionUrl'] = urlHead + "dbgamepush.bigrnet.com/version/frontend"//请求客户端版本
window['checkUrl'] = urlHead + "huowuht.bigrnet.com/mai/user";//验证URL
window['gongGaoUrl'] = "https://huowuht.bigrnet.com/mai/select/find-notices";//公告url
window["isShowGongGao"] = true;
window["isAutoShowGongGao"] = true;
window["publicRes"] = urlHead + "fuguziyuan.bigrnet.com/fuguyeyou/publicres/";


window['userInfo'] = { uid: 123456 };
window['loginWay'] = 1;//登录方式   0:页游，1:微端
// window['userInfo'] = {fm:0};

//监听SDK包加载
function setGameNotifyListener() {
    console.log("监听SDK包加载开始>>>>>>setGameNotifyListener:");
    var gameNotifyListener = {
        onPrepared() {
            // 注:请在收到这个回调后再开始调⽤SDK的⼀切接⼝,否则可能会报找不到SDK的错误。
            console.log("监听SDK包加载完成>>>>>>gameNotifyListener.onPrepared:");
            initSDK();
            setLogoutListener();
        }
    }
    window.GambleSDKPreloader.setGameNotifyListener(gameNotifyListener);
}

//初始化，需要调用SDK，后续操作需要SDK初始化成功
function initSDK() {
    var listener = {
        onSuccess(msg) {
            // 初始化成功
            console.log("初始化成功>>>>>>initSDK:");
            login();
        },
        onFail(msg) {
            // 初始化失败
            console.log("初始化失败>>>>>>initSDK:");
        }
    }
    window.GambleSDK.init(listener);
}

//添加登出监听
function setLogoutListener() {
    var logoutListener = {
        onLogout(isRelogin) {
            // 游戏需要先退出到登录界⾯
            // 然后判断isRelogin的值，如果为true的话需要调⽤⼀下登录接⼝，如果为false的话则不需要调⽤。
            if (isRelogin) {
                ReportingFunction(reportingData);
                window["onLogoutPC"]();
                login();
                window['logoutPCInfo']();
            }
        }
    }
    window.GambleSDK.setLogoutListener(logoutListener);
}

//登录
function login() {
    var listener = {
        onSuccess(msg) {
            console.log("登陆成功>>>>>>login.onSuccess  " + msg);
            // 登录成功，msg是⼀个string对象，需要⾃⾏JSON化，msg包括以下字段
            // "timestamp":1617331223 服务端登录验证使⽤，时间戳
            // "user_id":"101462637" 服务端登录验证使⽤,账号唯⼀标识
            // "gid":"kv8cw" 服务端登陆验证使⽤，gid
            // "sign":"f15a3f9e9295fede019c5042d7fda66e" 服务端登录验证使⽤,加密串
            let obj = JSON.parse(msg);
            if (obj["timestamp"]) {
                obj["time"] = obj["timestamp"];
                delete obj["timestamp"];
            }
            window['userInfo']['uid'] = obj['user_id'];
            console.log("obj['user_id']  " + obj['user_id']);
            var msgStr = "?type=2";
            for (var i in obj) {
                msgStr += "&" + i + "=" + obj[i];
            }
            // msgStr = msgStr.substring(0, msgStr.length - 1);
            console.log("msgStr  " + msgStr);
            loginFunction(msgStr);
        },
        onFail(msg) {
            // let obj = JSON.parse(msg);
            console.log("登陆失败>>>>>>login.onFail  " + msg);
            // 登录失败
        }
    }
    window.GambleSDK.login(listener);
}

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
        case 10011:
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
function loginFunction(msg) {
    if (window["loginType"]) {
        switch (window["pfID"]) {
            case 10011:
                console.log("登录验证>>>>>>loginFunction  ");
                var xhr = new XMLHttpRequest();
                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                    if (xhr.readyState == 4 && xhr.status == 200) {//
                        console.log("登录验证返回>>>>>>responseText  " + xhr.responseText);
                        var obj = JSON.parse(xhr.responseText);
                        //验证成功
                        if (obj && obj['code'] == "success") {
                            // reporting(10001, 1);
                            if (isStart) {//已经登录过了
                               window['logoutPCInfo']();
                            }else{
                              start();
                            }
                        } else {
                            // reporting(10001, 0);
                        }
                    }
                };
                xhr.open("GET", window['checkUrl'] + msg, true);//提交get请求到服务器
                xhr.send(null);
                break;
        }
    }
}
//3.支付
function payFunction(orderInfo) {
    if (orderInfo) {
        switch (window["pfID"]) {
            case 10011:
                var params = {};
                params['balance'] = orderInfo.coinNum; // 玩家游戏币余额
                params['buyNum'] = orderInfo.buyNum; // 购买数量
                params['callbackUrl'] = orderInfo.payNotifyUrl; // ⽀付回调地址
                params['extension'] = orderInfo.extension; // 订单额外参数，会回传给游戏服务端，游戏需要回传的信息得写在这个参数⾥
                params['gambleOrderID'] = orderInfo.orderid; // 游戏订单号，不会回传给游戏服务端
                params['partyName'] = orderInfo.guildName; // 玩家所在⼯会名称
                params['per_price'] = orderInfo.price; // 商品单价，单位：分
                params['productDesc'] = orderInfo.goodsDesc; // 商品描述
                params['productID'] = orderInfo.productId; // 商品ID
                params['productName'] = orderInfo.productName; // 商品名称
                params['ratio'] = orderInfo.ratio; // 游戏币与⼈⺠币⽐例，例如 10：1 就填 10
                params['roleId'] = orderInfo.roleId; // 玩家⻆⾊ID
                params['roleLevel'] = orderInfo.roleLevel; // 玩家⻆⾊等级
                params['roleName'] = orderInfo.roleName; // 玩家⻆⾊名称
                params['serverId'] = orderInfo.serverId; // 玩家⻆⾊所在区服ID
                params['serverName'] = orderInfo.serverName; // 玩家⻆⾊所在区服名称
                params['timeStamp'] = orderInfo.orderTime; // 订单创建时间
                params['totalPrice'] = orderInfo.price * orderInfo.buyNum; // 总⾦额，单位：分！注意：由于服务端限制，需要充值⼀元以上才能成功调起⽀付
                params['vip'] = orderInfo.vip; // 玩家VIP等级
                var listener = {
                    onSuccess(msg) {
                        // ⽀付成功
                        console.log("⽀付成功>>>>")
                    },
                    onFail(msg) {
                        // ⽀付失败
                        console.log("⽀付失败>>>>")
                    }
                }
                window.GambleSDK.pay(params, listener);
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

var reportingData = { type: "onLogout" };
function ReportingFunction(msg) {
    if (msg && msg['data']) {
        if (msg['type'] == 13 || msg['type'] == 12 || msg['type'] == 4 || msg['type'] == 1000 || msg['type'] == "onLogout") {
            reportingData['data'] = msg['data'];
            var params = {};
            // 提交场景：
            // 1、选择区服: window.GambleSDK.SUBMIT_TYPE_SELECT_SERVER
            // 2、创建⻆⾊:window.GambleSDK.SUBMIT_TYPE_CREATE_ROLE
            // 3、进⼊游戏: window.GambleSDK.SUBMIT_TYPE_ENTER_GAME 
            // 4、⻆⾊升级: window.GambleSDK.SUBMIT_TYPE_LEVEL_UP 
            // 5、退出游戏: window.GambleSDK.SUBMIT_TYPE_EXIT_GAME            params['submitType'] = window.GambleSDK.SUBMIT_TYPE_SELECT_SERVER;
            params['submitType'] = window.GambleSDK.SUBMIT_TYPE_SELECT_SERVER;
            if (msg['type'] == 13) { //选择区服
                params.sceneID = window.GambleSDK.SUBMIT_TYPE_SELECT_SERVER;
                params.submitType = window.GambleSDK.SUBMIT_TYPE_SELECT_SERVER;
            } else if (msg['type'] == 12) { //创建⻆⾊
                params.sceneID = window.GambleSDK.SUBMIT_TYPE_CREATE_ROLE;
                params.submitType = window.GambleSDK.SUBMIT_TYPE_CREATE_ROLE;
            } else if (msg['type'] == 4) { //进⼊游戏
                params.sceneID = window.GambleSDK.SUBMIT_TYPE_ENTER_GAME;
                params.submitType = window.GambleSDK.SUBMIT_TYPE_ENTER_GAME;
            } else if (msg['type'] == 1000) { //⻆⾊升级
                params.sceneID = window.GambleSDK.SUBMIT_TYPE_LEVEL_UP;
                params.submitType = window.GambleSDK.SUBMIT_TYPE_LEVEL_UP;
            } else if (msg['type'] == "onLogout") { //退出游戏
                params.sceneID = window.GambleSDK.SUBMIT_TYPE_EXIT_GAME;
                params.submitType = window.GambleSDK.SUBMIT_TYPE_EXIT_GAME;
            }
            // params['submitType'] = window.GambleSDK.SUBMIT_TYPE_SELECT_SERVER;
            params['balance'] = msg["data"]["moneyNums"]+""; // 玩家游戏币余额
            params['partyId'] = msg["data"]["roleId"]+""; // 玩家所在⼯会ID
            params['partyName'] = msg["data"]["roleId"]+""; // 玩家所在⼯会名称
            params['roleCreateTime'] = msg["data"]["roleCreateTime"]+""; // 玩家⻆⾊创建时间
            params['roleId'] = msg["data"]["roleId"]+""; // 玩家⻆⾊ID
            params['roleName'] = msg["data"]["roleName"]+""; // 玩家⻆⾊名称
            params['roleLevel'] = msg["data"]["level"]+""; // 玩家⻆⾊等级
            if(msg["data"]["zsLevel"]){
                params['roleLevel']=(msg["data"]["zsLevel"]*1000)+msg["data"]["level"];
            }
            params['roleLevel']=params['roleLevel']+""
            params['roleLevelUpTime'] = Date.parse(new Date().toString()) / 1000; // 玩家升级时间
            params['roleLevelUpTime'] =  params['roleLevelUpTime']+""
            params['serverId'] = msg["data"]["serverId"]+""; // 玩家⻆⾊所在区服ID
            params['serverName'] = msg["data"]["serverName"]+""; // 玩家⻆⾊所在区服名称
            params['vip'] = msg["data"]["vipLv"]+""; // 玩家VIP等级

            var listener = {
                onSuccess(msg) {
                    console.log('测试融合提交⻆⾊成功: ' + msg);
                    // LogUtil.info('测试融合提交⻆⾊成功: ' + msg);
                },
                onFail(msg) {
                    console.log('测试融合提交⻆⾊失败: ' + msg);
                    LogUtil.info('测试融合提交⻆⾊失败: ' + msg);
                }
            }
            window.GambleSDK.submitRoleInfo(params, listener);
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
function IdCardFunction() {

}
//绑定手机
function BindPhoneFunction() {
    window.open('https://wvw.4366.com/gift/game.php?type=phone');
}
//完善个人资料
function ActorInfoFunction() {
    window.open('https://wvw.4366.com/gift/game.php?type=id');
}
//微端下载
function MicroDownFunction() {
    window.open('https://cdn-tg.4366.com/exe/20210317/4366%E5%86%B0%E9%9B%AA%E4%BC%A0%E5%A5%87%E4%B9%8B%E5%8F%8C%E5%80%8D%E4%BC%A0%E5%A5%87.exe');
}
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
var isStart = false;
//开始启动游戏
function start() {
    isStart = true;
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
// loginFunction();
setGameNotifyListener();
// 执行-----------------------------