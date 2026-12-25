// Hex geometry and drawing. Used by the page builder (Node) and by the randomizer (browser).
// Pointy-top hexes, axial coordinates. Corner 0 is the top, then clockwise. Edge i joins corner i and i+1.

import { ART, FILL, SCENE } from './art.js';
export { ART };

export const S = 100;
const R3 = Math.sqrt(3);
export const DIRS = [[1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1]]; // NE E SE SW W NW, same order as edges
export const key = (q, r) => q + ',' + r;
export const center = (q, r) => [S * R3 * (q + r / 2), S * 1.5 * r];
const f = (n) => +n.toFixed(1);

export function corner(q, r, i, size = S) {
  const [x, y] = center(q, r);
  const a = (Math.PI / 180) * (60 * i - 90);
  return [x + size * Math.cos(a), y + size * Math.sin(a)];
}
export function edgeEnds(q, r, e) {
  return [corner(q, r, e), corner(q, r, (e + 1) % 6)];
}
export const pointId = ([x, y]) => Math.round(x) + ':' + Math.round(y);

export const TERRAIN = {
  forest: { fill: '#2f6f4e', edge: '#235a3e', name: 'Forest', res: 'wood' },
  pasture: { fill: '#8fc45f', edge: '#74a848', name: 'Pasture', res: 'wool' },
  fields: { fill: '#efbf45', edge: '#d3a22c', name: 'Fields', res: 'wheat' },
  hills: { fill: '#cc6b40', edge: '#ad5430', name: 'Hills', res: 'brick' },
  mountains: { fill: '#83919b', edge: '#697780', name: 'Mountains', res: 'ore' },
  desert: { fill: '#e6d5a6', edge: '#cdba87', name: 'Desert', res: null },
  gold: { fill: '#f3d36b', edge: '#c9971f', name: 'Gold field', res: 'any' },
  sea: { fill: '#4f9db3', edge: '#4390a6', name: 'Sea', res: null },
  fog: { fill: '#c9d3d6', edge: '#aab8bc', name: 'Unexplored', res: null },
  lake: { fill: '#6db9cc', edge: '#4e9fb4', name: 'Lake', res: null },
  castle: { fill: '#d8cfc0', edge: '#b9ae9b', name: 'Castle', res: null },
  oasis: { fill: '#e6d5a6', edge: '#cdba87', name: 'Watering hole', res: null },
  swamp: { fill: '#a3ab84', edge: '#888f6a', name: 'Swamp', res: null },
};

Object.entries(FILL).forEach(([k, [a, b]]) => Object.assign(TERRAIN[k], { fill: a, edge: b }));
export const SAND = '#f3e2b4';

export const PLAYER = {
  red: ['#cf4630', '#8e2716'], blue: ['#2f69c4', '#1a4080'], white: ['#ffffff', '#5a5a52'], orange: ['#ef8d2e', '#9c520c'],
  neutral: ['#b9c0c2', '#6d777a'],
};

export const hexPath = (q, r, size = S) => 'M' + [0, 1, 2, 3, 4, 5].map((i) => corner(q, r, i, size).map(f).join(' ')).join('L') + 'Z';

const PIPS = { 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 8: 5, 9: 4, 10: 3, 11: 2, 12: 1 };
export const pips = (n) => PIPS[n] || 0;

export function disc(x, y, n, r = 33) {
  const hot = n === 6 || n === 8;
  const c = hot ? '#b8301b' : '#1b2a2e';
  let dots = '';
  const k = pips(n), g = 7.4;
  for (let i = 0; i < k; i++) dots += `<circle cx="${f(x + (i - (k - 1) / 2) * g)}" cy="${f(y + r * 0.56)}" r="2.8"/>`;
  return `<g class="num"><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#fffaf0" stroke="#00000026" stroke-width="2"/><g fill="${c}"><text x="${f(x)}" y="${f(y + r * 0.27)}" text-anchor="middle" font-size="${f(r * 1.18)}" font-weight="700" font-family="Gabarito Variable,sans-serif">${n}</text>${dots}</g></g>`;
}

