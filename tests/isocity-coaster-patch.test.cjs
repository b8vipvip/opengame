'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const patchPath = path.join(__dirname, '..', 'games', 'isocity', 'patches', 'coaster-topbar-language.patch');
const patch = fs.readFileSync(patchPath, 'utf8');
const files = [...patch.matchAll(/^diff --git a\\/(.+?) b\\/\\1$/gm)].map(match => match[1]);
assert.deepEqual(files, [
  'src/components/coaster/TopBar.tsx',
  'src/components/coaster/mobile/CoasterMobileTopBar.tsx',
], 'Patch must only touch the two Coaster top bars');

for (const text of [
  "import { msg, useMessages } from 'gt-next';",
  "import { LanguageSelector } from '@/components/ui/LanguageSelector';",
  "msg('Cash')",
  "msg('Guests')",
  "msg('Rating')",
  "msg('Ticket')",
  'String(m(UI_LABELS.cash))',
  'String(m(UI_LABELS.guests))',
  'String(m(UI_LABELS.rating))',
  'String(m(UI_LABELS.ticket))',
]) assert.ok(patch.includes(text), 'Missing localized Coaster label: ' + text);

assert.match(patch, /LanguageSelector iconOnly=\\{false\\} variant="ghost" iconSize=\\{14\\}/);
assert.match(patch, /LanguageSelector useDrawer iconSize=\\{14\\}/);
assert.match(patch, /String\\(m\\(UI_LABELS\\.pause\\)\\)/);
assert.match(patch, /String\\(m\\(UI_LABELS\\.exitToMainMenu\\)\\)/);

const lines = patch.split(/\\r?\\n/);
let hunk = null;
const hunks = [];
for (const line of lines) {
  if (line.startsWith('diff --git ')) { if (hunk) hunks.push(hunk); hunk = null; continue; }
  if (line.startsWith('@@ ')) {
    if (hunk) hunks.push(hunk);
    const match = line.match(/^@@ -(\\d+)(?:,(\\d+))? \\+(\\d+)(?:,(\\d+))? @@/);
    assert.ok(match, 'Malformed unified diff header: ' + line);
    hunk = { header: line, old: 0, neu: 0, expectedOld: match[2] === undefined ? 1 : Number(match[2]), expectedNew: match[4] === undefined ? 1 : Number(match[4]) };
    continue;
  }
  if (!hunk || line.startsWith('\\\\')) continue;
  if (line.startsWith(' ') || line.startsWith('-')) hunk.old++;
  if (line.startsWith(' ') || line.startsWith('+')) hunk.neu++;
}
if (hunk) hunks.push(hunk);
assert.ok(hunks.length > 0, 'Expected unified diff hunks');
for (const item of hunks) {
  assert.equal(item.old, item.expectedOld, 'Old line count mismatch: ' + item.header);
  assert.equal(item.neu, item.expectedNew, 'New line count mismatch: ' + item.header);
}
console.log('ISOCITY_COASTER_PATCH_OK: ' + files.length + ' files, ' + hunks.length + ' valid hunks; desktop/mobile selectors and localized top-bar labels');
