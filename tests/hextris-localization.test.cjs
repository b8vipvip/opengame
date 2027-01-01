const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..', 'games', 'hextris', 'upstream');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('Hextris original source and Chinese UI are present', () => {
  const html = read('index.html');
  const view = read('js/view.js');
  const render = read('js/render.js');
  const main = read('js/main.js');
  const init = read('js/initialization.js');
  assert.match(html, /lang='zh-CN'/);
  for (const text of ['最高分', '游戏结束', '最高纪录']) assert.ok(html.includes(text), `missing ${text}`);
  for (const text of ['开始游戏', '游戏已暂停']) assert.ok(view.includes(text), `missing ${text}`);
  for (const text of ['点击屏幕左侧或右侧', '连接三个或更多同色方块即可得分']) assert.ok(render.includes(text), `missing ${text}`);
  assert.ok(main.includes('游戏说明'));
  assert.ok(!main.includes('54.183.184.126'));
  assert.ok(!main.includes('hextris.io/a.js'));
  assert.ok(!init.includes('google-analytics.com/analytics.js'));
  assert.ok(!html.includes('googlesyndication'));
  assert.ok(!html.includes('fonts.googleapis.com'));
  assert.ok(fs.existsSync(path.join(root, 'LICENSE.md')));
  assert.ok(fs.existsSync(path.join(root, 'images')));
  assert.ok(fs.existsSync(path.join(root, 'style/fonts/Exo2-Regular.otf')));
});
