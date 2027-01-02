# 经典游戏资源库（100 款候选）

> 选品原则：优先成熟、知名、经过大量玩家验证、原作还原度高的经典游戏。这里的 100 项是候选池，不代表全部已经完成实机验证或适合直接发布；每项先检查原仓库的可运行版本、核心玩法、原始素材完整度、移动触控和兴趣卡适配成本，再确定排期。

## 硬性开发原则

1. **原版优先**：以候选仓库的真实原版源码和原版素材为基线，不重写成“玩法相似”的新游戏，不用 AI 生成图标、背景、角色、精灵图或音效替换原作。
2. **允许的平台适配仅限必要部分**：中文化菜单、说明、提示；适配触控输入、屏幕尺寸、生命周期、存档与抖音宿主接口。玩法规则、节奏、碰撞/合并判定、动画和美术表现不随意改造。
3. **来源可追溯**：记录上游仓库、分支/提交、原版试玩地址、源码入口、素材目录和本地化差异。试点阶段不把许可证审查作为选品/开发的阻断门槛；仍保留上游署名与来源记录，不主动移除项目自带声明。
4. **先筛经典，再看适配成本**：热门程度、玩家验证、原版成熟度优先于“开发容易”。高复杂度作品可以进入储备，不为凑数降低标准。
5. **发布验收**：至少完成原版玩法回归、触控实测、素材清晰度/比例检查、CLI verify、Feed/落地页浏览器验收和真机预览；平台审核结果单独记录。

## 第一批优先候选

| 排序 | 游戏 | 上游源码 | 选择理由 |
|---:|---|---|---|
| 1 | Pac-Man（吃豆人） | https://github.com/platzhersh/pacman-canvas | 街机级经典；多年版本历史，包含触控适配、地图、精灵、字体、音效及 theme.mp3，可满足沉浸式作品 BGM 要求。 |
| 2 | Hextris | https://github.com/Hextris/hextris | 成熟 HTML5 六边形方块益智游戏，原版 Canvas、动画与音效资源齐全，适合移动端短局体验。 |
| 3 | Clumsy Bird | https://github.com/ellisonleao/clumsy-bird | 成熟 HTML5 横版躲避游戏实现，短局玩法，便于验证触控输入。 |
| 4 | Snake | https://github.com/xurxodiz/snake | 经典贪吃蛇实现，适合触控方向控制适配。 |
| 5 | Breakout | https://github.com/Couchfriends/breakout | 经典打砖块玩法，适合短局挑战。 |
| 6 | Asteroids | https://github.com/dmcinnes/HTML5-Asteroids | 经典街机射击玩法，原生 JavaScript 实现。 |
| 7 | Custom Tetris | https://github.com/ondras/custom-tetris | 经典俄罗斯方块玩法，可进一步评估原版触控适配。 |
| 8 | Green Mahjong | https://github.com/danbeck/green-mahjong | 浏览器麻将单人玩法。 |
| 9 | c4（Connect Four） | https://github.com/kenrick95/c4 | 经典四子棋与 AI 对手。 |
| 10 | Sudoku JavaScript | https://github.com/baruchel/sudoku-js | 经典数独，项目说明明确面向移动设备。 |

## 100 款候选清单与代码入口

以下项目来自公开的 Browser-Based 游戏源码目录，链接直接指向候选代码仓库。初筛优先级按“短局玩法 + 经典认知 + 原版资源/代码完整度 + 移动适配潜力”综合排序；未完成逐个上游构建与真机验证的条目标记为候选，不将其表述为已验收。

