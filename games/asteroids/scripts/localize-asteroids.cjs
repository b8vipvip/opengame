const fs = require("node:fs");
const path = require("node:path");

const patches = [
  { file: "game.js", from: "  renderText: function(text, size, x, y) {\n    this.context.save();", to: "  renderText: function(text, size, x, y) {\n    if (/[\\u0080-\\uFFFF]/.test(text)) {\n      this.context.save();\n      this.context.font = Math.max(14, Math.round(size * 0.72)) + 'px system-ui, \"Noto Sans CJK SC\", sans-serif';\n      this.context.textAlign = 'center';\n      this.context.textBaseline = 'alphabetic';\n      this.context.fillStyle = '#fff';\n      this.context.fillText(text, x, Game.canvasHeight - y);\n      this.context.restore();\n      return;\n    }\n    this.context.save();" },
  { file: "game.js", from: "Text.renderText(window.ipad ? 'Touch Screen to Start' : 'Press Space to Start', 36, Game.canvasWidth/2 - 270, Game.canvasHeight/2);", to: "Text.renderText(window.ipad ? '点击屏幕开始' : '按空格键开始', 36, Game.canvasWidth/2, Game.canvasHeight/2);" },
  { file: "game.js", from: "Text.renderText('GAME OVER', 50, Game.canvasWidth/2 - 160, Game.canvasHeight/2 + 10);", to: "Text.renderText('游戏结束', 50, Game.canvasWidth/2, Game.canvasHeight/2 + 10);" },
  { file: "game.js", from: "Text.renderText('PAUSED', 72, Game.canvasWidth/2 - 160, 120);", to: "Text.renderText('已暂停', 72, Game.canvasWidth/2, 120);" },
  { file: "index.html", from: "<html>", to: "<html lang=\"zh-CN\">" },
  { file: "index.html", from: "  <head>\n", to: "  <head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no\">\n    <meta name=\"description\" content=\"小行星：驾驶飞船躲避并击碎小行星的经典街机游戏。\">\n    <title>小行星 · Asteroids</title>\n" },
  { file: "index.html", from: "    <style>\n      #canvas { border:1px solid black; top:0px; left:0px; }\n      .button { position:absolute; border:1px solid black; }\n      #left-controls { position:absolute; left:1px; bottom:0px; display:none; }\n      #right-controls { position:absolute; right:1px; bottom:0px; display:none; }\n      #up { width:200px; height:100px; bottom:100px;}\n      #left { width:100px; height:100px; bottom:0px;}\n      #right { width:100px; height:100px; bottom:0px; left:100px; }\n      #space { width:200px; height:200px; bottom:0px; right:0px; }\n    </style>", to: "    <style>\n      html, body { margin:0; width:100%; min-height:100%; background:#000; overflow:hidden; }\n      body { min-height:100vh; display:flex; align-items:center; justify-content:center; touch-action:none; }\n      #game-container { position:relative; width:100vw; max-width:1024px; margin:0 auto; }\n      #canvas { display:block; width:100%; height:auto; border:0; touch-action:none; }\n      .button { position:absolute; display:flex; align-items:center; justify-content:center; border:1px solid rgba(255,255,255,.55); border-radius:12px; background:rgba(0,0,0,.62); color:#fff; font:700 14px system-ui, sans-serif; user-select:none; -webkit-user-select:none; touch-action:none; }\n      #left-controls, #right-controls { display:none; position:fixed; bottom:calc(8px + env(safe-area-inset-bottom)); z-index:20; touch-action:none; }\n      #left-controls { left:8px; width:150px; height:128px; }\n      #right-controls { right:8px; width:86px; height:132px; }\n      #up { width:70px; height:56px; left:40px; bottom:64px; }\n      #left { width:70px; height:56px; left:0; bottom:0; }\n      #right { width:70px; height:56px; left:80px; bottom:0; }\n      #mute { width:82px; height:40px; right:0; bottom:90px; }\n      #space { width:82px; height:82px; right:0; bottom:0; }\n      @media (orientation:landscape) and (max-height:520px) { #left-controls { transform:scale(.78); transform-origin:bottom left; } #right-controls { transform:scale(.78); transform-origin:bottom right; } }\n    </style>" },
  { file: "index.html", from: ">THRUST</div>", to: ">推进</div>" },
  { file: "index.html", from: ">LEFT</div>", to: ">左转</div>" },
  { file: "index.html", from: ">RIGHT</div>", to: ">右转</div>" },
  { file: "index.html", from: ">FIRE</div>", to: ">开火</div>" },
  { file: "game.js", from: "SFX = {\n  laser:     new Audio('39459__THE_bizniss__laser.wav'),\n  explosion: new Audio('51467__smcameron__missile_explosion.wav')\n};\n\n// preload audio\nfor (var sfx in SFX) {\n  (function () {\n    var audio = SFX[sfx];\n    audio.muted = true;\n    audio.play();\n\n    SFX[sfx] = function () {\n      if (!this.muted) {\n        if (audio.duration == 0) {\n          // somehow dropped out\n          audio.load();\n          audio.play();\n        } else {\n          audio.muted = false;\n          audio.currentTime = 0;\n        }\n      }\n      return audio;\n    }\n  })();\n}\n// pre-mute audio\nSFX.muted = true;", to: "SFX = {\n  laser:     new Audio('39459__THE_bizniss__laser.wav'),\n  explosion: new Audio('51467__smcameron__missile_explosion.wav')\n};\n\n// Preload without autoplay: browsers require a user gesture before play().\nfor (var sfx in SFX) {\n  (function () {\n    var audio = SFX[sfx];\n    audio.muted = true;\n    audio.preload = 'auto';\n    audio.load();\n\n    SFX[sfx] = function () {\n      if (!SFX.muted) {\n        if (audio.duration === 0) audio.load();\n        audio.muted = false;\n        try { audio.currentTime = 0; } catch (e) {}\n        var playback = audio.play();\n        if (playback && typeof playback.catch === 'function') playback.catch(function () {});\n      }\n      return audio;\n    };\n  })();\n}\nSFX.muted = true;" },
  { file: "index.html", from: "    <title>小行星 · Asteroids</title>", to: "    <link rel=\"icon\" href=\"data:,\">\n    <title>小行星 · Asteroids</title>" },
  { file: "index.html", from: "<div class='button' id='space'>开火</div>", to: "<div class='button' id='mute'>声音关</div>\n      <div class='button' id='space'>开火</div>" }
];

