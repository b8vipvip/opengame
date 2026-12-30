# Whatajong 简体中文本地化资源

- 上游项目：<https://github.com/masylum/whatajong>
- 上游固定版本：`45fe3da7a7d1e87a66ae41b72ee74cc4e0a920d5`
- 上游技术：TypeScript / SolidJS / Vite；游戏主界面位于 `src/renderer`，README 指定可通过 Vite 启动网页版本。
- 上游许可证：MIT；本目录保留上游 LICENSE。
- 本地化源：上游 `src/renderer/i18n/en.ts` 与 `es.ts`；本仓库新增 `zh.ts`，采用简体中文翻译。
- 翻译原则：保持对象键、动态插值（`{{...}}`）、HTML 标签、CSS class 占位符和游戏内部牌型 token（如 `::c::`）不变。
- 当前范围：覆盖上游英文词典的首页/通用操作、设置、教程、牌型/材质、难度、结算、商店及特殊牌说明。
- 重要限制：本次只归档中文词典和许可证，不复制上游游戏源码、图像、字体、音乐或音效。上游资产与第三方依赖授权需另行审查后，才可决定是否打包再分发。
- 下一步：做键结构与占位符自动比对；逐页接入上游项目并运行 Vite build / Vitest；核查字体和音效资产许可；通过后再决定如何嵌入 OpenGame。
