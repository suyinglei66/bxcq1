//资源版本
document.title = '怒斩屠龙';
window.onerror = function (message, url, line) {
    alert("Message : " + message + "\nURL : " + url + "\nLine Number : " + line);
}
var urlHead = 'http://';
if (location.protocol.indexOf("https:") != -1) {
    urlHead = 'https://';
}

//F1 平台
window['selectServer'] = true;
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "";
window["game"] = 'shengma';//游戏编号
window["pf"] = "shengma"; //平台名称
window["pfID"] = 10041; //平台Id 
window["gameLoginImg"] = "mp_xfjm_nztl";
window["isReport"] = 1;//是否上报后台
window["reportUrl"] = "http://yxmreport.bigrnet.com/";//上报接口
window['isReportPF'] = true;
window['isDisablePay'] = false;
window["serviceListdUrl"] = "https://yxmrepeat.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = "https://yxmrepeat.bigrnet.com/Service/GetServerList.php";
// window['payUrl'] = urlHead+"gameproxy.gpay.duowan.com/webgame/loadpay.do";
window['checkUrl'] = "https://yxmht.bigrnet.com/shengma/user/index";//验证URL
window["orderUrl"] = "https://yxmht.bigrnet.com/shengma/order/index";
window["gongGaoUrl"] = "https://yxmht.bigrnet.com/shengma/user/find-notice";//公告Url
window["payNotice"] = "https://yxmht.bigrnet.com/shengma/order/notice";
window['versionId'] = "33";
window['newUID'] = 0;
window['isLogout'] = false;//是否是注销账号
window['userInfo'] = { uid: 123456 };
window['loginWay'] = 0;//登录方式   0:页游，1:微端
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
        case 10041:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
            }
            window['userInfo']['uid'] = window['userInfo']['user_id'];
            break;
        default:
        //测试
    }
}

function initSDK() {
    var productCode = '21806325006745674466000634402314';
    var productKey = '59512872';
    QuickSDK.init(productCode, productKey, true, function () {
        console.log("init success");
        loginFunction();
    })
}

function onClickFucntion() {
    if (window['isLogout']) {
        loginFunction();
    } else {
        window['logoutPCInfo']();
    }
    // loginFunction();
}

