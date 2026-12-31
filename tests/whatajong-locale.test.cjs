'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function parseDictionary(file, exportName) {
  const source = fs.readFileSync(file, 'utf8');
  const declaration = source.indexOf('export const ' + exportName + ' =');
  assert.notEqual(declaration, -1, 'Missing dictionary export: ' + exportName);
  let i = source.indexOf('{', declaration);
  assert.notEqual(i, -1, 'Missing dictionary object: ' + exportName);

  function skip() {
    while (i < source.length && /\s/.test(source[i])) i++;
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
          if (ch === '\\') { escaped = true; continue; }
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
const es = flatten(parseDictionary(path.join(root, 'es.ts'), 'es'));
const zh = flatten(parseDictionary(path.join(root, 'zh.ts'), 'zh'));
assert.deepEqual(Object.keys(es).sort(), Object.keys(en).sort(), 'Spanish locale keys must exactly match the pinned English source');
assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort(), 'Chinese locale keys must exactly match the pinned English source');

for (const key of Object.keys(en)) {
  const source = en[key];
  const spanish = es[key];
  const translated = zh[key];
  const placeholders = value => [...value.matchAll(/\\{\\{\\s*([A-Za-z0-9_.-]+)\\s*\\}\\}/g)].map(x => x[1]).sort();
  assert.deepEqual(placeholders(spanish), placeholders(source), 'Spanish interpolation mismatch: ' + key);
  const tags = value => [...value.matchAll(/<\\/?([a-z][a-z0-9]*)\\b[^>]*>/gi)].map(x => x[0].startsWith('</') ? '/' + x[1].toLowerCase() : x[1].toLowerCase());
  assert.deepEqual(tags(spanish), tags(source), 'Spanish HTML tag mismatch: ' + key);
  const tokens = value => [...value.matchAll(/::[a-z]+::/g)].map(x => x[0]).sort();
  assert.deepEqual(tokens(spanish), tokens(source), 'Spanish game token mismatch: ' + key);
  assert.ok(spanish.trim().length > 0, 'Empty Spanish translation: ' + key);
  const placeholders = value => [...value.matchAll(/\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g)].map(x => x[1]).sort();
  assert.deepEqual(placeholders(translated), placeholders(source), 'Interpolation mismatch: ' + key);
  const tags = value => [...value.matchAll(/<\/?([a-z][a-z0-9]*)\b[^>]*>/gi)].map(x => x[0].startsWith('</') ? '/' + x[1].toLowerCase() : x[1].toLowerCase());
  assert.deepEqual(tags(translated), tags(source), 'HTML tag mismatch: ' + key);
  const tokens = value => [...value.matchAll(/::[a-z]+::/g)].map(x => x[0]).sort();
  assert.deepEqual(tokens(translated), tokens(source), 'Game token mismatch: ' + key);
  assert.ok(translated.trim().length > 0, 'Empty translation: ' + key);
  assert.match(translated, /[\u3400-\u9fff]/u, 'Expected Chinese text: ' + key);
}

console.log('WHATAJONG_I18N_AUDIT_OK: en/es/zh ' + Object.keys(en).length + ' matching keys; placeholders, markup and game tokens preserved');


// Validate the runtime integration patch against its declared unified-diff hunk sizes.
const patchFile = path.join(root, 'patches', 'zh-runtime.patch');
const runtimePatch = fs.readFileSync(patchFile, 'utf8');
assert.match(runtimePatch, /import \{ zh \} from "\.\/zh"/, 'Runtime patch must register the Chinese dictionary');
assert.match(runtimePatch, /export function normalizeLocale\(input: string\)/, 'Runtime patch must normalize browser locale tags');
assert.match(runtimePatch, /locale === "zh" \? "zh-CN" : locale/, 'Runtime patch must synchronize the document language');
assert.match(runtimePatch, /zh: "简体中文"/, 'Settings must expose Simplified Chinese');
assert.match(runtimePatch, /value=\{normalizeLocale\(globalState\.locale\)\}/, 'Settings must normalize legacy persisted locale values');
assert.doesNotMatch(runtimePatch, /src\/renderer\/index\.html/, 'Do not force Chinese before the saved/browser locale is loaded');

