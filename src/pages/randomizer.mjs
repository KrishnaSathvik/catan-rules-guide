import { ui } from '../lib/icons.mjs';
import { icon } from '../lib/html.mjs';
import { islandBoard } from '../lib/figures.mjs';
import { TERRAIN } from '../static/board.js';
import { SITE, breadcrumb } from '../lib/layout.mjs';

const opt = (id, t, on) => `<label><input type="checkbox" name="${id}"${on ? ' checked' : ''}>${t}</label>`;
const map = (v, t, on) => `<label><input type="radio" name="map" value="${v}"${on ? ' checked' : ''}>${t}</label>`;
export default {
  path: '/randomizer', file: 'randomizer', og: 'randomizer',
  title: 'Catan Board Randomizer for 3–4, 5–6 Players &amp; Seafarers',
  desc: 'Free Catan board generator. Get a fair random map for 3–4 players, 5–6 players or Seafarers, with ports and numbers in place, and share it with a link.',
  schema: [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Catan board randomizer', url: SITE + '/randomizer', applicationCategory: 'GameApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }, breadcrumb('/randomizer')],
  scripts: '<script type="module" src="/assets/randomizer.js"></script>',
  body: () => `<main id="main" class="wrap maker">
<div class="head"><h1>Catan board randomizer</h1><p>Copy this board onto your table. Every board spreads the good numbers around.</p></div>
<div class="map" id="map" aria-live="off">${islandBoard('start')}</div>
<div class="go"><button class="btn" type="button" id="new">${ui('shuffle')}New board</button><button class="btn quiet" type="button" id="share">${ui('share')}Share</button></div>
<form class="opts" id="opts"><fieldset class="opts"><legend>Game</legend>${map('base', '3–4 players', true)}${map('big', '5–6 players')}${map('islands', 'Seafarers, 3–4 players')}</fieldset>
<fieldset class="opts"><legend>Rules for the board</legend>${opt('red', 'Keep 6s and 8s apart', true)}${opt('same', 'Keep matching numbers apart', true)}${opt('low', 'Keep 2s and 12s apart')}${opt('apart', 'Keep matching tiles apart')}<span id="portrow">${opt('ports', 'Shuffle the ports', true)}</span></fieldset>
<p class="note" id="note"></p></form>
<section class="supply"><div><h2>Which resources come up most</h2><p>This adds up the dots on each resource’s tiles. More dots mean it is rolled more often.</p></div><ul class="bars" id="bars">${['brick', 'wood', 'wool', 'wheat', 'ore'].map((r) => `<li data-r="${r}">${icon(r)}<span>${r[0].toUpperCase() + r.slice(1)}</span><b style="background:${TERRAIN[{ brick: 'hills', wood: 'forest', wool: 'pasture', wheat: 'fields', ore: 'mountains' }[r]].fill}"></b><em></em></li>`).join('')}</ul></section>
</main><div class="toast" role="status" id="toast"></div>`,
};
