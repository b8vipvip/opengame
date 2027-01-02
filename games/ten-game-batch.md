# 十款经典游戏统一发布批次

日期：2027-01-02

## 目标

先保留三个已创建但尚未首次确认的项目；新增七款完成上游源码归档、原作分析和双端兴趣卡适配后，十款统一预检、统一提交，并一次性发送十个确认链接。不得提前确认、提交或发布其中任何一个，除非用户另行明确要求。

## 十款名单

| # | 游戏 | Douyin 项目 ID | 上游 | 当前准备状态 |
|---:|---|---|---|---|
| 1 | 像素鸟 Clumsy Bird | `card_7726035716622584602_ext` | `ellisonleao/clumsy-bird@fae3d487d5102af29fb3f78431cbd45e9b83aed3` | 已创建；待首次确认；此前 V24 链接过期，暂不重发 |
| 2 | 经典小行星 Asteroids | `card_7726035930411862811_ext` | `dmcinnes/HTML5-Asteroids@930301cbda83ed3b120f64b801d937d077ee2da0` | 已创建；待首次确认；此前 V25 链接过期，暂不重发 |
| 3 | 经典贪吃蛇 Snake | `card_7726036247742892826_ext` | `xurxodiz/snake@049bc4c3e0b02d79109e0572496aba1db5b4e81e` | 已创建；待首次确认；此前 V21 链接过期，暂不重发 |
| 4 | 俄罗斯方块 Tetris | 待创建 | `Aerolab/blockrain.js@ba6d4192370d2ce4f75ce31796f345eb5711b489` | 上游固定、分析/设计完成；兴趣卡适配待做 |
| 5 | 经典打砖块 Ball And Wall | 待创建 | `budnix/ball-and-wall@c69db7ed8805cfea84e7cab813234dcebb49fa3b` | 上游固定、分析/设计完成；只用原版 Space episode 素材；兴趣卡适配待做 |
| 6 | 扫雷 Minesweeper | 待创建 | `bocaletto-luca/Mine-Sweeper@ca25a4f64a9a57ddd6a5676f76f22866d634f14a` | 规则引擎与响应式 Canvas 适配器已开发；12 项单测通过；Taro/OpenCard 接入及真机验收待做 |
| 7 | 打鸭子 Duck Hunt | 待创建 | `MattSurabian/DuckHunt-JS@5a28db7442ebc7dc8060342413df24c0319f4190` | 上游固定、分析/设计完成；兴趣卡适配待做 |
| 8 | 乒乓球 Pong | 待创建 | `SMenigat/html5-pong@1305b3ecb4966a033e2c83e8a215be90b1fa469a` | 上游固定、分析/设计完成；兴趣卡适配待做 |
| 9 | 四子棋 Connect Four | 待创建 | `kenrick95/c4@a572b2af70bd8e0ef4568a6fc688dde2a2d8d131` | 规则引擎、深度 4 AI 与响应式 Canvas 适配器已开发；9 项单测通过；Taro/OpenCard 接入及真机验收待做 |
| 10 | 西蒙记忆 Simon | 待创建 | `gamedolphin/follow_me_JavaScript_simon_clone@a2a2c22c2b1354672c181dc2e03bc8f87da5079c` | 序列状态机与原版精灵图 Canvas 适配器已开发；8 项单测通过；Taro/OpenCard 接入、原版音效及真机验收待做 |

## 选型排除

- `basicallydan/skifree.js` README 明确标记为 Work in Progress，不符合成熟度优先要求。
- `ondras/custom-tetris` 是攻击者/防守者自定义规则，不是标准俄罗斯方块；改用 Blockrain.js。
- `Couchfriends/breakout` 的入口依赖外部多人 API；改用可运行的 `budnix/ball-and-wall`，并只采用作者自制且声明可免费使用的 Space Episode 资产，不采用 Pegasus Episode 的第三方购买素材。

## 发布与验收门禁

1. 原版代码、图标、背景、精灵图、音效和动画优先；只做必要中文化、移动触控、生命周期和宿主适配。
2. 每款独立完成 OpenCard 卡面和完整落地页；至少验证 375×667、375×812 两种视口。
3. 完整构建、lint、类型检查、资源检查、CLI `verify --full`、浏览器核心玩法、`precheck` 均通过后，才能进入批次提交。
4. Android 抖音 App 真机验收与浏览器验收分开记录；未实测的项目标记“已开发，待验收”。
5. 十款都达到可提交条件后，再逐款调用 `publish submit` 生成首次确认链接；将十个链接集中发给用户。链接过期则在全部准备完成后统一重新生成。
6. 未得到用户确认前，不点击首次确认、不发布 Feed、不删除任何既有项目。

## 平台项目额度阻塞

截至 2027-01-02 13:05（北京时间），创作者中心项目数为 5/5，`create --blank` 返回 `CARD_CREATE_NOT_ALLOWED`，平台说明成功发布 3 个作品到 Douyin Feed 后额度可升至 9。现有五个项目为三款待确认游戏、六边形消除和经典吃豆人。用户要求暂缓前三款确认，因此七个新增项目暂时无法创建。即使额度提升至 9，仍少于十个独立项目；需要平台进一步提高额度，或用户明确授权释放一个现有项目槽位。不得通过删除项目、提前确认或变更 tenant 绕过限制。

## 七款上游静态审计（2027-01-02）

已新增可重复执行的 `scripts/audit-classics.py`，审计结果保存在 `docs/seven-game-source-audit.json`。七个固定提交均与本地 checkout 一致；六款 JavaScript 入口/内联脚本语法检查通过，四子棋由上游 Actions Test 通过；未发现审计脚本层面的源码/提交不一致。原始资源文件数（图片/音频/字体合计）：Tetris 33、Ball And Wall 924、扫雷 0、Duck Hunt 62、Pong 0、Connect Four 1、Simon 8。

特别风险：Tetris 的 Blockrain 原版依赖 jQuery DOM/CSS，不能直接在抖音小程序运行时注入；必须做宿主渲染/输入适配且保留原作视觉与规则。Pong 上游固定提交未发现 LICENSE 文件，先保留来源与署名信息，按用户的小量试点要求不将其作为当前开发停摆理由，但发布包须保留上游来源声明。Ball And Wall 只采用作者自制且声明可免费使用的 Space Episode 原版素材，不采用 Pegasus Episode。

## 当前状态

七款上游源码已下载至本地 `games/<slug>/upstream/`；每款均有 `UPSTREAM.md`、`game-analysis.md`、`DESIGN.md`。六款 JavaScript 静态语法检查通过；Connect Four 上游 CI Test 通过，本机完整构建仍待 Node 24/Yarn 4 环境。所有七款的独立兴趣卡项目尚未创建，不能称为已完成发布准备或已验收。