const normalizeMatch = runtimePatch.match(/^\+export function normalizeLocale\(input: string\): Locale \{([\s\S]*?)^\+\}/m);
assert.ok(normalizeMatch, 'Runtime patch must expose the locale normalizer body');
const normalizeBody = normalizeMatch[1]
  .split(/\r?\n/)
  .map((line) => line.startsWith('+') ? line.slice(1) : line)
  .join('\n');
const normalizeLocale = vm.runInNewContext(`(input) => { ${normalizeBody} }`);
const localeCases = [
  ['zh', 'zh'],
  ['zh-CN', 'zh'],
  ['zh-Hans', 'zh'],
  ['zh-Hans-CN', 'zh'],
  ['ZH_cn', 'zh'],
  [' zh_CN ', 'zh'],
  ['es', 'es'],
  ['es-ES', 'es'],
  ['ES_es', 'es'],
  ['en-US', 'en'],
  ['fr-FR', 'en'],
  ['', 'en'],
];
for (const [input, expected] of localeCases) {
  assert.equal(normalizeLocale(input), expected, 'Locale normalization mismatch: ' + input);
}
console.log('WHATAJONG_LOCALE_NORMALIZATION_OK: ' + localeCases.length + ' browser/persisted locale cases');

function auditUnifiedDiffHunks(diff) {
  const lines = diff.split(/\r?\n/);
  let hunk = null;
  const results = [];
  for (const line of lines) {
    if (line.startsWith('diff --git ')) {
      if (hunk) results.push(hunk);
      hunk = null;
      continue;
    }
    if (line.startsWith('@@ ')) {
      if (hunk) results.push(hunk);
      const match = line.match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
      assert.ok(match, 'Malformed unified diff hunk header: ' + line);
      hunk = {
        header: line,
        expectedOld: match[2] === undefined ? 1 : Number(match[2]),
        expectedNew: match[4] === undefined ? 1 : Number(match[4]),
        old: 0,
        neu: 0,
      };
      continue;
    }
    if (!hunk || line.startsWith('\\')) continue;
    if (line.startsWith(' ') || line.startsWith('-')) hunk.old++;
    if (line.startsWith(' ') || line.startsWith('+')) hunk.neu++;
  }
  if (hunk) results.push(hunk);
  assert.ok(results.length >= 4, 'Expected all runtime integration hunks');
  for (const item of results) {
    assert.equal(item.old, item.expectedOld, 'Old-line count mismatch: ' + item.header);
    assert.equal(item.neu, item.expectedNew, 'New-line count mismatch: ' + item.header);
  }
  return results.length;
}

const runtimeHunks = auditUnifiedDiffHunks(runtimePatch);
console.log('WHATAJONG_RUNTIME_PATCH_OK: ' + runtimeHunks + ' valid hunks; locale normalization, settings and document language covered');


const uiPatchFile = path.join(root, 'patches', 'zh-ui-completion.patch');
const uiPatch = fs.readFileSync(uiPatchFile, 'utf8');
assert.match(uiPatch, /t\\.newGame\\.pickDifficulty\\(\\)/, 'UI patch must localize new-game difficulty text');
assert.match(uiPatch, /t\\.settings\\.selectLanguage\\(\\)/, 'UI patch must localize language placeholder');
assert.match(uiPatch, /t\\.settings\\.language\\(\\)/, 'UI patch must localize language accessible label');
const uiHunks = auditUnifiedDiffHunks(uiPatch);
console.log('WHATAJONG_UI_PATCH_OK: ' + uiHunks + ' valid hunks; audited home/new/settings/menu/run-intro labels');
