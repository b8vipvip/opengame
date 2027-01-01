# Pac-Man 原版游戏源码

本目录保留经典吃豆人兴趣卡工程的原版 TypeScript/Taro 适配代码与原始资源。完整源文件及素材打包在 `source-snapshot.tar.gz.b64.part-01..19`，CI 会自动合并、解码并解压到 `games/pacman/src`，然后依次应用 V59 安全区域、V60 Android 兼容和 V61 豆子渲染和 V62 生命周期/摇杆补丁。

手动还原：

```bash
cat games/pacman/source-snapshot.tar.gz.b64.part-* | base64 -d | tar -xz -C games/pacman
python3 games/pacman/apply-v59-layout.py
python3 games/pacman/apply-v60-structured-clone.py
python3 games/pacman/apply-v61-pellet-render.py
python3 games/pacman/apply-v62-lifecycle-joystick.py
```

- `src/game/pacman-engine/`：迷宫、Pac-Man/幽灵 AI、计分、渲染、音频、字体与精灵。
- `src/app.ts`：应用入口，在页面初始化前安装旧版 Android WebView 的 structuredClone 兼容层。
- `src/lib/structured-clone-compat.js`：仅在原生 API 缺失时安装 JSON 状态 fallback。
- `src/components/custom-nav-space.tsx`：预留抖音宿主导航/关注操作区安全间距。
- `src/pages/index/`：兴趣卡游戏界面和触控输入。

回归测试：`node --test tests/pacman-android-compat.test.cjs`。浏览器预览和 Node 测试不替代抖音 Android App 真机验收。


## V61 豆子渲染修复

- 原版 `drawPill` 在 `arc()` 之后调用 `moveTo()`，导致 Canvas 从前一颗豆子的弧线末点连接到下一颗豆子的圆弧起点，形成跨迷宫的白色斜线。
- 修复后每颗豆子在 `arc()` 前先 `moveTo(centerX + pillSize, centerY)`，使圆弧从自身起点开始，保留原版豆子尺寸、颜色、迷宫与玩法。
- `tests/pacman-android-compat.test.cjs` 增加回归断言，防止再次出现跨豆连线。
- Feed/OpenCard 视觉布局调整在已发布作品的链接项目中独立同步，不修改原版游戏素材；发布后封面/Feed 宿主实机复验仍需完成。
