'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('app.js', 'utf8');
const css = fs.readFileSync('styles.css', 'utf8');
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
assert.equal(duplicates.length, 0, 'Duplicate HTML ids: ' + duplicates.join(', '));
const idSet = new Set(ids);
const dynamicIds = new Set(['exportAudit']);
const referencedIds = [...js.matchAll(/\$\(['"]([A-Za-z][\w-]*)['"]\)/g)].map(match => match[1]);
const missing = [...new Set(referencedIds)].filter(id => !idSet.has(id) && !dynamicIds.has(id));
assert.deepEqual(missing, [], 'JavaScript references missing HTML ids: ' + missing.join(', '));
const tabs = [...html.matchAll(/data-tab=["']([^"']+)["']/g)].map(match => match[1]);
for (const tab of tabs) {
  assert.ok(html.includes('id="' + tab + '"') || html.includes("id='" + tab + "'"), 'Missing panel for tab: ' + tab);
}
assert.match(html, /href=["']styles\.css["']/, 'Stylesheet is not linked');
assert.match(html, /src=["']app\.js["']/, 'Application script is not linked');
assert.ok(css.length > 1000, 'Stylesheet unexpectedly empty');
console.log('Static validation passed: unique ids, tab panels, JS bindings and assets.');
