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
  assert.match(html,/YungaSafe OÜ/,`${file}: legal entity`);
  assert.match(html,/17448791 · Tallinn, Estonia/,`${file}: registry code and seat`);
  assert.ok(!/Magasini/.test(html),`${file}: the street address stays off the site`);
  assert.match(html,/© 2026 YungaSafe OÜ/,`${file}: copyright holder`);
  for (const [tag] of html.matchAll(/<script\b[^>]*>/g)) assert.ok(/\bsrc="|type="application\/ld\+json"/.test(tag),`${file}: inline script blocked by CSP`);
  assert.ok(!/\sstyle="|\son[a-z]+="/.test(html),`${file}: inline style or handler blocked by CSP`);
  if (file==='index.html'||file==='en.html') {
    assert.equal([...html.matchAll(/class="service-card"/g)].length,2,'Both practices must be present');
    assert.equal([...html.matchAll(/class="deliverables"/g)].length,2,'Deliverables must be visible for both practices');
    assert.match(html,/mailto:info@kringelsolutions\.com\?subject=/,'Direct contact must be actionable');
    assert.match(html,lang==='es'?/MVP en uso en el cliente/:/MVP in use by the client/);
    assert.ok(!/Book a discovery call|fixed-price|Client story/.test(html),'No unavailable booking promise or undefined fixed fee');
    assert.match(html,/class="booking-option" hidden/,'An unconfigured calendar must not be offered');
    const [, ld] = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/) ?? [];
    assert.equal(JSON.parse(ld).legalName,'YungaSafe OÜ',`${file}: organization structured data`);
  }
  console.log(`Passed ${file}: language, headings, links, assets, accessibility references, metadata, and public copy.`);
}
const notFound = await readFile(new URL('404.html',dist),'utf8');
assert.match(notFound,/<html lang="es">/);
assert.equal([...notFound.matchAll(/<h1\b/g)].length,1,'404.html: one primary heading');
assert.match(notFound,/<meta name="robots" content="noindex">/,'404.html: not indexed');
for (const [,path] of notFound.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  if (!/^mailto:/.test(path)) { assert.ok(path.startsWith('/'),`404.html: relative path ${path} breaks on nested URLs`); await access(new URL(`.${path === '/' ? '/index.html' : path}`,dist)); }
}
const robots = await readFile(new URL('robots.txt',dist),'utf8');
assert.match(robots,/^Sitemap: https:\/\/kringelsolutions\.com\/sitemap\.xml$/m);
const sitemap = await readFile(new URL('sitemap.xml',dist),'utf8');
for (const page of ['','en.html','privacidad.html','privacy.html']) assert.ok(sitemap.includes(`<loc>https://kringelsolutions.com/${page}</loc>`),`sitemap: ${page || 'home'}`);
const security = await readFile(new URL('.well-known/security.txt',dist),'utf8');
assert.match(security,/^Contact: mailto:info@kringelsolutions\.com$/m);
const expires = Date.parse(security.match(/^Expires: (.+)$/m)?.[1]);
assert.ok(expires - Date.now() > 30 * 864e5,'security.txt: renew Expires in build.mjs (fewer than 30 days left)');
const vercel = JSON.parse(await readFile(new URL('./vercel.json',import.meta.url),'utf8'));
assert.equal(vercel.outputDirectory,'dist');
const headers = Object.fromEntries(vercel.headers.find(h=>h.source==='/(.*)').headers.map(h=>[h.key.toLowerCase(),h.value]));
const csp = headers['content-security-policy'] ?? headers['content-security-policy-report-only'];
assert.match(csp,/frame-ancestors 'none'/);
assert.ok(!/unsafe-inline|unsafe-eval/.test(csp),'CSP must not allow inline or eval');
assert.equal(headers['x-content-type-options'],'nosniff');
assert.equal(headers['x-frame-options'],'DENY');
assert.ok(headers['referrer-policy'] && headers['permissions-policy'],'Referrer and permissions policies');
console.log('Passed 404 page, robots.txt, sitemap, security.txt, and security headers.');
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
