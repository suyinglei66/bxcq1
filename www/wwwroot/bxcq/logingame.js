var __reflect = this && this.__reflect || function(e, t, i) {
		e.__class__ = t, i ? i.push(t) : i = [t], e.__types__ = e.__types__ ? i.concat(e.__types__) : i
	},
	__extends = this && this.__extends || function(e, t) {
		function i() {
			this.constructor = e
		}
		for (var r in t) t.hasOwnProperty(r) && (e[r] = t[r]);
		i.prototype = t.prototype, e.prototype = new i
	},
	__awaiter = this && this.__awaiter || function(e, t, i, r) {
		return new(i || (i = Promise))(function(s, n) {
			function o(e) {
				try {
					a(r.next(e))
				} catch (t) {
					n(t)
				}
			}

			function h(e) {
				try {
					a(r["throw"](e))
				} catch (t) {
					n(t)
				}
			}

			function a(e) {
				e.done ? s(e.value) : new i(function(t) {
					t(e.value)
				}).then(o, h)
			}
			a((r = r.apply(e, t || [])).next())
		})
	},
	__generator = this && this.__generator || function(e, t) {
		function i(e) {
			return function(t) {
				return r([e, t])
			}
		}

		function r(i) {
			if (s) throw new TypeError("Generator is already executing.");
			for (; a;) try {
				if (s = 1, n && (o = n[2 & i[0] ? "return" : i[0] ? "throw" : "next"]) && !(o = o.call(n, i[1])).done) return o;
				switch (n = 0, o && (i = [0, o.value]), i[0]) {
					case 0:
					case 1:
						o = i;
						break;
					case 4:
						return a.label++, {
							value: i[1],
							done: !1
						};
					case 5:
						a.label++, n = i[1], i = [0];
						continue;
					case 7:
						i = a.ops.pop(), a.trys.pop();
						continue;
					default:
						if (o = a.trys, !(o = o.length > 0 && o[o.length - 1]) && (6 === i[0] || 2 === i[0])) {
							a = 0;
							continue
						}
						if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
							a.label = i[1];
							break
						}
						if (6 === i[0] && a.label < o[1]) {
							a.label = o[1], o = i;
							break
						}
						if (o && a.label < o[2]) {
							a.label = o[2], a.ops.push(i);
							break
						}
						o[2] && a.ops.pop(), a.trys.pop();
						continue
				}
				i = t.call(e, a)
			} catch (r) {
				i = [6, r], n = 0
			} finally {
				s = o = 0
			}
			if (5 & i[0]) throw i[1];
			return {
				value: i[0] ? i[1] : void 0,
				done: !0
			}
		}
		var s, n, o, h, a = {
			label: 0,
			sent: function() {
				if (1 & o[0]) throw o[1];
				return o[1]
			},
			trys: [],
			ops: []
		};
		return h = {
			next: i(0),
			"throw": i(1),
			"return": i(2)
		}, "function" == typeof Symbol && (h[Symbol.iterator] = function() {
			return this
		}), h
	},
	app;
