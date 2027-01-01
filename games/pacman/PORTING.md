# 经典吃豆人原版移植记录

## 上游代码与成熟度

- 上游仓库：https://github.com/platzhersh/pacman-canvas
- 项目试玩页：http://pacman.platzh1rsch.ch
- 上游版本记录：README 记载 v1.0.6（2022-08-14）；项目历史从 2012 年持续迭代，包含 2014 年手机触控支持、2018 年移除震动 API 等移动适配记录。
- 上游源码：`pacman-canvas.js`、`pacman-canvas.css`、`index.htm`。
- 原版素材：`img/`、`fonts/`、`data/`。
- 原版音频：`mp3/theme.mp3`、`mp3/waka.mp3`、`mp3/die.mp3`、`mp3/powerpill.mp3`、`mp3/eatghost.mp3`；另有对应 WAV 文件。
- 上游说明包含完整的 Pac-Man 玩法、幽灵 AI、路径与难度演进，并有移动端控制支持。

## 原版保留与平台适配边界

- 以该上游仓库的游戏逻辑、地图数据、精灵图、字体、音效和主题音乐为唯一基线。
- 不用 AI 生成 Pac-Man、幽灵、迷宫、道具、封面或图标；不以重新绘制的相似素材替换上游文件。
- 仅做中文本地化、触控/方向键适配、屏幕与安全区适配、宿主生命周期、存档和兴趣卡跳转。
- 沉浸式卡面不接管滑动手势，使用原位方向按钮；落地页保留上游触控体验。
- 平台要求的 `BgMusicUrl` 使用上游自带 `mp3/theme.mp3`，不添加外部或 AI 生成音乐；游戏内保留原版音效。
- 上游音效来源说明记录于 README；试点不将许可证核验作为选品阻断门槛，保留上游来源与项目自带署名信息。

## 首款发布选择

- 选择：**Pac-Man（经典吃豆人）**；2048 不作为首发。
- 选择理由：Pac-Man 是长期流传的街机经典；上游项目有多年版本历史、移动端适配记录、完整素材和可用主题音乐，适合兴趣卡沉浸式作品的强制 BGM 规范。
- 兴趣卡工程：`card_7725311032822090547_ext`（独立新项目）。
- 抖音应用：`tt2792512fb9d4b2dd01`；卡片 App：`tt079c712199da92d122`；卡片类型 `post`；代码版本 `V51`。
- 原版素材：应用图标和游戏内迷宫/幽灵精灵图均来自上游原版素材；封面由真实卡面预览截图和原版 Pac-Man 图标构成，没有使用 AI 生成图片。
- 已修复首局启动问题：开始新局或重新开始时默认向右移动，避免玩家尚未触控时幽灵先追上静止的 Pac-Man。
- CLI 完整 `verify`：通过。Taro、OpenCard、服务端 lint/类型检查、Feed schema、路由一致性、端口探测均通过；小程序包 523.6 KB，OpenCard 包 284.9 KB，均低于 16 MB 限制。
- CLI `precheck`：通过，commit `d7ae1d302de38112737c00013d14e752af8759cb`；适用的资源域名、临时签名和 sandbox 引用检查均通过。数据库迁移规则因本项目无开放域业务服务器而跳过。
- 浏览器预览：Feed 卡片显示中文标题并成功触发到小程序预览；游戏运行 1.2 秒后得分 60、关卡 1、生命 3，原版幽灵精灵图可见。此项是浏览器沙箱验收，不等于抖音真机验收。
- 封面：1080×1920，已保存并同步到平台，使用原版图标和真实卡面预览截图；未使用 AI 生成素材。
- 首次发布：CLI 已提交，创作者中心返回 `awaiting_confirmation`，需要在已登录的创作者中心浏览器点击一次「确认发布」；当前尚不能标记为已发布。
- 真机验收：待使用抖音 App 扫描 CLI 生成的真机预览二维码，确认触控、音效、方向键和页面生命周期后再勾选通过。

## 发布与验收记录

| 环节 | 状态 |
|---|---|
| 原版素材导入与中文界面 | 已开发 |
| 首局启动与默认方向修复 | 已开发 |
| CLI 完整 verify / precheck | 通过 |
| Feed 卡片到小程序预览跳转 | 浏览器通过 |
| 1080×1920 原版素材封面 | 已保存并同步 |
| 创作者中心首次发布确认 | 待点击确认 |
| 抖音真机验收与平台审核 | 待验收 |


## 2027-01-01 V1.0.3 / V57 最终发布与浏览器回归

- 复用原作品 `card_7725311032822090547_ext`，未创建重复作品。
- V1.0.3 / V57 发布成功：代码 commit `ba31d0db811f04d5b7128ddb0ef5b9fb8544caa8`；releaseId `conv_5057171a-3db0-426b-b03f-ca58d703dfb9_ext1798776158992`。平台 creation/sidebar/feed/search 四个场景的 auditStatus 与 publishStatus 均为 100。
- Android 兼容层：`src/lib/structured-clone-compat.js` 在原生 API 缺失时提供 JSON 状态 fallback；`src/app.ts` 在页面初始化前导入；地图数据使用显式克隆，不依赖原生 structuredClone。
- 自动化：兼容性回归 7/7；CLI `verify --full`、`precheck` 通过；OpenGame PR #33 已 squash merge 到 main，merge commit `b2fa7dc19210484a4c03b28c662ad44e0734af01`，PR CI run #211 success。
- Chrome 移动端沙箱：375×667、375×812、330×740 均通过；开始游戏后迷宫与幽灵显示，分数/生命变化；暂停、继续、重新开始和四方向按钮均可触发；exception=0。控制台中的平台 SDK warning 不构成 JS exception。
- **仍待真机验收**：用户需在 Android 抖音 App 中重新打开同一作品，确认线上 V1.0.3 生效，再验证启动、四方向控制、暂停/继续/重开、连续运行及返回重进。Chrome 沙箱预览不能替代抖音 App 真机验收；完成前继续标记“已开发，待验收”。

## 2027-01-01 V1.0.4 / V59 紧凑屏幕安全区域修复

- Chrome 375×667 复测发现宿主关注/操作栏底部仍覆盖页面标题；问题不在游戏画布，而在自定义导航占位高度不足。
- `src/components/custom-nav-space.tsx` 额外预留 24px；`src/pages/index/index.tsx` 将页底留白从 pb-7 调整为 pb-3、标题行 py-3 调整为 py-2，并将说明缩短为单行。
- CLI commit `c4c4f8ec0abe2f84e2e431ddea0ffe209ef17135`；`verify --full`、`precheck` 通过。
- Chrome 375×667、375×812、330×740：标题不再与宿主导航重叠，说明完整可见；开始、暂停、继续、重开及四方向按钮可用；exception=0。
- Node 测试 9/9 通过；OpenGame PR #37 合并 main，merge commit `365ba540bda7a1a20ec4d25ec5f820a94d7b568f`，PR CI run #223 success。
- V1.0.4 / V59 releaseId `conv_5057171a-3db0-426b-b03f-ca58d703dfb9_ext1798777622693` 已提交审核；当前状态 auditing。V1.0.3 / V57 仍为线上版本。
- 抖音 Android App 原生真机复验仍待完成，不能以 Chrome 预览替代。
