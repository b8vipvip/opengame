'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function parseDictionary(file, exportName) {
  const source = fs.readFileSync(file, 'utf8');
  const declaration = source.indexOf('export const ' + exportName + ' =');
  assert.notEqual(declaration, -1, 'Missing dictionary export: ' + exportName);
  let i = source.indexOf('{', declaration);
  assert.notEqual(i, -1, 'Missing dictionary object: ' + exportName);

  function skip() {
    while (i < source.length && /[\\s,]/.test(source[i])) i++;
  }

  function parseObject(prefix) {
    assert.equal(source[i], '{');
    i++;
    const out = {};
    while (true) {
      skip();
      if (source[i] === '}') { i++; return out; }
      const match = source.slice(i).match(/^([A-Za-z_$][A-Za-z0-9_$]*)/);
      assert.ok(match, 'Expected property name at offset ' + i + ' in ' + file);
      const key = match[1];
      i += key.length;
      skip();
      assert.equal(source[i], ':', 'Expected colon after ' + key);
      i++;
      skip();
      let value;
      if (source[i] === '{') {
        value = parseObject(prefix ? prefix + '.' + key : key);
      } else {
        assert.equal(source[i], '"', 'Expected string or nested object at ' + (prefix ? prefix + '.' : '') + key);
        const start = i++;
        let escaped = false;
        while (i < source.length) {
          const ch = source[i++];
          if (escaped) { escaped = false; continue; }
          if (ch === '\\\\') { escaped = true; continue; }
          if (ch === '"') break;
        }
        value = JSON.parse(source.slice(start, i));
      }
      out[key] = value;
      skip();
      if (source[i] === ',') i++;
      else if (source[i] !== '}') assert.fail('Expected comma or object end at offset ' + i);
    }
  }

  return parseObject('');
}

function flatten(value, prefix = '', out = {}) {
  for (const [key, child] of Object.entries(value)) {
    const current = prefix ? prefix + '.' + key : key;
    if (typeof child === 'string') out[current] = child;
    else flatten(child, current, out);
  }
  return out;
}

const root = path.join(__dirname, '..', 'games', 'whatajong');
const en = flatten(parseDictionary(path.join(root, 'en.ts'), 'en'));
const zh = flatten(parseDictionary(path.join(root, 'zh.ts'), 'zh'));
assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort(), 'Chinese locale keys must exactly match the pinned English source');

for (const key of Object.keys(en)) {
  const source = en[key];
  const translated = zh[key];
  const placeholders = value => [...value.matchAll(/\\{\\{\\s*([A-Za-z0-9_.-]+)\\s*\\}\\}/g)].map(x => x[1]).sort();
  assert.deepEqual(placeholders(translated), placeholders(source), 'Interpolation mismatch: ' + key);
  const tags = value => [...value.matchAll(/<\\/?([a-z][a-z0-9]*)\\b[^>]*>/gi)].map(x => x[0].startsWith('</') ? '/' + x[1].toLowerCase() : x[1].toLowerCase());
  assert.deepEqual(tags(translated), tags(source), 'HTML tag mismatch: ' + key);
  const tokens = value => [...value.matchAll(/::[a-z]+::/g)].map(x => x[0]).sort();
  assert.deepEqual(tokens(translated), tokens(source), 'Game token mismatch: ' + key);
  assert.ok(translated.trim().length > 0, 'Empty translation: ' + key);
  assert.match(translated, /[\\u3400-\\u9fff]/u, 'Expected Chinese text: ' + key);
}

console.log('WHATAJONG_ZH_AUDIT_OK: ' + Object.keys(en).length + ' matching keys; placeholders, markup and game tokens preserved');
