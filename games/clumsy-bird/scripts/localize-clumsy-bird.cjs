const fs = require("node:fs");
const path = require("node:path");

const patches = [
  { file: "js/game.js", from: "Your browser does not support HTML5 canvas.", to: "当前浏览器不支持 HTML5 Canvas。" },
  { file: "js/screens/title.js", from: "Tap to start", to: "点击屏幕开始" },
  { file: "js/screens/title.js", from: "PRESS SPACE OR CLICK LEFT MOUSE BUTTON TO START", to: "按空格键或点击鼠标左键开始" },
  { file: "js/screens/title.js", from: 'PRESS "M" TO MUTE SOUND', to: "按 M 键切换静音" },
  { file: "js/screens/gameover.js", from: "'Steps: '", to: "'得分： '" },
  { file: "js/screens/gameover.js", from: "Higher Step: ", to: "最高得分： " },
  { file: "index.css", from: "body {\n  background-color: #0099cc;\n  color: #fff;", to: "body {\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  background-color: #0099cc;\n  color: #fff;" },
  { file: "index.css", from: "#screen canvas {", to: "#screen {\n  width: 100%;\n  display: flex;\n  justify-content: center;\n}\n\n#screen canvas {" },
  { file: "index.html", from: '<html lang="en">', to: '<html lang="zh-CN">' },
  { file: "index.html", from: "<title>Clumsy Bird</title>", to: "<title>像素鸟 · Clumsy Bird</title>" },
  { file: "index.html", from: '<meta name="apple-mobile-web-app-title" content="Clumsy Bird">', to: '<meta name="apple-mobile-web-app-title" content="像素鸟">' },
  { file: "index.html", from: '<meta name="description" content="Clumsy Bird - A Flappy Bird clone using MelonJS"/>', to: '<meta name="description" content="像素鸟：基于 MelonJS 的经典飞行躲避游戏。"/>' },
  { file: "index.html", from: '<meta property="og:title" content="Clumsy Bird - A Flappy Bird clone using MelonJS"/>', to: '<meta property="og:title" content="像素鸟 · Clumsy Bird"/>' },
  { file: "index.html", from: '<meta property="og:site_name" content="Clumsy Bird - MelonJS"/>', to: '<meta property="og:site_name" content="像素鸟 · Clumsy Bird"/>' },
  { file: "index.html", from: '<meta name="twitter:title" content="Clumsy Bird" />', to: '<meta name="twitter:title" content="像素鸟" />' },
  { file: "index.html", from: '<meta name="twitter:description" content="A Flappy Bird melonJS clone" />', to: '<meta name="twitter:description" content="基于 MelonJS 的经典飞行躲避游戏。" />' },
  { file: "build/clumsy-min.js", from: "Your browser does not support HTML5 canvas.", to: "当前浏览器不支持 HTML5 Canvas。" },
  { file: "build/clumsy-min.js", from: "Tap to start", to: "点击屏幕开始" },
  { file: "build/clumsy-min.js", from: "PRESS SPACE OR CLICK LEFT MOUSE BUTTON TO START", to: "按空格键或点击鼠标左键开始" },
  { file: "build/clumsy-min.js", from: 'PRESS "M" TO MUTE SOUND', to: "按 M 键切换静音" },
  { file: "build/clumsy-min.js", from: "Steps: ", to: "得分： " },
  { file: "build/clumsy-min.js", from: "Higher Step: ", to: "最高得分： " }
];

function replaceExactlyOnce(source, from, to, label) {
  const count = source.split(from).length - 1;
  if (count !== 1) {
    throw new Error(`${label}: expected exactly one occurrence of ${JSON.stringify(from)}, found ${count}`);
  }
  return source.replace(from, to);
}

function apply(root) {
  for (const patch of patches) {
    const file = path.join(root, patch.file);
    const source = fs.readFileSync(file, "utf8");
    fs.writeFileSync(file, replaceExactlyOnce(source, patch.from, patch.to, patch.file), "utf8");
  }
}

function audit(root) {
  const cache = new Map();
  for (const patch of patches) {
    if (!cache.has(patch.file)) cache.set(patch.file, fs.readFileSync(path.join(root, patch.file), "utf8"));
    const source = cache.get(patch.file);
    if (!patch.to.includes(patch.from) && source.includes(patch.from)) throw new Error(`${patch.file}: untranslated string remains: ${patch.from}`);
    if (!source.includes(patch.to)) throw new Error(`${patch.file}: localized string missing: ${patch.to}`);
  }
}

if (require.main === module) {
  const [mode, root] = process.argv.slice(2);
  if (!root || !["apply", "audit"].includes(mode)) {
    console.error("Usage: node localize-clumsy-bird.cjs <apply|audit> <upstream-root>");
    process.exit(2);
  }
  if (mode === "apply") apply(root);
  else audit(root);
  console.log(`Clumsy Bird localization ${mode}: ${patches.length} replacements checked.`);
}

module.exports = { patches, replaceExactlyOnce, apply, audit };
