//资源版本
window["game"] = 'DDCQ';//游戏编号
document.title = '复古冰雪传奇';
// window['isDebug'] = true;
window['userInfo'] = { uid: 123456 };
let host = "fireguildpush.bigrnet.com";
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
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO3";
window["pf"] = "private"; //平台名称
window["pfID"] = 10005; //平台Id 
window["serviceListdUrl"] = "https://fireguilddevops.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = "https://fireguilddevops.bigrnet.com/Service/GetServerList.php";
window["reportUrl"] = urlHead + host;//上报接口
window["errorReportUrl"] = urlHead + host + "/index/error";//错误上报接口
window['checkUrl'] = "https://fireguildht.bigrnet.com/sdk/user";//验证URL
window['orderUrl'] = "https://fireguildht.bigrnet.com/sdk/order";//订单URL
window['signUrl'] = "https://fireguildht.bigrnet.com/sdk/user/sign";//signUrl
// window['versionUrl'] = "https://fuguziyuantestpush.bigrnet.com/version/frontend"//请求客户端版本
window['versionId'] = "27";
window["version1"] = "zjt1_png";
window["version2"] = "zjt2_png";
window["version3"] = "zjt3_png";
window['payUrl'] = "";
window["isReport"] = 1;//是否上报后台
window["isReportPF"] = 1;//是否上报渠道
window["isDisablePay"] = 0;//是否关闭充值
window["loginView"] = "app.MainLoginWeiDuanView";
window['loginWay'] = 0;//登录方式   0:页游，1:微端
window["serverOpenDay"]=60;

