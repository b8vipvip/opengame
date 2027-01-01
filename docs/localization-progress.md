# 汉化执行进度

> **抖音发布审核/实机验收统一门禁：** https://github.com/b8vipvip/opengame/issues/29 。任何游戏开发、集成和发布前必须先阅读；所有审核拒绝原因、Feed/预览/真机异常及修复证据都必须追加到该 Issue。

## 总体状态

- 选源：`bobeff/open-source-games`
- 候选项目：100 款，名单见 `docs/100-game-selection.md`
- 已归档上游简体中文资源：1 / 100（IsoCity；首轮术语/格式修正已提交，仍待运行验收；不计为本项目原创完成汉化）
- 已建立简体中文词典：2 / 100（IsoCity 上游已有词典归档并完成首轮审校修正；Whatajong 新增中文词典；均待运行验收）
- 已完成上游许可证初审：3 / 100（micropolisJS、IsoCity、Whatajong）
- 已建立本地化自动检查：IsoCity 资源键数、字符串叶节点、中文覆盖、空字符串、占位符格式及首轮术语/尺寸格式回归；Whatajong 键、占位符、标记和牌型 token 审计及运行补丁结构检查。
- 说明：候选清单已入库；尚未将上游游戏源码批量复制进本仓库。每款需先确认源码与素材授权，避免把“开源项目”误当成全部资源可再分发。

## 第 01 款：micropolisJS

- 上游：<https://github.com/graememcc/micropolisJS>
- 技术类型：JavaScript / HTML5 浏览器城市建造模拟。
- 源码许可证：GNU GPL v3，附加 GPL 第 7 条款。
- 商标名称：另受 `MicropolisPublicNameLicense.md` 约束；该名称仅授予非商业用途，并要求署名、保留许可文本、避免造成关联/背书混淆。不得将该名称用于自有域名或宣传商品/服务。商业用途需要先联系权利方取得明确许可。
- 字体：上游单独提供 `css/FONT_LICENSE.markdown`，须与源码许可证分开保留/核验。
- 资产：上游包含地图图块、雪地图块和精灵图；继续确认各资源的权利声明后才能随汉化版本再分发。
- 当前状态：**许可证与商标条件待最终复核，尚未开始源码复制或汉化提交**。
- 下一步：核对完整字体及图片素材来源；建立英文原文键值到简体中文的映射；完成菜单与游戏内术语翻译后再做运行回归。

## 第 02 款：IsoCity（同时包含 IsoCoaster）

- 上游：<https://github.com/amilich/isometric-city>
- 固定版本：`b774dd7913103e9dd9ec51b2151893c22683886e`
- 技术类型：Next.js / TypeScript / HTML5 Canvas；移动端友好，具备城市建造与主题公园玩法。
- 源码许可证：MIT。OpenGame 已保留上游 LICENSE。
- 中文资源：上游已有 `public/_gt/zh.json`，329 个翻译键、372 个字符串叶节点；同一固定版本的德/西/法/意/葡语资源也都是 329 键、372 叶节点，日语和土耳其语各有 371 叶节点。
- 已归档文件：`games/isocity/zh.json`、`games/isocity/LICENSE`、`games/isocity/UPSTREAM.md`。
- 本轮工程化：新增 `tests/isocity-locale.test.cjs`，检查哈希键格式、329 键、372 字符串叶节点、非空文本、中文覆盖阈值和插值占位符格式；GitHub Actions 全部通过并已合并 main。
- 当前状态：**上游中文资源已归档；首轮 26 条尺寸格式、动物园译法及缩小城市标点修正已提交分支，自动审计待本 PR Actions 验证；尚未完成逐屏语义校对、源码集成及运行验收**。
- 下一步：等待 Actions 验证；随后审校关键术语、语言切换和动态插值，再决定是否将游戏本体作为独立子项目集成。不要直接把完整 Next.js 应用塞进当前纯静态十游戏入口，以免破坏现有移动端体验。

## 每款游戏的完成门槛

1. 上游仓库、固定 commit、代码许可证、素材/字体/音效许可记录齐全。
2. 简体中文覆盖全部可见 UI、帮助与关键游戏内文本。
3. 不翻译程序标识符、存档字段、网络协议键和资源文件名。
4. 构建或运行测试通过；主要流程可开始、游玩、暂停/设置、结束/重开。
5. 对不允许再分发的素材采取不复制/替换方案，并记录限制。

## 第 03 款：Whatajong

