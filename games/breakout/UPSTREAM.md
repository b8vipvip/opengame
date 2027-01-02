# 经典打砖块（Ball And Wall / Arkanoid）上游记录

- 上游：<https://github.com/budnix/ball-and-wall>
- 固定提交：`c69db7ed8805cfea84e7cab813234dcebb49fa3b`
- 许可证：MIT（仓库 `LICENSE`）。
- 技术栈：原生 JavaScript / CreateJS / RequireJS；入口 `index.html`，核心代码 `js/app/`，生产构建入口 `dist/output.min.js`。
- 原版素材：Space Episode `images/episodes/space/`（357 个文件，作者说明该 Space 素材为本人制作并可免费使用）；Pegasus Episode 使用第三方购买素材，本批次明确不采用该 Episode，避免混入未取得的素材。
- 玩法：Arkanoid 风格挡板、球体、砖块、道具、粒子与关卡；保留原版球速/碰撞/奖励/关卡节奏。
- 适配原则：只用原版 Space Episode 代码和原始素材；必要中文化、触控挡板/生命周期桥接与移动布局，不用 Couchfriends 服务器，不替换原版美术。
- 状态：源码已固定并通过上游 JS 语法检查；兴趣卡适配、运行回归和真机验收待做。