/** 上报 */
function reporting(type,result) {
    if (window["isReport"] && window["reportUrl"]) {
        let loginType = window['loginWay'] ? 1 : 0;
        let msgInfo = {
            type: type,
            counter: window["pfID"],
            env: window["game"] + "|" + loginType + "",
            time: Date.parse(new Date().toString()) / 1000,
            result:result
        };
        msgInfo['data'] = { uid: window['userInfo']['uid'],serverAlias:window['userInfo']['server']};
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
// window['userInfo'] = {fm:0};
//1.平台验证
if (window["loginType"]) {
    switch (window["pfID"]) {
        case 10005:
            var urlData = window.location.search;
            if (urlData.indexOf("?") != -1) {
                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
                window['userInfo']['uid'] = window['userInfo']['user_id'];
            }
            window['loginWay'] = window['userInfo']['client'] == 2;
			window['userInfo']['server']="s1";
            break
        default:
        //测试
    }
}

//2.登录验证
function loginFunction() {
    // window['userInfo']['serverInfo'] = serverInfo;
    //1.平台验证

    if (window["loginType"]) {
        //  window['checkFunction']();//检测上报
        //         window['checkSuccess']();
        switch (window["pfID"]) {
            case 10005:
                var xhr = new XMLHttpRequest();
                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                       if (xhr.readyState == 4 && xhr.status == 200) {//
                        //验证成功
                        if (xhr.responseText == "success") {
                           reporting(10001,1);
                           start();
                        } else {
                            reporting(10001,0);
                        }
                    }
                };
                xhr.open("GET", window['checkUrl'] + window.location.search, true);//提交get请求到服务器
                xhr.send(null);

                break;
            default:
            //测试,直接登录
            // window['reqEnterGameFunction'](window['userInfo']);
            // window['checkFunction']();//检测上报
            // window['checkSuccess']();
        }
    }
}

//3.支付
function payFunction(orderInfo) {
    if (orderInfo) {
        switch (window["pfID"]) {
            case 10005://端游
                let channelObj = { server: orderInfo['serverId'], role: orderInfo['roleId'], goods: orderInfo['prodId'] };
                let jsondata = {
                    amount: orderInfo['price'],
                    channelExt: JSON.stringify(channelObj),
                    game_appid: "37BADBA1CD8ADD896",
                    props_name: orderInfo['itemName'],
                    sdkloginmodel: window['userInfo']['sdkloginmodel'],
                    trade_no: orderInfo['orderid'] + "|" + orderInfo['prodId'] + "|" + window["pfID"],
                    user_id: orderInfo['uid'],

                };
                let signStr = "";
                for (let key in jsondata) {
                    signStr += key + "=" + jsondata[key] + "&";
                }
                signStr = signStr.substring(0, signStr.length - 1);
                var xhr = new XMLHttpRequest();
                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                    if (xhr.readyState == 4 && xhr.status == 200) {//
                        if (xhr.response && xhr.response != "") {
                            jsondata['sign'] = xhr.response;
                            jsondata['server_id'] = orderInfo['serverId'];
                            jsondata['server_name'] = orderInfo['serverName'];
                            jsondata['role_id'] = orderInfo['roleId'];
                            jsondata['role_name'] = orderInfo['roleName'];
                            xgGame.h5paySdk(jsondata, function (data) {
                                console.log(data);
                            });
                        }else{
                            console.log('签名失败！');
                        }

                    }
                };
                xhr.open("GET", window['signUrl'] + "?" + signStr, true);//提交get请求到服务器
                xhr.send(null);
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
        if (msg['type'] == 1000) { //等级上报
            let lv = msg['data']['level'];//等级
            let zsLv = msg['data']['zsLevel'];//转生等级
            if (zsLv) {
                lv = zsLv * 1000 + lv;
            }
            let jsondata = {
                user_id: msg['data']['uid'], //账号id
                game_appid: "37BADBA1CD8ADD896",
                server_id: msg['data']['serverId'],
                server_name: msg['data']['serverName'],
                role_id: msg['data']['roleId'],
                role_name: msg['data']['roleName'],
                level: lv,
                // sign: "***",
            };
            let keys = ["user_id", "game_appid", "server_id", "server_name", "role_id", "role_name", "level"];
            keys = keys.sort();
            let signStr = "";
            for (let i = 0; i < keys.length; i++) {
                signStr += keys[i] + "=" + jsondata[keys[i]] + "&";
            }
            signStr = signStr.substring(0, signStr.length - 1);
            signStr += "32NQOHIDPFO5YC3VH"
            let sign = new md5().hex_md5(signStr);
            jsondata['sign'] = sign;
            xgGame.jointCreateRole(JSON.stringify(jsondata));


            //创建xhr对象 
            // let reportingUrl = "http://stat.game.yy.com/data.do";
            // reportingUrl += "?udbid=" + encodeURIComponent(1024009155 + "");
            // reportingUrl += "&gam=" + encodeURIComponent(window["game"] + "");
            // reportingUrl += "&act=" + encodeURIComponent("/game_profile");
            // reportingUrl += "&pas=";
            // reportingUrl += "&gse=" + encodeURIComponent("s1");
            // reportingUrl += "&pro=" + encodeURIComponent("logingame");
            // reportingUrl += "&ya_appid=" + encodeURIComponent("udblogin");
            // let json_data = {
            //     game_event: msg['type'] == 12 ? "new_role" : "level_change",
            //     role_name: msg.data['roleName'],
            //     role_level: msg.data['level'] + "",
            //     fight_cap: "",
            //     sex: msg.data['sex'] > 0 ? "f" : "m",
            //     job: jobAry[msg.data['job']],
            //     partner: "",
            //     equip: msg.data['guildName']
            // }
            // json_data = JSON.stringify(json_data);
            // reportingUrl += "&json_data=" + encodeURIComponent(json_data);
            // // json_data = { "role_level": "11", "role_name": "s1.虞鹏天", "game_event": "level_change", "fight_cap": "1371", "job": "1" }

            // var xhr = new XMLHttpRequest();

            // xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
            //     if (xhr.readyState == 4 && xhr.status == 200) {//
            //         var obj = JSON.parse(xhr.responseText);

            //     }
            // };
            // xhr.open("GET", reportingUrl, true);//提交get请求到服务器
            // xhr.send(null);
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
function feedbackFunction(info) {
    removeIfram();
    let msgInfo = { game: window["game"], platform: 'YY', server: window['userInfo']['server'], uid: info['uid'], rolename: info['rolename'], ts: Date.parse(new Date().toString()) / 1000 };
    msgInfo['sign'] = new md5().hex_md5((msgInfo.game + msgInfo.platform + msgInfo.server + msgInfo.uid + msgInfo.rolename + msgInfo.ts + 123456));
    let param = "";
    for (let key in msgInfo) {
        param += key + '=' + msgInfo[key] + "&"
    }
    param = param.substring(0, param.length - 1)
    let srcStr = 'http://feedback.test.gop.yy.com/suggest/index.jspx?' + param;
    var div = document.createElement("div");
    div.id = "iframDiv";
    div.innerHTML = '<iframe id="main"  scrolling="no" noresize="true" frameborder="0" style="width: 90%;height: 90%;padding-left:5%;padding-top:2%;" src=' + srcStr + '></iframe>';
    // div.style = 'position: relative; width:100%; height:100%;background: rgba(0, 0, 0, 0.5);';
    div.style.position = "relative";
    div.style.width = "100%";
    div.style.height = "100%";
    div.style.background = "rgba(0, 0, 0, 0.5)";
    document.body.appendChild(div);
    //创建关闭按钮
    let div2 = document.createElement("div");
    div2.id = "btnDiv";
    div2.innerHTML = '<img id="closeImg" src="closeimg.jpg?v=1" height="50" width="50" />'
    // div2.style = 'position: absolute;right:0px;top:0px;width:50px;height:50px';
    div2.style.position = "absolute";
    div2.style.right = "0px";
    div2.style.top = "0px";
    div2.style.width = "50px";
    div2.style.height = "50px";
    div.appendChild(div2);
    var closeImg = document.getElementById("closeImg");
    closeImg.onclick = removeIfram;

    // onloadFunction();
}
//防沉迷
function IdCardFunction() {
    window.open('http://fcm.duowan.com/user/index.do');
}
//下载YY游戏大厅
function downYYGameHallFun() {
    window.open('http://wan.yy.com/yygame.html');
}
//开通YY会员
function openYYVip() {
    window.open('http://hd.vip.yy.com/hdpage/act/1708actvip/');
}
//开超玩会员
function openChaoWanVip() {
    window.open('http://gamevip.yy.com/user-center.html?rso=chaowan');
}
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
     s.addEventListener('error', function () {
        s.parentNode.removeChild(s);
        s.removeEventListener('load', arguments.callee, false);
        alert("主主程序文件加载失败,请检测网络刷新游戏！ \n "+src);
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
reporting(10000,1);
loginFunction();
// 执行-----------------------------