/** Minimal TypeScript highlighter for the short snippets in the code layer. Returns safe HTML. */

const KEYWORDS = new Set(
  'const export default import from await async function return type true false'.split(' ')
);
const TOKEN = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b\d+\b)|([A-Za-z_$][\w$]*)|([^\w"$/]+|.)/g;

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (cls: string, s: string) => `<b class="${cls}">${escapeHtml(s)}</b>`;

export function highlight(line: string): string {
  let prev = '';
  let html = '';

  for (const m of line.matchAll(TOKEN)) {
    const [text, comment, string, number, word] = m;
    if (comment) html += wrap('c', text);
    else if (string) html += wrap('s', text);
    else if (number) html += wrap('n', text);
    else if (word) {
      const next = line[m.index + text.length];
      const isType = prev === 'type' || (prev.trim() === ':' && /^([A-Z]|string$|number$)/.test(word));
      if (KEYWORDS.has(word)) html += wrap('k', text);
      else if (next === '(') html += wrap('f', text);
      else html += wrap(isType ? 't' : 'v', text);
    } else html += escapeHtml(text);
    if (text.trim()) prev = text;
  }

  return html || '&nbsp;';
}

/** `"a", "b"` — for building array snippets from data. */
export const quoted = (items: string[]) => items.map((i) => JSON.stringify(i)).join(', ');
