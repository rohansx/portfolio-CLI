const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

test('every page in the sitemap has its own title, canonical address and text', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prerender-'));
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    '<head><meta name="description" content="x"/><title>x</title></head><body><noscript>x</noscript></body>'
  );
  execFileSync('node', ['scripts/prerender.js', dir]);

  const read = file => fs.readFileSync(path.join(dir, file), 'utf8');
  const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  const titles = urls.map(url => {
    const html = read(path.join(new URL(url).pathname, 'index.html'));
    assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
    assert.strictEqual(html.match(/name="description"/g).length, 1, url);
    assert.match(html, /<noscript>.*<h1>/s);
    [...html.matchAll(/ld\+json">(.*?)<\/script>/g)].forEach(m => JSON.parse(m[1]));
    return html.match(/<title>(.*?)<\/title>/)[1];
  });

  assert.ok(urls.length > 10);
  assert.strictEqual(new Set(titles).size, urls.length);
  assert.match(read('terminal/index.html'), /noindex/);
  fs.rmSync(dir, { recursive: true });
});
