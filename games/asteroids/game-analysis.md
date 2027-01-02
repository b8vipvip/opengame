# 游戏分析：经典小行星（HTML5 Asteroids）

- 原作：Canvas Asteroids，Doug McInnes；上游与提交见 `UPSTREAM.md`。
- 引擎：原生 Canvas 2D，核心 `upstream/game.js`；`upstream/ipad.js` 负责 iPad 输入适配。
- 原版视觉：矢量线框飞船、小行星、子弹与 HUD；字体资源 `vector_battle_regular.typeface.js`；激光与爆炸音效为 WAV 文件。

## 原作玩法与反馈

飞船可旋转、向前推进并发射子弹；飞船和陨石使用惯性运动，离开屏幕一侧会从另一侧出现。击中陨石后按原作规则分裂/消失并加分；碰撞会损失生命。保留原始速度、角速度、加速度、碰撞、环绕和分裂逻辑。

## DOM 与引擎分工

| 功能 | 原作实现 | 复刻归属 | 宿主通信 |
|---|---|---|---|
| 飞船/陨石/子弹绘制 | Canvas 2D 向量路径 | Canvas 2D 游戏模块 | 游戏内 |
| 键盘与 iPad 控制 | jQuery 键盘 + `ipad.js` | 宿主触摸控件转为 thrust/left/right/fire | 传连续按压与释放 |
| 分数/生命 | Canvas/HUD | 游戏 HUD | 状态回调 |
| 暂停/重开 | 游戏状态 | 游戏实例方法 | pause/resume/restart |

## 缺口与适配路线

上游使用全局变量和 jQuery，兴趣卡不直接嵌入原 HTML。保留 `game.js` 作为逐函数对照基线，迁移到模块化 Canvas 2D 宿主；原版矢量风格、字体和音效优先保留。需要验证触控多点按压、屏幕比例和低帧率下的物理稳定性。
