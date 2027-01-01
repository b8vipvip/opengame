# Whatajong 简体中文运行时接入说明

本文件针对上游固定版本 `45fe3da7a7d1e87a66ae41b72ee74cc4e0a920d5`。这是可复核的最小接入改动说明；当前 OpenGame 仓库只保存词典和集成补丁说明，没有复制上游完整应用源码。

## 已确认的上游行为

1. `src/renderer/i18n/useTranslation.ts` 当前只导入 `en`、`es`，`DICTIONARIES` 也只有这两个键。
2. `src/renderer/routes/settings.tsx` 的 `LOCALES` 只提供英语和西班牙语。
3. `src/renderer/state/globalState.tsx` 初始值直接保存 `navigator.language`，常见值为 `zh-CN` 或 `zh-Hans-CN`，并不等于词典键 `zh`。
4. `src/renderer/index.html` 的 HTML 根节点固定写着 `lang="en"`。

因此仅添加 `zh.ts` 不会让中文自动生效。

## 最小接入补丁

### 1. 修改 `src/renderer/i18n/useTranslation.ts`

保留现有 import，并添加：

```ts
import { createEffect, createMemo } from "solid-js"
import { zh } from "./zh"

const DICTIONARIES = { en, es, zh } as const
type Locale = keyof typeof DICTIONARIES

export function normalizeLocale(input: string): Locale {
  const normalized = input.trim().toLowerCase().replaceAll("_", "-")
  if (normalized === "zh" || normalized.startsWith("zh-")) return "zh"
  if (normalized === "es" || normalized.startsWith("es-")) return "es"
  return "en"
}
```

把原有的 `import { createMemo } from "solid-js"` 删除，避免重复导入。然后在 `useTranslation()` 中用以下逻辑替换当前词典选择：

```ts
  const locale = createMemo(() => normalizeLocale(global.locale))
  const flatDict = createMemo(() => i18n.flatten(DICTIONARIES[locale()]))
  createEffect(() => {
    document.documentElement.lang =
      locale() === "zh" ? "zh-CN" : locale()
  })
```

保留原有的 `t` 和 `proxyTranslator` 返回逻辑。

### 2. 修改 `src/renderer/routes/settings.tsx`

从 `useTranslation.ts` 导入 `normalizeLocale`，并将语言表替换为：

```ts
const LOCALES = {
  en: "English",
  es: "Español",
  zh: "简体中文",
} as const
```

在设置组件中，将 Select 的受控值改为：

```tsx
value={normalizeLocale(globalState.locale)}
```

原来的 `onChange` 可保留；选择简体中文时写入 `zh`。旧用户已保存的 `zh-CN`、`zh-Hans`、`zh-Hans-CN` 等值会被规范化为 `zh`，不会回退英文。

### 3. 同步 document language

不修改 `src/renderer/index.html` 的初始 `lang="en"`。它保留为应用尚未加载时的回退值；`useTranslation()` 中的 Solid effect 会在读取已保存/浏览器语言后，将 `document.documentElement.lang` 同步为 `zh-CN`、`es` 或 `en`。不要在 HTML 中硬编码中文，否则旧用户选择的西班牙语会在首次渲染时出现语言不一致。

## 接入验收清单

- [ ] `zh.ts` 放入 `src/renderer/i18n/zh.ts`。
- [ ] `zh-CN`、`zh-Hans`、`zh-Hans-CN`、`zh` 均规范化为 `zh`。
- [ ] `es`、`es-ES` 仍选择西班牙语；未知语言安全回退英语。
- [ ] 设置页面可选“简体中文”，刷新后保留选择。
- [ ] document.documentElement.lang 在语言切换和刷新后与当前界面语言一致。
- [ ] 执行 `pnpm tsc`、`pnpm test -- --run`、`pnpm build`。
- [ ] 在桌面和窄屏移动视口检查首页、教程、设置、商店、牌面说明、胜负结算和动态插值。
- [ ] 确认原有英语/西班牙语切换、存档和游戏流程无回归。

## 重要限制

该接入说明还不是上游源码合并，也不代表网页运行验收已完成。OpenGame 当前没有上游 Whatajong 的完整源码、依赖锁文件和运行资源，因此不能在本仓库声称已完成其构建或真机验收。需要在隔离的上游工作副本中应用以上改动并执行验收，再决定以独立子应用方式接入 OpenGame。


## Pinned upstream CI

The workflow `.github/workflows/whatajong-upstream-integration.yml` checks out the exact upstream commit `45fe3da7a7d1e87a66ae41b72ee74cc4e0a920d5`, applies `patches/zh-runtime.patch`, copies the audited `zh.ts` dictionary into `src/renderer/i18n/zh.ts`, then runs the upstream `pnpm tsc`, Vitest suite and Vite production build. A successful run uploads the browser `dist/` output as a short-lived workflow artifact. This verifies the patch against a real pinned upstream worktree without changing the upstream repository.


