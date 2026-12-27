// Runs after the build. Gives every page its own HTML file (title, description,
// link preview, structured data, readable text), plus sitemap.xml.
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

require.extensions['.ts'] = (module, file) =>
  module._compile(
    ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: { module: 'commonjs', target: 'es2019', esModuleInterop: true },
    }).outputText,
    file
  );

const { SITE, pages, postTitle } = require('../src/data/seo.ts');
const { getAllBlogPosts } = require('../src/utils/blogUtils.ts');
const { parsePost } = require('../src/utils/markdown.ts');

const BUILD = path.resolve(process.argv[2] || 'build');

const esc = s =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const person = {
  '@type': 'Person',
  name: 'Rohan Sharma',
  url: SITE,
  jobTitle: 'AI Builder',
  worksFor: { '@type': 'Organization', name: 'Utkrusht AI', url: 'https://utkrusht.ai' },
  knowsAbout: ['Voice AI', 'AI agents', 'Model Context Protocol', 'Retrieval-augmented generation', 'Rust'],
  sameAs: ['https://github.com/rohansx', 'https://x.com/rohansxd', 'https://linkedin.com/in/rohansx'],
};

const head = ({ url, title, description, type = 'website', schema, date, noindex }) => {
  // Helmet replaces the tags marked like this instead of adding second copies
  const own = 'data-react-helmet="true"';
  return [
    `<title>${esc(title)}</title>`,
    `<meta ${own} name="description" content="${esc(description)}"/>`,
    noindex ? '<meta name="robots" content="noindex"/>' : `<link ${own} rel="canonical" href="${url}"/>`,
    `<meta ${own} property="og:title" content="${esc(title)}"/>`,
    `<meta ${own} property="og:description" content="${esc(description)}"/>`,
    `<meta ${own} property="og:url" content="${url}"/>`,
    `<meta property="og:type" content="${type}"/>`,
    '<meta property="og:site_name" content="Rohan Sharma"/>',
    `<meta property="og:image" content="${SITE}/og.png"/>`,
    '<meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/>',
    '<meta name="twitter:card" content="summary_large_image"/><meta name="twitter:creator" content="@rohansxd"/>',
    date ? `<meta property="article:published_time" content="${date}"/>` : '',
    // "<" is escaped so that no text can close the script tag
    schema
      ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...schema }).replace(/</g, '\\u003c')}</script>`
      : '',
  ].join('');
};

// The text for readers that don't run scripts. Drawings become their description.
const plain = markdown =>
  parsePost(markdown)
    .map(block => {
      if (block.type === 'html') return block.html;
      if (block.type === 'figure') return `<p><em>${esc(block.caption)} ${esc(block.description)}</em></p>`;
      return `<p><a href="${block.url}">@${block.handle} on x</a></p>`;
    })
    .join('');

function render(template, meta, text) {
  const html = template
    .replace(/<title>.*?<\/title>/, () => head(meta))
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<noscript>.*?<\/noscript>/, () => `<noscript>${text}</noscript>`);
  if (!html.includes('og:title') || !html.includes(text)) throw new Error(`could not fill in ${meta.url}`);
  return html;
}

function write(file, contents) {
  const target = path.join(BUILD, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents);
}

async function main() {
  const template = fs.readFileSync(path.join(BUILD, 'index.html'), 'utf8');
  const posts = await getAllBlogPosts();
  const postPath = post => `/blogs/${post.id}/${post.slug}`;

  const list = `<ul>${posts.map(p => `<li><a href="${postPath(p)}">${esc(p.title)}</a>: ${esc(p.summary)}</li>`).join('')}</ul>`;
  const nav = '<p><a href="/">Rohan Sharma</a> <a href="/blogs">Writing</a> <a href="/resume">Resume</a></p>';
  const about = fs.readFileSync('public/llms.txt', 'utf8');
  const page = (url, text, schema) =>
    render(template, { url: SITE + url, ...pages[url], schema }, nav + text);

  write('index.html', page('/', `<h1>Rohan Sharma</h1>${plain(about)}`, person));
  write('blogs/index.html', page('/blogs', `<h1>Writing</h1>${list}`));
  write('resume/index.html', page('/resume', `<h1>Resume</h1><p>${esc(pages['/resume'].description)}</p>`));

  posts.forEach(post => {
    const url = SITE + postPath(post);
    const schema = {
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.summary,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      url,
      mainEntityOfPage: url,
      image: `${SITE}/og.png`,
      author: { '@type': 'Person', name: person.name, url: SITE },
    };
    const meta = {
      url,
      title: postTitle(post.title),
      description: post.summary,
      type: 'article',
      date: post.date,
      schema,
    };
    write(`${postPath(post)}/index.html`, render(template, meta, `${nav}<h1>${esc(post.title)}</h1>${post.note ? `<p>${esc(post.note)}</p>` : ''}${plain(post.content)}`));
  });

  write('terminal/index.html', render(template, { url: SITE, ...pages['/'], noindex: true }, nav));

  const urls = [...Object.keys(pages).map(loc => ({ loc })), ...posts.map(p => ({ loc: postPath(p), date: p.updated || p.date }))];
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(u => `<url><loc>${SITE}${u.loc}</loc>${u.date ? `<lastmod>${u.date}</lastmod>` : ''}</url>`)
      .join('\n')}\n</urlset>\n`
  );
  process.stdout.write(`prerendered ${urls.length} pages\n`);
}

if (require.main === module) {
  main().catch(error => {
    console.error(error);
    process.exit(1);
  });
}