export function hexTile(h) {
  const T = TERRAIN[h.t], sea = h.t === 'sea';
  const [x, y] = center(h.q, h.r);
  const two = Array.isArray(h.n), one = h.n != null && !two;
  const label = `${T.name}${h.n != null ? ' ' + (two ? h.n.join(' and ') : h.n) : ''}`;
  let s = `<g${h.dim ? ' opacity=".45"' : ''}><title>${label}</title>` + (sea
    ? `<path d="${hexPath(h.q, h.r)}" fill="${T.fill}" stroke="${T.edge}" stroke-width="3"/>`
    : `<path d="${hexPath(h.q, h.r)}" fill="${SAND}" stroke="${SAND}" stroke-width="2"/><path d="${hexPath(h.q, h.r, S - 7)}" fill="${T.fill}"/>`);
  if (SCENE[h.t]) s += `<use href="#s-${h.t}" x="${f(x)}" y="${f(y)}"/>`;
  if (!sea) s += `<path d="${hexPath(h.q, h.r, S - 8)}" fill="none" stroke="${T.edge}" stroke-width="3"/>`;
  if (h.art !== false) s += `<g transform="translate(${f(x)} ${f(two ? y - 46 : one ? y - 35 : y - 2)}) scale(${two ? 0.7 : one ? 0.9 : sea ? 1 : 1.2})"><use href="#a-${h.t}"/></g>`;
  for (const [cx, cy, n, rad] of discs(h)) s += disc(cx, cy, n, rad);
  return s + '</g>';
}
// Where a tile's number discs sit: x, y, number, radius
function discs(h) {
  if (h.n == null) return [];
  const [x, y] = center(h.q, h.r);
  return Array.isArray(h.n) ? h.n.map((n, i) => [x + (i % 2 ? 27 : -27), y + (i > 1 ? 56 : 8), n, 23]) : [[x, y + 36, h.n, 31]];
}
// Tile pictures, defined once per page and reused by every board on it
export const tileDefs = (types = Object.keys(ART)) => `<svg width="0" height="0" class="sprite" aria-hidden="true"><defs><clipPath id="hx"><path d="${hexPath(0, 0, S - 7)}"/></clipPath>${types.map((t) => `<g id="a-${t}">${ART[t]}</g>${SCENE[t] ? `<g id="s-${t}" clip-path="url(#hx)">${SCENE[t]}</g>` : ''}`).join('')}</defs></svg>`;

