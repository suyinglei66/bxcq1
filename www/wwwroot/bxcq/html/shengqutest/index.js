//资源版本
document.title = '复古冰雪';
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
window["serverType"] = true;
window["loginType"] = 1;//登录类型0:测试；//1:正式
window["gameLogo"] = "LOGO3";
window["pf"] = "test"; //平台名称
window["pfID"] = 10002; //平台Id 
window["serviceListdUrl"] = urlHead + "devopssq.bigrnet.com/Service/GetServerList.php";
window["setServiceListdUrl"] = urlHead + "devopssq.bigrnet.com/Service/GetServerList.php";
window["reportUrl"] = urlHead + "fugamepush.bigrnet.com";//上报接口 
window["errorReportUrl"] = urlHead + "fugamepush.bigrnet.com/index/error";//错误上报接口
window['checkUrl'] = "https://fugamesqtest.bigrnet.com/login-shengqu.php";//验证URL
window['payUrl'] = "https://pay.sdo.com/item/GWPAY-1100012";
window['noticeUrl'] = urlHead + 'fugamesqtestht.bigrnet.com/shengqu/select/find-notice-api';
window['signUrl'] = urlHead + "fugamesqtest.bigrnet.com/shengqu/login-sign.php";//请求剩余时间的获取签名接口
window["isReport"] = 1;//是否上报后台
window["isReportPF"] = 0;//是否上报渠道
window["isDisablePay"] = 0;//是否关闭充值
window["version1"] = "zjt1_png";
window["version2"] = "zjt2_png";
window["version3"] = "zjt3_png";
window["game"] = 'DDCQ';
window["isredirect"] = false;//是否重定向
window["serverOpenDay"] = 60;
window["isMicro"] = 10002;
window['loginWay'] = 0;//登录方式    页游， 微端

//YY 平台
// window["loginType"] = 1;//登录类型0:测试；//1:正式
// window["gameLogo"] = "LOGO";
// window["game"] = 'DDCQ';//游戏编号
// window["pf"] = "dudu"; //平台名称
// window["pfID"] = 10001; //平台Id 
// window["serviceListdUrl"] = "http://fugametestht.bigrnet.com/api/GetServerList.php";
// window["setServiceListdUrl"] = "http://fugametestht.bigrnet.com/api/GetServerList.php";
// window['payUrl'] = "http://gameproxy.gpay.duowan.com/webgame/loadpay.do";
// window["isReport"] = 1;//是否上报后台
// window["isReportPF"] = 0;//是否上报渠道
// window["isDisablePay"] = 0;//是否关闭充值
// window["loginView"] = "app.MainLoginYYView";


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



window['userInfo'] = { uid: 123456 };
//1.平台验证
if (window["loginType"]) {
    switch (window["pfID"]) {
        case 10002:
            var urlData = window.location.search;
            var info = {};
            if (urlData.indexOf("?") != -1) {

                window['msgstr'] = urlData;
                console.log("aaa" + urlData);

                urlData = urlData.substr(1);
                var strs = urlData.split("&");
                for (var i = 0; i < strs.length; i++) {
                    info[strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
                if (info['loginWay']) {
                    window['loginWay'] = info['loginWay'];
                }
                if (info['AreaID']) {
                    window['areaid'] = info['AreaID'];
                    console.log("服务器ID+" + info['AreaID']);
                }
            }
            break;
        default:
        //测试
    }
}



//2.登录验证
function loginFunction() {
    if (window["loginType"]) {
        switch (window["pfID"]) {
            case 10002://盛趣游戏
                if (window['msgstr']) {
                    var xhr = new XMLHttpRequest();
                    xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                        if (xhr.readyState == 4 && xhr.status == 200) {//
                            var obj = JSON.parse(xhr.responseText);
                            //验证成功
                            if (obj) {
                                console.log(JSON.stringify(obj) + "111111");
                                console.log("请求刘明成功了！！");
                                window['userInfo']['uid'] = obj['PTAccount'];
                                window['userInfo']['server'] = window['areaid'];
                                // window.localStorage.setItem("uid", obj['PTAccount']);
                                // window.localStorage.setItem("server", window['areaid']);

                                //判断是否是未成年 
                                // let obj = `accounttype=1&appid=1100012&areaid=1&characterid=16797453&endpointip=16777343&
                                // endpointport=443&groupid=${window['userInfo']['server']}&merchant_name=1_1100012_7429&
                                // signature_method=MD5&timestamp=361341058&userid=${window['userInfo']['uid']}&signature=${sign}`
                                let time = Math.floor(new Date().getTime() / 1000);
                                let signInfo = `?accounttype=1&appid=1100012&areaid=1&characterid=0&endpointip=16777343&endpointport=443&groupid=${window['userInfo']['server']}&merchant_name=1_1100012_7429&signature_method=MD5&timestamp=${time}&userid=${window['userInfo']['uid']}`
                                var MinorTimeXhr = new XMLHttpRequest();
                                MinorTimeXhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                                    if (MinorTimeXhr.readyState == 4 && MinorTimeXhr.status == 200) {//
                                        var objSignInfo = JSON.parse(MinorTimeXhr.responseText);
                                        console.log("timeInfo....." + JSON.stringify(objSignInfo));
                                        // let queryonlinedInfo = `accounttype=1&appid=1100012&areaid=1&characterid=0&endpointip=16777343&endpointport=443&groupid=${window['userInfo']['server']}&merchant_name=1_1100012_7429&signature_method=MD5&timestamp=${time}&userid=${window['userInfo']['uid']}&signature=${MinorTimeXhr.responseText}`;

                                        // var userTimeXhr = new XMLHttpRequest();
                                        // userTimeXhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                                        //     if (userTimeXhr.readyState == 4 && userTimeXhr.status == 200) {//
                                        //         var userTimeInfo = JSON.parse(xhr.responseText);
                                        //         console.log("啊啊啊啊啊啊啊啊啊啊啊啊" + JSON.stringify(userTimeInfo));
                                        //     }
                                        // }
                                        // userTimeXhr.open("GET", "http://fcmds.sdo.com/queryonlineduration?" + queryonlinedInfo, true);//提交get请求到服务器
                                        // userTimeXhr.send(null);

                                    }
                                }
                                MinorTimeXhr.open("GET", window['signUrl'] + signInfo, true);//提交get请求到服务器
                                MinorTimeXhr.send(null);

                                reporting(10001, 1);
                                start();
                            }
                        }
                    };
                    xhr.open("GET", window['checkUrl'] + window['msgstr'], true);//提交get请求到服务器
                    xhr.send(null);
                }

                break;
            default:
                //测试,直接登录
                // window['reqEnterGameFunction'](window['userInfo']);
                window['checkFunction']();//检测上报
                window['checkSuccess']();
        }
    } else {
        window['checkFunction']();//检测上报
        window['checkSuccess']();
    }
}

