import { badge } from '../lib/figures.mjs';
export default {
  path: '/404', file: '404', noindex: true, title: 'Page not found | Catan Rules Guide', desc: 'This page is not on the map.',
  body: () => `<main id="main" class="wrap lost">${badge.lost()}<h1>Nothing here yet</h1><p>This page isn’t on the map. Try the rules or make a board.</p><a class="btn" href="/">See all games</a></main>`,
};