// Pieces are drawn around 0,0. Each has a white rim so it stands out on any tile.
const mix = (h, k) => { const t = k > 0 ? 255 : 0, a = Math.abs(k); return '#' + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - a) + t * a).toString(16).padStart(2, '0')).join(''); };
const tones = ([a, b]) => a === '#ffffff' ? ['#ffffff', '#4a4a45', '#ffffff', '#d5d8d6'] : [a, b, mix(a, 0.34), mix(a, -0.2)];
const J = 'stroke-linejoin="round" stroke-linecap="round"';
const rim = (d, w = 11) => `<path d="${d}" fill="#fff" stroke="#fff" stroke-width="${w}" ${J}/>`;
export const PIECE = {
  settlement: (c) => { const [a, b, l, d] = tones(c); return `${rim('M-25 21V-7L-9-26H11L26-8V21z')}<g stroke="${b}" stroke-width="4" ${J}><path d="M8-7H26V21H8z" fill="${d}"/><path d="M-9-26H11L26-7H8z" fill="${l}"/><path d="M-25 21V-7L-9-26 8-7V21z" fill="${a}"/></g>`; },
  city: (c) => { const [a, b, l, d] = tones(c); return `${rim('M-36 24V-15L-21-35H-5L9-16V-6H33L38 4V24z')}<g stroke="${b}" stroke-width="4" ${J}><path d="M-5-15H9V24H-5z" fill="${d}"/><path d="M-21-35H-5L9-15H-5z" fill="${l}"/><path d="M-5 4H38V24H-5z" fill="${a}"/><path d="M-5 4V-6H33L38 4z" fill="${l}"/><path d="M-36 24V-15L-21-35-5-15V24z" fill="${a}"/></g>`; },
  harbor: (c) => { const [a, b, l, d] = tones(c); return `${rim('M-19 6V-11L-6-28H9L21-12V6H34Q30 27 16 27H-16Q-30 27-34 6z')}<g stroke="${b}" stroke-width="4" ${J}><path d="M7-11H21V6H7z" fill="${d}"/><path d="M-6-28H9L21-11H7z" fill="${l}"/><path d="M-19 6V-11L-6-28 7-11V6z" fill="${a}"/><path d="M-34 6H34Q30 27 16 27H-16Q-30 27-34 6z" fill="${d}"/></g>`; },
  ship: (c) => { const [a, b, l, d] = tones(c); return `${rim('M-2-37L-24 0H-32Q-28 23-12 23H12Q28 23 32 0H22z')}<g stroke="${b}" stroke-width="4" ${J}><path d="M-3-36V-4H-23z" fill="${l}"/><path d="M4-30Q22-20 21-4H4z" fill="${a}"/><path d="M-32 2H32Q28 23 12 23H-12Q-28 23-32 2z" fill="${d}"/></g>`; },
  robber: () => `${rim('M-20 32Q-20 4-10-6A16 16 0 1 1 10-6Q20 4 20 32z', 10)}<path d="M-20 32Q-20 4-10-6A16 16 0 1 1 10-6Q20 4 20 32z" fill="#3a4246" stroke="#14191b" stroke-width="4" ${J}/><path d="M-11 25Q-11 6-5-1M-9-20q2-7 8-8" fill="none" stroke="#7d888d" stroke-width="5" ${J}/>`,
  pirate: () => `${rim('M-22-31Q2-38 24-31 30-16 24-3V2H36Q30 25 14 25H-14Q-30 25-36 2H-22V-3Q-14-17-22-31z', 10)}<g stroke="#14191b" stroke-width="4" ${J}><path d="M-22-31Q2-38 24-31 30-16 24-3 0-9-22-3-14-17-22-31z" fill="#3a4246"/><path d="M-36 2H36Q30 25 14 25H-14Q-30 25-36 2z" fill="#6b4a2f"/></g><g fill="#fff"><path d="M-6-26a9 9 0 0 1 18 0q0 5-4 7v5H-2v-5q-4-2-4-7z"/></g><g fill="#14191b"><circle cx="-.5" cy="-24" r="2.600"/><circle cx="6.500" cy="-24" r="2.600"/></g>`,
  knight: (c, n = 1) => { const [a, b, l] = tones(c); const s = 'M-23-25Q-10-24 0-31 10-24 23-25V2Q22 20 0 31-22 20-23 2z'; return `${rim(s)}<path d="${s}" fill="${a}"/><path d="M-23-25Q-10-24 0-31V31Q-22 20-23 2z" fill="${l}"/><path d="${s}" fill="none" stroke="${b}" stroke-width="4" ${J}/><g fill="#fff" stroke="${b}" stroke-width="3">${Array.from({ length: n }, (_, i) => `<circle cx="${(i - (n - 1) / 2) * 13}" cy="0" r="6"/>`).join('')}</g>`; },
  crew: (c) => { const [a, b, l] = tones(c); return `${rim('M-17 24Q-17 2-6-2A12 12 0 1 1 6-2Q17 2 17 24z')}<g stroke="${b}" stroke-width="4" ${J}><path d="M-17 24Q-17 0 0 0T17 24z" fill="${a}"/><circle cy="-12" r="11" fill="${l}"/></g>`; },
  wagon: (c) => { const [a, b, l, d] = tones(c); return `${rim('M-31 10V-6Q-30-30 0-30T31-6V10z')}<g stroke="${b}" stroke-width="4" ${J}><path d="M-31-4Q-30-30 0-30T31-4z" fill="${l}"/><path d="M-11-28Q-15-16-14-4M11-28Q15-16 14-4" fill="none"/><path d="M-31-4H31V11H-31z" fill="${a}"/></g><g fill="#fff" stroke="${b}" stroke-width="4"><circle cx="-17" cy="15" r="9"/><circle cx="17" cy="15" r="9"/></g><g fill="${b}"><circle cx="-17" cy="15" r="2.500"/><circle cx="17" cy="15" r="2.500"/></g>`; },
  barbarian: () => `${rim('M-19 28Q-19 6-9 2-14-2-14-10-28-12-26-30-20-22-12-22 0-32 12-22 20-22 26-30 28-12 14-10 14-2 9 2 19 6 19 28z', 9)}<g stroke="#2e1c0f" stroke-width="4" ${J}><path d="M-19 28Q-19 4 0 4T19 28z" fill="#8a5a34"/><path d="M-13-16Q-27-14-26-30-19-22-11-23zM13-16Q27-14 26-30 19-22 11-23z" fill="#f4ead6"/><path d="M-13-10H13Q13 7 0 9-13 7-13-10z" fill="#f0bf95"/><path d="M-15-9Q-15-27 0-27T15-9z" fill="#7d888d"/></g>`,
  ok: () => `<circle r="19" fill="#1d7a55" stroke="#fff" stroke-width="4"/><path d="M-8 0l6 7L8-6" fill="none" stroke="#fff" stroke-width="5" ${J}/>`,
  no: () => `<circle r="19" fill="#b8301b" stroke="#fff" stroke-width="4"/><path d="M-7-7L7 7M7-7L-7 7" stroke="#fff" stroke-width="5" ${J}/>`,
  dot: () => `<circle r="9" fill="#fff" stroke="#16343a" stroke-width="4"/>`,
};

