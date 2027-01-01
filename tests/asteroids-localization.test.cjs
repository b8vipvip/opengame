const assert = require("node:assert/strict");
const { patches, replaceExactlyOnce } = require("../games/asteroids/scripts/localize-asteroids.cjs");

assert.equal(patches.length, 11, "Asteroids localization mapping count must stay stable");
for (const patch of patches) {
  assert.ok(patch.file && patch.from && patch.to);
  assert.notEqual(patch.from, patch.to);
  assert.match(patch.to, /[\u3400-\u9fff]/, "localized UI strings must contain Chinese text");
}
assert.equal(replaceExactlyOnce("GAME OVER", "GAME OVER", "游戏结束", "fixture"), "游戏结束");
assert.throws(() => replaceExactlyOnce("LEFT LEFT", "LEFT", "左转", "fixture"), /found 2/);
console.log("Asteroids localization mapping tests passed.");