## Latest upstream build evidence — 2026-12-31

- GitHub Actions workflow run: [#3](https://github.com/b8vipvip/opengame/actions/runs/52926807960), head commit `7e09689ce320eebf07d57bd57d086445c8a8da44`.
- Exact upstream commit checked out: `45fe3da7a7d1e87a66ae41b72ee74cc4e0a920d5`.
- Patch application and `git diff --check`: passed.
- `pnpm install --frozen-lockfile`: passed.
- `pnpm tsc`: passed.
- `pnpm test -- --run` (Vitest): passed.
- `pnpm build` (Vite production build): passed.
- Browser build artifact: `whatajong-browser-build`, 17,466,376 bytes; available until 2027-01-07 07:54 UTC.

This closes the upstream compile/test/build portion of issue #7 and the build portion of issue #8. It does **not** yet close either issue: locale switching/reload persistence, all-screen Chinese coverage, mobile/desktop typography, browser/device acceptance, isolated OpenGame route integration and third-party asset-license boundaries remain unverified.


## Runtime locale persistence test

`tests/useTranslation.runtime.test.tsx` is copied into the pinned upstream worktree by the CI workflow and runs under jsdom. It starts from a persisted `zh-Hans-CN` browser locale, verifies the Chinese settings dictionary and `document.documentElement.lang`, switches through `es-ES` and an unknown locale, then reloads from localStorage and verifies Simplified Chinese persists. This adds runtime-level coverage for locale selection and persistence; it still does not replace full-screen visual QA or real desktop/mobile device acceptance.


## Static renderer text audit

The pinned upstream CI now scans TSX text nodes and visible/accessibility attributes (`title`, `aria-label`, `placeholder`, `alt`, `label`, `description`, `tooltip`) for hardcoded English outside the translation dictionaries. The report is uploaded with the browser build as `whatajong-static-text-audit.json`; it is an inventory for translation work, not a blanket failure gate, so product names and intentional identifiers can be reviewed before editing.


## UI text completion patch

`patches/zh-ui-completion.patch` moves the remaining audited home/new-game/settings/menu/run-intro labels and accessible image descriptions into the shared translation dictionaries. The workflow applies it after `zh-runtime.patch`, copies the updated `zh.ts`, and reruns the same TypeScript/Vitest/Vite build plus the static renderer text audit. The audit ignores the single-character `x` close/multiply glyph, not ordinary words.


## 2026-12-31 UI localization audit result

- Merged UI patch: `patches/zh-ui-completion.patch` (home image alt text, menu settings title, new-game difficulty/tutorial copy, run-intro prompt, settings language placeholder/accessible label).
- English, Spanish and Simplified Chinese dictionary snapshots now have exact key parity and matching interpolation placeholders, markup tags and game tokens. The previously missing `gameOver.solvePuzzle` key is aligned as well.
- Pinned upstream workflow run #13 applied both runtime and UI patches and passed dependency installation, TypeScript, Vitest and Vite production build.
- Static renderer audit result: **0 hardcoded English JSX text/visible attributes** in the scanned Whatajong renderer (single-character `x` icon glyph intentionally excluded).

The remaining work is visual/runtime acceptance: inspect all screens, desktop/mobile and portrait/landscape layouts, verify the isolated OpenGame route and perform browser/device acceptance. Asset-specific license review remains a separate release gate.


## 2027-01-01 Chrome Android 浏览器验收

- 使用 Termix Worker Chrome 151，Android 13 / Pixel 7 User-Agent，移动视口 375×812。
- 首页、帮助页、设置页的简体中文文案正常；设置显示音效/音乐音量和简体中文语言项。
- 可进入第 1 回合；54 张 SVG 牌面加载，游戏状态计时运行；完成教程引导后，触摸匹配 `dot3` 两张牌，分数从 0 增至 2，牌 ID `1` 与 `45` 被移除，证明触控选择与匹配闭环可用。
- 页面无横向溢出；未记录 JavaScript exception。浏览器初测发现上游 index.html 引用不存在的 favicon.ico、favicon.svg、apple-touch-icon，产生 404；已在 UI patch 中删除缺失引用并将 title/description/lang 汉化，等待新的 CI build 后复测。
- Chrome 无用户手势加载时会记录 WebAudio autoplay warning；需在真实点击后以及抖音容器中继续验证声音恢复行为。
- 纯 Python 静态文件服务器直接请求 `/play` 会 404，因为该临时服务器没有 SPA fallback；应用内路由点击正常。部署验收必须使用支持 SPA fallback 的 Vite preview/宿主服务，不能把临时服务器直路由 404 误判为应用路由故障。
- 本次仅为浏览器自动化验收，不代表抖音兴趣卡宿主 Feed 或 Android 抖音 App 真机验收。

- Web build now copies the pinned upstream `resources/icon.png` into renderer public assets as `whatajong-icon.png`; the localized index links this original icon for browser and home-screen metadata instead of requesting missing favicon files.
