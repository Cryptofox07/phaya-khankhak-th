// FesStyleCutin.js Ver.1.3.0
// MIT License (C) 2023 あわやまたな
// http://opensource.org/licenses/mit-license.php

/*:
* @target MZ MV
* @plugindesc Enables Maker Fes style cut-in.
* @author あわやまたな (Awaya_Matana)
* @url https://awaya3ji.seesaa.net/article/496731308.html
* @help Ver.1.3.0
* Portraits and animations are displayed when using skills.
*
* 【Plugin Command】
* You can change the portrait as the story progresses.
*
* 【Plugin Command (MV)】
* fesStyleCutin changePortrait (Actor ID) (Filename) (X) (Y)
* You can change the portrait as the story progresses.
* You can omit the X and Y coordinates.
*
* 【Note】
* <fesStyleCutin>
* A cut-in is inserted by typing in the skill note.
*
* @command changePortraitImage
* @text Change Portrait Image
* @desc Change portrait.
*
* @arg portrait
* @text Portrait
* @desc Leave the coordinates blank and keep the status quo
* @type struct<portrait>
* @default {"x":"","y":""}
*
* @param se
* @text SE
* @desc SE that plays at the start of cut-in
* @type struct<se>
* @default {"name":"Flash2","volume":"90","pitch":"100","pan":"0"}
*
* @param pictureId
* @text Picture ID
* @desc Picture ID used for portrait display
* @default 1
* @type number
*
* @param animationId
* @text Animation
* @desc An animation played in the cut-in.
* @default 
* @type animation
*
* @param cutinDuration
* @text Cutin Duration
* @desc Specifies the overall cut-in time.
* Up to Ver.1.2.1, it is 60.
* @default 48
* @type number
*
* @param resultPortraits
* @text FesStyleResult's Portraits
* @desc If FesStyleResult exists, use its portraits.
* @default true
* @type boolean
*
* @param portraitSettings
* @text Portrait Settings
* @desc Set the basic parameters for portrait display.
* @type struct<portraitSettings>
* @default {"barsHeight":"96","gradientWidth":"96","barsOpacity":"192","offsetX":"-48","offsetY":"174","slideDuration":"8"}
*
* @param portraits
* @text Portraits
* @desc Select a portrait to use for each actor.
* @type struct<portrait>[]
*
*/

/*:ja
* @target MZ MV
* @plugindesc ツクールフェス風のカットインを使用可能にします。
* @author あわやまたな (Awaya_Matana)
* @url https://awaya3ji.seesaa.net/article/496731308.html
* @help スキル使用時に立ち絵とアニメーションが表示されます。
*
* 【プラグインコマンド】
* 物語の進行に合わせて立ち絵を差し替えられます。
*
* 【プラグインコマンド（MV）】
* fesStyleCutin changePortrait アクターID ファイル名 X座標 Y座標
* 物語の進行に合わせて立ち絵を差し替えられます。
* X座標、Y座標は省略できます。
*
* 【メモ】
* <fesStyleCutin>
* スキルのメモに入力する事でカットインが挿入されます。
*
* [更新履歴]
* 2023/01/14：Ver.1.0.0　公開。
* 2023/01/29：Ver.1.1.0　MV対応。
* 2023/03/04：Ver.1.1.1　ツクフェス戦闘時の演出をMZ向けに省略。
* 2023/04/09：Ver.1.2.0　アニメーション、立ち絵をプリロードするようにしました。
* 2024/01/28：Ver.1.2.1　FesStyleResultの立ち絵を使用できるようにしました。
* 2026/02/18：Ver.1.3.0　カットイン全体のフレーム数を指定可能にしました。挙動修正。
*
* @command changePortraitImage
* @text 立ち絵の変更
* @desc 立ち絵を変更します。
*
* @arg portrait
* @text 立ち絵
* @desc 座標は空欄で現状維持
* @type struct<portrait>
* @default {"x":"","y":""}
*
* @param se
* @text 効果音
* @desc カットイン時に流れるSE
* @type struct<se>
* @default {"name":"Flash2","volume":"90","pitch":"100","pan":"0"}
*
* @param pictureId
* @text ピクチャID
* @desc 立ち絵表示に使うピクチャID
* @default 1
* @type number
*
* @param animationId
* @text アニメーション
* @desc カットインで再生されるアニメーションです。
* @default 
* @type animation
*
* @param cutinDuration
* @text カットイン時間
* @desc カットイン全体の時間を指定します。
* Ver.1.2.1までは60。
* @default 48
* @type number
*
* @param resultPortraits
* @text FesStyleResultの立ち絵
* @desc FesStyleResultが存在する場合はその立ち絵を使用します。
* @default true
* @type boolean
*
* @param portraitSettings
* @text 立ち絵表示設定
* @desc 立ち絵表示の基本となるパラメータを設定します。
* @type struct<portraitSettings>
* @default {"barsHeight":"96","gradientWidth":"96","barsOpacity":"192","offsetX":"-48","offsetY":"174","slideDuration":"8"}
*
* @param portraits
* @text 立ち絵
* @desc アクター毎に使用する立ち絵を選択します。
* @type struct<portrait>[]
*
*/

