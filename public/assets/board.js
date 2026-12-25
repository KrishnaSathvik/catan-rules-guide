// Hex geometry and drawing. Used by the page builder (Node) and by the randomizer (browser).
// Pointy-top hexes, axial coordinates. Corner 0 is the top, then clockwise. Edge i joins corner i and i+1.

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

// Small drawings, each about 80 wide, centred on 0,0
export const ART = {
  forest: `<g fill="#1d4a33"><path d="M-26 22l-17 0 10-15h-7l10-15h-5l9-16 9 16h-5l10 15h-7l10 15z"/><path d="M26 22l-17 0 10-15h-7l10-15h-5l9-16 9 16h-5l10 15h-7l10 15z"/></g><path d="M0 28l-20 0 12-18h-8l12-18h-6L0-28l10 20H4l12 18H8l12 18z" fill="#a9d3a0"/><path d="M-3 28h6v7h-6z" fill="#1d4a33"/>`,
  pasture: `<g fill="#2f4c22"><path d="M-14 12h6v15h-6zM10 12h6v15h-6z"/><circle cx="30" cy="-7" r="10"/></g><path d="M-24 14a13 13 0 0 1-4-25 14 14 0 0 1 20-10 15 15 0 0 1 22 2 13 13 0 0 1 12 14 12 12 0 0 1-8 19z" fill="#fdfcf4"/><circle cx="33" cy="-9" r="2" fill="#fdfcf4"/>`,
  fields: `<g stroke="#8a5f10" stroke-width="4" stroke-linecap="round" fill="none"><path d="M-22 28V-4M0 28V-14M22 28V-4"/></g><g fill="#8a5f10"><path d="M-22-26q7 7 0 14q-7-7 0-14zM-24-10q-10-1-9-10q9 1 9 10zM-20-10q10-1 9-10q-9 1-9 10zM-24 4q-10-1-9-10q9 1 9 10zM-20 4q10-1 9-10q-9 1-9 10z"/><path d="M0-36q7 7 0 14q-7-7 0-14zM-2-20q-10-1-9-10q9 1 9 10zM2-20q10-1 9-10q-9 1-9 10zM-2-6q-10-1-9-10q9 1 9 10zM2-6q10-1 9-10q-9 1-9 10z"/><path d="M22-26q7 7 0 14q-7-7 0-14zM20-10q-10-1-9-10q9 1 9 10zM24-10q10-1 9-10q-9 1-9 10zM20 4q-10-1-9-10q9 1 9 10zM24 4q10-1 9-10q-9 1-9 10z"/></g>`,
  hills: `<g fill="#fbe3d3"><rect x="-15" y="-24" width="32" height="15" rx="2"/><rect x="-33" y="-6" width="31" height="15" rx="2"/><rect x="2" y="-6" width="31" height="15" rx="2"/><rect x="-42" y="12" width="26" height="15" rx="2"/><rect x="-13" y="12" width="28" height="15" rx="2"/><rect x="18" y="12" width="24" height="15" rx="2"/></g>`,
  mountains: `<path d="M-42 26l26-44 15 22 11-16L42 26z" fill="#48555d"/><path d="M-16-18l-10 17 7-4 5 5 5-6 6 4zM10-12l-7 10 6-2 4 4 5-5z" fill="#fff"/>`,
  desert: `<path d="M-44 26q20-16 42-6q20-14 46 6z" fill="#cdb67a"/><path d="M-4 22V-20a5 5 0 0 1 10 0v12h7v-9a4 4 0 0 1 8 0v13a4 4 0 0 1-4 4H6v22zM-4 6h-9a4 4 0 0 1-4-4v-10a4 4 0 0 1 8 0v6h5z" fill="#5d7b45"/>`,
  gold: `<g stroke="#8a5f10" stroke-width="3" fill="#fff2bf"><path d="M-30 24l6-15h22l6 15zM2 24l6-15h22l6 15zM-14 5l6-15h22l6 15z"/></g><path d="M26-28l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff"/>`,
  sea: `<g fill="none" stroke="#a9d6e2" stroke-width="5" stroke-linecap="round"><path d="M-34-8q8.500-9 17 0t17 0 17 0 17 0M-22 12q8-9 15 0t15 0 15 0"/></g>`,
  fog: `<text y="20" text-anchor="middle" font-size="62" font-weight="700" fill="#8798a0" font-family="Gabarito Variable,sans-serif">?</text>`,
  lake: `<path d="M-30 0q18-20 42-3l14-11v28L12 3q-24 17-42-3z" fill="#fff"/><circle cx="-16" cy="-3" r="3" fill="#2b6d7f"/>`,
  castle: `<path d="M-34 26V-22h10v8h8v-8h10v8H6v-8h10v8h8v-8h10v48z" fill="#7d7364"/><path d="M-9 26V10a9 9 0 0 1 18 0v16z" fill="#d8cfc0"/>`,
  oasis: `<ellipse cy="12" rx="38" ry="17" fill="#4f9db3"/><path d="M-20 10q8-6 16 0t16 0" stroke="#a9d6e2" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M20 2q2-16-2-28" stroke="#8a5f10" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M18-26q-20-10-28 6 14-8 28-6zM18-26q20-12 30 4-16-6-30-4zM18-26q-2-16-18-18 4 12 18 18zM18-26q4-14 18-16-4 12-18 16z" fill="#3f7d4b"/>`,
  swamp: `<g stroke="#4c5636" stroke-width="4" stroke-linecap="round" fill="none"><path d="M-16 20q0-20-6-34M-10 20V-20M16 20q0-20 6-34M10 20V-16M-36 24H36"/></g>`,
};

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
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#fffaf0" stroke="#00000026" stroke-width="2"/><g fill="${c}"><text x="${f(x)}" y="${f(y + r * 0.27)}" text-anchor="middle" font-size="${f(r * 1.18)}" font-weight="700" font-family="Gabarito Variable,sans-serif">${n}</text>${dots}</g>`;
}

