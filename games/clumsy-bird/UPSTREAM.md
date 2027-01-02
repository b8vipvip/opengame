# 像素鸟（Clumsy Bird）上游记录

- 上游：<https://github.com/ellisonleao/clumsy-bird>
- 固定提交：`fae3d487d5102af29fb3f78431cbd45e9b83aed3`（2017-06-16）
- 引擎：MelonJS 4.0.0（`upstream/js/melonJS-min.js`）
- 原始入口：`upstream/index.html`；主游戏 bundle：`upstream/build/clumsy-min.js`
- 主要源码：`upstream/js/game.js`、`upstream/js/screens/{title,play,gameover}.js`、`upstream/js/entities/*`
- 原版资源：`upstream/data/img/*`、`upstream/data/sfx/*`、`upstream/data/bgm/*`、`upstream/data/css/*`
- 许可证：上游 `upstream/LICENSE.md`（GPL-3.0）；保留原始声明与来源。
- 适配原则：保留 Flappy Bird 式单键拍翼、重力、管道间隙、碰撞、计分、死亡/重开规则及原始美术/音效；仅将按键改为触摸，并将可见提示翻译为简体中文。
