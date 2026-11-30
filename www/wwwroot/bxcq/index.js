document.title = '冰雪传奇';
function getQueryString(name) {
    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
    var r = window.location.search.substr(1).match(reg);
    if (r != null) return unescape(r[2]); return null;
    }
//移除一级加载
function removeLogDiv() {
        window.clearInterval(setIntervalId);
        var logDiv = document.getElementById("logDiv");
        var mainDiv = document.getElementById("mainDiv");
        if (logDiv && mainDiv) {
            mainDiv.removeChild(logDiv);
        }

    }
function payFunction(param){
	console.log(param);
	window.open('./pay/?productId='+param.productId+'&productName='+param.productName+'&amount='+param.amount+'&actorid='+param.gameExtra+'&serverId='+param.serverId,'_blank');
}
//创建播放加载动画
var bar1Width = 0;
var bar2Width = 0;
var setIntervalId = 0;
function updateBar() {
    var bar1 = document.getElementById("bar1");
    bar1Width += 30;
    if (bar1Width > 100) {
        bar1Width = 0;
    }
   // bar1.style.width = bar1Width + "px";
    var bar2 = document.getElementById("bar2");
    bar2Width += 3;
    if (bar2Width > 100) {
        return;
    }
   // bar2.style.width = bar2Width + "px";
}
function starBar() {
    setIntervalId = self.setInterval(updateBar, 100);
}
starBar();
var user=getQueryString('user');
var pswd=getQueryString('pswd');
if(user==null || user==''){
	window.location.href='./login/';
}
if(pswd==null || pswd==''){
	window.location.href='./login/';
}
window.gameIsWeb = true;
window.loginType = true;
window.userInfo={'uid':user, 'password':pswd};
window.gameLogo = "LOGO3";
window.game = "test";
window.pf = "interflowtest";
window.pfID = 10003;
window.serviceListdUrl = "http://101.43.145.211/GetServerList.php";
window.setServiceListdUrl = "http://101.43.145.211/GetServerList.php";
window["gongGaoUrl"] = "http://101.43.145.211/notice.txt";
window["isAutoShowGongGao"] = true;
window.isReport = false;
window.isReportPF = false;
window.isDisablePay = false;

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
var loadTimes = 0;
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
        loadTimes++;
        if (loadTimes > 5) {
            alert("主程序文件加载失败,请检测网络刷新游戏！ \n " + src);
        } else {
            setTimeout(function () {
                loadSingleScript(src, callback);
            }, 2000);
        }

    }, false);
    document.body.appendChild(s);
};

var xhr = new XMLHttpRequest();
xhr.open('GET', './manifest.json?v=' + Math.random(), true);
xhr.addEventListener("load", function () {
    var manifest = JSON.parse(xhr.response);
    var list = manifest.initial.concat(manifest.game);
    window['gameAppJS'] = manifest['gameAppJS'];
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