export function hexTile(h) {
  const T = TERRAIN[h.t];
  const [x, y] = center(h.q, h.r);
  const twoNumbers = Array.isArray(h.n);
  const hasDisc = h.n != null;
  const ay = twoNumbers ? y - 52 : hasDisc ? y - 40 : y;
  const label = `${T.name}${hasDisc ? ' ' + (twoNumbers ? h.n.join(' and ') : h.n) : ''}`;
  let s = `<g${h.dim ? ' opacity=".45"' : ''}><title>${label}</title><path d="${hexPath(h.q, h.r, h.t === 'sea' ? S : S - 2.5)}" fill="${T.fill}" stroke="${T.edge}" stroke-width="3"/>`;
  if (h.art !== false) s += `<g transform="translate(${f(x)} ${f(ay)})${hasDisc ? ' scale(.92)' : h.t === 'sea' ? '' : ' scale(1.25)'}">${ART[h.t]}</g>`;
  if (twoNumbers) h.n.forEach((n, i) => (s += disc(x + (i % 2 ? 27 : -27), y + (i > 1 ? 54 : 6), n, 23)));
  else if (hasDisc) s += disc(x, y + 27, h.n);
  return s + '</g>';
}

// Pieces are drawn around 0,0
export const PIECE = {
  settlement: ([a, b]) => `<path d="M-17 17V-5L0-21 17-5V17z" fill="${a}" stroke="${b}" stroke-width="4" stroke-linejoin="round"/>`,
  city: ([a, b]) => `<path d="M-27 19V-10L-14-26-1-10V-2H25V19z" fill="${a}" stroke="${b}" stroke-width="4" stroke-linejoin="round"/>`,
  harbor: ([a, b]) => `<path d="M-14 6V-9L0-23 14-9V6z" fill="${a}" stroke="${b}" stroke-width="4" stroke-linejoin="round"/><path d="M-26 6H26q-3 15-16 15H-10Q-23 21-26 6z" fill="${a}" stroke="${b}" stroke-width="4" stroke-linejoin="round"/>`,
  ship: ([a, b]) => `<path d="M-3-28v24h-17z M3-24v20h15z" fill="${a}" stroke="${b}" stroke-width="3.500" stroke-linejoin="round"/><path d="M-25 1H25Q20 17 8 17H-9Q-21 17-25 1z" fill="${a}" stroke="${b}" stroke-width="4" stroke-linejoin="round"/>`,
  robber: () => `<path d="M-15 24q0-26 7-32a13 13 0 1 1 16 0q7 6 7 32z" fill="#2c3336" stroke="#fff" stroke-width="3.500" stroke-linejoin="round"/>`,
  pirate: () => `<path d="M-3-30v26h-20z M3-25v21h17z" fill="#2c3336" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M-28 1H28Q22 20 9 20H-10Q-24 20-28 1z" fill="#2c3336" stroke="#fff" stroke-width="3.500" stroke-linejoin="round"/>`,
  knight: ([a, b], n = 1) => `<path d="M-18-20H18V2Q18 17 0 25Q-18 17-18 2z" fill="${a}" stroke="${b}" stroke-width="4" stroke-linejoin="round"/><g fill="${a === '#ffffff' ? '#333' : '#fff'}">${Array.from({ length: n }, (_, i) => `<circle cx="${(i - (n - 1) / 2) * 11}" cy="-1" r="4.500"/>`).join('')}</g>`,
  crew: ([a, b]) => `<circle cx="0" cy="-10" r="9" fill="${a}" stroke="${b}" stroke-width="4"/><path d="M-13 18Q-13 0 0 0T13 18z" fill="${a}" stroke="${b}" stroke-width="4" stroke-linejoin="round"/>`,
  wagon: ([a, b]) => `<path d="M-24-2Q-22-20 0-20T24-2V9H-24z" fill="${a}" stroke="${b}" stroke-width="4" stroke-linejoin="round"/><g fill="#fff" stroke="${b}" stroke-width="4"><circle cx="-13" cy="13" r="7"/><circle cx="13" cy="13" r="7"/></g>`,
  barbarian: () => `<path d="M-14 20Q-14 0 0 0T14 20z" fill="#6b4a2f" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cy="-8" r="10" fill="#6b4a2f" stroke="#fff" stroke-width="3"/><path d="M-10-12q-9-2-8-11M10-12q9-2 8-11" stroke="#6b4a2f" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  ok: () => `<circle r="17" fill="#1d7a55" stroke="#fff" stroke-width="4"/><path d="M-7 0l5 6 9-11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  no: () => `<circle r="17" fill="#b8301b" stroke="#fff" stroke-width="4"/><path d="M-6-6L6 6M6-6L-6 6" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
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
  const o = p.out || 66;
  const x = m[0] + u[0] * o, y = m[1] + u[1] * o;
  const any = p.type === 'any';
  const T = any ? null : TERRAIN[RES_TERRAIN[p.type]];
  const dock = [a, b].map((c) => `<path d="M${f(c[0] + (c[0] - m[0]) * -0.1)} ${f(c[1] + (c[1] - m[1]) * -0.1)}L${f(x + (c[0] - m[0]) * 0.32)} ${f(y + (c[1] - m[1]) * 0.32)}"/>`).join('');
  return `<g><title>${any ? 'Port, any three alike for one' : 'Port, two ' + p.type + ' for one'}</title><g stroke="#fff4dc" stroke-width="9" stroke-linecap="round">${dock}</g><circle cx="${f(x)}" cy="${f(y)}" r="36" fill="${any ? '#fffaf0' : T.fill}" stroke="#fffaf0" stroke-width="5"/>` +
    (any
      ? `<text x="${f(x)}" y="${f(y + 9)}" text-anchor="middle" font-size="27" font-weight="700" fill="#1b2a2e" font-family="Gabarito Variable,sans-serif">3:1</text>`
      : `<g transform="translate(${f(x)} ${f(y - 9)}) scale(.5)">${ART[RES_TERRAIN[p.type]]}</g><rect x="${f(x - 20)}" y="${f(y + 8)}" width="40" height="22" rx="7" fill="#fffaf0"/><text x="${f(x)}" y="${f(y + 26)}" text-anchor="middle" font-size="21" font-weight="700" fill="#1b2a2e" font-family="Gabarito Variable,sans-serif">2:1</text>`) + '</g>';
}

