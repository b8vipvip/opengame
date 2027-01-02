# 小行星（HTML5 Asteroids）上游记录

- 上游：<https://github.com/dmcinnes/HTML5-Asteroids>
- 固定提交：`930301cbda83ed3b120f64b801d937d077ee2da0`（2016-01-13）
- 引擎：原生 HTML5 Canvas 2D；原始入口 `upstream/index.html`，核心逻辑 `upstream/game.js`。
- 原始资源：`upstream/vector_battle_regular.typeface.js`、`upstream/39459__THE_bizniss__laser.wav`、`upstream/51467__smcameron__missile_explosion.wav`。
- 输入：原作键盘方向、空格开火；`upstream/ipad.js` 含 iPad 触控适配。
- 许可证：上游 `upstream/LICENSE`；保留版权与素材来源说明。
- 适配原则：保留飞船惯性、旋转、推力、子弹、陨石分裂/碰撞、屏幕环绕与计分；将键盘和 jQuery 事件桥接为触摸控件，翻译 UI，不重画/替换原作视觉与音效。
