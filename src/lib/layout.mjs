import { ui, logo } from './icons.mjs';
import { tileDefs } from '../static/board.js';
import { sprite, resetIcons, slug } from './html.mjs';

export const SITE = 'https://catanrulesguide.com';
// Names shown in the breadcrumb on every page but home
export const NAMES = {
  '/base': 'Base game', '/seafarers': 'Seafarers', '/cities-and-knights': 'Cities &amp; Knights', '/traders-and-barbarians': 'Traders &amp; Barbarians',
  '/explorers-and-pirates': 'Explorers &amp; Pirates', '/5-6-players': '5–6 players', '/randomizer': 'Board randomizer', '/cheat-sheet': 'Cheat sheet',
};
const strip = (h) => h.replace(/<svg.*?<\/svg>/gs, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,:;!?)])/g, '$1').trim();
export { strip };

const head = ({ title, desc, path, og, schema = [], noindex }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${path}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Catan Rules Guide">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/og/${og}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:creator" content="@latentengineer_">`}
<meta name="theme-color" content="#16343a">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
${schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>`;

const searchBox = `<dialog class="search" aria-label="Search the rules"><form method="dialog"><label class="field">${ui('search')}<span class="sr">Search the rules</span><input type="search" placeholder="Search the rules" autocomplete="off" enterkeyhint="search"></label><button class="plain" value="close" aria-label="Close search">${ui('close')}</button></form><ul class="hits" aria-live="polite"></ul></dialog>`;

export function page(p) {
  resetIcons();
  const body = typeof p.body === 'function' ? p.body() : p.body;
  const name = NAMES[p.path];
  const html = `${head(p)}
<body class="${p.cls || ''}">
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="brand" href="/">${logo()}<span>Catan Rules Guide</span></a>
${p.path === '/' ? '' : `<button class="find" type="button" data-search aria-label="Search the rules">${ui('search')}<span>Search the rules</span></button>`}
</div></header>
${name ? `<nav class="crumb wrap" aria-label="Breadcrumb"><ol><li><a href="/#games">All games</a></li><li aria-current="page">${name}</li></ol></nav>` : ''}
${body}
<footer class="foot"><div class="wrap">
<p>An unofficial guide made by a fan. Not affiliated with or endorsed by CATAN GmbH or CATAN Studio. CATAN is their trademark.</p>
<p><a href="https://www.catan.com/understand-catan/game-rules">Official rulebooks</a></p>
</div></footer>
${searchBox}
SPRITE
<script src="/assets/site.js" defer></script>${p.scripts || ''}
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>`;
  // The randomizer draws in the browser, so its page needs every tile picture
  const tiles = html.includes('id="map"') ? undefined : [...new Set([...html.matchAll(/href="#[as]-(\w+)"/g)].map((m) => m[1]))];
  return html.replace('SPRITE', () => (tiles && !tiles.length ? '' : tileDefs(tiles)) + sprite());
}

// A rules page: title, facts, contents list and sections
export function gamePage(g) {
  const secs = g.sections.map(([title, html, id]) => ({ id: id || slug(title), title, html }));
  const body = () => {
    const contents = secs.map((s) => `<li><a href="#${s.id}">${s.title}</a></li>`).join('');
    return `<main id="main" class="wrap game">
<div class="intro"><div><h1>${g.h1}</h1><p class="lede">${g.lede}</p><dl class="facts">${g.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>${g.hero ? `<div class="hero">${typeof g.hero === 'function' ? g.hero() : g.hero}</div>` : ''}</div>
<nav class="contents" aria-label="On this page"><button type="button" aria-expanded="false" aria-controls="toc"><span class="now">On this page</span>${ui('down')}</button><ol id="toc">${contents}</ol></nav>
<div class="rules">${secs.map((s) => `<section id="${s.id}"><h2>${s.title}</h2>${typeof s.html === 'function' ? s.html() : s.html}</section>`).join('\n')}
${g.next ? `<aside class="next"><h2>${g.next[0]}</h2><p>${[...g.next.slice(1), ['/#games', 'All games']].map(([h, t]) => `<a href="${h}">${t}${ui('right')}</a>`).join('')}</p></aside>` : ''}</div>
</main>`;
  };
  return { ...g, body, secs, schema: articleSchema(g) };
}

export function articleSchema(g) {
  const crumbs = breadcrumb(g.path);
  const article = { '@context': 'https://schema.org', '@type': 'Article', headline: strip(g.title), description: strip(g.desc), url: SITE + g.path, image: `${SITE}/og/${g.og}.png`, inLanguage: 'en', dateModified: g.modified, publisher: { '@type': 'Organization', name: 'Catan Rules Guide', url: SITE, logo: `${SITE}/android-chrome-512x512.png` }, about: { '@type': 'Game', name: g.gameName } };
  return [article, crumbs];
}

// Matches the breadcrumb people see on the page
export const breadcrumb = (path) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'All games', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: strip(NAMES[path]), item: SITE + path }] });