/*~struct~se:
*
* @param name
* @type file
* @dir audio/se
*
* @param volume
* @type number
* @default 90
*
* @param pitch
* @type number
* @default 100
*
* @param pan
* @type number
* @min -100
* @default 0
*
*/

/*~struct~portrait:
*
* @param actorId
* @text Actor
* @desc Select an actor.
* @type actor
*
* @param filename
* @text Portrait
* @desc Select a portrait to use for each actor.
* @type file
* @dir img/pictures
*
* @param x
* @text X
* @type number
* @default 0
* @min -99999
*
* @param y
* @text Y
* @type number
* @default 0
* @min -99999
*
*/

/*~struct~portrait:ja
*
* @param actorId
* @text アクター
* @desc アクターを選択します。
* @type actor
*
* @param filename
* @text 立ち絵
* @desc アクター毎に使用する立ち絵を選択します。
* @type file
* @dir img/pictures
*
* @param x
* @text X座標
* @type number
* @default 0
* @min -99999
*
* @param y
* @text Y座標
* @type number
* @default 0
* @min -99999
*
*/

/*~struct~portraitSettings:
*
* @param barsHeight
* @text Bars Height
* @desc This is the height of the black bars.
* @default 96
* @type number
*
* @param gradientWidth
* @text Gradient Width
* @desc The gradation width of the black bars.
* @default 96
* @type number
*
* @param barsOpacity
* @text Bars Opacity
* @desc This is the opacity of the black bars.
* @default 192
* @type number
*
* @param offsetX
* @text Portrait Offset X
* @desc The distance to offset the portrait from the left edge of the screen.
* @default -48
* @type number
* @min -99999
*
* @param offsetY
* @text Portrait Offset Y
* @desc How much to offset the portrait from the top of the screen.
* @default 174
* @type number
* @min -99999
*
* @param slideDuration
* @text Slide Duration
* @desc Number of slide-in/slide-out frames
* @default 8
* @type number
* @min 1
*
*/

/*~struct~portraitSettings:ja
*
* @param barsHeight
* @text 黒帯の高さ
* @desc 黒帯の高さです。
* @default 96
* @type number
*
* @param gradientWidth
* @text グラデーション幅
* @desc 黒帯のグラデーション幅です。
* @default 96
* @type number
*
* @param barsOpacity
* @text 黒帯の不透明度
* @desc 黒帯の不透明度です。
* @default 192
* @type number
*
* @param offsetX
* @text 立ち絵オフセットX
* @desc 立ち絵を画面の左端からどれくらいずらすか。
* @default -48
* @type number
* @min -99999
*
* @param offsetY
* @text 立ち絵オフセットY
* @desc 立ち絵を画面の上端からどれくらいずらすか。
* @default 174
* @type number
* @min -99999
*
* @param slideDuration
* @text スライド時間
* @desc スライドイン・アウトする時のフレーム数
* @default 8
* @type number
* @min 1
*
*/

'use strict';

