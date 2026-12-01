//资源版本

document.title = '复古冰雪';
function getQueryString(name) {
    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
    var r = window.location.search.substr(1).match(reg);
    if (r != null) return unescape(r[2]); return null;
    }
var user=getQueryString('user');
var pswd=getQueryString('pswd');
if(user==null || user==''){
	window.location.href='./login/';
}
if(pswd==null || pswd==''){
	window.location.href='./login/';
}

window['isDebug'] = false;

window['userInfo'] = {};

window['userInfo'] = { 'uid':user, 'password':pswd };

let host = "fugametest.bigrnet.com";

var webGameInfo = {

    resVersion: "sdfdsfdsf",

    thmVersion: "10",

    tableVersion: "config.xml?v=11"

}

var urlHead = 'http://';

if (location.protocol.indexOf("https:") != -1) {

    urlHead = 'https://';

}

 window['selectServer']=true;

window['fontFamily'] = "Arial";

window["loginType"] = 0;//登录类型0:测试；//1:正式

window["gameLogo"] = "LOGO3";

window["game"] = 'DDCQ';//游戏编号

window["pf"] = "test"; //平台名称

window["pfID"] = 10003; //平台Id 

window["publicRes"] =  "/";

window["serviceListdUrl"] = urlHead + "101.43.145.211/GetServerList.php";

window["setServiceListdUrl"] = urlHead + "101.43.145.211/GetServerList.php";

window["reportUrl"] = urlHead + host;//上报接口

// window["reportUrl"] = "http://fugametest.bigrnet.com";//上报接口

// window["errorReportUrl"] = urlHead + host + "/index/error";//错误上报接口

window['checkUrl'] = urlHead + host + "/login-check-yy.php";//验证URL

window['versionUrl'] = "https://fugametest.bigrnet.com/version/frontend"//请求客户端版本

window["gongGaoUrl"] = "http://bcxq.echeverra.cn/notice.txt";

window['versionId'] = "38";

window['payUrl'] = "";

window["isReport"] = 0;//是否上报后台

window["isReportPF"] = 0;//是否上报渠道

window["isDisablePay"] = 0;//是否关闭充值

window["loginView"] = "app.MainLoginView"

window["version1"] = "zjt1_png";

window["version2"] = "zjt2_png";

window["version3"] = "zjt3_png";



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



function onerrorFunction(error, uid) {

    // var xhr = new XMLHttpRequest();

    // xhr.open("POST", window['checkUrl'] + window.location.search, true);//提交get请求到服务器

    // xhr.setRequestHeader('Content-Type', 'application/json');

    // let params = "pfID=" + window["pfID"] + "&uid=" + uid + "&error=" + error;

    // xhr.open("GET", window['errorReportUrl'] + "?" + params, true);//提交get请求到服务器

    // xhr.send(null);

}



window.onerror = function (message, url, line) {

    let str = "Message : " + message + "\nURL : " + url + "\nLine Number : " + line;

    this.onerrorFunction(str, 0);

    alert(str);



}

//1.平台参数格式化

if (window["loginType"]) {

    switch (window["pfID"]) {

        case 10001:

            var urlData = window.location.search;

            if (urlData.indexOf("?") != -1) {

                urlData = urlData.substr(1);

                var strs = urlData.split("&");

                for (var i = 0; i < strs.length; i++) {

                    window['userInfo'][strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);

                }

            }

            window['userInfo']['uid'] = window['userInfo']['account'];

            let userInfo = window['userInfo'];

            window["game"] = window['userInfo']['game'];//游戏编号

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

            case 10001:

                var xhr = new XMLHttpRequest();

                xhr.onreadystatechange = function () {//服务器返回值的处理函数，此处使用匿名函数进行实现

                    if (xhr.readyState == 4 && xhr.status == 200) {//

                        // var obj = JSON.parse(xhr.responseText);

                        //验证成功

                        if (xhr.responseText == "success") {

                            reporting(10001, 1);

                            start();

                            //成功

                        } else {

                            reporting(10001, 0);

                        }

                    }

                };

                xhr.open("GET", window['checkUrl'] + window.location.search, true);//提交get请求到服务器

                xhr.send(null);

                break;

        }

    } else {

        reporting(10001, 1);

        start();

        // window['checkFunction']();//检测上报

        // window['checkSuccess']();

    }

}







//3.支付

function payFunction(param) {
	console.log(param);
	var q = 'productId=' + encodeURIComponent(param.productId || '')
		+ '&productName=' + encodeURIComponent(param.productName || '')
		+ '&amount=' + encodeURIComponent(param.amount || '')
		+ '&actorid=' + encodeURIComponent(param.gameExtra || '')
		+ '&serverId=' + encodeURIComponent(param.serverId || '');
	var xhr = new XMLHttpRequest();
	xhr.open('GET', './pay/index.php?' + q, true);
	xhr.onreadystatechange = function () {
		if (xhr.readyState === 4) {
			showPayTip(xhr.responseText || '充值失败');
		}
	};
	xhr.send();
}
function showPayTip(text) {
	var old = document.getElementById('payTip');
	if (old && old.parentNode) old.parentNode.removeChild(old);
	var tip = document.createElement('div');
	tip.id = 'payTip';
	tip.textContent = text;
	tip.style.cssText = 'position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:99999;padding:12px 28px;background:rgba(0,0,0,0.75);color:#28ee01;font-size:22px;border-radius:8px;pointer-events:none;';
	document.body.appendChild(tip);
	setTimeout(function () {
		if (tip.parentNode) tip.parentNode.removeChild(tip);
	}, 1600);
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

var loadTimes = 0;

var jsScr = "";

window['loadScript'] = loadScript;

var loadSingleScript = function (src, callback) {

    if (jsScr != src) {

        loadTimes = 0;

    }

    jsScr = src;

    var s = document.createElement('script');

    s.type = 'text/javascript';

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

        loadTimes++;

        if (loadTimes > 5) {

            alert("主主程序文件加载失败,请检测网络刷新游戏！ \n " + src);

        } else {

            setTimeout(function () {

                loadSingleScript(src, callback);

            }, 2000);

        }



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