//3.支付
function payFunction(orderInfo) {
    if (orderInfo) {
        switch (window["pfID"]) {
            case 10002:
                window.open(window['payUrl'] + "?areaid=" + orderInfo['serverId'])
                //支付验证，调起支付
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
    if (msg && msg) {
        if (msg['type'] == 12 || msg['type'] == 1000) { //等级上报
            //创建xhr对象 
            let reportingUrl = "http://stat.game.yy.com/data.do";
            reportingUrl += "?udbid=" + encodeURIComponent(1024009155 + "");
            reportingUrl += "&gam=" + encodeURIComponent(window["game"] + "");
            reportingUrl += "&act=" + encodeURIComponent("/game_profile");
            reportingUrl += "&pas=";
            reportingUrl += "&gse=" + encodeURIComponent("s1");
            reportingUrl += "&pro=" + encodeURIComponent("logingame");
            reportingUrl += "&ya_appid=" + encodeURIComponent("udblogin");
            let json_data = {
                game_event: msg['type'] == 12 ? "new_role" : "level_change",
                role_name: msg.data['roleName'],
                role_level: msg.data['level'] + "",
                fight_cap: "",
                sex: msg.data['sex'] > 0 ? "f" : "m",
                job: jobAry[msg.data['job']],
                partner: "",
                equip: msg.data['guildName']
            }
            json_data = JSON.stringify(json_data);
            reportingUrl += "&json_data=" + encodeURIComponent(json_data);
            // json_data = { "role_level": "11", "role_name": "s1.虞鹏天", "game_event": "level_change", "fight_cap": "1371", "job": "1" }

            var xhr = new XMLHttpRequest();
            xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现
                if (xhr.readyState == 4 && xhr.status == 200) {//
                    var obj = JSON.parse(xhr.responseText);

                }
            };
            xhr.open("GET", reportingUrl, true);//提交get请求到服务器
            xhr.send(null);
        }
    }
}

//跳转QQ加QQ群  
function addQQGrp() {
    window.open('https://qm.qq.com/cgi-bin/qm/qr?k=sTJfzAgPr6d0iVFtK6pTKIWoUyno4nb5&authKey=r1cg4GxT8RVe6vnx3CNmrDuoilnZvfDekL%2FnYjmQQ5%2FhqOcyfKwYJ4516YnQ4SkC&noverify=0&group_code=849469876');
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
    var div = document.createElement("div");
    div.id = "iframDiv";
    div.innerHTML = `公告`;
    div.style.position = "relative";
    div.style.top = "-70%";
    div.style.width = "426px";
    div.style.height = "301px";
    div.style.margin = "0 auto";
    div.style.textAlign = "center";
    div.style.fontSize = "20px";
    div.style.color = "#E5DDCF";
    div.style.backgroundImage = "url(resource/assets/bg/bg_tipstc2.png?v=1)";
    div.style.backgroundPosition = "center center";
    div.style.backgroundRepeat = "no-repeat";
    div.style.paddingTop = "30px";
    div.style.paddingLeft = "0px";
    document.body.appendChild(div);

    var text = document.createElement("td");
    text.style.color = "#FF0000";
    text.textContent = "我跟想你赶快给那个了那个那个灵感你";
    text.width = "370px";
    text.height = "170px";
    text.style.verticalAlign = "middle";
    text.style.paddingLeft = "28px";
    text.style.textAlign = "center";
    text.style.fontSize = "20px";
    div.appendChild(text);

    //创建关闭按钮
    let div2 = document.createElement("div");
    div2.id = "btnDiv";
    div2.innerHTML = '<img id="closeImg" src="resource/assets/common/btn_guanbi3.png?v=1" height="60" width="60" />'
    // div2.style = 'position: absolute;right:0px;top:0px;width:50px;height:50px';
    div2.style.position = "absolute";
    div2.style.right = "-40px";
    div2.style.top = "8px";
    div2.style.width = "60px";
    div2.style.height = "60px";
    div.appendChild(div2);
    var closeImg = document.getElementById("closeImg");
    closeImg.onclick = removeIfram;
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

function removeLoginIfram() {
    var div = document.getElementById("iframeLogin");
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
reporting(10000, 1);
loginFunction();