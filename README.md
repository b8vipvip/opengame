# OpenGame｜中文经典游戏库

面向抖音兴趣卡的经典游戏原版移植与中文本地化项目。

## 开发原则

- **原版代码与原版素材必须保留**：以成熟上游游戏仓库为准，不用 AI 生成素材替换原作，不把相似玩法重写成“仿制版”。
- 仅做中文本地化和必要的平台适配：触控输入、屏幕、安全区、生命周期、存档、分享与兴趣卡宿主接入。
- 选品优先考虑经典程度、玩家验证、流传广度、原版完整度和短局体验，不为凑数量降低标准。
- 每款游戏记录上游仓库、版本/提交、原版素材目录、改动边界和实测结果。试点阶段不把许可证核验作为选品阻断门槛，但保留上游来源与项目自带署名信息。
- 发布前必须完成原版玩法回归、触控实测、CLI verify、沙箱预览和真机预览；平台审核通过以创作者中心实际结果为准。
- **抖音兴趣卡发布审核/实机验收 Release Gate（必读）**：[Issue #29](https://github.com/b8vipvip/opengame/issues/29)。任何游戏开发和发布前都必须先读；每次平台审核失败、Feed/沙箱/真机异常及修复证据都必须追加到该 Issue。按其中的项目复用、素材核对、双视口检查、Android 真机验收、CLI precheck/direct submit 和失败闭环执行。

## 抖音兴趣卡创作规范（全仓库必读）

新增游戏、修改玩法/界面/素材、封面/Feed、提审和发布前，必须阅读并执行 [抖音兴趣卡创作规范](docs/DOUYIN-INTEREST-CARD-CREATION-STANDARD.md) 及其官方飞书原文。当前飞书正文尚未能由自动化连接读取，仓库文件已登记来源并建立临时强制门禁；官方条款正文同步完成前，不得猜测具体平台要求。

## 100 款候选资源库

见 [docs/CLASSIC-GAME-CATALOG-100.md](docs/CLASSIC-GAME-CATALOG-100.md)，包含 100 款候选游戏及上游代码入口。候选不等于已验证；逐款完成上游运行、移动适配和兴趣卡验收后更新状态。

## 首款试点

首款选择 **Pac-Man 原版移植**，上游代码：[platzhersh/pacman-canvas](https://github.com/platzhersh/pacman-canvas)。项目具有多年版本历史、移动端适配记录，并已导入原版地图/精灵/字体/音频。试点采用沉浸式卡面 + 原版 TypeScript 引擎的 Taro Canvas 2D 运行方式，CLI 完整 verify 与 precheck 已通过；Feed 卡片到游戏预览跳转、幽灵精灵图和首局启动已在浏览器沙箱验证。V1.0.4（V59）已审核通过并上线，修复了紧凑屏幕宿主导航遮挡。用户实机确认 V59 仍报 `structuredClone is not defined`。根因是旧兼容层只选择 `globalThis` / Node `global`，在缺少 `globalThis` 的旧 Android WebView 中没有找到 `self` / `window`，导致 fallback 没有安装。已在 V1.0.5（V60）将全局对象解析改为 `globalThis -> self -> window -> global`，并加入 VM 测试模拟缺少 globalThis 的浏览器环境；CLI `verify --full`、Taro TT build、precheck 通过，OpenGame PR #38 和主线 CI run #229 通过。V1.0.5（V60）已审核通过并正式上线；2027-01-01 按兴趣卡发布门禁重新执行完整 CLI verify、precheck，均通过；Chrome 375×667、375×812 预览及 Feed→落地页→开始游戏、暂停/继续/重开回归通过，未复现 structuredClone 异常。抖音 Android App 真机验收仍待完成，不能以浏览器预览代替。具体进度与限制见 [games/pacman/PORTING.md](games/pacman/PORTING.md)。

## 工程验收

本仓库的静态检查只能证明本地代码质量，不等同于抖音平台构建、兴趣卡预览、真机体验或平台审核。每款游戏须单独记录这些验收结果。