! function(e) {
	var t = function(t) {
		function i() {
			var e = t.call(this) || this;
			return e.leftStrArr = [], e.serverArr = [], e.getType = 0, e.selectIdx = 0, e.isCheck = !1, e.httpNum = 0, window.showLoadProgress = e.showLoadProgress.bind(e), window.checkSuccess = e.checkSuccessFunctioin.bind(e), window.showTipsStr = e.showTips.bind(e), e.open(), e
		}
		return __extends(i, t), i.prototype.open = function() {
			for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
			this.addEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.stageGroup = new eui.Group, this.stageGroup.width = 1344, this.stageGroup.height = 840, this.stageGroup.verticalCenter = 0, this.stageGroup.horizontalCenter = 0, this.addChildAt(this.stageGroup, 99), this.tipsLab = new eui.Label, this.tipsLab.size = 23, this.tipsLab.textColor = 16777215, this.tipsLab.touchEnabled = !1, this.tipsLab.stroke = 1, this.tipsLab.strokeColor = 0, this.createBg(), this.createTestInput()
		}, i.prototype.showTips = function(e) {
			var t = this;
			this.tipsLab.text = e, this.tipsLab.verticalCenter = -200, this.tipsLab.horizontalCenter = 0, this.tipsLab.alpha = 1, this.stageGroup.addChild(this.tipsLab), egret.Tween.removeTweens(this.tipsLab);
			var i = egret.Tween.get(this.tipsLab);
			i.to({
				verticalCenter: -200
			}, 500).to({
				alpha: 0,
				verticalCenter: -400
			}, 1e3).call(function() {
				t.tipsLab.parent && t.tipsLab.parent.removeChild(t.tipsLab)
			})
		}, i.prototype.playBgSound = function() {
			this.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.playEffect("xuanze_mp3")
		}, i.prototype.createTestInput = function() {
			if (0 == window.loginType) {
				this.editableText = new eui.EditableText, this.editableText.width = 205, this.editableText.height = 35, this.editableText.text = "", this.editableText.textAlign = "center", this.editableText.horizontalCenter = 1.5, this.editableText.bottom = 390, this.editableText.maxChars = 1e3, this.editableText.verticalAlign = "center", this.editableText.border = !0, this.editableText.prompt = "请输入账号！", this.editableText.promptColor = 16777215, this.editableText.restrict = "0-9a-zA-Z";
				var e = egret.localStorage.getItem("userName");
				null != e && "" != e && (this.editableText.text = e), this.stageGroup.addChild(this.editableText)
			}
			window.loginFunction()
		}, i.prototype.checkSuccessFunctioin = function() {
			this.isCheck = !0, this.onLabelClick(1)
		}, i.prototype.createBg = function() {
			this.leftBg = new eui.Image("loding_png"), this.stageGroup.addChild(this.leftBg), this.leftBg.verticalCenter = 0, this.leftBg.horizontalCenter = 0, this.imgLogo = new eui.Image(window.gameLogo + "_png"), this.stageGroup.addChild(this.imgLogo), this.imgLogo.horizontalCenter = -10, this.imgLogo.verticalCenter = -124, this.imgLogo.scaleX = .7, this.imgLogo.scaleY = .7, this.startBtn = new eui.Image("login_jinru"), this.stageGroup.addChild(this.startBtn), this.startBtn.horizontalCenter = 0, this.startBtn.verticalCenter = 242, this.startBtn.scaleX = .7, this.startBtn.scaleY = .7, this.startBtn.touchEnabled = !0, this.startBtn.addEventListener(egret.TouchEvent.TOUCH_TAP, this.onButtonClick, this), this.serverGroup = new eui.Group, this.serverGroup.width = 229, this.serverGroup.height = 62, this.stageGroup.addChild(this.serverGroup), this.serverGroup.horizontalCenter = -91.5, this.serverGroup.bottom = 257;
			var e = new eui.Image("login_bt_2");
			e.scaleX = .7, e.scaleY = .7, this.serverGroup.addChild(e), this.curServerName = new eui.Label, this.curServerName.horizontalCenter = 18, this.curServerName.verticalCenter = -1.5, this.curServerName.size = 23, this.curServerName.stroke = 1, this.curServerName.strokeColor = 0, this.serverGroup.addChild(this.curServerName), this.cueServerState = new eui.Image, this.cueServerState.horizontalCenter = -80, this.cueServerState.verticalCenter = 0, this.serverGroup.addChild(this.cueServerState), this.serverSelectGrp = new eui.Group, this.serverSelectGrp.width = 156, this.serverSelectGrp.height = 60, this.serverSelectGrp.horizontalCenter = 101, this.serverSelectGrp.bottom = 257, this.stageGroup.addChild(this.serverSelectGrp);
			var t = new eui.Image("login_bt_1");
			t.scaleX = .7, t.scaleY = .7, t.addEventListener(egret.TouchEvent.TOUCH_TAP, this.onLabelClick, this), this.serverSelectGrp.addChild(t);
			var i = new eui.Label;
			i.horizontalCenter = 1, i.verticalCenter = -3, i.size = 23, i.stroke = 1, i.touchEnabled = !1, i.strokeColor = 0, i.text = "区服选择", this.serverSelectGrp.addChild(i), this.loadingGroup = new eui.Group, this.loadingGroup.width = 894, this.loadingGroup.height = 56, this.loadingGroup.bottom = 52, this.loadingGroup.horizontalCenter = 0, this.stageGroup.addChild(this.loadingGroup);
			var r = new eui.Image("login_jdt_t");
			r.scaleX = .7, r.scaleY = .7, r.bottom = 6, r.horizontalCenter = 0, this.loadingGroup.addChild(r), this.rect = new eui.Rect(879, 14, 1312e3), this.rect.y = 36.5, this.rect.right = 8, this.loadingGroup.addChild(this.rect);
			var s = new eui.Image("login_jdt_k");
			s.scaleX = .7, s.scaleY = .7, s.bottom = 0, s.horizontalCenter = 0, this.loadingGroup.addChild(s), this.lodingDesc = new eui.Label, this.lodingDesc.horizontalCenter = 0, this.lodingDesc.bottom = -35, this.loadingGroup.addChild(this.lodingDesc);
			var n = egret.localStorage.getItem("serverID");
			if (null == n || "" == n) {
				var o = new eui.Image("login_wenzi2");
				o.y = -30, o.horizontalCenter = 0, this.loadingGroup.addChild(o)
			}
			this.reloadImg = new eui.Image("login_wenzi1"), this.reloadImg.bottom = -33, this.reloadImg.horizontalCenter = 310, this.loadingGroup.addChild(this.reloadImg), this.reloadImg.addEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.loadingGroup.visible = !1, this.versionImg1 = new eui.Image(window.version1), this.versionImg1.horizontalCenter = 0, this.versionImg1.bottom = 25, this.stageGroup.addChild(this.versionImg1), this.versionImg2 = new eui.Image(window.version2), this.versionImg2.horizontalCenter = -145, this.versionImg2.bottom = 0, this.stageGroup.addChild(this.versionImg2), this.versionImg3 = new eui.Image(window.version3), this.versionImg3.horizontalCenter = 145, this.versionImg3.bottom = 0, this.stageGroup.addChild(this.versionImg3), this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !0, this.versionImg1.scaleX = this.versionImg2.scaleX = this.versionImg3.scaleX = .75, this.versionImg1.scaleY = this.versionImg2.scaleY = this.versionImg3.scaleY = .75
		}, i.prototype.reloadFunction = function() {
			location.reload()
		}, i.prototype.onButtonClick = function() {
			if (this.playEffect("anniu2_mp3"), this.isCheck) {
				if (null == this.selectSerInfo) return void this.showTips("请选择服务器！");
				if (0 == window.loginType && "" == this.editableText.text) return void this.showTips("请输入账号！");
				if (0 == this.startBtn.touchEnabled) return void this.showTips("非法登录！");
				window.onClickLogin(this.selectSerInfo)
			} else window.loginFunction()
		}, Object.defineProperty(i.prototype, "editableTextValue", {
			get: function() {
				return this.editableText.text
			},
			enumerable: !0,
			configurable: !0
		}), i.prototype.reqEnterGame = function() {
			this.hiddenView(), this.loadingGroup.visible = !0, this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !1
		}, i.prototype.showLoadProgress = function(e, t) {
			this.rect.width = (100 - Number(e)) / 100 * 879, this.lodingDesc.text = t + "..." + e + "%"
		}, i.prototype.remLogin = function() {
			this.reloadImg.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.stageGroup = null, this.leftBg = null, this.rightBg = null, this.imgLogo = null, this.editableText = null, this.startBtn = null, this.serverSelectGrp = null, this.serverGroup = null, this.curServerName = null, this.cueServerState = null, this.createServiceGroup = null, this.dataArray = null, this.leftList = null, this.rightList = null, this._currSound && this._currSoundChannel && (this._currSound = null, this._currSoundChannel.stop(), this._currSoundChannel = null), this._currEffSound && this._currEffSoundChannel && (this._currEffSound = null, this._currEffSoundChannel.stop(), this._currEffSoundChannel = null), window.showTipsStr = null
		}, i.prototype.compHttp = function(e) {}, i.prototype.errHttp = function(e) {
			this.showTips("服务器连接失败！")
		}, i.prototype.onLabelClick = function(e) {
			this.isCheck ? (this.httpReq && (this.httpReq.removeEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.removeEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this)), this.httpReq = new egret.HttpRequest, this.httpReq.addEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.addEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this), 0 == window.loginType ? this.httpReq.open(window.serviceListdUrl + "?account=" + this.editableText.text + "&pf=" + window.pf, egret.HttpMethod.GET) : this.httpReq.open(window.serviceListdUrl + "?account=" + window.userInfo.uid + "&pf=" + window.pf, egret.HttpMethod.GET), this.httpReq.send(), this.timer && (this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this)), this.timer = new egret.Timer(3e3, 1), this.timer.addEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum += 1, this.getType = 0, 1 == e && (this.getType = e)) : window.loginFunction()
		}, i.prototype.timerComFunc = function() {
			this.httpNum <= 3 ? this.onLabelClick(0) : this.showTips("请求服务器列表失败")
		}, i.prototype.getServiceComp = function(e) {
			this.parent.getServerResult && this.parent.getServerResult(1), this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum = 0, this.serverArr = [], this.leftStrArr = [];
			var t = e.target;
			if (null == t.response || 0 == t.response || "" == t.response) return void this.showTips("暂无服务器！");
			var i = JSON.parse(t.response),
				r = [],
				s = [],
				n = [],
				o = 0,
				h = [];
			i.serverlist && (o = i.serverlist.length);
			for (var a = 0; o > a; a++) {
				var l = i.serverlist[a];
				r.push(i.serverlist[a]), this.leftStrArr.push({
					text: l.name,
					isSelect: 0,
					index: a
				}), this.serverArr[a] || (this.serverArr[a] = []);
				for (var u = 0; u < l.serverlist.length; u++) h.push(l.serverlist[u]), this.serverArr[a].push(l.serverlist[u]), i.login && i.login.length > 0 && -1 != i.login.indexOf(l.serverlist[u].srvid + "") && (n[l.serverlist[u].srvid + ""] = l.serverlist[u])
			}
			if (i.login && i.login.length > 0)
				for (var a = 0; a < i.login.length; a++) n[i.login[a]] && s.push(n[i.login[a]]);
			if (s.length > 0) {
				var d = [];
				d[0] = [];
				for (var p = 0; p < s.length; p++) d[0].push(s[p]);
				this.leftStrArr.unshift({
					text: "最近登录",
					isSelect: 0,
					index: -1
				}), this.serverArr = d.concat(this.serverArr);
				for (var c = 0; c < this.leftStrArr.length; c++) this.leftStrArr[c].index = c
			}
			if (this.dataArray || (this.dataArray = new eui.ArrayCollection([])), 0 == this.getType) {
				if (this.createServerList(), !this.leftStrArr) return;
				this.leftStrArr[0].isSelect = 1, this.selectIdx = 1, this.onClickLeftList({
					item: this.leftStrArr[0]
				})
			} else {
				var g = null;
				if (10001 == window.pfID)
					for (var v = h.length - 1; v >= 0; v--)
						if (g = h[v], g.srvid == parseInt(window.userInfo.server + "")) return void this.onClickRightList({
							item: g
						});
				if (s.length > 0) this.onClickRightList({
					item: s[0]
				});
				else {
					for (var m = h.length - 1; m >= 0; m--)
						if (3 != h[m].type || 4 != h[m].type) {
							g = h[m];
							break
						}
					g && this.onClickRightList({
						item: g
					})
				}
			}
		}, i.prototype.getServiceErr = function() {
			this.parent.getServerResult && this.parent.getServerResult(0)
		}, i.prototype.createServerList = function() {
			if (this.playEffect("anniu2_mp3"), null == this.createServiceGroup) {
				this.createServiceGroup = new eui.Group, this.createServiceGroup.width = 819, this.createServiceGroup.height = 533, this.createServiceGroup.horizontalCenter = .5, this.createServiceGroup.verticalCenter = 32.5, this.stageGroup.addChild(this.createServiceGroup);
				var t = new eui.Image("login_bg3");
				this.createServiceGroup.addChild(t);
				var i = new eui.Image("login_xzqf");
				i.scaleX = .7, i.scaleY = .7, i.horizontalCenter = 0, i.top = 16, this.createServiceGroup.addChild(i);
				var r = new eui.Image("Login_guanbi");
				r.scaleX = 1.5, r.scaleY = 1.5, r.right = 23, r.top = 15, r.addEventListener(egret.TouchEvent.TOUCH_TAP, this.closeFuncton, this), this.createServiceGroup.addChild(r);
				var s = new eui.Scroller;
				s.width = 185, s.height = 391, s.x = 35, s.y = 68, s.scrollPolicyH = "off", this.createServiceGroup.addChild(s), this.leftList = new eui.List, this.leftList.itemRenderer = e.ListButton;
				var n = new eui.VerticalLayout;
				n.gap = -5, n.paddingLeft = 2, this.leftList.layout = n, s.viewport = this.leftList, this.leftList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickLeftList, this);
				var o = new eui.Scroller;
				o.width = 556, o.height = 391, o.x = 230, o.y = 68, this.createServiceGroup.addChild(o), this.rightList = new eui.List, this.rightList.itemRenderer = e.ServerItem;
				var h = new eui.TileLayout;
				h.requestedColumnCount = 3, h.horizontalGap = 8, h.paddingTop = 8, h.verticalGap = 0, h.paddingLeft = 8, this.rightList.layout = h, o.viewport = this.rightList, this.rightList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickRightList, this);
				var a = new eui.Image("login_dian_1");
				a.x = 155, a.y = 479, this.createServiceGroup.addChild(a);
				var l = new eui.Image("login_dian_3");
				l.x = 345, l.y = 479, this.createServiceGroup.addChild(l);
				var u = new eui.Image("login_dian_2");
				u.x = 543, u.y = 479, this.createServiceGroup.addChild(u);
				var d = new eui.Label;
				d.text = "顺 畅", d.x = 214, d.y = 479, d.textColor = 2424576, d.size = 23, this.createServiceGroup.addChild(d);
				var p = new eui.Label;
				p.text = "维 护", p.x = 404, p.y = 479, p.textColor = 12303291, p.size = 23, this.createServiceGroup.addChild(p);
				var c = new eui.Label;
				c.text = "爆 满", c.x = 602, c.y = 479, c.textColor = 16733184, c.size = 23, this.createServiceGroup.addChild(c)
			}
			this.createServiceGroup.visible = !0, this.leftList.dataProvider = this.dataArray
		}, i.prototype.onClickLeftList = function(e) {
			this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 0), this.selectIdx = +e.item.index, this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 1), this.dataArray.replaceAll(this.leftStrArr);
			var t = this.serverArr[this.selectIdx];
			this.rightList.dataProvider = new eui.ArrayCollection(t)
		}, i.prototype.onClickRightList = function(e) {
			e.type && "itemTap" == e.type && this.playEffect("anniu2_mp3"), this.closeFuncton(), this.selectSerInfo = e.item, this.selectSerInfo && (this.curServerName.text = this.selectSerInfo.serverName, this.cueServerState.source = 4 != this.selectSerInfo.type ? "login_dian_" + this.selectSerInfo.type : "login_dian_1", this.parent.selectInfo && this.parent.selectInfo(this.selectSerInfo))
		}, i.prototype.closeFuncton = function() {
			this.createServiceGroup && (this.createServiceGroup.visible = !1)
		}, i.prototype.playEffect = function(e) {
			var t = this.getSound(e);
			if (t) {
				var i = 1;
				"xuanze_mp3" == e ? (this._currSound = t, i = -1) : this._currEffSound = t;
				var r = t.play(0, i);
				"xuanze_mp3" == e ? this._currSoundChannel = r : this._currEffSoundChannel = r
			}
		}, i.prototype.getSound = function(e) {
			var t = RES.getRes(e);
			return t || RES.getResAsync(e, this.onResourceLoadComplete, this), t
		}, i.prototype.onResourceLoadComplete = function(e, t) {
			var i = RES.getRes(t);
			if (i) {
				var r = 1;
				"xuanze_mp3" == t ? (this._currSound = i, r = -1) : this._currEffSound = i;
				var s = i.play(0, r);
				"xuanze_mp3" == t ? this._currSoundChannel = s : this._currEffSoundChannel = s, s.volume = .5
			}
		}, i.prototype.hiddenView = function() {
			this.imgLogo.visible = !1, this.startBtn.visible = !1, this.serverGroup.visible = !1, this.serverSelectGrp.visible = !1, this.editableText && (this.editableText.visible = !1)
		}, i
	}(eui.Group);
	e.MainLoginView = t, __reflect(t.prototype, "app.MainLoginView")
}(app || (app = {}));
var AssetAdapter = function() {
	function e() {}
	return e.prototype.getAsset = function(e, t, i) {
		function r(r) {
			t.call(i, r, e)
		}
		if (RES.hasRes(e)) {
			var s = RES.getRes(e);
			s ? r(s) : RES.getResAsync(e, r, this)
		} else RES.getResByUrl(e, r, this, RES.ResourceItem.TYPE_IMAGE)
	}, e
}();
__reflect(AssetAdapter.prototype, "AssetAdapter", ["eui.IAssetAdapter"]);
var Main = function(e) {
	function t() {
		return null !== e && e.apply(this, arguments) || this
	}
	return __extends(t, e), t.prototype.createChildren = function() {
		e.prototype.createChildren.call(this), window.showGame = this.remLogin.bind(this), window.enterFunction = this.clickEnter.bind(this), window.onClickLogin = this.onClickLogin.bind(this), window.checkFunction = this.checkFunction.bind(this), egret.ImageLoader.crossOrigin = "anonymous", egret.registerImplementation("eui.IAssetAdapter", new AssetAdapter), egret.registerImplementation("eui.IThemeAdapter", new ThemeAdapter), ResDirEnum.RES_RESOURCE = ResDirEnum.RES_RESPUBLISH, document.getElementById("egret-fps-panel") && (document.getElementById("egret-fps-panel").style.visibility = "hidden"), gamelib.os.startUp(), gamelib.os.RM.resResource = ResDirEnum.RES_RESOURCE, gamelib.os.RM.resMovieClip = ResDirEnum.RES_DIR, this.runGame()["catch"](function(e) {
			console.log(e)
		})
	}, t.prototype.runGame = function() {
		return __awaiter(this, void 0, void 0, function() {
			return __generator(this, function(e) {
				switch (e.label) {
					case 0:
						return [4, RES.loadConfig(ResDirEnum.RES_RESOURCE + "default.res.json?v=" + (new Date).getTime(), ResDirEnum.RES_RESOURCE)];
					case 1:
						return e.sent(), [4, this.createView()];
					case 2:
						return e.sent(), [2]
				}
			})
		})
	}, t.prototype.createView = function() {
		return __awaiter(this, void 0, void 0, function() {
			var e;
			return __generator(this, function(t) {
				return e = egret.getDefinitionByName(window.loginView), e && (this.curLoginView = new e, this.curLoginView.verticalCenter = 0, this.curLoginView.horizontalCenter = 0, this.addChild(this.curLoginView), app.ReportDataMgr.ins().reporting(app.ReportDataEnum.LOGIN_VIEW, null, {
					uid: window.userInfo.uid
				}, !1)), [2]
			})
		})
	}, t.prototype.reqEnterGame = function(e) {
		var t = "";
		t = 0 == window.loginType ? this.curLoginView.editableTextValue : window.userInfo.uid + "", egret.localStorage.setItem("userName", t), e.user = t, app.ReportDataMgr.ins().reporting(app.ReportDataEnum.CLICK_LOGIN, null, {
			uid: t,
			serverId: e.srvid,
			serverName: e.serverName
		}, !1), e.originalSrvid = e.srvid, this.curLoginView.reqEnterGame(), window.showLoadProgress(30, "1.76版重装上阵");
		var i = new egret.HttpRequest;
		i.responseType = egret.HttpResponseType.TEXT, i.open(window.setServiceListdUrl + "?account=" + t + "&srvid=" + e.srvid, egret.HttpMethod.GET), i.send(), egret.localStorage.setItem("serverID", e.serverAlias), window.enterFunction(e)
	}, t.prototype.onClickLogin = function(e) {
		this.reqEnterGame(e)
	}, t.prototype.checkFunction = function() {
		app.ReportDataMgr.ins().reporting(app.ReportDataEnum.UserCheck, null, {
			uid: window.userInfo.uid
		})
	}, t.prototype.selectInfo = function(e) {
		app.ReportDataMgr.ins().reporting(app.ReportDataEnum.SELECT_SERVICE, null, {
			uid: window.userInfo.uid,
			serverId: e.srvid,
			serverName: e.serverName
		})
	}, t.prototype.getServerResult = function(e) {
		e ? app.ReportDataMgr.ins().reporting(app.ReportDataEnum.GET_SERVER_LIST_SUCCESS, null, {
			uid: window.userInfo.uid
		}) : app.ReportDataMgr.ins().reporting(app.ReportDataEnum.GET_SERVER_LIST_FAIL, null, {
			uid: window.userInfo.uid
		})
	}, t.prototype.clickEnter = function(e) {
		var t = this;
		window.showLoadProgress(31, "1.76版重装上阵"), window.loadScript(window.gameAppJS, function() {
			window.showLoadProgress(32, "1.76版重装上阵");
			var i = egret.getDefinitionByName("app.LocationProperty");
			i.Param = e, t.gameStartUp()
		})
	}, t.prototype.remLogin = function() {
		this.curLoginView && (this.curLoginView.remLogin(), this.removeChild(this.curLoginView), this.curLoginView = null), this.editionLabel && (this.editionLabel.parent && this.editionLabel.parent.removeChild(this.editionLabel), this.editionLabel = null)
	}, t.prototype.gameStartUp = function() {
		window.showLoadProgress(33, "1.76版重装上阵");
		var e = egret.getDefinitionByName("app.GameApp");
		e.ins().startUp(this)
	}, t
}(eui.UILayer);
__reflect(Main.prototype, "Main");
var app;
! function(e) {
	var t = function(t) {
		function i() {
			var e = t.call(this) || this;
			return e.leftStrArr = [], e.serverArr = [], e.getType = 0, e.selectIdx = 0, e.isCheck = !1, e.httpNum = 0, window.showLoadProgress = e.showLoadProgress.bind(e), window.checkSuccess = e.checkSuccessFunctioin.bind(e), window.showTipsStr = e.showTips.bind(e), e.open(), e
		}
		return __extends(i, t), i.prototype.open = function() {
			for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
			this.addEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.stageGroup = new eui.Group, this.stageGroup.width = 1344, this.stageGroup.height = 840, this.stageGroup.verticalCenter = 0, this.stageGroup.horizontalCenter = 0, this.addChildAt(this.stageGroup, 99), this.tipsLab = new eui.Label, this.tipsLab.size = 23, this.tipsLab.textColor = 16777215, this.tipsLab.touchEnabled = !1, this.tipsLab.stroke = 1, this.tipsLab.strokeColor = 0, this.createBg(), this.createTestInput()
		}, i.prototype.showTips = function(e) {
			var t = this;
			this.tipsLab.text = e, this.tipsLab.verticalCenter = -200, this.tipsLab.horizontalCenter = 0, this.tipsLab.alpha = 1, this.stageGroup.addChild(this.tipsLab), egret.Tween.removeTweens(this.tipsLab);
			var i = egret.Tween.get(this.tipsLab);
			i.to({
				verticalCenter: -200
			}, 500).to({
				alpha: 0,
				verticalCenter: -400
			}, 1e3).call(function() {
				t.tipsLab.parent && t.tipsLab.parent.removeChild(t.tipsLab)
			})
		}, i.prototype.playBgSound = function() {
			this.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.playEffect("xuanze_mp3")
		}, i.prototype.createTestInput = function() {
			window.loginFunction()
		}, i.prototype.checkSuccessFunctioin = function() {
			this.isCheck = !0, this.onLabelClick(1)
		}, i.prototype.createBg = function() {
			this.leftBg = new eui.Image("loding_png"), this.stageGroup.addChild(this.leftBg), this.leftBg.verticalCenter = 0, this.leftBg.horizontalCenter = 0, this.serverGroup = new eui.Group, this.serverGroup.width = 229, this.serverGroup.height = 62, this.stageGroup.addChild(this.serverGroup), this.serverGroup.horizontalCenter = -91.5, this.serverGroup.bottom = 257, this.serverSelectGrp = new eui.Group, this.serverSelectGrp.width = 156, this.serverSelectGrp.height = 60, this.serverSelectGrp.horizontalCenter = 101, this.serverSelectGrp.bottom = 257, this.stageGroup.addChild(this.serverSelectGrp), this.loadingGroup = new eui.Group, this.loadingGroup.width = 894, this.loadingGroup.height = 56, this.loadingGroup.bottom = 52, this.loadingGroup.horizontalCenter = 0, this.stageGroup.addChild(this.loadingGroup);
			var e = new eui.Image("login_jdt_t");
			e.scaleX = .7, e.scaleY = .7, e.bottom = 6, e.horizontalCenter = 0, this.loadingGroup.addChild(e), this.rect = new eui.Rect(879, 14, 1312e3), this.rect.y = 36.5, this.rect.right = 8, this.loadingGroup.addChild(this.rect);
			var t = new eui.Image("login_jdt_k");
			t.scaleX = .7, t.scaleY = .7, t.bottom = 0, t.horizontalCenter = 0, this.loadingGroup.addChild(t), this.lodingDesc = new eui.Label, this.lodingDesc.horizontalCenter = 0, this.lodingDesc.bottom = -35, this.loadingGroup.addChild(this.lodingDesc);
			var i = egret.localStorage.getItem("serverID");
			if (null == i || "" == i) {
				var r = new eui.Image("login_wenzi2");
				r.y = -30, r.horizontalCenter = 0, this.loadingGroup.addChild(r)
			}
			this.reloadImg = new eui.Image("login_wenzi1"), this.reloadImg.bottom = -33, this.reloadImg.horizontalCenter = 310, this.loadingGroup.addChild(this.reloadImg), this.reloadImg.addEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.loadingGroup.visible = !1, this.versionImg1 = new eui.Image(window.version1), this.versionImg1.horizontalCenter = 0, this.versionImg1.bottom = 25, this.stageGroup.addChild(this.versionImg1), this.versionImg2 = new eui.Image(window.version2), this.versionImg2.horizontalCenter = -145, this.versionImg2.bottom = 0, this.stageGroup.addChild(this.versionImg2), this.versionImg3 = new eui.Image(window.version3), this.versionImg3.horizontalCenter = 145, this.versionImg3.bottom = 0, this.stageGroup.addChild(this.versionImg3), this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !0, this.versionImg1.scaleX = this.versionImg2.scaleX = this.versionImg3.scaleX = .75, this.versionImg1.scaleY = this.versionImg2.scaleY = this.versionImg3.scaleY = .75
		}, i.prototype.reloadFunction = function() {
			location.reload()
		}, i.prototype.onButtonClick = function() {
			if (this.playEffect("anniu2_mp3"), this.isCheck) {
				if (null == this.selectSerInfo) return void this.showTips("请选择服务器！");
				window.onClickLogin(this.selectSerInfo)
			} else window.loginFunction()
		}, i.prototype.reqEnterGame = function() {
			this.hiddenView(), this.loadingGroup.visible = !0, this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !1
		}, i.prototype.showLoadProgress = function(e, t) {
			this.rect.width = (100 - Number(e)) / 100 * 879, this.lodingDesc.text = t + "..." + e + "%"
		}, i.prototype.remLogin = function() {
			this.reloadImg.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.stageGroup = null, this.leftBg = null, this.serverSelectGrp = null, this.serverGroup = null, this.createServiceGroup = null, this.dataArray = null, this.leftList = null, this.rightList = null, this._currSound && this._currSoundChannel && (this._currSound = null, this._currSoundChannel.stop(), this._currSoundChannel = null), this._currEffSound && this._currEffSoundChannel && (this._currEffSound = null, this._currEffSoundChannel.stop(), this._currEffSoundChannel = null), window.showLoadProgress = null, window.checkSuccess = null, window.showTipsStr = null
		}, i.prototype.errHttp = function(e) {
			this.showTips("服务器连接失败！")
		}, i.prototype.onLabelClick = function(e) {
			this.isCheck ? (this.httpReq && (this.httpReq.removeEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.removeEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this)), this.httpReq = new egret.HttpRequest, this.httpReq.addEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.addEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this), 0 == window.loginType || this.httpReq.open(window.serviceListdUrl + "?account=" + window.userInfo.uid + "&pf=" + window.pf, egret.HttpMethod.GET), this.httpReq.send(), this.timer && (this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this)), this.timer = new egret.Timer(3e3, 1), this.timer.addEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum += 1, this.getType = 0, 1 == e && (this.getType = e)) : window.loginFunction()
		}, i.prototype.timerComFunc = function() {
			this.httpNum <= 3 ? this.onLabelClick(0) : this.showTips("请求服务器列表失败")
		}, i.prototype.getServiceComp = function(e) {
			this.parent.getServerResult && this.parent.getServerResult(1), this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum = 0, this.serverArr = [], this.leftStrArr = [];
			var t = e.target;
			if (null == t.response || 0 == t.response || "" == t.response) return void this.showTips("暂无服务器！");
			var i = JSON.parse(t.response),
				r = [],
				s = [],
				n = [],
				o = 0,
				h = [];
			i.serverlist && (o = i.serverlist.length);
			for (var a = 0; o > a; a++) {
				var l = i.serverlist[a];
				r.push(i.serverlist[a]), this.leftStrArr.push({
					text: l.name,
					isSelect: 0,
					index: a
				}), this.serverArr[a] || (this.serverArr[a] = []);
				for (var u = 0; u < l.serverlist.length; u++) h.push(l.serverlist[u]), this.serverArr[a].push(l.serverlist[u]), i.login && i.login.length > 0 && -1 != i.login.indexOf(l.serverlist[u].srvid + "") && (n[l.serverlist[u].srvid + ""] = l.serverlist[u])
			}
			if (i.login && i.login.length > 0)
				for (var a = 0; a < i.login.length; a++) n[i.login[a]] && s.push(n[i.login[a]]);
			if (s.length > 0) {
				var d = [];
				d[0] = [];
				for (var p = 0; p < s.length; p++) d[0].push(s[p]);
				this.leftStrArr.unshift({
					text: "最近登录",
					isSelect: 0,
					index: -1
				}), this.serverArr = d.concat(this.serverArr);
				for (var c = 0; c < this.leftStrArr.length; c++) this.leftStrArr[c].index = c
			}
			this.dataArray || (this.dataArray = new eui.ArrayCollection([]));
			for (var g = null, v = h.length - 1; v >= 0; v--)
				if (g = h[v], g.serverAlias == window.userInfo.server) return this.onClickRightList({
					item: g
				}), void this.onButtonClick();
			this.showTips("区服信息错误！")
		}, i.prototype.getServiceErr = function() {
			this.parent.getServerResult && this.parent.getServerResult(0)
		}, i.prototype.createServerList = function() {
			if (this.playEffect("anniu2_mp3"), null == this.createServiceGroup) {
				this.createServiceGroup = new eui.Group, this.createServiceGroup.width = 819, this.createServiceGroup.height = 533, this.createServiceGroup.horizontalCenter = .5, this.createServiceGroup.verticalCenter = 32.5, this.stageGroup.addChild(this.createServiceGroup);
				var t = new eui.Image("login_bg3");
				this.createServiceGroup.addChild(t);
				var i = new eui.Image("login_xzqf");
				i.scaleX = .7, i.scaleY = .7, i.horizontalCenter = 0, i.top = 16, this.createServiceGroup.addChild(i);
				var r = new eui.Image("Login_guanbi");
				r.scaleX = 1.5, r.scaleY = 1.5, r.right = 23, r.top = 15, r.addEventListener(egret.TouchEvent.TOUCH_TAP, this.closeFuncton, this), this.createServiceGroup.addChild(r);
				var s = new eui.Scroller;
				s.width = 185, s.height = 391, s.x = 35, s.y = 68, s.scrollPolicyH = "off", this.createServiceGroup.addChild(s), this.leftList = new eui.List, this.leftList.itemRenderer = e.ListButton;
				var n = new eui.VerticalLayout;
				n.gap = -5, n.paddingLeft = 2, this.leftList.layout = n, s.viewport = this.leftList, this.leftList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickLeftList, this);
				var o = new eui.Scroller;
				o.width = 556, o.height = 391, o.x = 230, o.y = 68, this.createServiceGroup.addChild(o), this.rightList = new eui.List, this.rightList.itemRenderer = e.ServerItem;
				var h = new eui.TileLayout;
				h.requestedColumnCount = 3, h.horizontalGap = 8, h.paddingTop = 8, h.verticalGap = 0, h.paddingLeft = 8, this.rightList.layout = h, o.viewport = this.rightList, this.rightList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickRightList, this);
				var a = new eui.Image("login_dian_1");
				a.x = 155, a.y = 479, this.createServiceGroup.addChild(a);
				var l = new eui.Image("login_dian_3");
				l.x = 345, l.y = 479, this.createServiceGroup.addChild(l);
				var u = new eui.Image("login_dian_2");
				u.x = 543, u.y = 479, this.createServiceGroup.addChild(u);
				var d = new eui.Label;
				d.text = "顺 畅", d.x = 214, d.y = 479, d.textColor = 2424576, d.size = 23, this.createServiceGroup.addChild(d);
				var p = new eui.Label;
				p.text = "维 护", p.x = 404, p.y = 479, p.textColor = 12303291, p.size = 23, this.createServiceGroup.addChild(p);
				var c = new eui.Label;
				c.text = "爆 满", c.x = 602, c.y = 479, c.textColor = 16733184, c.size = 23, this.createServiceGroup.addChild(c)
			}
			this.createServiceGroup.visible = !0, this.leftList.dataProvider = this.dataArray
		}, i.prototype.onClickLeftList = function(e) {
			this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 0), this.selectIdx = +e.item.index, this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 1), this.dataArray.replaceAll(this.leftStrArr);
			var t = this.serverArr[this.selectIdx];
			this.rightList.dataProvider = new eui.ArrayCollection(t)
		}, i.prototype.onClickRightList = function(e) {
			e.type && "itemTap" == e.type && this.playEffect("anniu2_mp3"), this.closeFuncton(), this.selectSerInfo = e.item, this.selectSerInfo && this.parent.selectInfo && this.parent.selectInfo(this.selectSerInfo)
		}, i.prototype.closeFuncton = function() {
			this.createServiceGroup && (this.createServiceGroup.visible = !1)
		}, i.prototype.playEffect = function(e) {
			var t = this.getSound(e);
			if (t) {
				var i = 1;
				"xuanze_mp3" == e ? (this._currSound = t, i = -1) : this._currEffSound = t;
				var r = t.play(0, i);
				"xuanze_mp3" == e ? this._currSoundChannel = r : this._currEffSoundChannel = r
			}
		}, i.prototype.getSound = function(e) {
			var t = RES.getRes(e);
			return t || RES.getResAsync(e, this.onResourceLoadComplete, this), t
		}, i.prototype.onResourceLoadComplete = function(e, t) {
			var i = RES.getRes(t);
			if (i) {
				var r = 1;
				"xuanze_mp3" == t ? (this._currSound = i, r = -1) : this._currEffSound = i;
				var s = i.play(0, r);
				"xuanze_mp3" == t ? this._currSoundChannel = s : this._currEffSoundChannel = s, s.volume = .5
			}
		}, i.prototype.hiddenView = function() {
			this.serverGroup.visible = !1, this.serverSelectGrp.visible = !1
		}, i
	}(eui.Group);
	e.MainLogin4366View = t, __reflect(t.prototype, "app.MainLogin4366View")
}(app || (app = {}));
var app;
! function(e) {
	var t = function(t) {
		function i() {
			var e = t.call(this) || this;
			return e.leftStrArr = [], e.serverArr = [], e.getType = 0, e.selectIdx = 0, e.isCheck = !1, e.httpNum = 0, window.showLoadProgress = e.showLoadProgress.bind(e), window.checkSuccess = e.checkSuccessFunctioin.bind(e), window.showTipsStr = e.showTips.bind(e), e.open(), e
		}
		return __extends(i, t), i.prototype.open = function() {
			for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
			this.addEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.stageGroup = new eui.Group, this.stageGroup.width = 1344, this.stageGroup.height = 840, this.stageGroup.verticalCenter = 0, this.stageGroup.horizontalCenter = 0, this.addChildAt(this.stageGroup, 99), this.tipsLab = new eui.Label, this.tipsLab.size = 23, this.tipsLab.textColor = 16777215, this.tipsLab.touchEnabled = !1, this.tipsLab.stroke = 1, this.tipsLab.strokeColor = 0, this.createBg(), this.createTestInput()
		}, i.prototype.showTips = function(e) {
			var t = this;
			this.tipsLab.text = e, this.tipsLab.verticalCenter = -200, this.tipsLab.horizontalCenter = 0, this.tipsLab.alpha = 1, this.stageGroup.addChild(this.tipsLab), egret.Tween.removeTweens(this.tipsLab);
			var i = egret.Tween.get(this.tipsLab);
			i.to({
				verticalCenter: -200
			}, 500).to({
				alpha: 0,
				verticalCenter: -400
			}, 1e3).call(function() {
				t.tipsLab.parent && t.tipsLab.parent.removeChild(t.tipsLab)
			})
		}, i.prototype.playBgSound = function() {
			this.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.playEffect("xuanze_mp3")
		}, i.prototype.createTestInput = function() {
			window.loginFunction()
		}, i.prototype.checkSuccessFunctioin = function() {
			this.isCheck = !0, this.onLabelClick(1)
		}, i.prototype.createBg = function() {
			this.leftBg = new eui.Image("loding_png"), this.stageGroup.addChild(this.leftBg), this.leftBg.verticalCenter = 0, this.leftBg.horizontalCenter = 0, this.serverGroup = new eui.Group, this.serverGroup.width = 229, this.serverGroup.height = 62, this.stageGroup.addChild(this.serverGroup), this.serverGroup.horizontalCenter = -91.5, this.serverGroup.bottom = 257, this.serverSelectGrp = new eui.Group, this.serverSelectGrp.width = 156, this.serverSelectGrp.height = 60, this.serverSelectGrp.horizontalCenter = 101, this.serverSelectGrp.bottom = 257, this.stageGroup.addChild(this.serverSelectGrp), this.loadingGroup = new eui.Group, this.loadingGroup.width = 894, this.loadingGroup.height = 56, this.loadingGroup.bottom = 52, this.loadingGroup.horizontalCenter = 0, this.stageGroup.addChild(this.loadingGroup);
			var e = new eui.Image("login_jdt_t");
			e.scaleX = .7, e.scaleY = .7, e.bottom = 6, e.horizontalCenter = 0, this.loadingGroup.addChild(e), this.rect = new eui.Rect(879, 14, 1312e3), this.rect.y = 36.5, this.rect.right = 8, this.loadingGroup.addChild(this.rect);
			var t = new eui.Image("login_jdt_k");
			t.scaleX = .7, t.scaleY = .7, t.bottom = 0, t.horizontalCenter = 0, this.loadingGroup.addChild(t), this.lodingDesc = new eui.Label, this.lodingDesc.horizontalCenter = 0, this.lodingDesc.bottom = -35, this.loadingGroup.addChild(this.lodingDesc);
			var i = egret.localStorage.getItem("serverID");
			if (null == i || "" == i) {
				var r = new eui.Image("login_wenzi2");
				r.y = -30, r.horizontalCenter = 0, this.loadingGroup.addChild(r)
			}
			this.reloadImg = new eui.Image("login_wenzi1"), this.reloadImg.bottom = -33, this.reloadImg.horizontalCenter = 310, this.loadingGroup.addChild(this.reloadImg), this.reloadImg.addEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.loadingGroup.visible = !1, this.versionImg1 = new eui.Image(window.version1), this.versionImg1.horizontalCenter = 0, this.versionImg1.bottom = 25, this.stageGroup.addChild(this.versionImg1), this.versionImg2 = new eui.Image(window.version2), this.versionImg2.horizontalCenter = -145, this.versionImg2.bottom = 0, this.stageGroup.addChild(this.versionImg2), this.versionImg3 = new eui.Image(window.version3), this.versionImg3.horizontalCenter = 145, this.versionImg3.bottom = 0, this.stageGroup.addChild(this.versionImg3), this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !0, this.versionImg1.scaleX = this.versionImg2.scaleX = this.versionImg3.scaleX = .75, this.versionImg1.scaleY = this.versionImg2.scaleY = this.versionImg3.scaleY = .75
		}, i.prototype.reloadFunction = function() {
			location.reload()
		}, i.prototype.onButtonClick = function() {
			if (this.playEffect("anniu2_mp3"), this.isCheck) {
				if (null == this.selectSerInfo) return void this.showTips("请选择服务器！");
				window.onClickLogin(this.selectSerInfo)
			} else window.loginFunction()
		}, i.prototype.reqEnterGame = function() {
			this.hiddenView(), this.loadingGroup.visible = !0, this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !1
		}, i.prototype.showLoadProgress = function(e, t) {
			this.rect.width = (100 - Number(e)) / 100 * 879, this.lodingDesc.text = t + "..." + e + "%"
		}, i.prototype.remLogin = function() {
			this.reloadImg.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.stageGroup = null, this.leftBg = null, this.serverSelectGrp = null, this.serverGroup = null, this.createServiceGroup = null, this.dataArray = null, this.leftList = null, this.rightList = null, this._currSound && this._currSoundChannel && (this._currSound = null, this._currSoundChannel.stop(), this._currSoundChannel = null), this._currEffSound && this._currEffSoundChannel && (this._currEffSound = null, this._currEffSoundChannel.stop(), this._currEffSoundChannel = null), window.showLoadProgress = null, window.checkSuccess = null, window.showTipsStr = null
		}, i.prototype.errHttp = function(e) {
			this.showTips("服务器连接失败！")
		}, i.prototype.onLabelClick = function(e) {
			this.isCheck ? (this.httpReq && (this.httpReq.removeEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.removeEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this)), this.httpReq = new egret.HttpRequest, this.httpReq.addEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.addEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this), 0 == window.loginType || this.httpReq.open(window.serviceListdUrl + "?account=" + window.userInfo.uid + "&pf=" + window.pf, egret.HttpMethod.GET), this.httpReq.send(), this.timer && (this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this)), this.timer = new egret.Timer(3e3, 1), this.timer.addEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum += 1, this.getType = 0, 1 == e && (this.getType = e)) : window.loginFunction()
		}, i.prototype.timerComFunc = function() {
			this.httpNum <= 3 ? this.onLabelClick(0) : this.showTips("请求服务器列表失败")
		}, i.prototype.getServiceComp = function(e) {
			this.parent.getServerResult && this.parent.getServerResult(1), this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum = 0, this.serverArr = [], this.leftStrArr = [];
			var t = e.target;
			if (null == t.response || 0 == t.response || "" == t.response) return void this.showTips("暂无服务器！");
			var i = JSON.parse(t.response),
				r = [],
				s = [],
				n = [],
				o = 0,
				h = [];
			i.serverlist && (o = i.serverlist.length);
			for (var a = 0; o > a; a++) {
				var l = i.serverlist[a];
				r.push(i.serverlist[a]), this.leftStrArr.push({
					text: l.name,
					isSelect: 0,
					index: a
				}), this.serverArr[a] || (this.serverArr[a] = []);
				for (var u = 0; u < l.serverlist.length; u++) h.push(l.serverlist[u]), this.serverArr[a].push(l.serverlist[u]), i.login && i.login.length > 0 && -1 != i.login.indexOf(l.serverlist[u].srvid + "") && (n[l.serverlist[u].srvid + ""] = l.serverlist[u])
			}
			if (i.login && i.login.length > 0)
				for (var a = 0; a < i.login.length; a++) n[i.login[a]] && s.push(n[i.login[a]]);
			if (s.length > 0) {
				var d = [];
				d[0] = [];
				for (var p = 0; p < s.length; p++) d[0].push(s[p]);
				this.leftStrArr.unshift({
					text: "最近登录",
					isSelect: 0,
					index: -1
				}), this.serverArr = d.concat(this.serverArr);
				for (var c = 0; c < this.leftStrArr.length; c++) this.leftStrArr[c].index = c
			}
			this.dataArray || (this.dataArray = new eui.ArrayCollection([]));
			for (var g = null, v = h.length - 1; v >= 0; v--)
				if (g = h[v], g.serverAlias == window.userInfo.server) return this.onClickRightList({
					item: g
				}), void this.onButtonClick();
			this.showTips("区服信息错误！")
		}, i.prototype.getServiceErr = function() {
			this.parent.getServerResult && this.parent.getServerResult(0)
		}, i.prototype.createServerList = function() {
			if (this.playEffect("anniu2_mp3"), null == this.createServiceGroup) {
				this.createServiceGroup = new eui.Group, this.createServiceGroup.width = 819, this.createServiceGroup.height = 533, this.createServiceGroup.horizontalCenter = .5, this.createServiceGroup.verticalCenter = 32.5, this.stageGroup.addChild(this.createServiceGroup);
				var t = new eui.Image("login_bg3");
				this.createServiceGroup.addChild(t);
				var i = new eui.Image("login_xzqf");
				i.scaleX = .7, i.scaleY = .7, i.horizontalCenter = 0, i.top = 16, this.createServiceGroup.addChild(i);
				var r = new eui.Image("Login_guanbi");
				r.scaleX = 1.5, r.scaleY = 1.5, r.right = 23, r.top = 15, r.addEventListener(egret.TouchEvent.TOUCH_TAP, this.closeFuncton, this), this.createServiceGroup.addChild(r);
				var s = new eui.Scroller;
				s.width = 185, s.height = 391, s.x = 35, s.y = 68, s.scrollPolicyH = "off", this.createServiceGroup.addChild(s), this.leftList = new eui.List, this.leftList.itemRenderer = e.ListButton;
				var n = new eui.VerticalLayout;
				n.gap = -5, n.paddingLeft = 2, this.leftList.layout = n, s.viewport = this.leftList, this.leftList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickLeftList, this);
				var o = new eui.Scroller;
				o.width = 556, o.height = 391, o.x = 230, o.y = 68, this.createServiceGroup.addChild(o), this.rightList = new eui.List, this.rightList.itemRenderer = e.ServerItem;
				var h = new eui.TileLayout;
				h.requestedColumnCount = 3, h.horizontalGap = 8, h.paddingTop = 8, h.verticalGap = 0, h.paddingLeft = 8, this.rightList.layout = h, o.viewport = this.rightList, this.rightList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickRightList, this);
				var a = new eui.Image("login_dian_1");
				a.x = 155, a.y = 479, this.createServiceGroup.addChild(a);
				var l = new eui.Image("login_dian_3");
				l.x = 345, l.y = 479, this.createServiceGroup.addChild(l);
				var u = new eui.Image("login_dian_2");
				u.x = 543, u.y = 479, this.createServiceGroup.addChild(u);
				var d = new eui.Label;
				d.text = "顺 畅", d.x = 214, d.y = 479, d.textColor = 2424576, d.size = 23, this.createServiceGroup.addChild(d);
				var p = new eui.Label;
				p.text = "维 护", p.x = 404, p.y = 479, p.textColor = 12303291, p.size = 23, this.createServiceGroup.addChild(p);
				var c = new eui.Label;
				c.text = "爆 满", c.x = 602, c.y = 479, c.textColor = 16733184, c.size = 23, this.createServiceGroup.addChild(c)
			}
			this.createServiceGroup.visible = !0, this.leftList.dataProvider = this.dataArray
		}, i.prototype.onClickLeftList = function(e) {
			this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 0), this.selectIdx = +e.item.index, this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 1), this.dataArray.replaceAll(this.leftStrArr);
			var t = this.serverArr[this.selectIdx];
			this.rightList.dataProvider = new eui.ArrayCollection(t)
		}, i.prototype.onClickRightList = function(e) {
			e.type && "itemTap" == e.type && this.playEffect("anniu2_mp3"), this.closeFuncton(), this.selectSerInfo = e.item, this.selectSerInfo && this.parent.selectInfo && this.parent.selectInfo(this.selectSerInfo)
		}, i.prototype.closeFuncton = function() {
			this.createServiceGroup && (this.createServiceGroup.visible = !1)
		}, i.prototype.playEffect = function(e) {
			var t = this.getSound(e);
			if (t) {
				var i = 1;
				"xuanze_mp3" == e ? (this._currSound = t, i = -1) : this._currEffSound = t;
				var r = t.play(0, i);
				"xuanze_mp3" == e ? this._currSoundChannel = r : this._currEffSoundChannel = r
			}
		}, i.prototype.getSound = function(e) {
			var t = RES.getRes(e);
			return t || RES.getResAsync(e, this.onResourceLoadComplete, this), t
		}, i.prototype.onResourceLoadComplete = function(e, t) {
			var i = RES.getRes(t);
			if (i) {
				var r = 1;
				"xuanze_mp3" == t ? (this._currSound = i, r = -1) : this._currEffSound = i;
				var s = i.play(0, r);
				"xuanze_mp3" == t ? this._currSoundChannel = s : this._currEffSoundChannel = s, s.volume = .5
			}
		}, i.prototype.hiddenView = function() {
			this.serverGroup.visible = !1, this.serverSelectGrp.visible = !1
		}, i
	}(eui.Group);
	e.MainLoginHongHuView = t, __reflect(t.prototype, "app.MainLoginHongHuView")
}(app || (app = {}));
var app;
! function(e) {
	var t = function(t) {
		function i() {
			var e = t.call(this) || this;
			return e.leftStrArr = [], e.serverArr = [], e.getType = 0, e.selectIdx = 0, e.isCheck = !1, e.httpNum = 0, window.showLoadProgress = e.showLoadProgress.bind(e), window.checkSuccess = e.checkSuccessFunctioin.bind(e), window.showTipsStr = e.showTips.bind(e), e.open(), e
		}
		return __extends(i, t), i.prototype.open = function() {
			for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
			this.addEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.stageGroup = new eui.Group, this.stageGroup.width = 1344, this.stageGroup.height = 840, this.stageGroup.verticalCenter = 0, this.stageGroup.horizontalCenter = 0, this.addChildAt(this.stageGroup, 99), this.tipsLab = new eui.Label, this.tipsLab.size = 23, this.tipsLab.textColor = 16777215, this.tipsLab.touchEnabled = !1, this.tipsLab.stroke = 1, this.tipsLab.strokeColor = 0, this.createBg(), this.createTestInput()
		}, i.prototype.showTips = function(e) {
			var t = this;
			this.tipsLab.text = e, this.tipsLab.verticalCenter = -200, this.tipsLab.horizontalCenter = 0, this.tipsLab.alpha = 1, this.stageGroup.addChild(this.tipsLab), egret.Tween.removeTweens(this.tipsLab);
			var i = egret.Tween.get(this.tipsLab);
			i.to({
				verticalCenter: -200
			}, 500).to({
				alpha: 0,
				verticalCenter: -400
			}, 1e3).call(function() {
				t.tipsLab.parent && t.tipsLab.parent.removeChild(t.tipsLab)
			})
		}, i.prototype.playBgSound = function() {
			this.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.playEffect("xuanze_mp3")
		}, i.prototype.createTestInput = function() {
			window.loginFunction()
		}, i.prototype.checkSuccessFunctioin = function() {
			this.isCheck = !0, this.onLabelClick(1)
		}, i.prototype.createBg = function() {
			this.leftBg = new eui.Image("loding_png"), this.stageGroup.addChild(this.leftBg), this.leftBg.verticalCenter = 0, this.leftBg.horizontalCenter = 0, this.serverGroup = new eui.Group, this.serverGroup.width = 229, this.serverGroup.height = 62, this.stageGroup.addChild(this.serverGroup), this.serverGroup.horizontalCenter = -91.5, this.serverGroup.bottom = 257, this.serverSelectGrp = new eui.Group, this.serverSelectGrp.width = 156, this.serverSelectGrp.height = 60, this.serverSelectGrp.horizontalCenter = 101, this.serverSelectGrp.bottom = 257, this.stageGroup.addChild(this.serverSelectGrp), this.loadingGroup = new eui.Group, this.loadingGroup.width = 894, this.loadingGroup.height = 56, this.loadingGroup.bottom = 52, this.loadingGroup.horizontalCenter = 0, this.stageGroup.addChild(this.loadingGroup);
			var e = new eui.Image("login_jdt_t");
			e.scaleX = .7, e.scaleY = .7, e.bottom = 6, e.horizontalCenter = 0, this.loadingGroup.addChild(e), this.rect = new eui.Rect(879, 14, 1312e3), this.rect.y = 36.5, this.rect.right = 8, this.loadingGroup.addChild(this.rect);
			var t = new eui.Image("login_jdt_k");
			t.scaleX = .7, t.scaleY = .7, t.bottom = 0, t.horizontalCenter = 0, this.loadingGroup.addChild(t), this.lodingDesc = new eui.Label, this.lodingDesc.horizontalCenter = 0, this.lodingDesc.bottom = -35, this.loadingGroup.addChild(this.lodingDesc);
			var i = egret.localStorage.getItem("serverID");
			if (null == i || "" == i) {
				var r = new eui.Image("login_wenzi2");
				r.y = -30, r.horizontalCenter = 0, this.loadingGroup.addChild(r)
			}
			this.reloadImg = new eui.Image("login_wenzi1"), this.reloadImg.bottom = -33, this.reloadImg.horizontalCenter = 310, this.loadingGroup.addChild(this.reloadImg), this.reloadImg.addEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.loadingGroup.visible = !1, this.versionImg1 = new eui.Image(window.version1), this.versionImg1.horizontalCenter = 0, this.versionImg1.bottom = 25, this.stageGroup.addChild(this.versionImg1), this.versionImg2 = new eui.Image(window.version2), this.versionImg2.horizontalCenter = -145, this.versionImg2.bottom = 0, this.stageGroup.addChild(this.versionImg2), this.versionImg3 = new eui.Image(window.version3), this.versionImg3.horizontalCenter = 145, this.versionImg3.bottom = 0, this.stageGroup.addChild(this.versionImg3), this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !0, this.versionImg1.scaleX = this.versionImg2.scaleX = this.versionImg3.scaleX = .75, this.versionImg1.scaleY = this.versionImg2.scaleY = this.versionImg3.scaleY = .75
		}, i.prototype.reloadFunction = function() {
			location.reload()
		}, i.prototype.onButtonClick = function() {
			if (this.playEffect("anniu2_mp3"), this.isCheck) {
				if (null == this.selectSerInfo) return void this.showTips("请选择服务器！");
				window.onClickLogin(this.selectSerInfo)
			} else window.loginFunction()
		}, i.prototype.reqEnterGame = function() {
			this.hiddenView(), this.loadingGroup.visible = !0, this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !1
		}, i.prototype.showLoadProgress = function(e, t) {
			this.rect.width = (100 - Number(e)) / 100 * 879, this.lodingDesc.text = t + "..." + e + "%"
		}, i.prototype.remLogin = function() {
			this.reloadImg.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.stageGroup = null, this.leftBg = null, this.serverSelectGrp = null, this.serverGroup = null, this.createServiceGroup = null, this.dataArray = null, this.leftList = null, this.rightList = null, this._currSound && this._currSoundChannel && (this._currSound = null, this._currSoundChannel.stop(), this._currSoundChannel = null), this._currEffSound && this._currEffSoundChannel && (this._currEffSound = null, this._currEffSoundChannel.stop(), this._currEffSoundChannel = null), window.showLoadProgress = null, window.checkSuccess = null, window.showTipsStr = null
		}, i.prototype.errHttp = function(e) {
			this.showTips("服务器连接失败！")
		}, i.prototype.onLabelClick = function(e) {
			this.isCheck ? (this.httpReq && (this.httpReq.removeEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.removeEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this)), this.httpReq = new egret.HttpRequest, this.httpReq.addEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.addEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this), 0 == window.loginType || this.httpReq.open(window.serviceListdUrl + "?account=" + window.userInfo.uid + "&pf=" + window.pf, egret.HttpMethod.GET), this.httpReq.send(), this.timer && (this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this)), this.timer = new egret.Timer(3e3, 1), this.timer.addEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum += 1, this.getType = 0, 1 == e && (this.getType = e)) : window.loginFunction()
		}, i.prototype.timerComFunc = function() {
			this.httpNum <= 3 ? this.onLabelClick(0) : this.showTips("请求服务器列表失败")
		}, i.prototype.getServiceComp = function(e) {
			this.parent.getServerResult && this.parent.getServerResult(1), this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum = 0, this.serverArr = [], this.leftStrArr = [];
			var t = e.target;
			if (null == t.response || 0 == t.response || "" == t.response) return void this.showTips("暂无服务器！");
			var i = JSON.parse(t.response),
				r = [],
				s = [],
				n = [],
				o = 0,
				h = [];
			i.serverlist && (o = i.serverlist.length);
			for (var a = 0; o > a; a++) {
				var l = i.serverlist[a];
				r.push(i.serverlist[a]), this.leftStrArr.push({
					text: l.name,
					isSelect: 0,
					index: a
				}), this.serverArr[a] || (this.serverArr[a] = []);
				for (var u = 0; u < l.serverlist.length; u++) h.push(l.serverlist[u]), this.serverArr[a].push(l.serverlist[u]), i.login && i.login.length > 0 && -1 != i.login.indexOf(l.serverlist[u].srvid + "") && (n[l.serverlist[u].srvid + ""] = l.serverlist[u])
			}
			if (i.login && i.login.length > 0)
				for (var a = 0; a < i.login.length; a++) n[i.login[a]] && s.push(n[i.login[a]]);
			if (s.length > 0) {
				var d = [];
				d[0] = [];
				for (var p = 0; p < s.length; p++) d[0].push(s[p]);
				this.leftStrArr.unshift({
					text: "最近登录",
					isSelect: 0,
					index: -1
				}), this.serverArr = d.concat(this.serverArr);
				for (var c = 0; c < this.leftStrArr.length; c++) this.leftStrArr[c].index = c
			}
			this.dataArray || (this.dataArray = new eui.ArrayCollection([]));
			for (var g = null, v = h.length - 1; v >= 0; v--)
				if (g = h[v], +g.srvid == window.userInfo.serverid) return this.onClickRightList({
					item: g
				}), void this.onButtonClick();
			this.showTips("区服信息错误！")
		}, i.prototype.getServiceErr = function() {
			this.parent.getServerResult && this.parent.getServerResult(0)
		}, i.prototype.createServerList = function() {
			if (this.playEffect("anniu2_mp3"), null == this.createServiceGroup) {
				this.createServiceGroup = new eui.Group, this.createServiceGroup.width = 819, this.createServiceGroup.height = 533, this.createServiceGroup.horizontalCenter = .5, this.createServiceGroup.verticalCenter = 32.5, this.stageGroup.addChild(this.createServiceGroup);
				var t = new eui.Image("login_bg3");
				this.createServiceGroup.addChild(t);
				var i = new eui.Image("login_xzqf");
				i.scaleX = .7, i.scaleY = .7, i.horizontalCenter = 0, i.top = 16, this.createServiceGroup.addChild(i);
				var r = new eui.Image("Login_guanbi");
				r.scaleX = 1.5, r.scaleY = 1.5, r.right = 23, r.top = 15, r.addEventListener(egret.TouchEvent.TOUCH_TAP, this.closeFuncton, this), this.createServiceGroup.addChild(r);
				var s = new eui.Scroller;
				s.width = 185, s.height = 391, s.x = 35, s.y = 68, s.scrollPolicyH = "off", this.createServiceGroup.addChild(s), this.leftList = new eui.List, this.leftList.itemRenderer = e.ListButton;
				var n = new eui.VerticalLayout;
				n.gap = -5, n.paddingLeft = 2, this.leftList.layout = n, s.viewport = this.leftList, this.leftList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickLeftList, this);
				var o = new eui.Scroller;
				o.width = 556, o.height = 391, o.x = 230, o.y = 68, this.createServiceGroup.addChild(o), this.rightList = new eui.List, this.rightList.itemRenderer = e.ServerItem;
				var h = new eui.TileLayout;
				h.requestedColumnCount = 3, h.horizontalGap = 8, h.paddingTop = 8, h.verticalGap = 0, h.paddingLeft = 8, this.rightList.layout = h, o.viewport = this.rightList, this.rightList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickRightList, this);
				var a = new eui.Image("login_dian_1");
				a.x = 155, a.y = 479, this.createServiceGroup.addChild(a);
				var l = new eui.Image("login_dian_3");
				l.x = 345, l.y = 479, this.createServiceGroup.addChild(l);
				var u = new eui.Image("login_dian_2");
				u.x = 543, u.y = 479, this.createServiceGroup.addChild(u);
				var d = new eui.Label;
				d.text = "顺 畅", d.x = 214, d.y = 479, d.textColor = 2424576, d.size = 23, this.createServiceGroup.addChild(d);
				var p = new eui.Label;
				p.text = "维 护", p.x = 404, p.y = 479, p.textColor = 12303291, p.size = 23, this.createServiceGroup.addChild(p);
				var c = new eui.Label;
				c.text = "爆 满", c.x = 602, c.y = 479, c.textColor = 16733184, c.size = 23, this.createServiceGroup.addChild(c)
			}
			this.createServiceGroup.visible = !0, this.leftList.dataProvider = this.dataArray
		}, i.prototype.onClickLeftList = function(e) {
			this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 0), this.selectIdx = +e.item.index, this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 1), this.dataArray.replaceAll(this.leftStrArr);
			var t = this.serverArr[this.selectIdx];
			this.rightList.dataProvider = new eui.ArrayCollection(t)
		}, i.prototype.onClickRightList = function(e) {
			e.type && "itemTap" == e.type && this.playEffect("anniu2_mp3"), this.closeFuncton(), this.selectSerInfo = e.item, this.selectSerInfo && this.parent.selectInfo && this.parent.selectInfo(this.selectSerInfo)
		}, i.prototype.closeFuncton = function() {
			this.createServiceGroup && (this.createServiceGroup.visible = !1)
		}, i.prototype.playEffect = function(e) {
			var t = this.getSound(e);
			if (t) {
				var i = 1;
				"xuanze_mp3" == e ? (this._currSound = t, i = -1) : this._currEffSound = t;
				var r = t.play(0, i);
				"xuanze_mp3" == e ? this._currSoundChannel = r : this._currEffSoundChannel = r
			}
		}, i.prototype.getSound = function(e) {
			var t = RES.getRes(e);
			return t || RES.getResAsync(e, this.onResourceLoadComplete, this), t
		}, i.prototype.onResourceLoadComplete = function(e, t) {
			var i = RES.getRes(t);
			if (i) {
				var r = 1;
				"xuanze_mp3" == t ? (this._currSound = i, r = -1) : this._currEffSound = i;
				var s = i.play(0, r);
				"xuanze_mp3" == t ? this._currSoundChannel = s : this._currEffSoundChannel = s, s.volume = .5
			}
		}, i.prototype.hiddenView = function() {
			this.serverGroup.visible = !1, this.serverSelectGrp.visible = !1
		}, i
	}(eui.Group);
	e.MainLoginQQHallView = t, __reflect(t.prototype, "app.MainLoginQQHallView")
}(app || (app = {}));
var app;
! function(e) {
	var t = function(t) {
		function i() {
			var e = t.call(this) || this;
			return e.leftStrArr = [], e.serverArr = [], e.getType = 0, e.selectIdx = 0, e.isCheck = !1, e.httpNum = 0, window.showLoadProgress = e.showLoadProgress.bind(e), window.checkSuccess = e.checkSuccessFunctioin.bind(e), window.showTipsStr = e.showTips.bind(e), e.open(), e
		}
		return __extends(i, t), i.prototype.open = function() {
			for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
			this.addEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.stageGroup = new eui.Group, this.stageGroup.width = 1344, this.stageGroup.height = 840, this.stageGroup.verticalCenter = 0, this.stageGroup.horizontalCenter = 0, this.addChildAt(this.stageGroup, 99), this.tipsLab = new eui.Label, this.tipsLab.size = 23, this.tipsLab.textColor = 16777215, this.tipsLab.touchEnabled = !1, this.tipsLab.stroke = 1, this.tipsLab.strokeColor = 0, this.createBg(), this.createTestInput()
		}, i.prototype.showTips = function(e) {
			var t = this;
			this.tipsLab.text = e, this.tipsLab.verticalCenter = -200, this.tipsLab.horizontalCenter = 0, this.tipsLab.alpha = 1, this.stageGroup.addChild(this.tipsLab), egret.Tween.removeTweens(this.tipsLab);
			var i = egret.Tween.get(this.tipsLab);
			i.to({
				verticalCenter: -200
			}, 500).to({
				alpha: 0,
				verticalCenter: -400
			}, 1e3).call(function() {
				t.tipsLab.parent && t.tipsLab.parent.removeChild(t.tipsLab)
			})
		}, i.prototype.playBgSound = function() {
			this.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.playEffect("xuanze_mp3")
		}, i.prototype.createTestInput = function() {
			if (0 == window.loginType) {
				this.editableText = new eui.EditableText, this.editableText.width = 205, this.editableText.height = 35, this.editableText.text = "", this.editableText.textAlign = "center", this.editableText.horizontalCenter = 1.5, this.editableText.bottom = 390, this.editableText.maxChars = 1e3, this.editableText.verticalAlign = "center", this.editableText.border = !0, this.editableText.prompt = "请输入账号！", this.editableText.promptColor = 16777215, this.editableText.restrict = "0-9a-zA-Z";
				var e = egret.localStorage.getItem("userName");
				null != e && "" != e && (this.editableText.text = e), this.stageGroup.addChild(this.editableText)
			}
			window.loginFunction()
		}, i.prototype.checkSuccessFunctioin = function() {
			this.isCheck = !0, this.onLabelClick(1)
		}, i.prototype.createBg = function() {
			this.leftBg = new eui.Image("loding_png"), this.stageGroup.addChild(this.leftBg), this.leftBg.verticalCenter = 0, this.leftBg.horizontalCenter = 0, this.imgLogo = new eui.Image(window.gameLogo + "_png"), this.stageGroup.addChild(this.imgLogo), this.imgLogo.horizontalCenter = -10, this.imgLogo.verticalCenter = -124, this.imgLogo.scaleX = .7, this.imgLogo.scaleY = .7, this.startBtn = new eui.Image("login_jinru"), this.stageGroup.addChild(this.startBtn), this.startBtn.horizontalCenter = 0, this.startBtn.verticalCenter = 242, this.startBtn.scaleX = .7, this.startBtn.scaleY = .7, this.startBtn.addEventListener(egret.TouchEvent.TOUCH_TAP, this.onButtonClick, this), this.serverGroup = new eui.Group, this.serverGroup.width = 229, this.serverGroup.height = 62, this.stageGroup.addChild(this.serverGroup), this.serverGroup.horizontalCenter = -91.5, this.serverGroup.bottom = 257;
			var e = new eui.Image("login_bt_2");
			e.scaleX = .7, e.scaleY = .7, this.serverGroup.addChild(e), this.curServerName = new eui.Label, this.curServerName.horizontalCenter = 18, this.curServerName.verticalCenter = -1.5, this.curServerName.size = 23, this.curServerName.stroke = 1, this.curServerName.strokeColor = 0, this.serverGroup.addChild(this.curServerName), this.cueServerState = new eui.Image, this.cueServerState.horizontalCenter = -80, this.cueServerState.verticalCenter = 0, this.serverGroup.addChild(this.cueServerState), this.serverGroup.visible = !1, this.serverSelectGrp = new eui.Group, this.serverSelectGrp.width = 156, this.serverSelectGrp.height = 60, this.serverSelectGrp.horizontalCenter = 101, this.serverSelectGrp.bottom = 257, this.stageGroup.addChild(this.serverSelectGrp);
			var t = new eui.Image("login_bt_1");
			t.scaleX = .7, t.scaleY = .7, t.addEventListener(egret.TouchEvent.TOUCH_TAP, this.onLabelClick, this), this.serverSelectGrp.addChild(t);
			var i = new eui.Label;
			i.horizontalCenter = 1, i.verticalCenter = -3, i.size = 23, i.stroke = 1, i.touchEnabled = !1, i.strokeColor = 0, i.text = "区服选择", this.serverSelectGrp.addChild(i), this.serverSelectGrp.visible = !1, this.loadingGroup = new eui.Group, this.loadingGroup.width = 894, this.loadingGroup.height = 56, this.loadingGroup.bottom = 52, this.loadingGroup.horizontalCenter = 0, this.stageGroup.addChild(this.loadingGroup);
			var r = new eui.Image("login_jdt_t");
			r.scaleX = .7, r.scaleY = .7, r.bottom = 6, r.horizontalCenter = 0, this.loadingGroup.addChild(r), this.rect = new eui.Rect(879, 14, 1312e3), this.rect.y = 36.5, this.rect.right = 8, this.loadingGroup.addChild(this.rect);
			var s = new eui.Image("login_jdt_k");
			s.scaleX = .7, s.scaleY = .7, s.bottom = 0, s.horizontalCenter = 0, this.loadingGroup.addChild(s), this.lodingDesc = new eui.Label, this.lodingDesc.horizontalCenter = 0, this.lodingDesc.bottom = -35, this.loadingGroup.addChild(this.lodingDesc);
			var n = egret.localStorage.getItem("serverID");
			if (null == n || "" == n) {
				var o = new eui.Image("login_wenzi2");
				o.y = -30, o.horizontalCenter = 0, this.loadingGroup.addChild(o)
			}
			this.reloadImg = new eui.Image("login_wenzi1"), this.reloadImg.bottom = -33, this.reloadImg.horizontalCenter = 310, this.loadingGroup.addChild(this.reloadImg), this.reloadImg.addEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.loadingGroup.visible = !1, this.versionImg1 = new eui.Image(window.version1), this.versionImg1.horizontalCenter = 0, this.versionImg1.bottom = 25, this.stageGroup.addChild(this.versionImg1), this.versionImg2 = new eui.Image(window.version2), this.versionImg2.horizontalCenter = -145, this.versionImg2.bottom = 0, this.stageGroup.addChild(this.versionImg2), this.versionImg3 = new eui.Image(window.version3), this.versionImg3.horizontalCenter = 145, this.versionImg3.bottom = 0, this.stageGroup.addChild(this.versionImg3), this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !0, this.versionImg1.scaleX = this.versionImg2.scaleX = this.versionImg3.scaleX = .75, this.versionImg1.scaleY = this.versionImg2.scaleY = this.versionImg3.scaleY = .75
		}, i.prototype.reloadFunction = function() {
			location.reload()
		}, i.prototype.onButtonClick = function() {
			if (this.playEffect("anniu2_mp3"), this.isCheck) {
				if (null == this.selectSerInfo) return void this.showTips("请选择服务器！");
				if (0 == window.loginType && "" == this.editableText.text) return void this.showTips("请输入账号！");
				window.userInfo.server = this.selectSerInfo.serverAlias, window.onClickLogin(this.selectSerInfo)
			} else window.loginFunction()
		}, Object.defineProperty(i.prototype, "editableTextValue", {
			get: function() {
				return this.editableText.text
			},
			enumerable: !0,
			configurable: !0
		}), i.prototype.reqEnterGame = function() {
			this.hiddenView(), this.loadingGroup.visible = !0, this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !1
		}, i.prototype.showLoadProgress = function(e, t) {
			this.rect.width = (100 - Number(e)) / 100 * 879, this.lodingDesc.text = t + "..." + e + "%"
		}, i.prototype.remLogin = function() {
			this.reloadImg.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.stageGroup = null, this.leftBg = null, this.imgLogo = null, this.editableText = null, this.startBtn = null, this.serverSelectGrp = null, this.serverGroup = null, this.curServerName = null, this.cueServerState = null, this.createServiceGroup = null, this.dataArray = null, this.leftList = null, this.rightList = null, this._currSound && this._currSoundChannel && (this._currSound = null, this._currSoundChannel.stop(), this._currSoundChannel = null), this._currEffSound && this._currEffSoundChannel && (this._currEffSound = null, this._currEffSoundChannel.stop(), this._currEffSoundChannel = null), window.showLoadProgress = null, window.checkSuccess = null, window.showTipsStr = null
		}, i.prototype.compHttp = function(e) {}, i.prototype.errHttp = function(e) {
			this.showTips("服务器连接失败！")
		}, i.prototype.onLabelClick = function(e) {
			this.isCheck ? (this.httpReq && (this.httpReq.removeEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.removeEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this)), this.httpReq = new egret.HttpRequest, this.httpReq.addEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.addEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this), 0 == window.loginType ? this.httpReq.open(window.serviceListdUrl + "?account=" + this.editableText.text + "&pf=" + window.pf, egret.HttpMethod.GET) : this.httpReq.open(window.serviceListdUrl + "?account=" + window.userInfo.uid + "&pf=" + window.pf, egret.HttpMethod.GET), this.httpReq.send(), this.timer && (this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this)), this.timer = new egret.Timer(3e3, 1), this.timer.addEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum += 1, this.getType = 0, 1 == e && (this.getType = e)) : window.loginFunction()
		}, i.prototype.timerComFunc = function() {
			this.httpNum <= 3 ? this.onLabelClick(0) : this.showTips("请求服务器列表失败")
		}, i.prototype.getServiceComp = function(e) {
			this.serverGroup.visible = !1, this.serverSelectGrp.visible = !1, this.parent.getServerResult && this.parent.getServerResult(1), this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum = 0, this.serverArr = [], this.leftStrArr = [];
			var t = e.target;
			if (null == t.response || 0 == t.response || "" == t.response) return void this.showTips("暂无服务器！");
			var i = JSON.parse(t.response),
				r = [],
				s = [],
				n = [],
				o = 0,
				h = [];
			i.serverlist && (o = i.serverlist.length);
			for (var a = 0; o > a; a++) {
				var l = i.serverlist[a];
				r.push(i.serverlist[a]), this.leftStrArr.push({
					text: l.name,
					isSelect: 0,
					index: a
				}), this.serverArr[a] || (this.serverArr[a] = []);
				for (var u = 0; u < l.serverlist.length; u++) h.push(l.serverlist[u]), this.serverArr[a].push(l.serverlist[u]), i.login && i.login.length > 0 && -1 != i.login.indexOf(l.serverlist[u].srvid + "") && (n[l.serverlist[u].srvid + ""] = l.serverlist[u])
			}
			if (i.login && i.login.length > 0)
				for (var a = 0; a < i.login.length; a++) n[i.login[a]] && s.push(n[i.login[a]]);
			if (s.length > 0) {
				var d = [];
				d[0] = [];
				for (var p = 0; p < s.length; p++) d[0].push(s[p]);
				this.leftStrArr.unshift({
					text: "最近登录",
					isSelect: 0,
					index: -1
				}), this.serverArr = d.concat(this.serverArr);
				for (var c = 0; c < this.leftStrArr.length; c++) this.leftStrArr[c].index = c
			}
			if (this.dataArray || (this.dataArray = new eui.ArrayCollection([])), window.areaid)
				for (var g = null, v = h.length - 1; v >= 0; v--)
					if (g = h[v], g.srvid == window.areaid + "") return this.onClickRightList({
						item: g
					}), void this.onButtonClick();
			if (this.serverGroup.visible = !0, this.serverSelectGrp.visible = !0, 0 == this.getType) {
				if (this.createServerList(), !this.leftStrArr) return;
				this.leftStrArr[0].isSelect = 1, this.selectIdx = 1, this.onClickLeftList({
					item: this.leftStrArr[0]
				})
			} else {
				var m = null;
				if (s.length > 0) this.onClickRightList({
					item: s[0]
				});
				else {
					for (var f = h.length - 1; f >= 0; f--)
						if (3 != h[f].type || 4 != h[f].type) {
							m = h[f];
							break
						}
					m && this.onClickRightList({
						item: m
					})
				}
			}
		}, i.prototype.getServiceErr = function() {
			this.parent.getServerResult && this.parent.getServerResult(0)
		}, i.prototype.createServerList = function() {
			if (this.playEffect("anniu2_mp3"), null == this.createServiceGroup) {
				this.createServiceGroup = new eui.Group, this.createServiceGroup.width = 819, this.createServiceGroup.height = 533, this.createServiceGroup.horizontalCenter = .5, this.createServiceGroup.verticalCenter = 32.5, this.stageGroup.addChild(this.createServiceGroup);
				var t = new eui.Image("login_bg3");
				this.createServiceGroup.addChild(t);
				var i = new eui.Image("login_xzqf");
				i.scaleX = .7, i.scaleY = .7, i.horizontalCenter = 0, i.top = 16, this.createServiceGroup.addChild(i);
				var r = new eui.Image("Login_guanbi");
				r.scaleX = 1.5, r.scaleY = 1.5, r.right = 23, r.top = 15, r.addEventListener(egret.TouchEvent.TOUCH_TAP, this.closeFuncton, this), this.createServiceGroup.addChild(r);
				var s = new eui.Scroller;
				s.width = 185, s.height = 391, s.x = 35, s.y = 68, s.scrollPolicyH = "off", this.createServiceGroup.addChild(s), this.leftList = new eui.List, this.leftList.itemRenderer = e.ListButton;
				var n = new eui.VerticalLayout;
				n.gap = -5, n.paddingLeft = 2, this.leftList.layout = n, s.viewport = this.leftList, this.leftList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickLeftList, this);
				var o = new eui.Scroller;
				o.width = 556, o.height = 391, o.x = 230, o.y = 68, this.createServiceGroup.addChild(o), this.rightList = new eui.List, this.rightList.itemRenderer = e.ServerItem;
				var h = new eui.TileLayout;
				h.requestedColumnCount = 3, h.horizontalGap = 8, h.paddingTop = 8, h.verticalGap = 0, h.paddingLeft = 8, this.rightList.layout = h, o.viewport = this.rightList, this.rightList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickRightList, this);
				var a = new eui.Image("login_dian_1");
				a.x = 155, a.y = 479, this.createServiceGroup.addChild(a);
				var l = new eui.Image("login_dian_3");
				l.x = 345, l.y = 479, this.createServiceGroup.addChild(l);
				var u = new eui.Image("login_dian_2");
				u.x = 543, u.y = 479, this.createServiceGroup.addChild(u);
				var d = new eui.Label;
				d.text = "顺 畅", d.x = 214, d.y = 479, d.textColor = 2424576, d.size = 23, this.createServiceGroup.addChild(d);
				var p = new eui.Label;
				p.text = "维 护", p.x = 404, p.y = 479, p.textColor = 12303291, p.size = 23, this.createServiceGroup.addChild(p);
				var c = new eui.Label;
				c.text = "爆 满", c.x = 602, c.y = 479, c.textColor = 16733184, c.size = 23, this.createServiceGroup.addChild(c)
			}
			this.createServiceGroup.visible = !0, this.leftList.dataProvider = this.dataArray
		}, i.prototype.onClickLeftList = function(e) {
			this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 0), this.selectIdx = +e.item.index, this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 1), this.dataArray.replaceAll(this.leftStrArr);
			var t = this.serverArr[this.selectIdx];
			this.rightList.dataProvider = new eui.ArrayCollection(t)
		}, i.prototype.onClickRightList = function(e) {
			e.type && "itemTap" == e.type && this.playEffect("anniu2_mp3"), this.closeFuncton(), this.selectSerInfo = e.item, this.selectSerInfo && (this.curServerName.text = this.selectSerInfo.serverName, this.cueServerState.source = 4 != this.selectSerInfo.type ? "login_dian_" + this.selectSerInfo.type : "login_dian_1", this.parent.selectInfo && this.parent.selectInfo(this.selectSerInfo))
		}, i.prototype.closeFuncton = function() {
			this.createServiceGroup && (this.createServiceGroup.visible = !1)
		}, i.prototype.playEffect = function(e) {
			var t = this.getSound(e);
			if (t) {
				var i = 1;
				"xuanze_mp3" == e ? (this._currSound = t, i = -1) : this._currEffSound = t;
				var r = t.play(0, i);
				"xuanze_mp3" == e ? this._currSoundChannel = r : this._currEffSoundChannel = r
			}
		}, i.prototype.getSound = function(e) {
			var t = RES.getRes(e);
			return t || RES.getResAsync(e, this.onResourceLoadComplete, this), t
		}, i.prototype.onResourceLoadComplete = function(e, t) {
			var i = RES.getRes(t);
			if (i) {
				var r = 1;
				"xuanze_mp3" == t ? (this._currSound = i, r = -1) : this._currEffSound = i;
				var s = i.play(0, r);
				"xuanze_mp3" == t ? this._currSoundChannel = s : this._currEffSoundChannel = s, s.volume = .5
			}
		}, i.prototype.hiddenView = function() {
			this.imgLogo.visible = !1, this.startBtn.visible = !1, this.serverGroup.visible = !1, this.serverSelectGrp.visible = !1, this.editableText && (this.editableText.visible = !1)
		}, i
	}(eui.Group);
	e.MainLoginSDOView = t, __reflect(t.prototype, "app.MainLoginSDOView")
}(app || (app = {}));
var app;
! function(e) {
	var t = function(e) {
		function t() {
			return e.call(this) || this
		}
		return __extends(t, e), t.prototype.dataChanged = function() {
			null == this.dataInfo && (this.width = 190, this.height = 59, this.bgImg = new eui.Image("login_yeqian_1"), this.addChild(this.bgImg), this.bgText = new eui.Label, this.bgText.size = 22, this.bgText.bold = !0, this.bgText.stroke = 1, this.bgText.strokeColor = 0, this.bgText.horizontalCenter = 0, this.bgText.verticalCenter = -2, this.bgText.textColor = 16777215, this.addChild(this.bgText)), this.dataInfo = this.data, 0 == this.data.isSelect ? (this.bgImg.source = "login_yeqian_2", this.bgText.textColor = 15654861) : (this.bgImg.source = "login_yeqian_1", this.bgText.textColor = 16777215), this.bgText.text = this.dataInfo.text
		}, t
	}(eui.ItemRenderer);
	e.ListButton = t, __reflect(t.prototype, "app.ListButton")
}(app || (app = {}));
var app;
! function(e) {
	var t = function(t) {
		function i() {
			var e = t.call(this) || this;
			return e.leftStrArr = [], e.serverArr = [], e.getType = 0, e.selectIdx = 0, e.isCheck = !1, e.httpNum = 0, window.showLoadProgress = e.showLoadProgress.bind(e), window.checkSuccess = e.checkSuccessFunctioin.bind(e), window.showTipsStr = e.showTips.bind(e), e.open(), e
		}
		return __extends(i, t), i.prototype.open = function() {
			for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
			this.addEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.stageGroup = new eui.Group, this.stageGroup.width = 1344, this.stageGroup.height = 840, this.stageGroup.verticalCenter = 0, this.stageGroup.horizontalCenter = 0, this.addChildAt(this.stageGroup, 99), this.tipsLab = new eui.Label, this.tipsLab.size = 23, this.tipsLab.textColor = 16777215, this.tipsLab.touchEnabled = !1, this.tipsLab.stroke = 1, this.tipsLab.strokeColor = 0, this.createBg(), this.createTestInput()
		}, i.prototype.showTips = function(e) {
			var t = this;
			this.tipsLab.text = e, this.tipsLab.verticalCenter = -200, this.tipsLab.horizontalCenter = 0, this.tipsLab.alpha = 1, this.stageGroup.addChild(this.tipsLab), egret.Tween.removeTweens(this.tipsLab);
			var i = egret.Tween.get(this.tipsLab);
			i.to({
				verticalCenter: -200
			}, 500).to({
				alpha: 0,
				verticalCenter: -400
			}, 1e3).call(function() {
				t.tipsLab.parent && t.tipsLab.parent.removeChild(t.tipsLab)
			})
		}, i.prototype.playBgSound = function() {
			this.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.playEffect("xuanze_mp3")
		}, i.prototype.createTestInput = function() {
			if (0 == window.loginType) {
				this.editableText = new eui.EditableText, this.editableText.width = 205, this.editableText.height = 35, this.editableText.text = "", this.editableText.textAlign = "center", this.editableText.horizontalCenter = 1.5, this.editableText.bottom = 390, this.editableText.maxChars = 1e3, this.editableText.verticalAlign = "center", this.editableText.border = !0, this.editableText.prompt = "请输入账号！", this.editableText.promptColor = 16777215, this.editableText.restrict = "0-9a-zA-Z";
				var e = egret.localStorage.getItem("userName");
				null != e && "" != e && (this.editableText.text = e), this.stageGroup.addChild(this.editableText)
			}
			window.loginFunction()
		}, i.prototype.checkSuccessFunctioin = function() {
			this.isCheck = !0, this.onLabelClick(1)
		}, i.prototype.createBg = function() {
			this.leftBg = new eui.Image("loding_png"), this.stageGroup.addChild(this.leftBg), this.leftBg.verticalCenter = 0, this.leftBg.horizontalCenter = 0, this.imgLogo = new eui.Image(window.gameLogo + "_png"), this.stageGroup.addChild(this.imgLogo), this.imgLogo.horizontalCenter = -10, this.imgLogo.verticalCenter = -124, this.imgLogo.scaleX = .7, this.imgLogo.scaleY = .7, this.startBtn = new eui.Image("login_jinru"), this.stageGroup.addChild(this.startBtn), this.startBtn.horizontalCenter = 0, this.startBtn.verticalCenter = 242, this.startBtn.scaleX = .7, this.startBtn.scaleY = .7, this.startBtn.addEventListener(egret.TouchEvent.TOUCH_TAP, this.onButtonClick, this), this.serverGroup = new eui.Group, this.serverGroup.width = 229, this.serverGroup.height = 62, this.stageGroup.addChild(this.serverGroup), this.serverGroup.horizontalCenter = -91.5, this.serverGroup.bottom = 257;
			var e = new eui.Image("login_bt_2");
			e.scaleX = .7, e.scaleY = .7, this.serverGroup.addChild(e), this.curServerName = new eui.Label, this.curServerName.horizontalCenter = 18, this.curServerName.verticalCenter = -1.5, this.curServerName.size = 23, this.curServerName.stroke = 1, this.curServerName.strokeColor = 0, this.serverGroup.addChild(this.curServerName), this.cueServerState = new eui.Image, this.cueServerState.horizontalCenter = -80, this.cueServerState.verticalCenter = 0, this.serverGroup.addChild(this.cueServerState), this.serverGroup.visible = !1, this.serverSelectGrp = new eui.Group, this.serverSelectGrp.width = 156, this.serverSelectGrp.height = 60, this.serverSelectGrp.horizontalCenter = 101, this.serverSelectGrp.bottom = 257, this.stageGroup.addChild(this.serverSelectGrp);
			var t = new eui.Image("login_bt_1");
			t.scaleX = .7, t.scaleY = .7, t.addEventListener(egret.TouchEvent.TOUCH_TAP, this.onLabelClick, this), this.serverSelectGrp.addChild(t);
			var i = new eui.Label;
			i.horizontalCenter = 1, i.verticalCenter = -3, i.size = 23, i.stroke = 1, i.touchEnabled = !1, i.strokeColor = 0, i.text = "区服选择", this.serverSelectGrp.addChild(i), this.serverSelectGrp.visible = !1, this.loadingGroup = new eui.Group, this.loadingGroup.width = 894, this.loadingGroup.height = 56, this.loadingGroup.bottom = 52, this.loadingGroup.horizontalCenter = 0, this.stageGroup.addChild(this.loadingGroup);
			var r = new eui.Image("login_jdt_t");
			r.scaleX = .7, r.scaleY = .7, r.bottom = 6, r.horizontalCenter = 0, this.loadingGroup.addChild(r), this.rect = new eui.Rect(879, 14, 1312e3), this.rect.y = 36.5, this.rect.right = 8, this.loadingGroup.addChild(this.rect);
			var s = new eui.Image("login_jdt_k");
			s.scaleX = .7, s.scaleY = .7, s.bottom = 0, s.horizontalCenter = 0, this.loadingGroup.addChild(s), this.lodingDesc = new eui.Label, this.lodingDesc.horizontalCenter = 0, this.lodingDesc.bottom = -35, this.loadingGroup.addChild(this.lodingDesc);
			var n = egret.localStorage.getItem("serverID");
			if (null == n || "" == n) {
				var o = new eui.Image("login_wenzi2");
				o.y = -30, o.horizontalCenter = 0, this.loadingGroup.addChild(o)
			}
			this.reloadImg = new eui.Image("login_wenzi1"), this.reloadImg.bottom = -33, this.reloadImg.horizontalCenter = 310, this.loadingGroup.addChild(this.reloadImg), this.reloadImg.addEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.loadingGroup.visible = !1, this.versionImg1 = new eui.Image(window.version1), this.versionImg1.horizontalCenter = 0, this.versionImg1.bottom = 25, this.stageGroup.addChild(this.versionImg1), this.versionImg2 = new eui.Image(window.version2), this.versionImg2.horizontalCenter = -145, this.versionImg2.bottom = 0, this.stageGroup.addChild(this.versionImg2), this.versionImg3 = new eui.Image(window.version3), this.versionImg3.horizontalCenter = 145, this.versionImg3.bottom = 0, this.stageGroup.addChild(this.versionImg3), this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !0, this.versionImg1.scaleX = this.versionImg2.scaleX = this.versionImg3.scaleX = .75, this.versionImg1.scaleY = this.versionImg2.scaleY = this.versionImg3.scaleY = .75
		}, i.prototype.reloadFunction = function() {
			location.reload()
		}, i.prototype.onButtonClick = function() {
			if (this.playEffect("anniu2_mp3"), this.isCheck) {
				if (null == this.selectSerInfo) return void this.showTips("请选择服务器！");
				if (0 == window.loginType && "" == this.editableText.text) return void this.showTips("请输入账号！");
				window.userInfo.server = this.selectSerInfo.serverAlias, window.onClickLogin(this.selectSerInfo)
			} else window.loginFunction()
		}, Object.defineProperty(i.prototype, "editableTextValue", {
			get: function() {
				return this.editableText.text
			},
			enumerable: !0,
			configurable: !0
		}), i.prototype.reqEnterGame = function() {
			this.hiddenView(), this.loadingGroup.visible = !0, this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !1
		}, i.prototype.showLoadProgress = function(e, t) {
			this.rect.width = (100 - Number(e)) / 100 * 879, this.lodingDesc.text = t + "..." + e + "%"
		}, i.prototype.remLogin = function() {
			this.reloadImg.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.stageGroup = null, this.leftBg = null, this.imgLogo = null, this.editableText = null, this.startBtn = null, this.serverSelectGrp = null, this.serverGroup = null, this.curServerName = null, this.cueServerState = null, this.createServiceGroup = null, this.dataArray = null, this.leftList = null, this.rightList = null, this._currSound && this._currSoundChannel && (this._currSound = null, this._currSoundChannel.stop(), this._currSoundChannel = null), this._currEffSound && this._currEffSoundChannel && (this._currEffSound = null, this._currEffSoundChannel.stop(), this._currEffSoundChannel = null), window.showLoadProgress = null, window.checkSuccess = null, window.showTipsStr = null
		}, i.prototype.compHttp = function(e) {}, i.prototype.errHttp = function(e) {
			this.showTips("服务器连接失败！")
		}, i.prototype.onLabelClick = function(e) {
			this.isCheck ? (this.httpReq && (this.httpReq.removeEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.removeEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this)), this.httpReq = new egret.HttpRequest, this.httpReq.addEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.addEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this), 0 == window.loginType ? this.httpReq.open(window.serviceListdUrl + "?account=" + this.editableText.text + "&pf=" + window.pf, egret.HttpMethod.GET) : this.httpReq.open(window.serviceListdUrl + "?account=" + window.userInfo.uid + "&pf=" + window.pf, egret.HttpMethod.GET), this.httpReq.send(), this.timer && (this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this)), this.timer = new egret.Timer(3e3, 1), this.timer.addEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum += 1, this.getType = 0, 1 == e && (this.getType = e)) : window.loginFunction()
		}, i.prototype.timerComFunc = function() {
			this.httpNum <= 3 ? this.onLabelClick(0) : this.showTips("请求服务器列表失败")
		}, i.prototype.getServiceComp = function(e) {
			this.serverGroup.visible = !1, this.serverSelectGrp.visible = !1, this.parent.getServerResult && this.parent.getServerResult(1), this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum = 0, this.serverArr = [], this.leftStrArr = [];
			var t = e.target;
			if (null == t.response || 0 == t.response || "" == t.response) return void this.showTips("暂无服务器！");
			var i = JSON.parse(t.response),
				r = [],
				s = [],
				n = [],
				o = 0,
				h = [];
			i.serverlist && (o = i.serverlist.length);
			for (var a = 0; o > a; a++) {
				var l = i.serverlist[a];
				r.push(i.serverlist[a]), this.leftStrArr.push({
					text: l.name,
					isSelect: 0,
					index: a
				}), this.serverArr[a] || (this.serverArr[a] = []);
				for (var u = 0; u < l.serverlist.length; u++) h.push(l.serverlist[u]), this.serverArr[a].push(l.serverlist[u]), i.login && i.login.length > 0 && -1 != i.login.indexOf(l.serverlist[u].srvid + "") && (n[l.serverlist[u].srvid + ""] = l.serverlist[u])
			}
			if (i.login && i.login.length > 0)
				for (var a = 0; a < i.login.length; a++) n[i.login[a]] && s.push(n[i.login[a]]);
			if (s.length > 0) {
				var d = [];
				d[0] = [];
				for (var p = 0; p < s.length; p++) d[0].push(s[p]);
				this.leftStrArr.unshift({
					text: "最近登录",
					isSelect: 0,
					index: -1
				}), this.serverArr = d.concat(this.serverArr);
				for (var c = 0; c < this.leftStrArr.length; c++) this.leftStrArr[c].index = c
			}
			if (this.dataArray || (this.dataArray = new eui.ArrayCollection([])), window.areaid)
				for (var g = null, v = h.length - 1; v >= 0; v--)
					if (g = h[v], g.srvid == window.areaid + "") return this.onClickRightList({
						item: g
					}), void this.onButtonClick();
			if (this.serverGroup.visible = !0, this.serverSelectGrp.visible = !0, 0 == this.getType) {
				if (this.createServerList(), !this.leftStrArr) return;
				this.leftStrArr[0].isSelect = 1, this.selectIdx = 1, this.onClickLeftList({
					item: this.leftStrArr[0]
				})
			} else {
				var m = null;
				if (s.length > 0) this.onClickRightList({
					item: s[0]
				});
				else {
					for (var f = h.length - 1; f >= 0; f--)
						if (3 != h[f].type || 4 != h[f].type) {
							m = h[f];
							break
						}
					m && this.onClickRightList({
						item: m
					})
				}
			}
		}, i.prototype.getServiceErr = function() {
			this.parent.getServerResult && this.parent.getServerResult(0)
		}, i.prototype.createServerList = function() {
			if (this.playEffect("anniu2_mp3"), null == this.createServiceGroup) {
				this.createServiceGroup = new eui.Group, this.createServiceGroup.width = 819, this.createServiceGroup.height = 533, this.createServiceGroup.horizontalCenter = .5, this.createServiceGroup.verticalCenter = 32.5, this.stageGroup.addChild(this.createServiceGroup);
				var t = new eui.Image("login_bg3");
				this.createServiceGroup.addChild(t);
				var i = new eui.Image("login_xzqf");
				i.scaleX = .7, i.scaleY = .7, i.horizontalCenter = 0, i.top = 16, this.createServiceGroup.addChild(i);
				var r = new eui.Image("Login_guanbi");
				r.scaleX = 1.5, r.scaleY = 1.5, r.right = 23, r.top = 15, r.addEventListener(egret.TouchEvent.TOUCH_TAP, this.closeFuncton, this), this.createServiceGroup.addChild(r);
				var s = new eui.Scroller;
				s.width = 185, s.height = 391, s.x = 35, s.y = 68, s.scrollPolicyH = "off", this.createServiceGroup.addChild(s), this.leftList = new eui.List, this.leftList.itemRenderer = e.ListButton;
				var n = new eui.VerticalLayout;
				n.gap = -5, n.paddingLeft = 2, this.leftList.layout = n, s.viewport = this.leftList, this.leftList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickLeftList, this);
				var o = new eui.Scroller;
				o.width = 556, o.height = 391, o.x = 230, o.y = 68, this.createServiceGroup.addChild(o), this.rightList = new eui.List, this.rightList.itemRenderer = e.ServerItem;
				var h = new eui.TileLayout;
				h.requestedColumnCount = 3, h.horizontalGap = 8, h.paddingTop = 8, h.verticalGap = 0, h.paddingLeft = 8, this.rightList.layout = h, o.viewport = this.rightList, this.rightList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickRightList, this);
				var a = new eui.Image("login_dian_1");
				a.x = 155, a.y = 479, this.createServiceGroup.addChild(a);
				var l = new eui.Image("login_dian_3");
				l.x = 345, l.y = 479, this.createServiceGroup.addChild(l);
				var u = new eui.Image("login_dian_2");
				u.x = 543, u.y = 479, this.createServiceGroup.addChild(u);
				var d = new eui.Label;
				d.text = "顺 畅", d.x = 214, d.y = 479, d.textColor = 2424576, d.size = 23, this.createServiceGroup.addChild(d);
				var p = new eui.Label;
				p.text = "维 护", p.x = 404, p.y = 479, p.textColor = 12303291, p.size = 23, this.createServiceGroup.addChild(p);
				var c = new eui.Label;
				c.text = "爆 满", c.x = 602, c.y = 479, c.textColor = 16733184, c.size = 23, this.createServiceGroup.addChild(c)
			}
			this.createServiceGroup.visible = !0, this.leftList.dataProvider = this.dataArray
		}, i.prototype.onClickLeftList = function(e) {
			this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 0), this.selectIdx = +e.item.index, this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 1), this.dataArray.replaceAll(this.leftStrArr);
			var t = this.serverArr[this.selectIdx];
			this.rightList.dataProvider = new eui.ArrayCollection(t)
		}, i.prototype.onClickRightList = function(e) {
			e.type && "itemTap" == e.type && this.playEffect("anniu2_mp3"), this.closeFuncton(), this.selectSerInfo = e.item, this.selectSerInfo && (this.curServerName.text = this.selectSerInfo.serverName, this.cueServerState.source = 4 != this.selectSerInfo.type ? "login_dian_" + this.selectSerInfo.type : "login_dian_1", this.parent.selectInfo && this.parent.selectInfo(this.selectSerInfo))
		}, i.prototype.closeFuncton = function() {
			this.createServiceGroup && (this.createServiceGroup.visible = !1)
		}, i.prototype.playEffect = function(e) {
			var t = this.getSound(e);
			if (t) {
				var i = 1;
				"xuanze_mp3" == e ? (this._currSound = t, i = -1) : this._currEffSound = t;
				var r = t.play(0, i);
				"xuanze_mp3" == e ? this._currSoundChannel = r : this._currEffSoundChannel = r
			}
		}, i.prototype.getSound = function(e) {
			var t = RES.getRes(e);
			return t || RES.getResAsync(e, this.onResourceLoadComplete, this), t
		}, i.prototype.onResourceLoadComplete = function(e, t) {
			var i = RES.getRes(t);
			if (i) {
				var r = 1;
				"xuanze_mp3" == t ? (this._currSound = i, r = -1) : this._currEffSound = i;
				var s = i.play(0, r);
				"xuanze_mp3" == t ? this._currSoundChannel = s : this._currEffSoundChannel = s, s.volume = .5
			}
		}, i.prototype.hiddenView = function() {
			this.imgLogo.visible = !1, this.startBtn.visible = !1, this.serverGroup.visible = !1, this.serverSelectGrp.visible = !1, this.editableText && (this.editableText.visible = !1)
		}, i
	}(eui.Group);
	e.MainLoginWeiDuanView = t, __reflect(t.prototype, "app.MainLoginWeiDuanView")
}(app || (app = {}));
var app;
! function(e) {
	var t = function(t) {
		function i() {
			var e = t.call(this) || this;
			return e.leftStrArr = [], e.serverArr = [], e.getType = 0, e.selectIdx = 0, e.isCheck = !1, e.httpNum = 0, window.showLoadProgress = e.showLoadProgress.bind(e), window.checkSuccess = e.checkSuccessFunctioin.bind(e), window.showTipsStr = e.showTips.bind(e), e.open(), e
		}
		return __extends(i, t), i.prototype.open = function() {
			for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
			this.addEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.stageGroup = new eui.Group, this.stageGroup.width = 1344, this.stageGroup.height = 840, this.stageGroup.verticalCenter = 0, this.stageGroup.horizontalCenter = 0, this.addChildAt(this.stageGroup, 99), this.tipsLab = new eui.Label, this.tipsLab.size = 23, this.tipsLab.textColor = 16777215, this.tipsLab.touchEnabled = !1, this.tipsLab.stroke = 1, this.tipsLab.strokeColor = 0, this.createBg(), this.createTestInput()
		}, i.prototype.showTips = function(e) {
			var t = this;
			this.tipsLab.text = e, this.tipsLab.verticalCenter = -200, this.tipsLab.horizontalCenter = 0, this.tipsLab.alpha = 1, this.stageGroup.addChild(this.tipsLab), egret.Tween.removeTweens(this.tipsLab);
			var i = egret.Tween.get(this.tipsLab);
			i.to({
				verticalCenter: -200
			}, 500).to({
				alpha: 0,
				verticalCenter: -400
			}, 1e3).call(function() {
				t.tipsLab.parent && t.tipsLab.parent.removeChild(t.tipsLab)
			})
		}, i.prototype.playBgSound = function() {
			this.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.playBgSound, this), this.playEffect("xuanze_mp3")
		}, i.prototype.createTestInput = function() {
			window.loginFunction()
		}, i.prototype.checkSuccessFunctioin = function() {
			this.isCheck = !0, this.onLabelClick(1)
		}, i.prototype.createBg = function() {
			this.leftBg = new eui.Image("loding_png"), this.stageGroup.addChild(this.leftBg), this.leftBg.verticalCenter = 0, this.leftBg.horizontalCenter = 0, this.serverGroup = new eui.Group, this.serverGroup.width = 229, this.serverGroup.height = 62, this.stageGroup.addChild(this.serverGroup), this.serverGroup.horizontalCenter = -91.5, this.serverGroup.bottom = 257, this.serverSelectGrp = new eui.Group, this.serverSelectGrp.width = 156, this.serverSelectGrp.height = 60, this.serverSelectGrp.horizontalCenter = 101, this.serverSelectGrp.bottom = 257, this.stageGroup.addChild(this.serverSelectGrp), this.loadingGroup = new eui.Group, this.loadingGroup.width = 894, this.loadingGroup.height = 56, this.loadingGroup.bottom = 52, this.loadingGroup.horizontalCenter = 0, this.stageGroup.addChild(this.loadingGroup);
			var e = new eui.Image("login_jdt_t");
			e.scaleX = .7, e.scaleY = .7, e.bottom = 6, e.horizontalCenter = 0, this.loadingGroup.addChild(e), this.rect = new eui.Rect(879, 14, 1312e3), this.rect.y = 36.5, this.rect.right = 8, this.loadingGroup.addChild(this.rect);
			var t = new eui.Image("login_jdt_k");
			t.scaleX = .7, t.scaleY = .7, t.bottom = 0, t.horizontalCenter = 0, this.loadingGroup.addChild(t), this.lodingDesc = new eui.Label, this.lodingDesc.horizontalCenter = 0, this.lodingDesc.bottom = -35, this.loadingGroup.addChild(this.lodingDesc);
			var i = egret.localStorage.getItem("serverID");
			if (null == i || "" == i) {
				var r = new eui.Image("login_wenzi2");
				r.y = -30, r.horizontalCenter = 0, this.loadingGroup.addChild(r)
			}
			this.reloadImg = new eui.Image("login_wenzi1"), this.reloadImg.bottom = -33, this.reloadImg.horizontalCenter = 310, this.loadingGroup.addChild(this.reloadImg), this.reloadImg.addEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.loadingGroup.visible = !1, this.versionImg1 = new eui.Image(window.version1), this.versionImg1.horizontalCenter = 0, this.versionImg1.bottom = 25, this.stageGroup.addChild(this.versionImg1), this.versionImg2 = new eui.Image(window.version2), this.versionImg2.horizontalCenter = -145, this.versionImg2.bottom = 0, this.stageGroup.addChild(this.versionImg2), this.versionImg3 = new eui.Image(window.version3), this.versionImg3.horizontalCenter = 145, this.versionImg3.bottom = 0, this.stageGroup.addChild(this.versionImg3), this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !0, this.versionImg1.scaleX = this.versionImg2.scaleX = this.versionImg3.scaleX = .75, this.versionImg1.scaleY = this.versionImg2.scaleY = this.versionImg3.scaleY = .75
		}, i.prototype.reloadFunction = function() {
			location.reload()
		}, i.prototype.onButtonClick = function() {
			if (this.playEffect("anniu2_mp3"), this.isCheck) {
				if (null == this.selectSerInfo) return void this.showTips("请选择服务器！");
				window.onClickLogin(this.selectSerInfo)
			} else window.loginFunction()
		}, i.prototype.reqEnterGame = function() {
			this.hiddenView(), this.loadingGroup.visible = !0, this.versionImg1.visible = this.versionImg2.visible = this.versionImg3.visible = !1
		}, i.prototype.showLoadProgress = function(e, t) {
			this.rect.width = (100 - Number(e)) / 100 * 879, this.lodingDesc.text = t + "..." + e + "%"
		}, i.prototype.remLogin = function() {
			this.reloadImg.removeEventListener(egret.TouchEvent.TOUCH_TAP, this.reloadFunction, this), this.stageGroup = null, this.leftBg = null, this.serverSelectGrp = null, this.serverGroup = null, this.createServiceGroup = null, this.dataArray = null, this.leftList = null, this.rightList = null, this._currSound && this._currSoundChannel && (this._currSound = null, this._currSoundChannel.stop(), this._currSoundChannel = null), this._currEffSound && this._currEffSoundChannel && (this._currEffSound = null, this._currEffSoundChannel.stop(), this._currEffSoundChannel = null), window.showLoadProgress = null, window.checkSuccess = null, window.showTipsStr = null
		}, i.prototype.errHttp = function(e) {
			this.showTips("服务器连接失败！")
		}, i.prototype.onLabelClick = function(e) {
			this.isCheck ? (this.httpReq && (this.httpReq.removeEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.removeEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this)), this.httpReq = new egret.HttpRequest, this.httpReq.addEventListener(egret.Event.COMPLETE, this.getServiceComp, this), this.httpReq.addEventListener(egret.IOErrorEvent.IO_ERROR, this.getServiceErr, this), 0 == window.loginType || this.httpReq.open(window.serviceListdUrl + "?account=" + window.userInfo.uid + "&pf=" + window.pf, egret.HttpMethod.GET), this.httpReq.send(), this.timer && (this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this)), this.timer = new egret.Timer(3e3, 1), this.timer.addEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum += 1, this.getType = 0, 1 == e && (this.getType = e)) : window.loginFunction()
		}, i.prototype.timerComFunc = function() {
			this.httpNum <= 3 ? this.onLabelClick(0) : this.showTips("请求服务器列表失败")
		}, i.prototype.getServiceComp = function(e) {
			this.parent.getServerResult && this.parent.getServerResult(1), this.timer.stop(), this.timer.removeEventListener(egret.TimerEvent.TIMER_COMPLETE, this.timerComFunc, this), this.httpNum = 0, this.serverArr = [], this.leftStrArr = [];
			var t = e.target;
			if (null == t.response || 0 == t.response || "" == t.response) return void this.showTips("暂无服务器！");
			var i = JSON.parse(t.response),
				r = [],
				s = [],
				n = [],
				o = 0,
				h = [];
			i.serverlist && (o = i.serverlist.length);
			for (var a = 0; o > a; a++) {
				var l = i.serverlist[a];
				r.push(i.serverlist[a]), this.leftStrArr.push({
					text: l.name,
					isSelect: 0,
					index: a
				}), this.serverArr[a] || (this.serverArr[a] = []);
				for (var u = 0; u < l.serverlist.length; u++) h.push(l.serverlist[u]), this.serverArr[a].push(l.serverlist[u]), i.login && i.login.length > 0 && -1 != i.login.indexOf(l.serverlist[u].srvid + "") && (n[l.serverlist[u].srvid + ""] = l.serverlist[u])
			}
			if (i.login && i.login.length > 0)
				for (var a = 0; a < i.login.length; a++) n[i.login[a]] && s.push(n[i.login[a]]);
			if (s.length > 0) {
				var d = [];
				d[0] = [];
				for (var p = 0; p < s.length; p++) d[0].push(s[p]);
				this.leftStrArr.unshift({
					text: "最近登录",
					isSelect: 0,
					index: -1
				}), this.serverArr = d.concat(this.serverArr);
				for (var c = 0; c < this.leftStrArr.length; c++) this.leftStrArr[c].index = c
			}
			this.dataArray || (this.dataArray = new eui.ArrayCollection([]));
			for (var g = null, v = h.length - 1; v >= 0; v--)
				if (g = h[v], g.serverAlias == window.userInfo.server) return this.onClickRightList({
					item: g
				}), void this.onButtonClick();
			this.showTips("区服信息错误！")
		}, i.prototype.getServiceErr = function() {
			this.parent.getServerResult && this.parent.getServerResult(0)
		}, i.prototype.createServerList = function() {
			if (this.playEffect("anniu2_mp3"), null == this.createServiceGroup) {
				this.createServiceGroup = new eui.Group, this.createServiceGroup.width = 819, this.createServiceGroup.height = 533, this.createServiceGroup.horizontalCenter = .5, this.createServiceGroup.verticalCenter = 32.5, this.stageGroup.addChild(this.createServiceGroup);
				var t = new eui.Image("login_bg3");
				this.createServiceGroup.addChild(t);
				var i = new eui.Image("login_xzqf");
				i.scaleX = .7, i.scaleY = .7, i.horizontalCenter = 0, i.top = 16, this.createServiceGroup.addChild(i);
				var r = new eui.Image("Login_guanbi");
				r.scaleX = 1.5, r.scaleY = 1.5, r.right = 23, r.top = 15, r.addEventListener(egret.TouchEvent.TOUCH_TAP, this.closeFuncton, this), this.createServiceGroup.addChild(r);
				var s = new eui.Scroller;
				s.width = 185, s.height = 391, s.x = 35, s.y = 68, s.scrollPolicyH = "off", this.createServiceGroup.addChild(s), this.leftList = new eui.List, this.leftList.itemRenderer = e.ListButton;
				var n = new eui.VerticalLayout;
				n.gap = -5, n.paddingLeft = 2, this.leftList.layout = n, s.viewport = this.leftList, this.leftList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickLeftList, this);
				var o = new eui.Scroller;
				o.width = 556, o.height = 391, o.x = 230, o.y = 68, this.createServiceGroup.addChild(o), this.rightList = new eui.List, this.rightList.itemRenderer = e.ServerItem;
				var h = new eui.TileLayout;
				h.requestedColumnCount = 3, h.horizontalGap = 8, h.paddingTop = 8, h.verticalGap = 0, h.paddingLeft = 8, this.rightList.layout = h, o.viewport = this.rightList, this.rightList.addEventListener(eui.ItemTapEvent.ITEM_TAP, this.onClickRightList, this);
				var a = new eui.Image("login_dian_1");
				a.x = 155, a.y = 479, this.createServiceGroup.addChild(a);
				var l = new eui.Image("login_dian_3");
				l.x = 345, l.y = 479, this.createServiceGroup.addChild(l);
				var u = new eui.Image("login_dian_2");
				u.x = 543, u.y = 479, this.createServiceGroup.addChild(u);
				var d = new eui.Label;
				d.text = "顺 畅", d.x = 214, d.y = 479, d.textColor = 2424576, d.size = 23, this.createServiceGroup.addChild(d);
				var p = new eui.Label;
				p.text = "维 护", p.x = 404, p.y = 479, p.textColor = 12303291, p.size = 23, this.createServiceGroup.addChild(p);
				var c = new eui.Label;
				c.text = "爆 满", c.x = 602, c.y = 479, c.textColor = 16733184, c.size = 23, this.createServiceGroup.addChild(c)
			}
			this.createServiceGroup.visible = !0, this.leftList.dataProvider = this.dataArray
		}, i.prototype.onClickLeftList = function(e) {
			this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 0), this.selectIdx = +e.item.index, this.leftStrArr[this.selectIdx] && (this.leftStrArr[this.selectIdx].isSelect = 1), this.dataArray.replaceAll(this.leftStrArr);
			var t = this.serverArr[this.selectIdx];
			this.rightList.dataProvider = new eui.ArrayCollection(t)
		}, i.prototype.onClickRightList = function(e) {
			e.type && "itemTap" == e.type && this.playEffect("anniu2_mp3"), this.closeFuncton(), this.selectSerInfo = e.item, this.selectSerInfo && this.parent.selectInfo && this.parent.selectInfo(this.selectSerInfo)
		}, i.prototype.closeFuncton = function() {
			this.createServiceGroup && (this.createServiceGroup.visible = !1)
		}, i.prototype.playEffect = function(e) {
			var t = this.getSound(e);
			if (t) {
				var i = 1;
				"xuanze_mp3" == e ? (this._currSound = t, i = -1) : this._currEffSound = t;
				var r = t.play(0, i);
				"xuanze_mp3" == e ? this._currSoundChannel = r : this._currEffSoundChannel = r
			}
		}, i.prototype.getSound = function(e) {
			var t = RES.getRes(e);
			return t || RES.getResAsync(e, this.onResourceLoadComplete, this), t
		}, i.prototype.onResourceLoadComplete = function(e, t) {
			var i = RES.getRes(t);
			if (i) {
				var r = 1;
				"xuanze_mp3" == t ? (this._currSound = i, r = -1) : this._currEffSound = i;
				var s = i.play(0, r);
				"xuanze_mp3" == t ? this._currSoundChannel = s : this._currEffSoundChannel = s, s.volume = .5
			}
		}, i.prototype.hiddenView = function() {
			this.serverGroup.visible = !1, this.serverSelectGrp.visible = !1
		}, i
	}(eui.Group);
	e.MainLoginYYView = t, __reflect(t.prototype, "app.MainLoginYYView")
}(app || (app = {}));
var __reflect = this && this.__reflect || function(e, t, i) {
		e.__class__ = t, i ? i.push(t) : i = [t], e.__types__ = e.__types__ ? i.concat(e.__types__) : i
	},
	md5 = function() {
		function e() {
			this.hexcase = 0, this.b64pad = ""
		}
		return e.prototype.hex_md5 = function(e) {
			return this.rstr2hex(this.rstr_md5(this.str2rstr_utf8(e)))
		}, e.prototype.b64_md5 = function(e) {
			return this.rstr2b64(this.rstr_md5(this.str2rstr_utf8(e)))
		}, e.prototype.any_md5 = function(e, t) {
			return this.rstr2any(this.rstr_md5(this.str2rstr_utf8(e)), t)
		}, e.prototype.hex_hmac_md5 = function(e, t) {
			return this.rstr2hex(this.rstr_hmac_md5(this.str2rstr_utf8(e), this.str2rstr_utf8(t)))
		}, e.prototype.b64_hmac_md5 = function(e, t) {
			return this.rstr2b64(this.rstr_hmac_md5(this.str2rstr_utf8(e), this.str2rstr_utf8(t)))
		}, e.prototype.any_hmac_md5 = function(e, t, i) {
			return this.rstr2any(this.rstr_hmac_md5(this.str2rstr_utf8(e), this.str2rstr_utf8(t)), i)
		}, e.prototype.md5_vm_test = function() {
			return "900150983cd24fb0d6963f7d28e17f72" == this.hex_md5("abc").toLowerCase()
		}, e.prototype.rstr_md5 = function(e) {
			return this.binl2rstr(this.binl_md5(this.rstr2binl(e), 8 * e.length))
		}, e.prototype.rstr_hmac_md5 = function(e, t) {
			var i = this.rstr2binl(e);
			i.length > 16 && (i = this.binl_md5(i, 8 * e.length));
			for (var r = Array(16), s = Array(16), n = 0; 16 > n; n++) r[n] = 909522486 ^ i[n], s[n] = 1549556828 ^ i[n];
			var o = this.binl_md5(r.concat(this.rstr2binl(t)), 512 + 8 * t.length);
			return this.binl2rstr(this.binl_md5(s.concat(o), 640))
		}, e.prototype.rstr2hex = function(e) {
			try {
				this.hexcase
			} catch (t) {
				this.hexcase = 0
			}
			for (var i, r = this.hexcase ? "0123456789ABCDEF" : "0123456789abcdef", s = "", n = 0; n < e.length; n++) i = e.charCodeAt(n), s += r.charAt(i >>> 4 & 15) + r.charAt(15 & i);
			return s
		}, e.prototype.rstr2b64 = function(e) {
			try {
				this.b64pad
			} catch (t) {
				this.b64pad = ""
			}
			for (var i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", r = "", s = e.length, n = 0; s > n; n += 3)
				for (var o = e.charCodeAt(n) << 16 | (s > n + 1 ? e.charCodeAt(n + 1) << 8 : 0) | (s > n + 2 ? e.charCodeAt(n + 2) : 0), h = 0; 4 > h; h++) r += 8 * n + 6 * h > 8 * e.length ? this.b64pad : i.charAt(o >>> 6 * (3 - h) & 63);
			return r
		}, e.prototype.rstr2any = function(e, t) {
			var i, r, s, n, o, h = t.length,
				a = Array(Math.ceil(e.length / 2));
			for (i = 0; i < a.length; i++) a[i] = e.charCodeAt(2 * i) << 8 | e.charCodeAt(2 * i + 1);
			var l = Math.ceil(8 * e.length / (Math.log(t.length) / Math.log(2))),
				u = Array(l);
			for (r = 0; l > r; r++) {
				for (o = Array(), n = 0, i = 0; i < a.length; i++) n = (n << 16) + a[i], s = Math.floor(n / h), n -= s * h, (o.length > 0 || s > 0) && (o[o.length] = s);
				u[r] = n, a = o
			}
			var d = "";
			for (i = u.length - 1; i >= 0; i--) d += t.charAt(u[i]);
			return d
		}, e.prototype.str2rstr_utf8 = function(e) {
			for (var t, i, r = "", s = -1; ++s < e.length;) t = e.charCodeAt(s), i = s + 1 < e.length ? e.charCodeAt(s + 1) : 0, t >= 55296 && 56319 >= t && i >= 56320 && 57343 >= i && (t = 65536 + ((1023 & t) << 10) + (1023 & i), s++), 127 >= t ? r += String.fromCharCode(t) : 2047 >= t ? r += String.fromCharCode(192 | t >>> 6 & 31, 128 | 63 & t) : 65535 >= t ? r += String.fromCharCode(224 | t >>> 12 & 15, 128 | t >>> 6 & 63, 128 | 63 & t) : 2097151 >= t && (r += String.fromCharCode(240 | t >>> 18 & 7, 128 | t >>> 12 & 63, 128 | t >>> 6 & 63, 128 | 63 & t));
			return r
		}, e.prototype.str2rstr_utf16le = function(e) {
			for (var t = "", i = 0; i < e.length; i++) t += String.fromCharCode(255 & e.charCodeAt(i), e.charCodeAt(i) >>> 8 & 255);
			return t
		}, e.prototype.str2rstr_utf16be = function(e) {
			for (var t = "", i = 0; i < e.length; i++) t += String.fromCharCode(e.charCodeAt(i) >>> 8 & 255, 255 & e.charCodeAt(i));
			return t
		}, e.prototype.rstr2binl = function(e) {
			for (var t = Array(e.length >> 2), i = 0; i < t.length; i++) t[i] = 0;
			for (var i = 0; i < 8 * e.length; i += 8) t[i >> 5] |= (255 & e.charCodeAt(i / 8)) << i % 32;
			return t
		}, e.prototype.binl2rstr = function(e) {
			for (var t = "", i = 0; i < 32 * e.length; i += 8) t += String.fromCharCode(e[i >> 5] >>> i % 32 & 255);
			return t
		}, e.prototype.binl_md5 = function(e, t) {
			e[t >> 5] |= 128 << t % 32, e[(t + 64 >>> 9 << 4) + 14] = t;
			for (var i = 1732584193, r = -271733879, s = -1732584194, n = 271733878, o = 0; o < e.length; o += 16) {
				var h = i,
					a = r,
					l = s,
					u = n;
				i = this.md5_ff(i, r, s, n, e[o + 0], 7, -680876936), n = this.md5_ff(n, i, r, s, e[o + 1], 12, -389564586), s = this.md5_ff(s, n, i, r, e[o + 2], 17, 606105819), r = this.md5_ff(r, s, n, i, e[o + 3], 22, -1044525330), i = this.md5_ff(i, r, s, n, e[o + 4], 7, -176418897), n = this.md5_ff(n, i, r, s, e[o + 5], 12, 1200080426), s = this.md5_ff(s, n, i, r, e[o + 6], 17, -1473231341), r = this.md5_ff(r, s, n, i, e[o + 7], 22, -45705983), i = this.md5_ff(i, r, s, n, e[o + 8], 7, 1770035416), n = this.md5_ff(n, i, r, s, e[o + 9], 12, -1958414417), s = this.md5_ff(s, n, i, r, e[o + 10], 17, -42063), r = this.md5_ff(r, s, n, i, e[o + 11], 22, -1990404162), i = this.md5_ff(i, r, s, n, e[o + 12], 7, 1804603682), n = this.md5_ff(n, i, r, s, e[o + 13], 12, -40341101), s = this.md5_ff(s, n, i, r, e[o + 14], 17, -1502002290), r = this.md5_ff(r, s, n, i, e[o + 15], 22, 1236535329), i = this.md5_gg(i, r, s, n, e[o + 1], 5, -165796510), n = this.md5_gg(n, i, r, s, e[o + 6], 9, -1069501632), s = this.md5_gg(s, n, i, r, e[o + 11], 14, 643717713), r = this.md5_gg(r, s, n, i, e[o + 0], 20, -373897302), i = this.md5_gg(i, r, s, n, e[o + 5], 5, -701558691), n = this.md5_gg(n, i, r, s, e[o + 10], 9, 38016083), s = this.md5_gg(s, n, i, r, e[o + 15], 14, -660478335), r = this.md5_gg(r, s, n, i, e[o + 4], 20, -405537848), i = this.md5_gg(i, r, s, n, e[o + 9], 5, 568446438), n = this.md5_gg(n, i, r, s, e[o + 14], 9, -1019803690), s = this.md5_gg(s, n, i, r, e[o + 3], 14, -187363961), r = this.md5_gg(r, s, n, i, e[o + 8], 20, 1163531501), i = this.md5_gg(i, r, s, n, e[o + 13], 5, -1444681467), n = this.md5_gg(n, i, r, s, e[o + 2], 9, -51403784), s = this.md5_gg(s, n, i, r, e[o + 7], 14, 1735328473), r = this.md5_gg(r, s, n, i, e[o + 12], 20, -1926607734), i = this.md5_hh(i, r, s, n, e[o + 5], 4, -378558), n = this.md5_hh(n, i, r, s, e[o + 8], 11, -2022574463), s = this.md5_hh(s, n, i, r, e[o + 11], 16, 1839030562), r = this.md5_hh(r, s, n, i, e[o + 14], 23, -35309556), i = this.md5_hh(i, r, s, n, e[o + 1], 4, -1530992060), n = this.md5_hh(n, i, r, s, e[o + 4], 11, 1272893353), s = this.md5_hh(s, n, i, r, e[o + 7], 16, -155497632), r = this.md5_hh(r, s, n, i, e[o + 10], 23, -1094730640), i = this.md5_hh(i, r, s, n, e[o + 13], 4, 681279174), n = this.md5_hh(n, i, r, s, e[o + 0], 11, -358537222), s = this.md5_hh(s, n, i, r, e[o + 3], 16, -722521979), r = this.md5_hh(r, s, n, i, e[o + 6], 23, 76029189), i = this.md5_hh(i, r, s, n, e[o + 9], 4, -640364487), n = this.md5_hh(n, i, r, s, e[o + 12], 11, -421815835), s = this.md5_hh(s, n, i, r, e[o + 15], 16, 530742520), r = this.md5_hh(r, s, n, i, e[o + 2], 23, -995338651), i = this.md5_ii(i, r, s, n, e[o + 0], 6, -198630844), n = this.md5_ii(n, i, r, s, e[o + 7], 10, 1126891415), s = this.md5_ii(s, n, i, r, e[o + 14], 15, -1416354905), r = this.md5_ii(r, s, n, i, e[o + 5], 21, -57434055), i = this.md5_ii(i, r, s, n, e[o + 12], 6, 1700485571), n = this.md5_ii(n, i, r, s, e[o + 3], 10, -1894986606), s = this.md5_ii(s, n, i, r, e[o + 10], 15, -1051523), r = this.md5_ii(r, s, n, i, e[o + 1], 21, -2054922799), i = this.md5_ii(i, r, s, n, e[o + 8], 6, 1873313359), n = this.md5_ii(n, i, r, s, e[o + 15], 10, -30611744), s = this.md5_ii(s, n, i, r, e[o + 6], 15, -1560198380), r = this.md5_ii(r, s, n, i, e[o + 13], 21, 1309151649), i = this.md5_ii(i, r, s, n, e[o + 4], 6, -145523070), n = this.md5_ii(n, i, r, s, e[o + 11], 10, -1120210379), s = this.md5_ii(s, n, i, r, e[o + 2], 15, 718787259), r = this.md5_ii(r, s, n, i, e[o + 9], 21, -343485551), i = this.safe_add(i, h), r = this.safe_add(r, a), s = this.safe_add(s, l), n = this.safe_add(n, u)
			}
			return [i, r, s, n]
		}, e.prototype.md5_cmn = function(e, t, i, r, s, n) {
			return this.safe_add(this.bit_rol(this.safe_add(this.safe_add(t, e), this.safe_add(r, n)), s), i)
		}, e.prototype.md5_ff = function(e, t, i, r, s, n, o) {
			return this.md5_cmn(t & i | ~t & r, e, t, s, n, o)
		}, e.prototype.md5_gg = function(e, t, i, r, s, n, o) {
			return this.md5_cmn(t & r | i & ~r, e, t, s, n, o)
		}, e.prototype.md5_hh = function(e, t, i, r, s, n, o) {
			return this.md5_cmn(t ^ i ^ r, e, t, s, n, o)
		}, e.prototype.md5_ii = function(e, t, i, r, s, n, o) {
			return this.md5_cmn(i ^ (t | ~r), e, t, s, n, o)
		}, e.prototype.safe_add = function(e, t) {
			var i = (65535 & e) + (65535 & t),
				r = (e >> 16) + (t >> 16) + (i >> 16);
			return r << 16 | 65535 & i
		}, e.prototype.bit_rol = function(e, t) {
			return e << t | e >>> 32 - t
		}, e
	}();
__reflect(md5.prototype, "md5");
var app;
! function(e) {
	var t;
	! function(e) {
		e[e.LOGIN_VIEW = 1] = "LOGIN_VIEW", e[e.SELECT_SERVICE = 2] = "SELECT_SERVICE", e[e.CLICK_LOGIN = 3] = "CLICK_LOGIN", e[e.LOGIN_SUCCESS = 4] = "LOGIN_SUCCESS", e[e.LINK_SERVER = 5] = "LINK_SERVER", e[e.LINK_SERVER_SUCCESS = 6] = "LINK_SERVER_SUCCESS", e[e.LINK_SERVER_FAIL = 7] = "LINK_SERVER_FAIL", e[e.LINK_SERVER_CLOSE = 8] = "LINK_SERVER_CLOSE", e[e.SWITCH_ROLE = 9] = "SWITCH_ROLE", e[e.CREATE_ROLE_VIEW = 10] = "CREATE_ROLE_VIEW", e[e.CLICK_CREATE_ROLE = 11] = "CLICK_CREATE_ROLE", e[e.GET_ROLE_LIST = 12] = "GET_ROLE_LIST", e[e.GET_SERVER_LIST_SUCCESS = 13] = "GET_SERVER_LIST_SUCCESS", e[e.GET_SERVER_LIST_FAIL = 14] = "GET_SERVER_LIST_FAIL", e[e.Chat = 15] = "Chat", e[e.UserCheck = 16] = "UserCheck", e[e.ONCLICK_CREATE = 17] = "ONCLICK_CREATE", e[e.ONCLICK_WELCOME = 18] = "ONCLICK_WELCOME", e[e.ENTERMAIN = 19] = "ENTERMAIN", e[e.COMPLETETASK = 20] = "COMPLETETASK", e[e.MICROTERMS_DOWNLOAD = 21] = "MICROTERMS_DOWNLOAD", e[e.ONCLICK_WELCOME2 = 22] = "ONCLICK_WELCOME2", e[e.UPDATE_LEVEL = 1e3] = "UPDATE_LEVEL", e[e.UPDATE_POWER = 1001] = "UPDATE_POWER", e[e.CLICK_PAY = 2001] = "CLICK_PAY", e[e.ERROR = 9999] = "ERROR"
	}(t = e.ReportDataEnum || (e.ReportDataEnum = {}));
	var i = function() {
		function e() {
			this.msgAry = []
		}
		return e.ins = function() {
			return this._ins = this._ins || new e, this._ins
		}, e.prototype.reporting = function(e, t, i, r) {
			if (void 0 === t && (t = null), void 0 === i && (i = null), void 0 === r && (r = !0), window.isReport) {
				var s = window.loginWay ? 1 : 0,
					n = {
						type: e,
						counter: window.pfID,
						env: window.game + "|" + s,
						time: Date.parse((new Date).toString()) / 1e3
					};
				n.sign = (new md5).hex_md5(e + n.env + n.time + window.pfID + "ddcqweb");
				var o = egret.getDefinitionByName("app.EntityMgr");
				if (t && o) {
					var h = o.ins().getPayer;
					h && h.propSet && (t.roleName = h.propSet.getName(), t.level = h.propSet.getLevel(), t.zsLevel = h.propSet.getZSLevel(), t.sex = h.propSet.getSex(), t.job = h.propSet.getAP_JOB(), t.guildName = h.propSet.getGuildName());
					var a = egret.getDefinitionByName("app.LocationProperty");
					t.uid = a.openID, t.roleId = a.roleId, t.serverId = a.srvid, t.serverName = a.srvname
				} else t = {};
				if (void 0 == t.roleId && (t.roleId = ""), t.serverAlias = window.userInfo.server ? window.userInfo.server : "", i)
					for (var l in i) t[l] = i[l];
				if (window.isReportPF && (n.data = t, window.ReportingFunction(n)), t)
					for (var l in t) t[l] = encodeURIComponent(t[l]);
				n.data = t;
				var u = JSON.stringify(n);
				this.msgAry.push(u), n = null, this.updateTime || (this.callbackFun(), this.updateTime = egret.setInterval(this.callbackFun, this, 1e3))
			}
		}, e.prototype.callbackFun = function() {
			if (this.msgAry.length || (egret.clearInterval(this.updateTime), this.updateTime = 0), this.msgAry.length) {
				var e = this.msgAry.shift(),
					t = new egret.HttpRequest;
				t.open(window.reportUrl + "?msg=" + e, egret.HttpMethod.GET), t.send()
			}
		}, e
	}();
	e.ReportDataMgr = i, __reflect(i.prototype, "app.ReportDataMgr")
}(app || (app = {}));
var ResDirEnum = function() {
	function e() {}
	return e.RES_RESOURCE = "resource/", e.RES_RESPUBLISH = "resource_Publish/", e.RES_DIR = "res/", e
}();
__reflect(ResDirEnum.prototype, "ResDirEnum");
var app;
! function(e) {
	var t = function(e) {
		function t() {
			return e.call(this) || this
		}
		return __extends(t, e), t.prototype.dataChanged = function() {
			null == this.dataInfo && (this.width = 174, this.height = 48, this.imgBg = new eui.Image("login_qfbg"), this.addChild(this.imgBg), this.imgState = new eui.Image("login_dian_2"), this.imgState.scaleX = .8, this.imgState.scaleY = .8, this.imgState.left = 14, this.imgState.verticalCenter = -1, this.addChild(this.imgState), this.serverText = new eui.Label, this.serverText.size = 18, this.serverText.left = 40, this.serverText.verticalCenter = 0, this.serverText.stroke = 1, this.serverText.strokeColor = 0, this.serverText.textColor = 16777215, this.addChild(this.serverText), this.isTuiJian = new eui.Image("login_tuijian"), this.isTuiJian.right = 0, this.addChild(this.isTuiJian)), this.dataInfo = this.data, this.imgState.source = 4 != this.data.type ? "login_dian_" + this.data.type : "login_dian_1", this.serverText.text = this.data.serverName
		}, t
	}(eui.ItemRenderer);
	e.ServerItem = t, __reflect(t.prototype, "app.ServerItem")
}(app || (app = {}));
var ThemeAdapter = function() {
	function e() {}
	return e.prototype.getTheme = function(e, t, i, r) {
		function s(e) {
			t.call(r, e)
		}

		function n(t) {
			t.resItem.url == e && (RES.removeEventListener(RES.ResourceEvent.ITEM_LOAD_ERROR, n, null), i.call(r))
		}
		var o = this;
		if ("undefined" != typeof generateEUI) egret.callLater(function() {
			t.call(r, generateEUI)
		}, this);
		else if ("undefined" != typeof generateEUI2) RES.getResByUrl("resource/gameEui.json", function(e, i) {
			window.JSONParseClass.setData(e), egret.callLater(function() {
				t.call(r, generateEUI2)
			}, o)
		}, this, RES.ResourceItem.TYPE_JSON);
		else if ("undefined" != typeof generateJSON)
			if (e.indexOf(".exml") > -1) {
				var h = e.split("/");
				h.pop();
				var a = h.join("/") + "_EUI.json";
				generateJSON.paths[e] ? egret.callLater(function() {
					t.call(r, generateJSON.paths[e])
				}, this) : RES.getResByUrl(a, function(i) {
					window.JSONParseClass.setData(i), egret.callLater(function() {
						t.call(r, generateJSON.paths[e])
					}, o)
				}, this, RES.ResourceItem.TYPE_JSON)
			} else egret.callLater(function() {
				t.call(r, generateJSON)
			}, this);
		else RES.addEventListener(RES.ResourceEvent.ITEM_LOAD_ERROR, n, null), RES.getResByUrl(e, s, this, RES.ResourceItem.TYPE_TEXT)
	}, e
}();
__reflect(ThemeAdapter.prototype, "ThemeAdapter", ["eui.IThemeAdapter"]);