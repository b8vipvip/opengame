# Clumsy Bird integration status

## Scope

Prepare the pinned original Clumsy Bird/MelonJS source for a Chinese Douyin interest-card build. Keep the original code, image sprites, sound effects, music, and game rules. Only localize visible text and page metadata.

## Localization

- Touch title prompt: `Tap to start` → `点击屏幕开始`.
- Desktop title prompt: translate Space/click and M-key mute instructions.
- Game-over labels: `Steps` → `得分`, `Higher Step` → `最高得分`.
- Unsupported-canvas alert translated to Chinese.
- Browser title, Apple web-app title, description, Open Graph and Twitter metadata translated.
- Apply the same UI string replacements to both source files and the upstream prebuilt `build/clumsy-min.js`; the page loads the prebuilt bundle, so changing source alone is insufficient.
- Original artwork and audio remain unchanged. Image-embedded English labels, if any, are a separate visual review item and must not be replaced with generated artwork.

## Acceptance gates

1. Pinned upstream source and original assets present in CI artifact.
2. JavaScript syntax and localization audit pass.
3. Chrome Android browser tests at 375×812 and 375×667: title screen, start, tap-to-flap, collision/game-over, score labels, restart, sound mute.
4. Douyin host Feed / CLI `precheck` and `verify --full`.
5. Physical Android Douyin app acceptance.

## Current status

**Chrome Android 移动浏览器首轮验收通过；抖音容器/真机验收待完成，尚未达到待发布状态。**


## 2027-01-01 Chrome Android 验收

- 环境：Termix Worker Chrome 151，Android 13 / Pixel 7 User-Agent；375×812 与 375×667 两个竖屏视口。
- 页面标题/HTML lang/开始提示/得分/最高分/Canvas 不支持提示已中文化；原版图片、字体、BGM、SFX 保持不变。
- 原版 900×600（3:2）画布按宽度缩放为 375×250，新增 flex 居中，分别垂直居中在 y=281 和 y=208.5；页面无横向或纵向溢出。
- 触摸启动、触摸拍翅输入有效：首次有效触摸使小鸟 y 从 201 降至 142（向上约 59 游戏单位）；自然碰撞后进入 Game Over，运行时文本为 `得分： 0` / `最高得分： 0`，再次触摸返回菜单。
- Chrome 未捕获 JavaScript exception 或网络失败；静态服务器日志无 4xx/5xx。favicon 使用仓库原版 `data/img/favicon.ico`。
- Game Over / Get Ready / logo 的原版图片 sprite 保留不改绘；这些原图内嵌的英文装饰字样不做 AI 重绘，中文得分标签已由运行时代码绘制。
- 本次为 Chrome Android UA 自动化，不等于 Douyin interest-card host/Feed 或 Android Douyin App 真机验收。发布前仍需完成 CLI `precheck`、`verify --full`、Feed 和真机验收。
