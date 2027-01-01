const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const gridMap = fs.readFileSync(path.join(__dirname, '../games/pacman/src/game/pacman-engine/game/map/GridMap.ts'), 'utf8');

test('maze cloning does not depend on structuredClone in Android Douyin WebViews', () => {
  assert.doesNotMatch(gridMap, /\bstructuredClone\s*\(/);
  assert.match(gridMap, /posY:\s*source\.posY\.map\(/);
  assert.match(gridMap, /posX:\s*row\.posX\.map\(/);
  assert.match(gridMap, /this\.mapData\s*=\s*cloneMapData\(mapData\)/);
  assert.match(gridMap, /resetMapData\s*=\s*\(\)\s*=>\s*\(this\.mapData\s*=\s*cloneMapData\(mapData\)\)/);
});

const app = fs.readFileSync(path.join(__dirname, '../games/pacman/src/app.ts'), 'utf8');
const imagePage = fs.readFileSync(path.join(__dirname, '../games/pacman/src/pages/index/index.tsx'), 'utf8');
const compat = require('../games/pacman/src/lib/structured-clone-compat.js');

test('app installs the structuredClone fallback before page startup', () => {
  assert.match(app, /^import ['"]\.\/lib\/structured-clone-compat['"]/);
  const target = {};
  assert.equal(compat.installStructuredCloneCompat(target), true);
  const original = { posY: [{ row: 0, posX: [{ col: 0, type: 'wall' }] }] };
  const copy = target.structuredClone(original);
  assert.deepEqual(copy, original);
  copy.posY[0].posX[0].type = 'pill';
  assert.equal(original.posY[0].posX[0].type, 'wall');
  assert.equal(compat.installStructuredCloneCompat(target), false);
});

test('fallback installs on the browser global when globalThis is unavailable', () => {
  const source = fs.readFileSync(path.join(__dirname, '../games/pacman/src/lib/structured-clone-compat.js'), 'utf8');
  const browserGlobal = { globalThis: undefined };
  browserGlobal.self = browserGlobal;
  vm.runInNewContext(source, browserGlobal, { filename: 'structured-clone-compat.js' });
  assert.equal(typeof browserGlobal.structuredClone, 'function');
  const original = { nested: [{ value: 7 }] };
  const copy = browserGlobal.structuredClone(original);
  assert.deepEqual(JSON.parse(JSON.stringify(copy)), original);
  copy.nested[0].value = 9;
  assert.equal(original.nested[0].value, 7);
});

test('native structuredClone is preserved when the runtime provides it', () => {
  const native = (value) => ({ native: value });
  const target = { structuredClone: native };
  assert.equal(compat.installStructuredCloneCompat(target), false);
  assert.equal(target.structuredClone, native);
});

test('Douyin Canvas node image factory is preferred over global Image', () => {
  assert.ok(imagePage.indexOf('canvas.createImage') >= 0);
  assert.ok(imagePage.indexOf('canvas.createImage') < imagePage.indexOf('new Image()'));
});

const page = fs.readFileSync(path.join(__dirname, '../games/pacman/src/pages/index/index.tsx'), 'utf8');
const ghostSprite = fs.readFileSync(path.join(__dirname, '../games/pacman/src/game/pacman-engine/figures/ghosts/GhostImageSprite.ts'), 'utf8');
const foodSprite = fs.readFileSync(path.join(__dirname, '../games/pacman/src/game/pacman-engine/game/food/FoodHandler.ts'), 'utf8');

test('game canvas keeps the original 540:390 aspect ratio inside the padded mobile viewport', () => {
  assert.match(page, /height:\s*'calc\(\(100vw - 24px\) \* 0\.722222\)'/);
  assert.doesNotMatch(page, /72vw/);
});

test('canvas draws original sprites only after their image load event', () => {
  assert.match(ghostSprite, /image\.onload\s*=\s*\(\)\s*=>\s*this\.readyImages\.add\(image\)/);
  assert.match(ghostSprite, /if \(!this\.readyImages\.has\(image\)\) return/);
  assert.match(foodSprite, /image\.onload\s*=\s*\(\)\s*=>\s*this\.readyImages\.add\(image\)/);
  assert.match(foodSprite, /if \(!this\.readyImages\.has\(this\.currentFoodImage\)\) return/);
});

test('game does not create duplicate Taro image overlays for canvas-rendered ghosts', () => {
  assert.doesNotMatch(page, /TaroImage|setGhosts|setInterval/);
});

test('compact Douyin viewport reserves space below the host navigation overlay', () => {
  const navSpace = fs.readFileSync(path.join(__dirname, '../games/pacman/src/components/custom-nav-space.tsx'), 'utf8')
  assert.match(navSpace, /hostOverlayClearance = 24/)
  assert.match(navSpace, /paddingTop \+ hostOverlayClearance/)
})

test('compact Pac-Man layout keeps the title and help text inside a short viewport', () => {
  const page = fs.readFileSync(path.join(__dirname, '../games/pacman/src/pages/index/index.tsx'), 'utf8')
  assert.match(page, /min-h-screen bg-black px-3 pb-3/)
  assert.match(page, /gap-2 py-2/)
  assert.match(page, /吃豆升级，躲避幽灵；能量豆可短暂反击。/)
})

const pelletRenderer = fs.readFileSync(path.join(__dirname, '../games/pacman/src/game/pacman-engine/game/render/render.ts'), 'utf8');

test('Pac-Man pellets start independent canvas subpaths before drawing each arc', () => {
  const drawPill = pelletRenderer.match(/const drawPill = \([\s\S]*?\n\};/);
  assert.ok(drawPill, 'drawPill renderer must exist');
  const moveTo = drawPill[0].indexOf('context.moveTo(centerX + pillSize, centerY)');
  const arc = drawPill[0].indexOf('context.arc(centerX, centerY, pillSize, 0, 2 * Math.PI)');
  assert.ok(moveTo >= 0 && arc > moveTo, 'moveTo must start at the arc origin before arc()');
  assert.doesNotMatch(drawPill[0].slice(arc), /context\.moveTo\(/, 'no post-arc moveTo may connect the next pellet');
});