- 上游：<https://github.com/masylum/whatajong>
- 固定版本：`45fe3da7a7d1e87a66ae41b72ee74cc4e0a920d5`
- 目录位置：候选清单第 61 款。
- 技术类型：TypeScript / SolidJS / Vite；上游 README 明确说明游戏位于 `src/renderer`，可作为网页运行。
- 源码许可证：MIT；已保留上游 LICENSE。
- 本轮新增：`games/whatajong/en.ts` 固定英文源词典快照；`games/whatajong/zh.ts` 简体中文词典；`games/whatajong/UPSTREAM.md` 来源和资源边界说明。
- 汉化覆盖：通用操作、首页/教程、设置、材质与牌型、难度、商店、特殊牌说明、胜负结算。
- 质量控制：增加英文源与中文词典的键结构、插值占位符、HTML 标签、牌型 token 和中文文本逐项比对；接入 GitHub Actions。
- 版权边界：本次只提交词典和许可证，不复制上游游戏代码、图片、字体、音乐或音效。上游资产和第三方依赖仍需独立审查。
- 本轮发现的运行时阻塞：上游语言注册表仅有 en/es；设置页也只列 en/es；全局状态默认保存 navigator.language（如 zh-CN），而词典索引需要 zh，因此新增词典本身不会自动生效。
- 本轮新增：`games/whatajong/INTEGRATION.md`，记录最小运行时接入方案：导入 zh 词典、规范化 zh-CN/zh-Hans/zh-Hans-CN、设置页新增简体中文选项、同步 HTML lang，并列出上游构建/回归/视口验收清单。
- 当前状态：**中文词典与结构审计已合并 main；运行时接入方案已提交开发分支，尚未在上游隔离副本应用，也未完成网页构建与实机验收**。


## 第 02 款补充：IsoCity 中文资源首轮术语审校（已执行部分修正）

- 新增 `games/isocity/GLOSSARY.md`，建立城市建造领域术语基线。
- 从已归档的中文资源中标记 7 类需结合上游界面核实的疑点：办公设施命名、商业分区命名、动物设施文案、游泳设施、城市缩放文案、面积单位格式、开发者/调试文案。
- 已依据同一哈希键的西班牙语、日语、德语资源确认并修正动物园译法、26 条尺寸符号及缩小城市标点；其他存在语义区别的条目保留待上下文核实。
- 结构化翻译节点、图标标识和插值变量均列入保护约束。
- 当前仍未宣称 IsoCity / IsoCoaster 完成汉化验收。


## 2026-12-31 Hextris Chrome 移动视口验收（代码修复待推送）

- 使用 Termix Worker `VM-0-14-ubuntu` 的 Chrome `151.0.7922.169`，Android 13 / Pixel 7 User-Agent，在 375×812、375×667 两种移动视口完成浏览器自动化验收。
- 验证页面启动、左右触摸旋转、暂停/恢复、帮助说明、Android 暂停提示；额外运行 6 秒检测到主循环持续运行并生成 1 个下落方块。
- 修复发现：缺失 `#buttonCont` 导致布局初始化 TypeError；Android 暂停链接 HTML 缺少 `>`；未声明 UTF-8 导致中文乱码；缺失 manifest/favicon 引用产生 404。修复后中文正常、无 JS exception、无图片加载失败、无横向溢出。
- SentinelX 本地开发分支提交：`6c12ba8`、`062b63f`、`f6c7f77`、`3f84199`。GitHub HTTPS push 当前因该主机没有 GitHub 写入凭据而失败，**代码尚未推送到 GitHub**；待恢复凭据后推送并开 PR。
- 当前验收状态：Chrome 移动视口通过；抖音兴趣卡宿主 Feed/容器及 Android 抖音 App 真机验收仍待完成，不可标记为正式发布就绪。


## 2027-01-01 Hextris Chrome 移动端回归修复

- 修复 `#buttonCont` 不存在导致 `setBottomContainer()` / `set_score_pos()` 读取 `offset().top` 异常；优先使用该节点，不存在时回退到实际 DOM `#bottomContainer`，并增加空节点保护。
- 修复 Android 暂停提示 anchor 标签缺失 `>`。
- HTML 声明 UTF-8，解决中文标题与帮助说明乱码。
- 删除不存在的 manifest/favicon 引用，改用上游原版 `images/icons/apple-touch.svg` 图标。
- Chrome 151 Android UA 双视口（375×812、375×667）验收通过；启动、左右触摸旋转、暂停/恢复、帮助页和 Android 暂停提示正常；无 JS exception、无图片加载失败、无横向溢出。额外运行 6 秒检测到下落方块生成。
- 本地检查：所有上游 JS 通过 `node --check`；`node tests/hextris-localization.test.cjs` 1/1 通过。
- 抖音宿主 Feed/容器、CLI verify、Android 抖音 App 真机验收仍待执行。


### Whatajong Chrome Android 移动端验收补充（2027-01-01）

