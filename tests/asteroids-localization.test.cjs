const assert = require("node:assert/strict");
const { patches, replaceExactlyOnce } = require("../games/asteroids/scripts/localize-asteroids.cjs");

assert.equal(patches.length, 14, "Asteroids localization mapping count must stay stable");
for (const patch of patches) {
  assert.ok(patch.file && patch.from && patch.to);
  assert.notEqual(patch.from, patch.to);
}
assert.ok(patches.some(p => p.to.includes("点击屏幕开始")));
assert.ok(patches.some(p => p.to.includes("游戏结束")));
assert.ok(patches.some(p => p.to.includes("推进")));
assert.ok(patches.some(p => p.to.includes("audio.play()") && p.to.includes("playback.catch")));
assert.ok(patches.some(p => p.to.includes('<link rel="icon" href="data:,">')));
assert.ok(patches.some(p => p.to.includes("声音关")));
assert.equal(replaceExactlyOnce("GAME OVER", "GAME OVER", "游戏结束", "fixture"), "游戏结束");
assert.throws(() => replaceExactlyOnce("LEFT LEFT", "LEFT", "左转", "fixture"), /found 2/);
console.log("Asteroids localization mapping tests passed.");
