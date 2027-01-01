# OpenGame｜中文经典游戏库

面向抖音兴趣卡的经典游戏原版移植与中文本地化项目。

## 开发原则

- **原版代码与原版素材必须保留**：以成熟上游游戏仓库为准，不用 AI 生成素材替换原作，不把相似玩法重写成“仿制版”。
- 仅做中文本地化和必要的平台适配：触控输入、屏幕、安全区、生命周期、存档、分享与兴趣卡宿主接入。
- 选品优先考虑经典程度、玩家验证、流传广度、原版完整度和短局体验，不为凑数量降低标准。
- 每款游戏记录上游仓库、版本/提交、原版素材目录、改动边界和实测结果。试点阶段不把许可证核验作为选品阻断门槛，但保留上游来源与项目自带署名信息。
- 发布前必须完成原版玩法回归、触控实测、CLI verify、沙箱预览和真机预览；平台审核通过以创作者中心实际结果为准。
- **抖音兴趣卡发布审核/实机验收 Release Gate（必读）**：[Issue #29](https://github.com/b8vipvip/opengame/issues/29)。任何游戏开发和发布前都必须先读；每次平台审核失败、Feed/沙箱/真机异常及修复证据都必须追加到该 Issue。按其中的项目复用、素材核对、双视口检查、Android 真机验收、CLI precheck/direct submit 和失败闭环执行。

## 100 款候选资源库

见 [docs/CLASSIC-GAME-CATALOG-100.md](docs/CLASSIC-GAME-CATALOG-100.md)，包含 100 款候选游戏及上游代码入口。候选不等于已验证；逐款完成上游运行、移动适配和兴趣卡验收后更新状态。

## 首款试点

首款选择 **Pac-Man 原版移植**，上游代码：[platzhersh/pacman-canvas](https://github.com/platzhersh/pacman-canvas)。项目具有多年版本历史、移动端适配记录，并已导入原版地图/精灵/字体/音频。试点采用沉浸式卡面 + 原版 TypeScript 引擎的 Taro Canvas 2D 运行方式，CLI 完整 verify 与 precheck 已通过；Feed 卡片到游戏预览跳转、幽灵精灵图和首局启动已在浏览器沙箱验证。V1.0.3（V57）已审核通过并上线，修复 Android WebView 的 `structuredClone is not defined` 崩溃。随后在 375×667 发现宿主顶部导航遮挡标题，已在 V1.0.4（V59）增加 24px 安全间距、压缩纵向布局并缩短提示；CLI `verify --full`/`precheck` 与 Chrome 375×667、375×812、330×740 预览通过，V1.0.4 正在平台审核，审核完成前线上仍为 V1.0.3。OpenGame 源码归档、9 项兼容/布局测试及 CI 已合并到 main。抖音 Android App 原生真机复验仍待完成。具体进度与限制见 [games/pacman/PORTING.md](games/pacman/PORTING.md)。

## 工程验收

本仓库的静态检查只能证明本地代码质量，不等同于抖音平台构建、兴趣卡预览、真机体验或平台审核。每款游戏须单独记录这些验收结果。