- Chrome 151，Android 13 / Pixel 7 User-Agent；375×812 与 375×667 两个视口均通过。
- 首页、帮助、设置的简体中文显示正常；标题与描述已汉化；原版上游 `resources/icon.png`（SHA-256 `6c01df47f973eb93d344d8c9fafec80e39e332054143851cb2534ea0fa2185a7`）复制为 Web favicon / Apple touch icon，避免缺失图标请求。
- 第 1 回合成功启动，54 张 SVG 牌渲染；教程推进、真实触摸选择、匹配 `dot3` 两张牌（tile ID 1 和 45）均成功，得分从 0 增加到 2，牌被移除。
- 两个视口无横向溢出、无 JavaScript exception、无资源 404。临时服务器已使用 SPA fallback，`/play` 路由直达也正常。
- 当前状态：**浏览器移动端核心玩法通过；抖音兴趣卡宿主 Feed、CLI verify 和 Android 抖音 App 真机验收待完成**。不能提前标记为发布验收通过。


## 2027-01-01 Clumsy Bird（经典候选池第 3 款）

- 上游：`ellisonleao/clumsy-bird`，固定 commit `fae3d487d5102af29fb3f78431cbd45e9b83aed3`；MelonJS HTML5 游戏，原版图片、字体、背景音乐和音效目录完整。
- 已新增独立目录 `games/clumsy-bird/`、上游来源记录、集成说明、可重复本地化脚本、静态映射测试及专用 CI 构建工作流。
- 本地化范围：触屏/桌面开始提示、游戏结束得分/最高分、Canvas 不支持提示及 HTML 页面 metadata；同步处理源 JS 和运行时实际加载的预编译 `build/clumsy-min.js`，避免只改源码但线上仍显示英文。
- 不改动飞行物理、碰撞判定、得分规则、原版图片、字体、BGM 或 SFX。
- 当前状态：**原版源码/素材已固定，中文 UI 已开发，Chrome Android 双视口首轮验收通过；抖音宿主/真机验收待完成**。尚未达到待发布状态。


### Clumsy Bird Chrome Android 首轮验收补充（2027-01-01）

- Chrome 151 Android UA，375×812、375×667；页面无溢出，3:2 原版画布保持比例并垂直居中。
- 触摸启动、触摸拍翅、Game Over、得分/最高得分中文显示、触摸重开菜单均通过；小鸟单次触摸后上移约 59 游戏单位。
- 原版 sprite/字体/音频素材不改绘、不替换；运行时源代码与预编译 bundle 同步本地化。
- CI build artifact 与本地 Chrome 复测完成；抖音宿主 Feed、CLI `precheck`/`verify --full`、Android 抖音 App 真机验收仍待完成。


## 2027-01-01 第四款经典游戏选择：Asteroids

- 原定 Snake 上游 `xurxodiz/snake` 仅约 29 stars，项目简单且缺少成熟触控适配证据，不符合“成熟、广泛验证”的选型要求，暂缓，不为凑数发布。
- 改选 `dmcinnes/HTML5-Asteroids`：约 357 stars、337 forks、58 commits；2010 年纯 JavaScript Canvas 经典街机实现，原版矢量绘制、字体与音效资源齐全，适合作为下一款候选。
- 已确认原版含 iPad 触控层但只针对 iPad UA；Android 手机触控、画布缩放与中文 UI 必须补齐后再进入浏览器验收。


## 2027-01-01 经典吃豆人抖音实机故障回归修复

- 线上版本：Creator Center 显示 V55 / V1.0.2 发布成功；用户 Android 抖音客户端仍复现 `structuredClone is not defined`，并反馈游戏画面空白、无法开始。此反馈作为 P0 线上回归，不以审核通过代替实机验收。
- 兴趣卡项目：`card_7725311032822090547_ext`（经典吃豆人）。在原项目沙箱直接修复，没有新建重复作品。
- 第一批提交：`d95278889ffa4469fb8f06d228809530c8c5f576`。在 Taro app 最早入口安装旧版 Android WebView 的 `structuredClone` 兼容兜底；Canvas 2D 优先使用画布节点 `createImage()`。
- 第二批提交：`ba31d0db811f04d5b7128ddb0ef5b9fb8544caa8`。将 540:390 逻辑画布按实际内容宽度计算高度，避免手机端画布纵横比失真；删除重复的 Taro Ghost 图片覆盖层，幽灵/奖励素材仅在各自 `image.onload` 后绘制。
- 回归测试：Pac-Man Android 兼容与卡片布局测试 **8/8 通过**。
- CLI `verify --full`：静态检查、Taro TT 构建、OpenCard 构建、TypeScript、ESLint、包体积、动态端口检查全部通过；最新 miniapp 构建包约 **522.4 KB / 16 MB**。
- 新构建移动视口布局：375×812 下 Canvas 为 351×253.5，匹配 540:390 逻辑比例；初始化日志无 JavaScript exception，`structuredClone` 报错未复现。
- **验收边界：** 新构建尚未发布；线上 V55 / V1.0.2 不变。浏览器自动化最终一轮遇到 CDP timeout，未把它冒充成最终游戏启动验收。已生成新的抖音 App 手机预览二维码，需用真实抖音 Android 客户端验证迷宫、幽灵素材、开始/暂停/重开及方向触控；确认通过后才提交新版本审核。