//2.登录验证
function loginFunction() {
    // window['userInfo']['serverInfo'] = serverInfo;
    //1.平台验证
    if (window["loginType"]) {
        switch (window["pfID"]) {
            case 10041:
                QuickSDK.login(function (callbackData) {
                    if (callbackData.status) {
                        console.log('GameDemo:QuickSDK登录成功: uid=>' + callbackData.data.uid);
                        var xhr = new XMLHttpRequest();
                        xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                            if (xhr.readyState == 4 && xhr.status == 200) {//
                                var obj = JSON.parse(xhr.responseText);
                                //验证成功
                                if (obj && obj['code'] == "success") {
                                    //周涛那边没时间 先不验证
                                    if (window['newUID']) {
                                        window['newUID'] = callbackData.data.uid
                                        window['userInfo']['uid'] = callbackData.data.uid;
                                        window['userInfo']['userName'] = callbackData.data.username;
                                        window['logoutPCInfo']();
                                        window['isLogout'] = false;
                                        return;
                                    }
                                    window['newUID'] = callbackData.data.uid;
                                    window['userInfo']['uid'] = callbackData.data.uid;
                                    window['userInfo']['userName'] = callbackData.data.username;
                                    start();
                                    reporting(10001, 1);

                                    QuickSDK.setSwitchAccountNotification(function (callbackData1) {
                                        window['userInfo']['uid'] = callbackData1.data.uid;
                                        window['userInfo']['userName'] = callbackData1.data.username;
                                        window['isLogout'] = false;
                                        window['onLogoutPC']();
                                    });

                                    QuickSDK.setLogoutNotification(function (logoutObject) {
                                        console.log('Game:玩家点击注销帐号');
                                        window['isLogout'] = true;
                                        window['onLogoutPC']();
                                    })
                                } else {
                                    reporting(10001, 0);
                                }
                            }
                        };
                        xhr.open("GET", window['checkUrl'] + "?uid=" + callbackData.data.uid + "&token=" + callbackData.data.token + "&type=2", true);//提交get请求到服务器
                        xhr.send(null);



                    } else {
                        console.log('GameDemo:QuickSDK登录失败:' + callbackData.message);
                        if (callbackData.message == "cancel") {
                            loginFunction();
                        }
                    }
                })
                break;
        }
    }
}
//3.支付
function payFunction(orderData) {
    if (orderData) {
        switch (window["pfID"]) {
            case 10041:
                var orderInfo = new Object();
                orderInfo.productCode = "21806325006745674466000634402314";
                orderInfo.uid = window['userInfo']['uid'];
                orderInfo.username = window['userInfo']['userName'];
                orderInfo.userRoleId = orderData['roleId'];
                orderInfo.userRoleName = orderData['roleName'];
                orderInfo.serverId = orderData['serverId'];
                orderInfo.userServer = orderData['serverName'];
                orderInfo.userLevel = orderData['rolelevel'];
                orderInfo.cpOrderNo = orderData['orderid'];
                orderInfo.amount = orderData['price'] / 100;
                orderInfo.subject = orderData['itemName'];
                orderInfo.desc = orderData['description'];
                orderInfo.callbackUrl = window["payNotice"];
                orderInfo.extrasParams = orderData['orderid'] + '|2|' + orderData['serverId'] + "|" + orderData['roleId'];
                orderInfo.goodsId = orderData['prodId'];
                orderInfo.count = 1;
                orderInfo.quantifier = '个';
                var orderInfoJson = JSON.stringify(orderInfo);
                QuickSDK.pay(orderInfoJson, function (payStatusObject) {
                    console.log('GameDemo:下单通知' + JSON.stringify(payStatusObject));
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
let jobAry = ["", "战士", "法师", "道士"]
function ReportingFunction(msg) {
    if (msg && msg['data']) {
        if (msg['type'] == 12 || msg['type'] == 1000 || msg['type'] == 4) {
            var roleInfo = new Object();
            roleInfo.isCreateRole = msg['type'] == 12 ? true : false;
            roleInfo.roleCreateTime = msg['data']['roleCreateTime'] ? msg['data']['roleCreateTime'] : "0";
            roleInfo.uid = window['userInfo']['uid'];
            roleInfo.username = window['userInfo']['userName'];
            roleInfo.serverId = +msg['data']['serverOriginaId'] % 10000;
            roleInfo.serverName = msg['data']['serverName'];
            roleInfo.userRoleName = msg['data']['roleName'] ? msg['data']['roleName'] : "";
            roleInfo.userRoleId = msg['data']['roleId'];
            roleInfo.userRoleBalance = msg['data']['moneyNums'] ? msg['data']['moneyNums'] : 0;
            roleInfo.vipLevel = msg['data']['vipLv'] ? getVipLv(msg['data']['vipLv']) : 0;
            roleInfo.userRoleLevel = msg['data']['level'] ? msg['data']['level'] : 0;
            roleInfo.partyId = msg['data']['guildID'] ? msg['data']['guildID'] : 0;
            roleInfo.partyName = msg['data']['guildName'] ? msg['data']['guildName'] : "";
            roleInfo.gameRoleGender = msg['data']['sex'] ? "女" : msg['data']['sex'] == 0 ? "男" : "";
            roleInfo.gameRolePower = 0;
            roleInfo.partyRoleId = 0;
            roleInfo.partyRoleName = '';
            roleInfo.professionId = msg.data['job'] ? msg.data['job'] : 0;
            roleInfo.profession = msg.data['job'] ? jobAry[msg.data['job']] : "";
            roleInfo.friendlist = '';
            var roleInfoJson = JSON.stringify(roleInfo);
            QuickSDK.uploadGameRoleInfo(roleInfoJson, function (response) {
            });
        }
    }
}

//获取自身VIP等级
function getVipLv(lv) {
    let vipLv = 0;
    for (let i = 4; i < 10; i++) {
        let state = (lv >> (i - 1)) & 1;
        if (state) {
            vipLv = i - 3;
        }
    }
    return vipLv;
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
initSDK();
// 执行-----------------------------