export function edgePiece(p) {
  const [a, b] = edgeEnds(...p.at);
  const c = PLAYER[p.color || 'red'];
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const l = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t].map(f).join(' ');
  if (p.type === 'road' || p.type === 'bridge') {
    const w = p.type === 'bridge' ? 30 : 17;
    return `<g stroke-linecap="${p.type === 'bridge' ? 'butt' : 'round'}"><path d="M${l(0.2)}L${l(0.8)}" stroke="${c[1]}" stroke-width="${w}"/><path d="M${l(0.21)}L${l(0.79)}" stroke="${c[0]}" stroke-width="${w - 8}"/>${p.type === 'bridge' ? `<path d="M${l(0.25)}L${l(0.75)}" stroke="${c[1]}" stroke-width="${w - 10}" stroke-dasharray="4 8"/>` : ''}</g>`;
  }
  if (p.type === 'hint') return `<path d="M${l(0.18)}L${l(0.82)}" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 15"/>`;
  return `<g transform="translate(${f(m[0])} ${f(m[1])}) scale(${p.scale || 1})">${PIECE[p.type](c, p.level)}</g>`;
}
export function cornerPiece(p) {
  const [x, y] = corner(...p.at);
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${p.scale || 1})">${PIECE[p.type](PLAYER[p.color || 'red'], p.level)}</g>`;
}
export function hexPiece(p) {
  const [x, y] = center(...p.at);
  return `<g transform="translate(${f(x + (p.dx || 0))} ${f(y + (p.dy || 0))}) scale(${p.scale || 1.3})">${PIECE[p.type](PLAYER[p.color || 'red'], p.level)}</g>`;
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

export function drawing({ hexes = [], ports = [], edges = [], corners = [], onHex = [], extra = '', pad = 14, above = 0, water = false, title = '', crop }) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const h of hexes) for (let i = 0; i < 6; i++) { const [x, y] = corner(h.q, h.r, i); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (crop) [x0, y0, x1, y1] = crop;
  let p = pad;
  let back = '';
  if (water === 'frame') {
    // sea frame: a hexagon with room for the ports
    const h = y1 + 116, a = x1 + 160, b = a - h * 0.5774;
    back = `<path d="M${[[-a, 0], [-b, -h], [b, -h], [a, 0], [b, h], [-b, h]].map((c) => c.map(f).join(' ')).join('L')}Z" fill="${TERRAIN.sea.fill}" stroke="${TERRAIN.sea.fill}" stroke-width="34" stroke-linejoin="round"/>`;
    x0 = -a - 17; x1 = a + 17; y0 = -h - 17; y1 = h + 17; p = 2;
  } else if (water) back = `<g fill="${TERRAIN.sea.fill}" stroke="${TERRAIN.sea.fill}" stroke-width="${water === true ? 190 : water}" stroke-linejoin="round">${hexes.map((h) => `<path d="${hexPath(h.q, h.r)}"/>`).join('')}</g>`;
  return `<svg class="board" viewBox="${f(x0 - p)} ${f(y0 - p - above)} ${f(x1 - x0 + 2 * p)} ${f(y1 - y0 + 2 * p + above)}" role="img" aria-label="${title.replace(/"/g, '&quot;')}">${back}${hexes.map((h) => hexTile(onHex.some((o) => o.type === 'robber' && !o.dy && o.at[0] === h.q && o.at[1] === h.r && h.t === 'desert') ? { ...h, art: false } : h)).join('')}${ports.map(portMark).join('')}${edges.map(edgePiece).join('')}${onHex.map(hexPiece).join('')}${corners.map(cornerPiece).join('')}${extra}</svg>`;
}