{
	//プラグイン名取得。
	const script = document.currentScript;
	const pluginName = document.currentScript.src.match(/^.*\/(.*).js$/)[1];
	const hasPluginCommonBase = typeof PluginManagerEx === "function";
	const useMZ = Utils.RPGMAKER_NAME === "MZ";
	const fesStyleBattle = useMZ && $plugins.some(plugin => Utils.extractFileName(plugin.name) === "FesStyleBattle" && plugin.status);
	const parameters = PluginManager.parameters(pluginName);

	const analyzeAudio = parameter => {
		const params = JSON.parse(parameter);
		for (const param in params) {
			if (param !== "name") {
				params[param] = parseInt(params[param]);
			}
		}
		return params;
	};

	const analyzePortraits = param => {
		if (!param) return [];
		const arrPorts = JSON.parse(param).map(JSON.parse);
		const portraits = [];
		arrPorts.forEach(data => portraits[Number(data.actorId)] = analyzePortrait(data));
		return portraits;
	};

	const analyzePortrait = data => ({ "filename": data.filename, "x": Number(data.x), "y": Number(data.y) });

	const portSetParams = JSON.parse(parameters["portraitSettings"]);

	const cutinSe = parameters["se"] && analyzeAudio(parameters["se"]);
	const animationId = Number(parameters["animationId"]);
	const pictureId = Number(parameters["pictureId"]);
	const cutinDuration = Number(parameters.cutinDuration || 48);

	const barsHeight = Number(portSetParams["barsHeight"]);
	const barsOpacity = Number(portSetParams["barsOpacity"]);
	const gradientWidth = Number(portSetParams["gradientWidth"]);
	const portraitOffsetX = Number(portSetParams["offsetX"]);
	const portraitOffsetY = Number(portSetParams["offsetY"]);
	const slideDuration = Number(portSetParams["slideDuration"]);
	const resultPortraits = useMZ && parameters["resultPortraits"] === "true" && $plugins.some(plugin => Utils.extractFileName(plugin.name) === "FesStyleResult" && plugin.status);

	const portraits = analyzePortraits(parameters["portraits"]);

	if (useMZ) {
		PluginManager.registerCommand(pluginName, "changePortraitImage", function(args) {
			const data = JSON.parse(args.portrait);
			const actor = $gameActors.actor(Number(data.actorId));
			const lastValue = actor.cutinPortrait();
			if (data.x === "") {
				data.x = lastValue ? lastValue.x : 0;
			}
			if (data.y === "") {
				data.y = lastValue ? lastValue.y : 0;
			}
			const value = analyzePortrait(data);
			actor.setCutinPortrait(value);
		});
	}

	const _Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
	Game_Interpreter.prototype.pluginCommand = function(command, args) {
		_Game_Interpreter_pluginCommand.apply(this, arguments);
		if (command === "fesStyleCutin" && args[0] === "changePortrait") {
			const data = {
				"actorId": args[1],
				"filename": args[2],
				"x": args[3],
				"y": args[4]
			};
			const actor = $gameActors.actor(Number(data.actorId));
			const lastValue = actor.cutinPortrait();
			if (!data.x) {
				data.x = lastValue ? lastValue.x : 0;
			}
			if (!data.y) {
				data.y = lastValue ? lastValue.y : 0;
			}
			const value = analyzePortrait(data);
			actor.setCutinPortrait(value);
		}
	};

	//-----------------------------------------------------------------------------
	// Game_Battler

	Game_Battler.prototype.cutinPortrait = function() {
		return null;
	};

	if (resultPortraits) {
		Game_Battler.prototype.cutinPortrait = function() {
			return this.resultPortrait();
		};
	}

	//-----------------------------------------------------------------------------
	// Game_Actor

	const _Game_Actor_initMembers = Game_Actor.prototype.initMembers;
	Game_Actor.prototype.initMembers = function() {
		_Game_Actor_initMembers.call(this);
		if (!resultPortraits) {
			this._cutinPortrait = null;
		}
	};

	Game_Actor.prototype.cutinPortrait = function() {
		return this._cutinPortrait || portraits[this.actorId()] || null;
	};

	Game_Actor.prototype.setCutinPortrait = function(value) {
		this._cutinPortrait = value;
	};

	if (resultPortraits) {
		Game_Actor.prototype.cutinPortrait = function() {
			return this.resultPortrait();
		};

		Game_Actor.prototype.setCutinPortrait = function(value) {
			this.setResultPortrait(value);
		};
	}

	//-----------------------------------------------------------------------------
	// Spriteset_Battle

	const _Spriteset_Battle_createUpperLayer = Spriteset_Battle.prototype.createUpperLayer;
	Spriteset_Battle.prototype.createUpperLayer = function() {
		_Spriteset_Battle_createUpperLayer.call(this);
		this.createFesCutin();
	};

	Spriteset_Battle.prototype.createFesCutin = function() {
		const letterbox = new Sprite_Letterbox();
		this._fesLetterbox = letterbox;
		this.addChild(this._fesLetterbox);
	};

	//-----------------------------------------------------------------------------
	// Sprite_Letterbox

	function Sprite_Letterbox() {
		this.initialize(...arguments);
	}

	Sprite_Letterbox.prototype = Object.create(Sprite.prototype);
	Sprite_Letterbox.prototype.constructor = Sprite_Letterbox;

	Sprite_Letterbox.prototype.initialize = function() {
		Sprite.prototype.initialize.call(this);
		this._boxing = false;
		this._unboxing = false;
		this._duration = 0;
		this.updateFrame();
		this.createBars();
		this.drawBars();
		this.bitmap = null;
	};

	Sprite_Letterbox.prototype.destroy = function(options) {
		this._bars.bitmap.destroy();
		Sprite.prototype.destroy.call(this, options);
	};

	Sprite_Letterbox.prototype.createBars = function() {
		const sprite = new Sprite();
		this._bars = sprite;
		this.addChild(sprite);
		sprite.bitmap = new Bitmap(this.width, this.height);
		sprite.x = this.width / 2;
		sprite.y = this.height / 2;
		sprite.anchor.x = 0.5;
		sprite.anchor.y = 0.5;
		this.visible = false;
	};

	Sprite_Letterbox.prototype.update = function() {
		Sprite.prototype.update.call(this);
		this.updateMove();
	};

	Sprite_Letterbox.prototype.drawBars = function() {
		const c1 = `rgba(0, 0, 0, ${barsOpacity/255})`;
		const c2 = 'rgba(0, 0, 0, 0)';
		const h1 = barsHeight - gradientWidth;
		const h2 = gradientWidth;
		const bitmap = this._bars.bitmap;
		bitmap.fillRect(0, 0, this.width, h1, c1);
		bitmap.fillRect(0, this.height - h1, this.width, h1, c1);
		bitmap.gradientFillRect(0, h1, this.width, h2, c1, c2, true);
		bitmap.gradientFillRect(0, this.height - barsHeight, this.width, h2, c2, c1, true);
	};

	Sprite_Letterbox.prototype.updateFrame = function() {
		this.setFrame(0, 0, Graphics.width, Graphics.height);
	};

	Sprite_Letterbox.prototype.box = function() {
		if (!this.visible || this._unboxing) {
			this.visible = true;
			this._boxing = true;
			this._unboxing = false;
			this._duration = slideDuration;
			this.opacity = 0;
		}
	};

	Sprite_Letterbox.prototype.unbox = function() {
		if (this.visible || this._boxing) {
			this._unboxing = true;
			this._boxing = false;
			this._duration = slideDuration;
			this.opacity = 255;
		}
	};

	Sprite_Letterbox.prototype.updateMove = function() {
		if (this._duration > 0) {
			const d = this._duration;
			if (this._boxing) {
				this.opacity = 255 - ((255 - this.opacity) * (d - 1)) / d;
			}
			if (this._unboxing) {
				this.opacity = (this.opacity * (d - 1)) / d;
			}
			this._duration--;
			if (this._duration === 0) {
				if (this._unboxing) {
					this.visible = false;
				}
				this._unboxing = false;
				this._boxing = false;
			}
		}
	};

	//-----------------------------------------------------------------------------
	// Window_BattleLog

	const _Window_BattleLog_initialize = Window_BattleLog.prototype.initialize;
	Window_BattleLog.prototype.initialize = function(rect) {
		_Window_BattleLog_initialize.call(this, rect);
		this._cutinPortraitName = "";
	};

	const _Window_BattleLog_startAction = Window_BattleLog.prototype.startAction;
	Window_BattleLog.prototype.startAction = function(subject, action, targets) {
		const item = action.item();
		const portrait = subject.cutinPortrait();
		if (item.meta && item.meta["fesStyleCutin"]) {
			if (portrait && portrait.filename) {
				const isReady = this.preloadCutin(subject);
				if (!isReady || fesStyleBattle) this.push("setupCutin", subject);
				if (fesStyleBattle) {
					this.push("waitForStatusMovement");
				}
				this.push("startCutin", subject, targets.clone());
				this.push("endCutin");
				this.push("eraseCutin", targets.clone());
			} else {
				this.push("startEnemyCutin");
			}
		}
		_Window_BattleLog_startAction.apply(this, arguments);
	};
	Window_BattleLog.prototype.preloadCutin = function(subject) {
		const animation = $dataAnimations[animationId];
		if (animation && useMZ && !this._spriteset.isMVAnimation(animation)) {
			EffectManager.load(animation.effectName);
		}
		return ImageManager.loadPicture(this.fileName(subject)).isReady();
	};

	const _Window_BattleLog_updateWaitMode = Window_BattleLog.prototype.updateWaitMode;
	Window_BattleLog.prototype.updateWaitMode = function() {
		let waiting = false;
		switch (this._waitMode) {
			case "loadBitmap":
				const filename = this._cutinPortraitName;
				waiting = !!name && !ImageManager.loadPicture(filename).isReady();
				break;
			case "statusMovement":
				waiting = SceneManager._scene.statusWindowX() !== SceneManager._scene._statusWindow.x;
				break;
		}
		return waiting || _Window_BattleLog_updateWaitMode.call(this);
	};

	Window_BattleLog.prototype.setupCutin = function(actor) {
		if (fesStyleBattle) {
			BattleManager.hideLogWindow();
			BattleManager.hideStatusWindow();
		}
		const filename = this.fileName(actor);
		const bitmap = ImageManager.loadPicture(filename);
		if (!bitmap.isReady()) {
			this.waitForLoad(filename);
		}
	};

	Window_BattleLog.prototype.waitForLoad = function(filename) {
		this.setWaitMode("loadBitmap");
		this._cutinPortraitName = filename || "";
	};

	Window_BattleLog.prototype.waitForStatusMovement = function() {
		this.setWaitMode("statusMovement");
	};

	Window_BattleLog.prototype.startCutin = function(subject, targets) {
		if (cutinSe) {
			AudioManager.playSe(cutinSe);
		}
		this._spriteset._fesLetterbox.box();
		this.slideInPortrait(subject);
		const animation = $dataAnimations[animationId];
		if (useMZ && animation) {
			this._spriteset.createAnimationSprite(targets, animation, false, 0);
		} else if (animation) {
			targets.forEach(target => {
				target.startAnimation(animationId, false, 0);
			});
		}
		this._waitCount = Math.max(cutinDuration - slideDuration - 1, 0);
	};

	Window_BattleLog.prototype.startEnemyCutin = function() {
		if (cutinSe) {
			AudioManager.playSe(cutinSe);
		}
		$gameScreen.startFlash([255, 255, 255, 255], 12);
		if (fesStyleBattle) {
			BattleManager.hideLogWindow();
		}
	};

	Window_BattleLog.prototype.endCutin = function(subject, targets) {
		this._spriteset._fesLetterbox.unbox();
		this.slideOutPortrait();
		this._waitCount = Math.max(slideDuration - 2, 0);
	};

	Window_BattleLog.prototype.slideInPortrait = function(actor) {
		if (actor) {
			const filename = this.fileName(actor);
			const x = this.portraitX(actor);
			const y = this.portraitY(actor);
			const bitmap = ImageManager.loadPicture(filename);
			const duration = slideDuration;
			$gameScreen.showPicture(pictureId, filename, 0, -bitmap.width, y, 100, 100, 255, 0);
			this.movePortrait(x, y, duration);
		}
	};

	Window_BattleLog.prototype.slideOutPortrait = function() {
		const pic = $gameScreen.picture(pictureId);
		if (pic) {
			const filename = pic.name();
			const bitmap = ImageManager.loadPicture(filename);
			const duration = slideDuration;
			this.movePortrait(-bitmap.width, pic.y(), duration);
		}
	};

	Window_BattleLog.prototype.eraseCutin = function(targets) {
		$gameScreen.erasePicture(pictureId);
		if (useMZ) {
			const sprites = this._spriteset._animationSprites;
			const sprite = sprites.find(s => s._animation.id === animationId);
			if (sprite) {
				this._spriteset.removeAnimation(sprite);
			}
		} else {
			targets.forEach(target => {
				const battlerSprite = this._spriteset.battlerSprites().find(sprite => sprite._battler === target);
				const sprites = battlerSprite._animationSprites;
				const sprite = sprites.find(s => s._animation.id === animationId);
				if (sprite) {
					sprite._duration = 0;
				}
			});
		}
		if (fesStyleBattle) {
			this.callNextMethod();
			this.callNextMethod();
		}
	};

	Window_BattleLog.prototype.portrait = function(actor) {
		return actor.cutinPortrait();
	};

	Window_BattleLog.prototype.fileName = function(actor) {
		const data = this.portrait(actor);
		return data && data.filename || "";
	};

	Window_BattleLog.prototype.portraitX = function(actor) {
		const data = this.portrait(actor);
		const x = data ? data.x : 0;
		const offsetX = portraitOffsetX;
		return x + offsetX;
	};

	Window_BattleLog.prototype.portraitY = function(actor) {
		const data = this.portrait(actor);
		const y = data ? data.y : 0;
		const offsetY = portraitOffsetY;
		return y + offsetY;
	};

	Window_BattleLog.prototype.movePortrait = function(x, y, duration) {
		const pic = $gameScreen.picture(pictureId);
		$gameScreen.movePicture(pictureId, pic.origin(), x, y, pic.scaleX(), pic.scaleY(), pic.opacity(), pic.blendMode(), duration, 2);
	};

}
