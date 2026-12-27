const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

require('../scripts/prerender.js'); // teaches node to read .ts files
const { parsePost } = require('../src/utils/markdown.ts');
const { getAllBlogPosts } = require('../src/utils/blogUtils.ts');

test('a post is split into html, drawings and tweets', () => {
  const blocks = parsePost(
    '# title\n\nhi <b>\n\n{figure:gate|a caption|all of it}\n\nhttps://x.com/me/status/12\n\n| a |\n|---|\n| 1 |\n\n```sql\nSELECT 1 < 2\n```'
  );
  assert.deepStrictEqual(
    blocks.map(b => b.type),
    ['html', 'figure', 'html', 'tweet', 'html']
  );
  assert.ok(!blocks[0].html.includes('title'));
  assert.strictEqual(blocks[1].caption, 'a caption');
  assert.strictEqual(blocks[1].description, 'all of it');
  assert.strictEqual(blocks[3].handle, 'me');
  assert.match(blocks[4].html, /<table>/);
  assert.match(blocks[4].html, /&lt;/); // code is escaped
});

test('every post works: known drawings, real links between posts, a counted id', async () => {
  const posts = await getAllBlogPosts();
  const drawings = fs.readFileSync('src/components/figures/index.ts', 'utf8');
  const counted = fs.readFileSync('api/visits.js', 'utf8').match(/POST_IDS = \[(.*?)\]/)[1];
  const paths = posts.map(p => `/blogs/${p.id}/${p.slug}`);
  assert.strictEqual(new Set(posts.map(p => p.id)).size, posts.length);
  posts.forEach(post => {
    assert.ok(counted.includes(`'${post.id}'`), `${post.id} is not counted`);
    if (post.next) assert.ok(posts.some(p => p.id === post.next.id), post.slug);
    parsePost(post.content).forEach(block => {
      if (block.type === 'figure') assert.match(drawings, new RegExp(`\\b${block.name}'?:`));
      if (block.type !== 'html') return;
      assert.ok(!block.html.includes('{figure'), post.slug);
      [...block.html.matchAll(/href="(\/blogs\/[^"]+)"/g)].forEach(m => assert.ok(paths.includes(m[1]), m[1]));
    });
  });
});
