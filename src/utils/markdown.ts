import { Marked } from 'marked';
import Prism from 'prismjs';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-cypher';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-toml';
import 'prismjs/components/prism-yaml';

Prism.manual = true; // colour only what we ask for, not every code block on the page

const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const marked = new Marked({
  renderer: {
    code(code, lang) {
      const grammar = Prism.languages[lang ?? ''];
      const html = grammar ? Prism.highlight(code, grammar, lang ?? '') : escapeHtml(code);
      return `<pre tabindex="0"><code>${html}</code></pre>`; // focusable, so it scrolls by keyboard
    },
    link(href, title, text) {
      const external = /^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${escapeHtml(href)}"${external}>${text}</a>`;
    },
    table(header, body) {
      return `<div class="table" tabindex="0"><table><thead>${header}</thead><tbody>${body}</tbody></table></div>`;
    },
  },
});

export type Block =
  | { type: 'html'; html: string }
  | { type: 'tweet'; url: string; handle: string; id: string }
  | { type: 'figure'; name: string; caption: string; description: string };

// On a line of their own: a link to a post on x, or
// {figure:name|short caption|description for people who can't see it}
const SPECIAL =
  /^(https:\/\/(?:x|twitter)\.com\/(\w+)\/status\/(\d+))[ \t]*$|^\{figure:([\w-]+)\|([^|]+)\|(.+)\}[ \t]*$/gm;

/** Splits a post into plain HTML and the parts that React draws. */
export function parsePost(markdown: string): Block[] {
  const text = markdown.replace(/^\s*# .*\n/, ''); // the page already shows the title
  const matches = Array.from(text.matchAll(SPECIAL));
  // Posts are written by me, so their HTML is trusted
  const html = (from: number, to?: number): Block => ({
    type: 'html',
    html: marked.parse(text.slice(from, to)) as string,
  });
  return [
    html(0, matches[0]?.index),
    ...matches.flatMap((match, i): Block[] => {
      const [line, url, handle, id, name, caption, description] = match;
      return [
        url ? { type: 'tweet', url, handle, id } : { type: 'figure', name, caption, description },
        html((match.index ?? 0) + line.length, matches[i + 1]?.index),
      ];
    }),
  ];
}

export const minutesToRead = (markdown: string): number =>
  Math.max(1, Math.round(markdown.split(/\s+/).length / 220));
