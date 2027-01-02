# 十款经典游戏统一发布批次（2027-01-02）

本批次目标为十款独立抖音兴趣卡作品：先前已创建的像素鸟、小行星、贪吃蛇三个项目保持未确认；新增七款先完成源码与适配准备，再统一创建/预检/提交并一次性发送全部首次确认入口。不得复用/覆盖已有吃豆人、Hextris、跳一跳、2048 或三消项目。

| 游戏 | 独立项目 | 上游 | 状态 |
|---|---|---|---|
| 像素鸟 Clumsy Bird | `card_7726035716622584602_ext` | `ellisonleao/clumsy-bird@fae3d487d5102af29fb3f78431cbd45e9b83aed3` | 新建完成，适配/验收中 |
| 经典小行星 Asteroids | `card_7726035930411862811_ext` | `dmcinnes/HTML5-Asteroids@930301cbda83ed3b120f64b801d937d077ee2da0` | 新建完成，适配/验收中 |
| 经典贪吃蛇 Snake | `card_7726036247742892826_ext` | `xurxodiz/snake@049bc4c3e0b02d79109e0572496aba1db5b4e81e` | 新建完成，适配/验收中 |

## 发布门禁

每款独立完成上游来源归档、原版玩法分析、双端 DESIGN、中文化、Canvas 2D 适配、CLI verify、卡面与落地页浏览器操作验收、封面/图标原版素材检查、precheck 和发布检查。首次发布确认链接由账号持有人在创作者中心完成；十款分别确认，但同一批次集中发送链接。平台审核状态单独记录，不把提交成功写成审核通过。

## 批次验收状态

- [ ] 十款原版核心玩法一致性
- [ ] 十款卡面首屏即能操作，约 30 秒代表性体验
- [ ] 十款完整落地页暂停、继续、重开、退出重进
- [ ] 375×812 与 375×667 布局检查
- [ ] Feed 滑动误触过滤
- [ ] 原版图标、背景、角色/精灵、音效逐项核对
- [ ] 十款独立预检、统一批次提交及审核结果

## 兴趣卡适配代码

每款目录的 `interest-card/` 保存当前实际发布项目使用的游戏引擎、原版资源映射、OpenCard 卡面组件、完整落地页、Feed 配置和性能自检报告。运行时依赖由各项目自身配置提供。

- 像素鸟项目：`card_7726035716622584602_ext`，代码版本 V24。
- 经典小行星项目：`card_7726035930411862811_ext`，代码版本 V25。
- 经典贪吃蛇项目：`card_7726036247742892826_ext`，代码版本 V21。


## 第二批七款候选（2027-01-02）

| 游戏 | 上游仓库 | 固定提交 | 状态 |
|---|---|---|---|
| 俄罗斯方块 Tetris | `Aerolab/blockrain.js` | `ba6d4192370d2ce4f75ce31796f345eb5711b489` | 源码固定；原版 DOM/CSS 引擎移动端适配待做 |
| 经典打砖块 Ball And Wall | `budnix/ball-and-wall` | `c69db7ed8805cfea84e7cab813234dcebb49fa3b` | 源码固定；只采用作者声明可免费使用的 Space 原版素材 |
| 扫雷 Minesweeper | `bocaletto-luca/Mine-Sweeper` | `ca25a4f64a9a57ddd6a5676f76f22866d634f14a` | 源码固定；触控长按/棋盘缩放适配待做 |
| 打鸭子 Duck Hunt | `MattSurabian/DuckHunt-JS` | `5a28db7442ebc7dc8060342413df24c0319f4190` | 源码固定；原版 Pixi 精灵/音效保留，宿主适配待做 |
| 乒乓球 Pong | `SMenigat/html5-pong` | `1305b3ecb4966a033e2c83e8a215be90b1fa469a` | 源码固定；Canvas 触控适配待做 |
| 四子棋 Connect Four | `kenrick95/c4` | `a572b2af70bd8e0ef4568a6fc688dde2a2d8d131` | 源码固定；TypeScript 工作区构建待做 |
| 西蒙记忆 Simon | `gamedolphin/follow_me_JavaScript_simon_clone` | `a2a2c22c2b1354672c181dc2e03bc8f87da5079c` | 源码固定；Phaser 2 移动触控适配待做 |

- 七款均有独立 `UPSTREAM.md`、`game-analysis.md` 和 `DESIGN.md`；六款原版 JS 语法检查通过，Connect Four 使用 TypeScript，尚未安装其 Node 24 / Yarn 4 工具链完成构建。
- 排除：`basicallydan/skifree.js` README 明确标记 Work in Progress；`ondras/custom-tetris` 的攻击者/防守者自定义规则并非标准俄罗斯方块，改选 Blockrain.js；Couchfriends Breakout 依赖外部多人 API，改选可独立运行的 Ball And Wall。
- 账号项目额度：创作者中心现有 5/5 个项目，创建接口拒绝新项目；平台提示发布 3 个作品到 Feed 后额度升至 9。当前三款待确认项目按用户指示保持未确认，未尝试绕过额度或删除既有作品。
- 因账号额度限制，七款目前是源码归档与设计准备，不是七个已创建的抖音项目；双端兴趣卡适配、CLI `verify --full`、precheck、Feed 验收、Android 抖音真机验收及首次发布确认均未完成。