export const PORT = {
  any: { label: '3:1' }, wood: { label: '2:1' }, wool: { label: '2:1' }, wheat: { label: '2:1' }, brick: { label: '2:1' }, ore: { label: '2:1' },
};
const RES_TERRAIN = { wood: 'forest', wool: 'pasture', wheat: 'fields', brick: 'hills', ore: 'mountains' };

export function portMark(p) {
  const [q, r, e] = p.at;
  const [a, b] = edgeEnds(q, r, e);
  const [cx, cy] = center(q, r);
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const d = Math.hypot(m[0] - cx, m[1] - cy);
  const u = [(m[0] - cx) / d, (m[1] - cy) / d];
  const o = p.out || 62, R = 43;
  const x = m[0] + u[0] * o, y = m[1] + u[1] * o;
  const any = p.type === 'any', t = any ? null : RES_TERRAIN[p.type];
  const pier = [a, b].map((c) => { const s = [c[0] + u[0] * 4 - (c[0] - m[0]) * 0.06, c[1] + u[1] * 4 - (c[1] - m[1]) * 0.06], n = [x + (c[0] - m[0]) * 0.42, y + (c[1] - m[1]) * 0.42]; return `M${s.map(f).join(' ')}L${n.map(f).join(' ')}`; }).join('');
  const T = (dy, n, s) => `<text x="${f(x)}" y="${f(y + dy)}" text-anchor="middle" font-size="${n}" font-weight="700" fill="#1b2a2e" font-family="Gabarito Variable,sans-serif">${s}</text>`;
  return `<g><title>${any ? 'Port, any three alike for one' : 'Port, two ' + p.type + ' for one'}</title><g fill="none"><path d="${pier}" stroke="#5b3413" stroke-width="17" stroke-linecap="round"/><path d="${pier}" stroke="#c58a4c" stroke-width="10" stroke-dasharray="7 3"/></g>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${R}" fill="${any ? '#fffaf0' : FILL[t][0]}" stroke="#5b3413" stroke-width="11"/><circle cx="${f(x)}" cy="${f(y)}" r="${R}" fill="none" stroke="#fffaf0" stroke-width="6"/>` +
    (any ? T(12, 36, '3:1') : `<g transform="translate(${f(x)} ${f(y - 9)}) scale(${t === 'pasture' ? 0.48 : 0.54})"><use href="#a-${t === 'forest' ? 'tree' : t}"/></g><rect x="${f(x - 28)}" y="${f(y + 17)}" width="56" height="32" rx="10" fill="#fffaf0" stroke="#5b3413" stroke-width="3"/>${T(43, 29, '2:1')}`) + '</g>';
}

// Room each piece takes up, rim included: left, top, right, bottom
const BOX = { settlement: [30, 31, 31, 26], city: [41, 40, 43, 29], harbor: [39, 33, 39, 32], ship: [37, 42, 37, 28], knight: [28, 36, 28, 36], crew: [22, 29, 22, 29], wagon: [36, 35, 36, 29], barbarian: [33, 37, 33, 33], robber: [25, 39, 25, 37], pirate: [41, 41, 41, 30], ok: [21, 21, 21, 21], no: [21, 21, 21, 21], dot: [11, 11, 11, 11] };
// Draws a piece at x, y. If it would cover a number, it moves aside a little, and shrinks only if that is not enough.
function place(p, x, y, k, nums, reach = 15) {
  const B = BOX[p.type];
  let px = x, py = y;
  for (let z = k; ; z -= 0.05) {
    px = x; py = y;
    for (let i = 0; i < 12; i++) for (const [cx, cy, , r] of nums) {
      const nx = Math.max(px - B[0] * z, Math.min(cx, px + B[2] * z)), ny = Math.max(py - B[1] * z, Math.min(cy, py + B[3] * z));
      const over = r + 3 - Math.hypot(nx - cx, ny - cy);
      if (over > 0.01) { const d = Math.hypot(px - cx, py - cy) || 1; px += ((px - cx) / d) * over; py += ((py - cy) / d) * over; }
    }
    k = z;
    if (Math.hypot(px - x, py - y) <= reach || z < 0.7) break;
  }
  return `<g class="pc" transform="translate(${f(px)} ${f(py)}) scale(${+k.toFixed(2)})">${PIECE[p.type](PLAYER[p.color || 'red'], p.level)}</g>`;
}
export function edgePiece(p, nums = []) {
  const [a, b] = edgeEnds(...p.at);
  const c = PLAYER[p.color || 'red'];
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const l = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t].map(f).join(' ');
  if (p.type === 'road' || p.type === 'bridge') {
    const [m1, b1, l1] = tones(c), br = p.type === 'bridge', w = br ? 36 : 21;
    return `<g stroke-linecap="${br ? 'butt' : 'round'}"><path d="M${l(0.2)}L${l(0.8)}" stroke="#fff" stroke-width="${w + 7}"/><path d="M${l(0.2)}L${l(0.8)}" stroke="${b1}" stroke-width="${w}"/><path d="M${l(0.2)}L${l(0.8)}" stroke="${m1}" stroke-width="${w - 8}"/>${br ? `<path d="M${l(0.25)}L${l(0.75)}" stroke="${b1}" stroke-width="${w - 10}" stroke-dasharray="4 8"/>` : ''}</g>`;
  }
  if (p.type === 'hint') return `<path d="M${l(0.18)}L${l(0.82)}" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 15"/>`;
  return place(p, m[0], m[1], p.scale || 1, nums);
}
export function cornerPiece(p, nums = []) {
  const [x, y] = corner(...p.at);
  return place(p, x, y, p.scale || 1, nums);
}
export function hexPiece(p, nums = []) {
  const [x, y] = center(...p.at);
  return place(p, x + (p.dx || 0), y + (p.dy || 0), p.scale || 1.2, nums, 34);
}