| # | 分类 | 游戏 | 代码资源 | 初筛方向 |
|---:|---|---|---|---|
| 1 | Boardgame | 3D Hartwing Chess Set | https://github.com/juliangarnier/3D-Hartwig-chess-set | 3D chess game done in HTML/CSS/JavaScript. |
| 2 | Boardgame | c4 | https://github.com/kenrick95/c4 | Connect Four game where player is playing against an AI. |
| 3 | Boardgame | Daily Word Hunt | https://github.com/s87343472/daily-word-hunt | Free browser daily word search (find-the-word). New puzzle every day, themed series, print packs. |
| 4 | Boardgame | Desperate Gods | https://github.com/David20321/FTJ | Free online board game that was designed to be played just like a board game in real-life: no rules are enforced by the computer. |
| 5 | Boardgame | Duet (Veiled Dominion) | https://github.com/Loptr-Lab/duet-solo-hackathon | Open-source asymmetric chess variant with an inverted win condition — the game ends when your transformed piece loses control, not when your immobile king is th |
| 6 | Boardgame | Green Mahjong | https://github.com/danbeck/green-mahjong | Solitaire mahjong game done in HTML/CSS/JavaScript. |
| 7 | Boardgame | Kriegspiel | https://github.com/binarymax/kriegspiel | Game of imperfect information, the Kriegspiel chess variant. |
| 8 | Boardgame | Chessmata | https://github.com/metavert-io/chessmata | Open-source multiplayer chess platform for humans and AI agents, with real-time WebSocket gameplay, Elo-based matchmaking, 3D browser board (Three.js), MCP serv |
| 9 | Boardgame | Lichess | https://github.com/lichess-org/lila | Free chess game using HTML5 & websockets built with Scala, Play 2.8, MongoDB and Elasticsearch. |
| 10 | Boardgame | ligungi | https://github.com/beater-studios/ligungi | Free online Gungi, the tower-stacking strategy game from HUNTER×HUNTER, with the official 2022 rules: rated, casual and correspondence games, a computer opponen |
| 11 | Boardgame | Patzer | https://github.com/SikamikanikoBG/patzer | Self-hosted Chess.com alternative: game review, play vs Stockfish or a friend, and an AI coach on your own LLM (Ollama/vLLM), in one Docker container. |
| 12 | Boardgame | Parlour | https://github.com/braedonsaunders/parlour | Deterministic TypeScript card-game engine with a cozy browser table for Blitz and Wild. |
| 13 | Boardgame | Pip | https://github.com/playpip/pip-web | Single-player Texas Hold'em against AI opponents with distinct playing styles. Play money only. Runs in the browser, installs as a PWA and works offline. Built  |
| 14 | Boardgame | PlayHex | https://github.com/playhex/playhex | Online Hex board game with real-time and correspondence play, AI opponents, rated games, puzzles and game analysis. Built with TypeScript and Vue. |
| 15 | Boardgame | Wolfcha | https://github.com/oil-oil/wolfcha | AI-powered Werewolf (Mafia) social deduction game where every player is controlled by top LLMs. Built with Next.js and TypeScript. |
| 16 | Arcade | Trick or Take | https://github.com/zicojiao/trick-or-take | Multiplayer Halloween party web game built with vanilla Canvas 2D, Agora RTC voice chat, and Cloudflare Workers edge. |
| 17 | Arcade | Alge's Escapade | https://github.com/Dave-and-Mike/game-off-2012 | Help Alge escape by moving through the levels to the escape tube. |
| 18 | Arcade | Alien Invasion | https://github.com/cykod/AlienInvasion | Don't let the aliens reach the bottom, eliminate them using your spaceship. |
| 19 | Arcade | Arashi | https://github.com/stephank/arashi-js | Clone of the Arcade game Tempest. Survive as long as possible and score many points as possible. |
| 20 | Arcade | Asteroids | http://github.com/dmcinnes/HTML5-Asteroids | Pure JavaScript asteroids. Destroy asteroids ans saucers controlling a triangular ship rotating left and right. |
| 21 | Arcade | Avabranch | https://github.com/Zolmeister/avabranch | Get your Ava away from the blocks moving between them. |
| 22 | Arcade | Ball And Wall | https://github.com/budnix/ball-and-wall | Destroy the blocks using the Vaus, that is ejected from the ship. |
| 23 | Arcade | Breakout | https://github.com/Couchfriends/breakout | Multiplayer with HTML5. Destroy the blocks using one ball from your ship. |
| 24 | Arcade | Captain Rogers | https://github.com/EnclaveGames/Captain-Rogers | HTML5 mobile game created using ImpactJavaScript. |
| 25 | Arcade | Ceros Snake | https://github.com/mjhasbach/ceros-snake | Remake of the iconic 70's Snake game. |
| 26 | Arcade | CHANG€ | https://github.com/RothschildGames/change | Intense game about the extreme life of supermarket cashiers. |
| 27 | Arcade | Chromacore | https://github.com/Murkantilism/game-off-2013 | 2D musical platformer set in a dark, black & white world that progressively becomes more colorful and happy through successful gameplay. |
| 28 | Arcade | Jolly Jumper | https://github.com/dino-foot/jolly-jumper | Infinite jumping style game inspired by Doodle jump. |
| 29 | Arcade | Clumsy Bird | https://github.com/ellisonleao/clumsy-bird | Flappy Bird clone in JavaScript using MelonJavaScript. |
| 30 | Arcade | Coffee Snake | https://github.com/dommmel/coffee-snake | HTML5 snake game written in CoffeeScript. |
| 31 | Arcade | Coil | https://github.com/leereilly/Coil | HTML5 canvas game where you defeat enemies by wrapping enemies in your trail. |
| 32 | Arcade | Color Quest | https://github.com/redbluegames/game-off-2013 | Infinite runner following a black and white pixel's quest to change into a color pixel. |
| 33 | Arcade | Core Commiter | https://github.com/vladikoff/game-off-2012 | Choose an open source project and help that project by sorting code to proper branches. |
| 34 | Arcade | Crappy Bird | https://github.com/varunpant/CrappyBird | Flappy Bird clone in JavaScript and Canvas2D API. |
| 35 | Arcade | Custom Tetris | https://github.com/ondras/custom-tetris | Play the classic Tetris game the way you like it. |
| 36 | Arcade | D3shooter | https://github.com/nsmirn0v/d3shooter | Asteroids style game in HTML5 as a demo of the d3 library. |
| 37 | Arcade | Digger | https://github.com/lutzroeder/digger | Player is placed in an underground maze and can dig horizontal and vertical tunnels through it. |
| 38 | Arcade | Drakonas | https://github.com/Casmo/Drakonas | Classic shoot 'em up game build with the Three.js library. |
| 39 | Arcade | Drill Bunny | https://github.com/DreamShowAdventures/LudumDare29 | Drill game with a bunny finding good stuff under the earth. |
| 40 | Arcade | DuckHunt JavaScript | https://github.com/MattSurabian/DuckHunt-JS | DuckHunt ported to JavaScript and HTML5 with a level creator. |
| 41 | Arcade | Emberwind | https://github.com/operasoftware/Emberwind | Fantasy game port of the indie platform game Emberwind. |
| 42 | Arcade | ExecutiveMan | https://github.com/CamHenlin/ExecutiveMan | Clone of NES game MegaMan, written in JavaScript. |
| 43 | Arcade | Fluid Table Tennis | https://github.com/anirudhjoshi/fluid_table_tennis | Renders a table tennis game interacting with a full-color real-time fluid simulation at 60 FPS. |
| 44 | Arcade | Heal 'em All | https://github.com/krzysu/game-off-2013 | Explore old, abandoned graveyard, heal as many zombies as you can, and find your way out. But be careful not to become one of them. |
| 45 | Arcade | HotFix | https://github.com/sdrdis/hotfix | Help Hotfix collect stargazers and avoid enemies. Collect commits to upgrade hotfix and add new features. |
| 46 | Arcade | Hyperspace Garbage Collector | https://github.com/razh/game-off-2013 | Guide N4n through the dangerous trash-heap caverns to reach the Primary Systems Core and restore compliance to the Trash. |
| 47 | Arcade | I Spy A Ghost | https://github.com/OmarShehata/I-Spy-A-Ghost | Experimental p2p multiplayer game made in HTML5/Phaser using WebRTC. |
| 48 | Arcade | Jekyll & Hyde Collide | https://github.com/awesome-interactive/game-off-2013 | Simple Unity 2d game that is very literally based around the theme of "change" using the classic Jeykll and Hyde story. |
| 49 | Arcade | JumpSuit | https://github.com/KordonBleu/jumpsuit | With your awesome suit, jump from planet to planet to conquer them. |
| 50 | Arcade | Mario 5 HTML | https://github.com/robertkleffner/marioHTML5 | Infinite Mario in HTML5 JavaScript using Canvas and Audio elements. |
| 51 | Arcade | Mega Girl | https://github.com/ddionisio/game-off-2013 | Hyper-deluxed-super-mega software that beats back those malicious apps. |
| 52 | Arcade | Masonry JavaScript Tetris Clone | https://github.com/gamedolphin/Masonry-JavaScript-Tetris-Clone | Tetris clone created using HTML5/JavaScript/Phaser. |
| 53 | Arcade | Monster Wants Candy | https://github.com/EnclaveGames/Monster-Wants-Candy-demo | Simple HTML5 game created with Phaser 2.0.7. |
| 54 | Arcade | Octocat Jump | https://github.com/ogoshen/game-off-2012 | Navigate your ever-jumping Octocat and collect stars for extra points. |
| 55 | Arcade | Onslaught Arena | https://github.com/lostdecade/onslaught_arena | Fight off hordes of classic medieval monsters in this fast paced arcade shooter. |
| 56 | Arcade | Pappu Pakia | https://github.com/udacity/pappu-pakia | Addictive game where you guide little Pappu around obstacles while collecting coins, stars, and berries and avoiding enemies known as Pakias. |
| 57 | Arcade | Phaser Snake | https://github.com/gamedolphin/JavaScript_snake | JavaScript version of the snake game, created using the Phaser Engine. |
| 58 | Arcade | PixelPlatformer | https://github.com/bendangelo/PixelPlatformer | Simple platformer game that demostrates the power of the Entity game engine. |
| 59 | Arcade | PolyBranch | https://github.com/gbatha/PolyBranch | Minimalist 3D game. Dodging branches may seem easy at first, let's see how long can you hold up as you approach terminal velocity. |
| 60 | Arcade | Protocol 390 | https://github.com/josegallegos07/game-off-2013 | To survive in People's Park, you must supply the prophet with change. |
| 61 | Arcade | Raging Gardens | https://github.com/kenamick/game-off-2012 | JavaScript/HTML5 web browser game where a a hungry (ninja) rabbit farts too often. |
| 62 | Arcade | Release Cycles | https://github.com/RothschildGames/release-cycles | Abstract racing game where you fight against the clock and the computer to get as far as you can in a product's life-cycle. |
| 63 | Arcade | Save The Forest | https://github.com/softvar/save-the-forest | Fully canvas based HTML5 game where a player has to extinguish fire on tress using his magical water tank in order to save the Burning Forests. |
| 64 | Arcade | Ski Free | https://github.com/basicallydan/skifree.js | Controls a skier on a mountain slope, avoiding obstacles while racing against time or performing stunts for points, depending on the game mode. |
| 65 | Arcade | Snake | https://github.com/xurxodiz/snake | Simple clone of the snake game, using canvas and JavaScript. |
| 66 | Arcade | Snake_new | https://github.com/RabiRoshan/snake_game | Classic nokia snake game using web. |
| 67 | Arcade | Space-Shooter | https://github.com/Couchfriends/Space-Shooter | Classic shoot'em up space shooter build in HTML5 with multiplayer. |
| 68 | Arcade | Spashal | https://github.com/MrRar/spashal | Danger lurks around every corner in space. |
| 69 | Arcade | Square Off! | https://github.com/ScriptaGames/SquareOff | Multiplayer 1v1 air-hockey style game, place squares to deflect the ball. |
| 70 | Arcade | Space Crusade | https://github.com/Loopeex/space-crusade | HTML5 game developped with PhaserJavaScript Framework. |
| 71 | Arcade | Super Mario Bros | https://github.com/martindrapeau/backbone-game-engine | One level written with Backbone Game Engine. |
| 72 | Arcade | Survivor | https://github.com/scottschiller/SURVIVOR | Playable HTML + CSS + JavaScript remake of a space-based "shoot-'em-up" arcade game for Atari / Commodore 64 from 1982, including a level editor and design tool |
| 73 | Arcade | WPilot | https://github.com/jfd/wpilot | Browser-based remake of the famous XPilot game, built with Node.js and HTML5. |
| 74 | Arcade | Wave Rider Nusantara | https://github.com/abusofianid/game-wave-rider-nusantara | Arcade game inspired by Indonesian culture, featuring the legendary character Gatot Kaca and traditional Batik patterns. Built with React and JavaScript. |
| 75 | Arcade | XPilot TNG | https://github.com/birgander2/XPilot-TNG | Modernized SDL3 fork of the classic 90s multiplayer space combat game XPilot, featuring improved graphics, smartbots, and voice chat. |
| 76 | Arcade | Zedinvaders | https://github.com/salvatorecapolupo/zedinvaders | Game is based on our original comic ZED, seen inside "zero-episode" called "Game Over". |
| 77 | Arcade | 111 one-button games | https://github.com/abagames/111-one-button-games-in-2021 | One button games are famous for realizing various actions with one button. |
| 78 | Arcade | Timmy | https://github.com/w3nl/timmy | Platformer drawn entirely in code where coloured keys open matching locks, across 24 levels in English and Dutch. |
| 79 | Puzzle | Minesweeper | https://github.com/bocaletto-luca/Mine-Sweeper | Responsive HTML5 classic Minesweeper with touch-friendly long-press flagging, difficulty levels and original browser implementation. |
| 80 | Puzzle | A Dark Room | https://github.com/hughsk/ludum-dare-27 | Dodge and shoot the red targets, grabbing the bombs as you go. Survive as long as possible and try to get a high score. |
| 81 | Puzzle | Anagramica | https://github.com/binarymax/anagramica | Word game and API for anagrams. |
| 82 | Puzzle | Astry | https://github.com/wwwtyro/Astray | WebGL maze game built with Three.js and Box2dWeb. |
| 83 | Puzzle | Beatrix | https://github.com/cxong/Beatrix | Music game where you arrange the drums to catch the beats and play the right rhythm. |
| 84 | Puzzle | BitBot | https://github.com/sweetcarolinagames/BitBot | HTML/JavaScript game where you control a bot, which must sense, plan, and act. |
| 85 | Puzzle | BlicblockJavaScript | https://github.com/cheshire137/blicblock-js | JavaScript game based on Blicblock in The Sims 4. Match tetrominoes to clear the board. |
| 86 | Puzzle | Blockrain.js | https://github.com/Aerolab/blockrain.js | Embed & play the classic game on your site. Simple as that. |
| 87 | Puzzle | Branching Out | https://github.com/thehen/game-off-2012 | Minimalist game about leaving home. |
| 88 | Puzzle | Clone Man | https://github.com/adhicl/game-off-2012 | Puzzle, memory, retro game with simple graphics. |
| 89 | Arcade | HTML5 Pong | https://github.com/SMenigat/html5-pong | Vanilla JavaScript and HTML5 Canvas implementation of the classic Pong game, with documented configuration and demo. |
| 90 | Puzzle | cube-composer | https://github.com/sharkdp/cube-composer | Puzzle game inspired by functional programming. |
| 91 | Puzzle | Drunken Viking | https://github.com/cxong/DrunkenViking | Retrace your drunken rampage in reverse time. |
| 92 | Puzzle | Ending | https://github.com/st33d/Ending | Roguelike puzzle game. |
| 93 | Puzzle | Follow me! A Simon Clone | https://github.com/gamedolphin/follow_me_JavaScript_simon_clone | Fully commented version of the famous game in JavaScript, built using Phaser game engine. |
| 94 | Puzzle | For King | https://github.com/AD1337/ForKingGame | Puzzle platformer game about a king in search for his lost crown. |
| 95 | Puzzle | Genetic Drift | https://github.com/DancingBanana/genetic-drift | Victor, an annoyed janitor dealing with a lot of annoyed clones and the problems that inevitably arise from genetic duplication. Will he make it home to feed hi |
| 96 | Arcade | Pac-Man Canvas | https://github.com/platzhersh/pacman-canvas | Long-running HTML5 Canvas Pac-Man implementation with original maze, ghost sprites, font, mobile support and audio assets. |
| 97 | Puzzle | Hexahedral | https://github.com/mminer/hexahedral | Push down all the blocks in the minimum number of moves. |
| 98 | Puzzle | Hextris | https://github.com/Hextris/hextris | Addictive puzzle game inspired by Tetris. |
| 99 | Puzzle | Infectors | https://github.com/satanas/infectors | Sokoban-like puzzle game developed with Phaser. |
| 100 | Puzzle | Lost! Beneath the Surface | https://github.com/gamedolphin/Lost-Beneath-The-Surface | You're a firefly lost in the dark, beneath the surface and must find a way out of the mazes created by the horrors in the dark. |

