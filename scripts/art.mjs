// Renders the icons and the share pictures in public/. Needs puppeteer-core and a local Chromium, so it is run by hand:
// CHROME=/path/to/chrome node scripts/art.mjs
import fs from 'node:fs';
import { logo } from '../src/lib/icons.mjs';
import { tileDefs } from '../src/static/board.js';
import { homeBoard, hero, islandBoard, sheetArt } from '../src/lib/figures.mjs';
export const mark = (bg, r) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${bg ? `<rect width="64" height="64" rx="${r}" fill="${bg}"/>` : ''}${logo().replace('class="logo" viewBox="-29 -28 58 56" aria-hidden="true"', bg ? 'x="9" y="9" width="46" height="46" viewBox="-29 -28 58 56"' : 'viewBox="-29 -28 58 56" width="64" height="64"')}</svg>`;
fs.writeFileSync('public/favicon.svg', mark('#16343a', 14));
const CARDS = { home: ['Catan rules, made clear', homeBoard], base: ['Catan base game rules', () => islandBoard('first')], seafarers: ['Seafarers rules', hero.seafarers], 'cities-and-knights': ['Cities & Knights rules', hero.ck], 'traders-and-barbarians': ['Traders & Barbarians rules', hero.tb], 'explorers-and-pirates': ['Explorers & Pirates rules', hero.ep], '5-6-players': ['Rules for 5–6 players', hero.six], randomizer: ['Catan board randomizer', () => islandBoard('harbor')], 'cheat-sheet': ['Catan cheat sheet', sheetArt] };
const font = fs.readFileSync('src/static/gabarito.woff2').toString('base64');
const { default: puppeteer } = await import(process.env.PUPPETEER || 'puppeteer-core');
const b = await puppeteer.launch({ executablePath: process.env.CHROME, args: (process.env.CHROME_ARGS || '--no-sandbox').split(' '), headless: 'shell' });
const p = await b.newPage();
fs.mkdirSync('public/og', { recursive: true });
await p.setViewport({ width: 1200, height: 630 });
for (const [n, [t, pic]] of Object.entries(CARDS)) {
  await p.setContent(`<style>@font-face{font-family:"Gabarito Variable";src:url(data:font/woff2;base64,${font});font-weight:400 900}*{margin:0}.sprite{position:absolute}body{width:1200px;height:630px;background:#16343a;color:#fff;font-family:"Gabarito Variable";display:grid;grid-template-columns:560px 1fr;align-items:center}.t{padding-left:70px}h1{font-size:76px;line-height:1.02;font-weight:800;letter-spacing:-.015em;margin-bottom:34px}.b{display:flex;gap:14px;align-items:center;font-size:29px;font-weight:600;color:#cfe0e1}.b svg{width:50px;height:50px}.board{width:560px;height:550px;justify-self:center}</style>${tileDefs()}<div class="t"><h1>${t.replace('&', '&amp;')}</h1><div class="b">${mark()}catanrulesguide.com</div></div>${pic()}`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `public/og/${n}.png` });
}
fs.copyFileSync('public/og/home.png', 'public/og-image.png');
for (const [f, s, r] of [['favicon-16x16', 16, 14], ['favicon-32x32', 32, 14], ['apple-touch-icon', 180, 0], ['android-chrome-192x192', 192, 14], ['android-chrome-512x512', 512, 14]]) {
  await p.setViewport({ width: s, height: s });
  await p.setContent(`<style>*{margin:0}svg{display:block;width:${s}px;height:${s}px}svg svg{width:46px;height:46px}</style>${mark('#16343a', r)}`);
  await p.screenshot({ path: `public/${f}.png`, omitBackground: true });
}
await b.close();
