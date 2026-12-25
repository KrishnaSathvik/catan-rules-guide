import { drawing, pips, TERRAIN } from './board.js';
import { generate } from './generate.js';

const $ = (s) => document.querySelector(s);
const form = $('#opts'), OPTS = ['red', 'same', 'low', 'apart', 'ports'];
const newSeed = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0].toString(36); };
let seed;

function read() {
  const q = new URLSearchParams(location.search);
  if (['base', 'big', 'islands'].includes(q.get('map'))) form.elements.map.value = q.get('map');
  const r = q.get('rules');
  if (/^[01]{5}$/.test(r || '')) OPTS.forEach((o, i) => (form.elements[o].checked = r[i] === '1'));
  const s = q.get('board');
  seed = /^[a-z0-9]{1,10}$/.test(s || '') ? s : newSeed();
}
const link = () => `${location.origin}${location.pathname}?map=${form.elements.map.value}&board=${seed}&rules=${OPTS.map((o) => +form.elements[o].checked).join('')}`;

function draw() {
  const map = form.elements.map.value;
  const set = Object.fromEntries(OPTS.map((o) => [o, form.elements[o].checked]));
  const g = generate({ map, seed, ...set });
  const islands = map === 'islands';
  $('#map').innerHTML = drawing({
    hexes: [...g.sea, ...g.hexes], ports: g.ports,
    onHex: [{ type: 'robber', at: g.robber, scale: islands ? 1.15 : 1.5, ...(islands ? { dx: 52, dy: -34 } : {}) }],
    ...(islands ? { water: 210, pad: 100 } : { water: 'frame' }),
    title: `Catan board. ${g.hexes.map((h) => TERRAIN[h.t].name + (h.n ? ' ' + h.n : '')).join(', ')}`,
  });
  $('#portrow').hidden = map !== 'base';
  $('#note').textContent = islands
    ? 'You need Seafarers. Put the pirate on any sea tile, and see the New World scenario for the rules.'
    : map === 'big' ? 'You need the 5–6 player expansion. Stand the robber on either desert.' : '';
  const sum = {};
  g.hexes.forEach((h) => { const r = TERRAIN[h.t].res; if (r) sum[r] = (sum[r] || 0) + pips(h.n); });
  const max = Math.max(...Object.values(sum));
  document.querySelectorAll('#bars li').forEach((li) => { const n = sum[li.dataset.r]; li.querySelector('b').style.width = (n / max) * 100 + '%'; li.querySelector('em').textContent = n; });
  history.replaceState(null, '', link());
}
let timer;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => el.classList.remove('on'), 2200); }

$('#new').onclick = () => { seed = newSeed(); draw(); if ($('#map').getBoundingClientRect().top < -80) $('#map').scrollIntoView({ block: 'start' }); };
$('#share').onclick = async () => {
  const url = link();
  if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: 'Catan board', url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch { prompt('Copy this link', url); }
};
form.addEventListener('change', draw);
form.addEventListener('submit', (e) => e.preventDefault());
addEventListener('popstate', () => { read(); draw(); });
read(); draw();
