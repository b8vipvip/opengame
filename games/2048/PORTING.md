# 2048 原版移植记录

## 上游代码

- 上游仓库：https://github.com/gabrielecirulli/2048
- 上游作者：Gabriele Cirulli
- 本地导入提交：`478b6ec`
- 原版核心文件：`js/game_manager.js`、`js/grid.js`、`js/tile.js`
- 原版视觉资源：`style/main.css`、`style/fonts/`、`favicon.ico`、`meta/apple-touch-icon.png`、`meta/apple-touch-startup-image-640x1096.png`

## 原版保留与平台适配边界

- 游戏规则、棋盘模型、移动方向、合并顺序、分数、胜利/失败判定来自上游原版核心代码，不另写一套“2048 类”逻辑。
- 原版核心文件在兴趣卡项目中保留为来源快照；运行模块由上游 `tile.js`、`grid.js`、`game_manager.js` 原文组合，仅追加模块导出。
- 为适配抖音兴趣卡，使用薄适配层替换浏览器 DOM 输入、localStorage 和 HTML actuator：落地页支持滑动与方向键，卡面使用点击方向键；存档接入宿主存储。
- 原版字体、配色、图标和启动图保留；不使用 AI 生成的图标、背景、角色、音效或精灵图。中文化只覆盖可见文字。
- 原版没有随附背景音乐，因此不添加无关或生成的音乐。

## 抖音兴趣卡试点

- 独立项目 ID：`card_7725300095679204106_ext`
- 项目名称：经典2048挑战
- 新项目与昨天审核失败的旧项目隔离；不删除旧作品。
- 当前阶段：原版源码与素材已导入，宿主适配代码已提交；静态校验/卡面预览仍有平台模板与运行时阻断，尚未提交发布。
- 发布前必须修复并完成：CLI verify、卡面/落地页浏览器验收、触控实测、封面/图标/Feed 素材检查、publish check 和真实平台提交回执。

