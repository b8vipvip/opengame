# Pac-Man 原版游戏源码

本目录保留经典吃豆人兴趣卡工程的原版 TypeScript/Taro 适配代码与原始资源。完整源文件及素材打包在 `source-snapshot.tar.gz.b64.part-01..19`，CI 会自动合并、解码并解压到 `games/pacman/src`，然后应用 V59 安全区域补丁。

手动还原：

```bash
cat games/pacman/source-snapshot.tar.gz.b64.part-* | base64 -d | tar -xz -C games/pacman
git apply games/pacman/patches/v59-host-safe-area.patch
```

- `src/game/pacman-engine/`：迷宫、Pac-Man/幽灵 AI、计分、渲染、音频、字体与精灵。
- `src/app.ts`：应用入口，在页面初始化前安装旧版 Android WebView 的 structuredClone 兼容层。
- `src/lib/structured-clone-compat.js`：仅在原生 API 缺失时安装 JSON 状态 fallback。
- `src/components/custom-nav-space.tsx`：预留抖音宿主导航/关注操作区安全间距。
- `src/pages/index/`：兴趣卡游戏界面和触控输入。

回归测试：`node --test tests/pacman-android-compat.test.cjs`。浏览器预览和 Node 测试不替代抖音 Android App 真机验收。
