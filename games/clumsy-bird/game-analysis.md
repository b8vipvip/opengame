# 游戏分析：像素鸟（Clumsy Bird）

- 原作：Clumsy Bird，Ellison Leão；上游与提交见 `UPSTREAM.md`。
- 引擎：MelonJS 4.0.0，Canvas 渲染；入口 `upstream/index.html`。
- 核心代码：`upstream/js/screens/play.js` 管理开局与游戏场景；`upstream/js/entities` 管理鸟、管道、地面和 HUD；打包产物 `upstream/build/clumsy-min.js`。
- 资产：`upstream/data/img/bg.png`、`clumsy.png`、`pipe.png`、`ground.png`、`getready.png`、`gameover.png` 等；音效与音乐位于 `upstream/data/sfx`、`upstream/data/bgm`。

## 原作玩法与反馈

玩家触摸/点击使小鸟向上拍翼；松开后重力使小鸟下落。穿过上下管道间隙得分，撞到管道、地面或边界触发死亡和结算，可重新开始。保留原作速度、重力、碰撞框、管道生成间隔与计分规则；不得为适配移动端而改变难度曲线。

## DOM 与引擎分工

| 功能 | 原作实现 | 复刻归属 | 宿主通信 |
|---|---|---|---|
| 鸟/管道/地面绘制、动画 | MelonJS Canvas | Canvas 2D 游戏模块，使用原版精灵与背景资源 | 游戏内 |
| 拍翼输入 | MelonJS pointer/touch | 宿主转发触摸开始/点击 | 传 flap |
| 分数/最高分/结算 | 原作 HUD/游戏状态 | 游戏 HUD 按原位置绘制 | 通过状态回调同步 |
| 暂停/重开/音效 | 原作游戏状态与音频 | 游戏实例控制，宿主按钮转发 | pause/resume/restart/mute |

## 缺口与适配路线

原作依赖浏览器 DOM 和 MelonJS 自动初始化，不能直接把原 HTML 入口嵌入兴趣卡。采用 Canvas 2D 宿主适配，逐项沿用原作逻辑和资源；需对照上游 `play.js`、实体代码和原版资源验证。原版 bundle 与源码完整保存在 `upstream/`，任何未迁移的引擎行为标记待验收。
