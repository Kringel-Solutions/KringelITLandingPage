import assert from 'node:assert/strict';
import {readFile, access} from 'node:fs/promises';
import {Script} from 'node:vm';

const dist = new URL('./dist/', import.meta.url);
for (const [file,lang] of [['index.html','es'],['en.html','en'],['privacidad.html','es'],['privacy.html','en']]) {
  const html = await readFile(new URL(file,dist),'utf8');
  assert.match(html,new RegExp(`<html lang="${lang}">`));
  assert.equal([...html.matchAll(/<h1\b/g)].length,1,`${file}: one primary heading`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,`${file}: unique IDs`);
  for (const [,hash] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(hash),`${file}: missing anchor ${hash}`);
  for (const [,path] of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
    if (!/^(https?:|mailto:|tel:|\/_vercel\/)/.test(path)) await access(new URL(path,dist));
  }
  for (const [,idList] of html.matchAll(/(?:aria-labelledby|aria-controls)="([^"]+)"/g)) {
    for (const id of idList.split(' ')) assert.ok(ids.includes(id),`${file}: missing accessibility target ${id}`);
  }
  assert.match(html,/<link rel="canonical" href="https:/);
  assert.match(html,/hreflang="es"/);
  assert.match(html,/hreflang="en"/);
  assert.match(html,/social-card\.png/);
  assert.match(html,/<script src="\/_vercel\/insights\/script\.js" defer><\/script>/,`${file}: Vercel Web Analytics`);
  assert.ok(!/\b(?:TODO|lorem ipsum|coming soon|example\.com)\b/i.test(html),`${file}: unfinished copy`);
  assert.ok(!html.includes('fonts.googleapis.com'),`${file}: fonts served locally`);
  if (file==='index.html'||file==='en.html') {
    assert.equal([...html.matchAll(/class="service-card"/g)].length,2,'Both practices must be present');
    assert.equal([...html.matchAll(/class="deliverables"/g)].length,2,'Deliverables must be visible for both practices');
    assert.match(html,/mailto:info@kringelsolutions\.com\?subject=/,'Direct contact must be actionable');
    assert.match(html,lang==='es'?/MVP en uso en el cliente/:/MVP in use by the client/);
    assert.ok(!/Book a discovery call|fixed-price|Client story/.test(html),'No unavailable booking promise or undefined fixed fee');
    assert.match(html,/class="booking-option" hidden/,'An unconfigured calendar must not be offered');
  }
  console.log(`Passed ${file}: language, headings, links, assets, accessibility references, metadata, and public copy.`);
}
const css = await readFile(new URL('styles.css',dist),'utf8');
for (const [,path] of css.matchAll(/url\(['"]?([^'"()]+)['"]?\)/g)) await access(new URL(path,dist));
new Script(await readFile(new URL('main.js',dist),'utf8'),{filename:'main.js'});
new Script(await readFile(new URL('flow.js',dist),'utf8'),{filename:'flow.js'});
const png = await readFile(new URL('social-card.png',dist));
assert.equal(png.subarray(1,4).toString(),'PNG');
assert.equal(png.readUInt32BE(16),1200);
assert.equal(png.readUInt32BE(20),630);
const manifest = JSON.parse(await readFile(new URL('./.openai/hosting.json',import.meta.url),'utf8'));
assert.equal(manifest.project_id,'appgprj_6b0fa3af9a4c81919c1a9fcc688a1525');
assert.equal(manifest.static.directory,'dist');
console.log('Passed CSS assets, JavaScript syntax, 1200×630 PNG, and preserved Site identity.');