const mobileControls = "var ipad = (navigator.maxTouchPoints > 0) || ('ontouchstart' in window) || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);\n\nif (ipad) {\n  $(function () {\n    $('#left-controls, #right-controls').show();\n    $('#mute').bind('touchstart', function (e) {\n      SFX.muted = !SFX.muted;\n      $(this).text(SFX.muted ? '声音关' : '声音开');\n      e.preventDefault();\n    });\n    $('body').css('margin', '0px').css('background', 'black');\n    $('#game-container').css({ width: '100vw', maxWidth: '1024px', margin: '0 auto', position: 'relative' });\n    $('#canvas').css({ width: '100%', height: 'auto', display: 'block', border: '0' });\n\n    if (!$('meta[name=\"viewport\"]').length) {\n      $('head').append($('<meta/>').attr('name', 'viewport').attr('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'));\n    }\n\n    $('#left-controls, #right-controls').bind('touchstart touchmove touchend touchcancel', function (e) {\n      var original = e.originalEvent;\n      KEY_STATUS.up = KEY_STATUS.left = KEY_STATUS.right = KEY_STATUS.space = false;\n      var touches = original.touches || [];\n      for (var i = 0; i < touches.length; i++) {\n        var touch = touches[i];\n        var element = document.elementFromPoint(touch.clientX, touch.clientY);\n        if (element && Object.prototype.hasOwnProperty.call(KEY_STATUS, element.id)) {\n          KEY_STATUS[element.id] = true;\n        }\n      }\n      e.preventDefault();\n    });\n\n    $(document).bind('touchstart', function () {\n      window.gameStart = true;\n    });\n\n    $(document).bind('gesturestart gesturechange gestureend touchmove touchend touchcancel', function (e) {\n      e.preventDefault();\n    });\n  });\n}\n";

function replaceExactlyOnce(source, from, to, label) {
  const count = source.split(from).length - 1;
  if (count !== 1) throw new Error(label + ": expected exactly one occurrence of " + JSON.stringify(from) + ", found " + count);
  return source.replace(from, to);
}

function apply(root) {
  for (const patch of patches) {
    const file = path.join(root, patch.file);
    const source = fs.readFileSync(file, "utf8");
    fs.writeFileSync(file, replaceExactlyOnce(source, patch.from, patch.to, patch.file), "utf8");
  }
  fs.writeFileSync(path.join(root, "ipad.js"), mobileControls, "utf8");
}

function audit(root) {
  for (const patch of patches) {
    const source = fs.readFileSync(path.join(root, patch.file), "utf8");
    if (!patch.to.includes(patch.from) && source.includes(patch.from)) throw new Error(patch.file + ": old UI fragment remains");
    if (!source.includes(patch.to)) throw new Error(patch.file + ": localized fragment missing");
  }
  const mobile = fs.readFileSync(path.join(root, "ipad.js"), "utf8");
  for (const marker of ["navigator.maxTouchPoints", "touchstart touchmove touchend touchcancel", "elementFromPoint", "window.gameStart = true", "original.touches || []", "$('#mute')"]) {
    if (!mobile.includes(marker)) throw new Error("ipad.js: mobile input marker missing: " + marker);
  }
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const mode = args[0], root = args[1];
  if (!root || (mode !== "apply" && mode !== "audit")) {
    console.error("Usage: node localize-asteroids.cjs <apply|audit> <upstream-root>");
    process.exit(2);
  }
  if (mode === "apply") apply(root);
  else audit(root);
  console.log("Asteroids localization " + mode + ": " + patches.length + " source mappings checked.");
}

module.exports = { patches, replaceExactlyOnce, apply, audit };
