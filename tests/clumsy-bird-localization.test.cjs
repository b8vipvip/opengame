const assert = require("node:assert/strict");
const { patches, replaceExactlyOnce } = require("../games/clumsy-bird/scripts/localize-clumsy-bird.cjs");

assert.equal(patches.length, 22, "source and built bundle mappings must stay in sync");
for (const patch of patches) {
  assert.ok(patch.file && patch.from && patch.to, "every localization mapping needs a file, source string and translation");
  assert.notEqual(patch.from, patch.to);
  if (!((patch.file === "index.html" && patch.from.includes("lang=")) || patch.file === "index.css")) {
    assert.match(patch.to, /[\u3400-\u9fff]/, "translation should contain Chinese UI text");
  }
}
assert.equal(replaceExactlyOnce("Tap to start", "Tap to start", "点击屏幕开始", "fixture"), "点击屏幕开始");
assert.throws(() => replaceExactlyOnce("Tap to start Tap to start", "Tap to start", "点击屏幕开始", "fixture"), /found 2/);
console.log("Clumsy Bird localization mapping tests passed.");
