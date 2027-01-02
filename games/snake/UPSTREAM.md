# 贪吃蛇（Snake）上游记录

- 上游：<https://github.com/xurxodiz/snake>
- 固定提交：`049bc4c3e0b02d79109e0572496aba1db5b4e81e`（2022-11-19）
- 引擎：原生 HTML5 Canvas 2D；原始入口 `upstream/index.htm`，逻辑 `upstream/game.js`、`upstream/lib.js`。
- 玩法：网格移动、吃食物增长、撞墙或撞到自身结束；原始画布 400×400。
- 许可证：上游 `upstream/LICENSE`（MIT）；保留版权与许可文本。
- 兼容性注意：上游 README 提示原演示在现代浏览器中可能失效；需在兴趣卡宿主中修复旧 jQuery/事件依赖并实测。不得将旧演示状态描述为已验收。
- 适配原则：保留原始网格/移动/增长/碰撞规则，改为触摸方向输入，简体中文提示和结算；不改变核心节奏与胜负条件。
