'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, '..', 'games', 'isocity', 'zh.json');
const locale = JSON.parse(fs.readFileSync(file, 'utf8'));
const entries = Object.entries(locale);
const leaves = [];

function visit(value, keyPath) {
  if (typeof value === 'string') {
    leaves.push({ value, keyPath });
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => visit(item, keyPath + '[' + index + ']'));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) visit(child, keyPath + '.' + key);
    return;
  }
  if (typeof value === 'number' || typeof value === 'boolean' || value === null) return;
  assert.fail('Unsupported translation node at ' + keyPath);
}

for (const [key, value] of entries) {
  assert.match(key, /^[a-f0-9]{16}$/i, 'Unexpected translation key: ' + key);
  visit(value, key);
}

assert.equal(entries.length, 329, 'Upstream locale key count changed; review the pinned upstream snapshot');
assert.equal(leaves.length, 372, 'Upstream locale string leaf count changed; review the pinned upstream snapshot');

const empty = leaves.filter(({ value }) => value.trim().length === 0);
assert.deepEqual(empty, [], 'Translation contains empty strings');

const cjkLeaves = leaves.filter(({ value }) => /[\u3400-\u9fff]/u.test(value));
assert.ok(cjkLeaves.length >= 300, 'Simplified Chinese coverage unexpectedly low');

const malformedPlaceholders = [];
for (const { value, keyPath } of leaves) {
  const stripped = value.replace(/\{[A-Za-z_][A-Za-z0-9_.-]*\}/g, '');
  if (/[{}]/.test(stripped)) malformedPlaceholders.push(keyPath + ': ' + value);
}
assert.deepEqual(malformedPlaceholders, [], 'Malformed interpolation placeholder(s)');

console.log(
  'ISOCITY_ZH_AUDIT_OK: ' +
  entries.length + ' keys, ' +
  leaves.length + ' text leaves, ' +
  cjkLeaves.length + ' CJK leaves, no empty strings or malformed placeholders'
);


// Keep area dimensions typographically consistent in Chinese UI labels.
const dimensionInconsistencies = leaves.filter(({ value }) => /\\b\\d+\\s*x\\s*\\d+\\b/i.test(value));
assert.deepEqual(dimensionInconsistencies, [], 'Use the multiplication sign × for all area dimensions');
assert.equal(locale['a1fe3b85fd8e6410'], '缩小城市（-30×30）', 'Use matching full-width Chinese parentheses');
assert.equal(locale['931f3cdc1db7ade0'], '互动动物园 / 农场动物', 'Use a natural Chinese rendering for petting zoo');
