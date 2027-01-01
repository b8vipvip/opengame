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

## 2027-01-01 V1.0.5 / V60：修复旧 Android WebView 全局对象解析

- 用户提供的抖音 Android 客户端实机截图显示 V1.0.4 / V59 仍出现 `structuredClone is not defined`。撤销此前“structuredClone 已修复”的验收结论。
- 根因：`src/lib/structured-clone-compat.js` 之前仅检测 `globalThis` 与 Node `global`。旧 Android WebView 可能没有 `globalThis`，但有浏览器全局 `self` / `window`，旧实现因此得到 null target 并静默跳过 fallback。
- 修复：全局对象解析顺序改为 `globalThis -> self -> window -> global`，确保兼容函数挂到真实浏览器全局对象，支持 SDK 内部未限定名 `structuredClone(...)` 调用；保留原生 structuredClone。
- 新增 VM 回归：将 `globalThis` 显式置为 undefined，令 `self` 指向 browser global，验证全局 `structuredClone` 函数存在、深拷贝成功且修改副本不影响原对象。
- Interest Card CLI commit `aa36ef9c385e932776b1df7b7879a4f1c99ba040`；`verify --full`（含 Taro TT build / lint / typecheck）和 `precheck` 通过。
- OpenGame PR #38 合并 main，merge commit `9b34f9d64ecd979b881e84fb872afc3b5afb867e`；PR CI run #228 success，main push run #229 success。
- V1.0.5 / V60 releaseId `conv_5057171a-3db0-426b-b03f-ca58d703dfb9_ext1798779065915` 已 direct_cli 提交审核。审核完成前线上仍为 V1.0.4 / V59。
- **真机验收未完成**：V60 审核通过后必须重新打开抖音 Android 客户端原作品，确认版本已更新，点击开始游戏，检查不再出现 `structuredClone is not defined`，再验收方向输入、暂停/继续/重开。Issue 保持 open。


## 2027-01-01 V1.0.5 / V60 正式上线后的发布门禁复验

- 创作者中心 `publish check` 返回 `canSubmit=true`、`blockingReasons=[]`；`latestVersion` 与 `onlineVersion` 均为 V1.0.5 / V60，`status=success`、`platStatus=100`、`publishFinishTime` 有值。项目复用原作品 `card_7725311032822090547_ext`，未创建重复作品；封面已发布后锁定（`coverEditable=false`），本轮未尝试更换封面。
- `interest-card-cli verify --full` 完整验证通过（退出码 0）：主应用 Taro、OpenCard、服务端 lint/typecheck/build、OpenCard 结构与 Lynx CSS 检查、Feed schema、包体积与动态端口检查均通过；小程序包 523.8 KB，OpenCard 包 284.9 KB，均低于 16 MB 限制。
- `interest-card-cli precheck` 通过（退出码 0，`directEligible=true`，`dirty=false`）；sandbox-in-prod、media-signature-expiry、media-cdn-domain 均通过。数据库迁移检查因本项目没有业务数据库初始化而按预检规则跳过，不是失败。
- `interest-card-cli publish check` 全部 18 项检查通过：作品、图标、封面、Feed、背景音乐、资源、版本、precheck 和同步状态均通过；`publishChannel=direct_cli`。现有线上版本仍是 V60，本轮未做无内容的空版本号递增。
- Chrome 兴趣卡预览在 375×667、375×812 两个视口稳定渲染。Feed「开始游戏」按钮点击后正确发出平台 `FEED_CARD_PREVIEW:NAVIGATE_TO_MINIPROGRAM` 跳转消息并进入 `pages/index/index` 落地页。
- 落地页点击开始后游戏实际运行：得分变化、关卡 1、生命 3，原版迷宫和四只幽灵显示；暂停、继续、重新开始均完成浏览器回归。测试期间因未持续操作，游戏按规则发生碰撞/生命扣减，不属于代码异常。
- 浏览器控制台 `exception=0`，未复现 `structuredClone is not defined`。仍观察到上游游戏引擎高频 debug/log 输出（测试窗口 8 秒内约 2606 条 console 记录）；本轮没有擅自改写上游日志或游戏逻辑。若后续做性能降噪，需单独制定方案并保持原版行为。
- **未完成：抖音 Android App 真机复验**。需在客户端打开同一原作品，确认实际加载 V60，点击开始游戏并实测方向控制、暂停/继续/重开、连续运行、返回重进；完成前状态为“已开发，待真机验收”，不能关闭发布验收 Issue。
- **官方飞书规范正文尚未同步**：仓库临时门禁已登记用户提供的 Wiki URL，但当前连接无法读取正文。收到 Markdown/PDF/DOCX 原文后，逐条映射到本游戏并补齐官方规范验收证据；本次复验不宣称已核对不可见的官方条款。


## 2027-01-01 V61 / V1.0.6 真机问题复现与修复记录

