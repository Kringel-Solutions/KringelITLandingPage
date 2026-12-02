import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { Script } from 'node:vm';

const dist = new URL('./dist/', import.meta.url);
const html = await readFile(new URL('index.html', dist), 'utf8');
assert.match(html, /<html lang="en">/);
assert.equal([...html.matchAll(/<h1\b/g)].length, 1, 'There must be one primary heading.');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'IDs must be unique.');
for (const [, hash] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(hash), `Missing anchor: ${hash}`);
for (const [, path] of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  if (!/^(https?:|mailto:|tel:)/.test(path)) await access(new URL(path, dist));
}
for (const file of ['app.js', 'config.js']) new Script(await readFile(new URL(file, dist), 'utf8'), { filename: file });
const manifest = JSON.parse(await readFile(new URL('./.openai/hosting.json', import.meta.url), 'utf8'));
assert.equal(manifest.static.directory, 'dist');
assert.ok(manifest.project_id);
assert.ok(!/\b(?:TODO|lorem ipsum|example\.com)\b/i.test(html), 'No unfinished public copy.');
console.log(`Passed: English document, single H1, ${ids.length} unique IDs, internal links, local assets, JavaScript syntax, hosting manifest, and public copy.`);