// Coast edges of a set of land hexes, clockwise from the west side of the top row. `isLand(q,r)` decides what counts.
export function coastLoop(hexes) {
  const land = new Set(hexes.map((h) => key(h.q, h.r)));
  const edges = [];
  for (const h of hexes) DIRS.forEach(([dq, dr], e) => { if (!land.has(key(h.q + dq, h.r + dr))) edges.push([h.q, h.r, e]); });
  const from = new Map();
  edges.forEach((e) => { const k = pointId(edgeEnds(...e)[0]); if (!from.has(k)) from.set(k, []); from.get(k).push(e); });
  const loops = [];
  const used = new Set();
  for (const start of edges) {
    if (used.has(start.join())) continue;
    const loop = [];
    let e = start;
    while (e && !used.has(e.join())) {
      used.add(e.join()); loop.push(e);
      const nx = from.get(pointId(edgeEnds(...e)[1])) || [];
      e = nx.find((x) => !used.has(x.join()));
    }
    loops.push(loop);
  }
  return loops;
}

// Outline that wraps a set of tiles
function wrap(hexes) {
  const pts = hexes.flatMap((h) => [0, 1, 2, 3, 4, 5].map((i) => corner(h.q, h.r, i))).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (l) => { const o = []; for (const c of l) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (c[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (c[0] - o.at(-2)[0]) <= 0.01) o.pop(); o.push(c); } return o.slice(0, -1); };
  return `M${[...half(pts), ...half(pts.slice().reverse())].map((c) => c.map(f).join(' ')).join('L')}Z`;
}

export function drawing({ hexes = [], ports = [], edges = [], corners = [], onHex = [], extra = '', pad = 14, above = 0, water = false, title = '', crop }) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const h of hexes) for (let i = 0; i < 6; i++) { const [x, y] = corner(h.q, h.r, i); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (crop) [x0, y0, x1, y1] = crop;
  let p = pad;
  let back = '';
  if (water === 'frame') {
    // beach, shallow water, then the sea, all following the coast
    const ring = (w, c) => `<g fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round">${hexes.map((h) => `<path d="${hexPath(h.q, h.r)}"/>`).join('')}</g>`;
    const hull = wrap(hexes);
    const sea = (w, c) => `<path d="${hull}" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
    back = sea(248, '#3f97ba') + sea(232, TERRAIN.sea.fill) + ring(62, '#7cc4dc') + ring(26, SAND);
    p = 126;
  } else if (water) back = `<path d="${wrap(hexes)}" fill="${TERRAIN.sea.fill}" stroke="${TERRAIN.sea.fill}" stroke-width="${water}" stroke-linejoin="round"/>`;
  if (+water) p = Math.max(p, water / 2 + 2);
  const nums = hexes.flatMap(discs), all = (l, fn) => l.map((x) => fn(x, nums)).join('');
  return `<svg class="board" viewBox="${f(x0 - p)} ${f(y0 - p - above)} ${f(x1 - x0 + 2 * p)} ${f(y1 - y0 + 2 * p + above)}" role="img" aria-label="${title.replace(/"/g, '&quot;')}">${back}${hexes.map((h) => hexTile(onHex.some((o) => o.type === 'robber' && !o.dy && o.at[0] === h.q && o.at[1] === h.r && h.t === 'desert') ? { ...h, art: false } : h)).join('')}${ports.map(portMark).join('')}${all(edges, edgePiece)}${all(onHex, hexPiece)}${all(corners, cornerPiece)}${extra}</svg>`;
}