- 用户提供 Android 抖音实机截图：Feed 首屏图标/标题/副标题/CTA 垂直布局不平衡；游戏迷宫中豆子出现跨行白色斜线，原本应为独立小圆点。
- 根因：上游 `src/game/pacman-engine/game/render/render.ts` 的 `drawPill()` 先调用 `context.arc()`，再 `moveTo()`。Canvas 会把当前子路径末点连接到下一圆弧起点，造成贯穿迷宫的白色连线。
- 修复：每个豆子在 `arc()` 前先 `moveTo(centerX + pillSize, centerY)`，令圆弧从自身起点开始；保留上游迷宫、豆子半径、角色、幽灵 AI、碰撞和玩法，不替换原版美术。
- Feed/OpenCard 布局：使用同一宿主安全区域列对齐主视觉与 CTA；图标最大尺寸从 150px 降为 112px，主视觉组在可用高度中垂直居中，标题 26px、副标题 14px；CTA 统一宽度、52px 高。原版图标保留。
- 项目同步提交：`d1ece4e3238a1088229c1fa5cd95dfcd8a405213`；同一原作品/项目 ID `card_7725311032822090547_ext`，作品 itemId `7725375174303878400`，没有新建重复作品。
- CLI `verify --full` 通过（退出码 0）；Taro TT build、OpenCard build/lint/TypeScript、Feed schema、包体积检查通过。`precheck` 通过，`directEligible=true`、`dirty=false`；`publish check` 18 项全部通过。
- Chrome Feed 375×812、375×667 两个视口均稳定渲染。游戏落地页点击开始后得分由 0 增至 60、关卡 1、生命 3；修复后截图可见每颗豆子为独立圆点，跨迷宫斜线消失；`exception=0`。这属于浏览器回归，不能替代 Android 抖音 App 真机复验。
- PR #40 已合并，merge commit `005e4467d8aa62ade2c0b46c150d8a7f66c8ad19`；main Actions run #236 已完成，结论 `success`。
- 已向原作品直接提交 V61 / V1.0.6：releaseId `conv_5057171a-3db0-426b-b03f-ca58d703dfb9_ext1798783518400`，submitTime `1798783518`，当前状态仍为 `auditing`（version audit 运行中，前置 lifecycle/base-info/review-env/code 检查均成功且无失败原因）。审核期间线上仍保持 V60 / V1.0.5；未将审核中版本标记为正式上线。
- 静态封面 `coverEditable=false`（`COVER_LOCKED_AFTER_PUBLISH`），因此本次不谎称已替换封面图片；修改的是兴趣卡 Feed 页面布局。当前作品可复用，未删除原作品、未重建，避免中断已发布链接。
- 待完成：V61 平台审核最终结果；V61 审核通过后用户在抖音 Android App 重新打开原作品，验收实际版本、方向控制、豆子显示、暂停/继续/重开、返回重进。状态为“浏览器回归通过，Android 真机复验待用户确认”。


## 2027-01-01 V62 游戏生命周期、摇杆与横向布局

- SentinelX 沙箱日志显示此前开发服务器已休眠，旧日志并非用户 Android 运行时日志；当前兴趣卡工程未初始化业务数据库/遥测服务，不能从后台读取用户手机的逐次操作事件或崩溃数据。浏览器旧记录 exception=0，仅代表浏览器预览，不代表 Android App。
- 源码根因：页面仅在 useReady 创建 Game，却在 useDidHide 直接 destroy 并置空；没有 useDidShow 重建 Canvas。Taro useReady 只触发一次，返回页面后 gameRef 为空，控制按钮无效。
- 第二个生命周期缺陷：引擎递归 setTimeout 没有统一句柄与 generation fencing；暂停/销毁/快速恢复时可能遗留旧回调。新增单链可取消 scheduler，暂停/隐藏/结束/销毁时清理，继续/重新开始只启动一条循环。
- 修复页面在 hide 时暂停并保留 Game、分数、关卡、生命与角色位置，清空旧 Canvas context；show 时重新查询 Canvas node/context/rect 并重绘，再按隐藏前的运行状态恢复。人工暂停和 Game Over 状态不自动恢复；异步查询用 epoch 使过期回调失效。
- Timer start/stop 改为幂等，修复 forcePause 与 pauseAndShowMessage 双重 stop 导致时间累计异常；Pac-Man reset 清理方向缓存、强化状态和嘴部动画状态。
- 四方向按钮改为模拟摇杆，支持触摸跟手、四向阈值判定与松手回中；保留方向 API 和原版玩法。
- 横向窗口自适应为左侧迷宫、右侧操作区布局。官方抖音文档明确普通小程序只支持竖屏，小游戏专属 tt.setDeviceOrientation 不能直接用于本兴趣卡小程序；因此本版提供横向 viewport 自适应，不伪称能强制手机物理旋转。来源：https://partner.open-douyin.com/docs/resource/zh-CN/mini-app/develop/framework/general-configuration 及 https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/api/javascript-api/device/orientation/tt-set-device-orientation。
- 新增真实 scheduler 单元测试：覆盖重复排帧拒绝、句柄 0 可取消、取消后的旧回调失效、恢复后单次执行；新增页面生命周期、摇杆触摸与横向布局回归。
- 待验证：完整 CLI 构建、Android 抖音真机 hide/show、连续暂停/继续/重开、摇杆触摸方向、不同宽高横向布局。不得把浏览器测试标记为 Android 真机验收。


## V62 release submission status (2027-01-01)

- Main merge: PR #41, squash commit `5e477b79094d4fdbb38bd14de14398e4264cd76c`; GitHub Actions run #243 succeeded.
- Existing Douyin work was updated in place, no duplicate project: `card_7725311032822090547_ext`.
- V62 changes were pushed to the existing work at CLI commit `66be51c0063060bc05b6ef9398613a7b53e7fa76`; full CLI verify exit code 0, precheck directEligible=true, publish submit accepted.
- Platform assigned code V65 / V1.0.7 (releaseId `conv_5057171a-3db0-426b-b03f-ca58d703dfb9_ext1798791289067`), currently `auditing`; prepare/base-info/review-env/code checks passed, version audit is still running with no failReason. V61 / V1.0.6 remains the live online version until V1.0.7 approval completes.
- SentinelX browser preview confirmed Start -> Pause -> Continue -> Restart with expected overlay/control states and exception=0. Native Android App hide/show and actual joystick touch remain pending device acceptance.
