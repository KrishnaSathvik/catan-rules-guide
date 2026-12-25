// Builds every page in public/ from src/. Run: npm run build
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { page, strip, SITE } from './src/lib/layout.mjs';

const out = 'public';
const names = fs.readdirSync('src/pages').filter((f) => f.endsWith('.mjs'));
const order = ['home', 'base', 'seafarers', 'cities-and-knights', 'traders-and-barbarians', 'explorers-and-pirates', '5-6-players', 'randomizer', 'cheat-sheet', '404'];
const pages = [];
for (const n of order) if (names.includes(n + '.mjs')) pages.push((await import('./src/pages/' + n + '.mjs')).default);

fs.mkdirSync(out + '/assets', { recursive: true });
for (const f of fs.readdirSync('src/static')) fs.copyFileSync('src/static/' + f, out + '/assets/' + f);

// A new version of a file gets a new address, so browsers never mix old styles with new pages
const stamp = (h) => h.replace(/\/assets\/(site\.css|site\.js|randomizer\.js)"/g, (_, f) => `/assets/${f}?v=${createHash('sha256').update(fs.readFileSync('src/static/' + f)).digest('hex').slice(0, 8)}"`);

const search = [];
const plain = (h) => strip(h.replace(/<figure.*?<\/figure>/gs, ' ').replace(/<\/(p|li|td|th|dt|dd|h\d|summary|strong)>/g, ' '));
for (const p of pages) {
  fs.writeFileSync(path.join(out, p.file + '.html'), stamp(page(p)));
  if (p.search) search.push(p.search);
  for (const s of p.secs || []) {
    const html = typeof s.html === 'function' ? s.html() : s.html;
    const name = strip(p.h1).replace(/ rules$/i, '').replace(/^Catan (base game)/i, 'Base game').replace(/^Catan /, '');
    const rest = html.replace(/<details id="([^"]+)"><summary>(.*?)<\/summary>(.*?)<\/details>/gs, (_, id, q, a) => { search.push([name, strip(q), `${p.path}#${id}`, plain(a)]); return ''; });
    const text = plain(rest);
    if (text) search.push([name, strip(s.title), `${p.path}#${s.id}`, text]);
  }
}
fs.writeFileSync(out + '/assets/search.json', JSON.stringify(search));
const day = '2026-12-25';
fs.writeFileSync(out + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(pages.map((p) => p.file).join(', '), '|', search.length, 'search entries');