## 第一款上线试点：原版 Pac-Man（吃豆人）

- 上游仓库：https://github.com/platzhersh/pacman-canvas
- 采用原版地图、游戏逻辑、精灵、字体、音效及主题音乐；只进行必要的中文化与兴趣卡宿主适配。
- 试点项目：`card_7725311032822090547_ext`（独立新项目，未发布）。
- 当前状态：上游源码与原始素材已导入；平台模板校验仍需修复，游戏引擎与 OpenCard/Taro 适配、浏览器验收、真机验收及平台发布均未完成。

## 评估状态字段

- `候选`：已找到代码仓库，尚未完成上游构建/运行检查。
- `原版运行通过`：上游版本能按 README/项目脚本启动并完成核心玩法。
- `移动适配通过`：触控、屏幕布局、暂停/恢复和退出重进均通过。
- `兴趣卡预览通过`：CLI verify 与沙箱预览通过。
- `已发布`：以创作者中心实际提交回执为准；`审核通过` 必须以平台审核状态为准。


## 2027-01-02 第二批七款选型

在 100 款候选中新增选出七款，与已准备的像素鸟、小行星、贪吃蛇合并为十款批次：

| 游戏 | 上游仓库 | 固定提交 | 初筛结果 |
|---|---|---|---|
| 俄罗斯方块 | https://github.com/Aerolab/blockrain.js | `ba6d4192370d2ce4f75ce31796f345eb5711b489` | 标准 Tetris 玩法，MIT；DOM/CSS 引擎需移动端适配 |
| 打砖块 | https://github.com/budnix/ball-and-wall | `c69db7ed8805cfea84e7cab813234dcebb49fa3b` | Arkanoid 风格，MIT；仅使用作者自制且声明可免费使用的 Space 素材 |
| 扫雷 | https://github.com/bocaletto-luca/Mine-Sweeper | `ca25a4f64a9a57ddd6a5676f76f22866d634f14a` | 现代响应式实现，GPLv3；原版无外部图片/音频 |
| 打鸭子 | https://github.com/MattSurabian/DuckHunt-JS | `5a28db7442ebc7dc8060342413df24c0319f4190` | PixiJS/GSAP/Howler，MIT；精灵图和音效资源完整 |
| 乒乓球 | https://github.com/SMenigat/html5-pong | `1305b3ecb4966a033e2c83e8a215be90b1fa469a` | 原生 Canvas，含单人 AI；仓库未发现 LICENSE 文件，保留作者署名与来源记录 |
| 四子棋 | https://github.com/kenrick95/c4 | `a572b2af70bd8e0ef4568a6fc688dde2a2d8d131` | TypeScript/Canvas，Minimax AI，MIT；Node 24/Yarn 4 构建待验证 |
| 西蒙记忆 | https://github.com/gamedolphin/follow_me_JavaScript_simon_clone | `a2a2c22c2b1354672c181dc2e03bc8f87da5079c` | Phaser 2，MIT 声明；原版精灵图和音效完整 |

质量筛选说明：不选 README 明确标注未完成的 SkiFree；不选自定义攻击者/防守者规则而非标准 Tetris 的 Custom Tetris；打砖块改选无需外部多人 API 的 Ball And Wall。以上均为源码固定与初筛，不代表兴趣卡适配或真机验收完成。
