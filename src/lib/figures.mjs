import { drawing, corner, center, edgeEnds, cornerPiece, PIECE, PLAYER, TERRAIN, hexPath, ART } from '../static/board.js';
import { generate } from '../static/generate.js';

const H = (q, r, t, n, o = {}) => ({ q, r, t, n, ...o });
const FONT = 'Gabarito Variable,sans-serif';
export const tag = (x, y, text, { bg = '#fffaf0', ink = '#1b2a2e', size = 27 } = {}) => {
  const w = text.length * size * 0.54 + 26;
  return `<g><rect x="${(x - w / 2).toFixed(1)}" y="${(y - size * 0.85).toFixed(1)}" width="${w.toFixed(1)}" height="${size * 1.5}" rx="${size * 0.5}" fill="${bg}"/><text x="${x.toFixed(1)}" y="${(y + size * 0.27).toFixed(1)}" text-anchor="middle" font-size="${size}" font-weight="650" fill="${ink}" font-family="${FONT}">${text}</text></g>`;
};
const atCorner = (q, r, c, dx, dy, text, o) => { const [x, y] = corner(q, r, c); return tag(x + dx, y + dy, text, o); };
const atHex = (q, r, dx, dy, text, o) => { const [x, y] = center(q, r); return tag(x + dx, y + dy, text, o); };
const arrow = (x1, y1, x2, y2, col = '#fff') => { const a = Math.atan2(y2 - y1, x2 - x1), h = 17; return `<g stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M${x1} ${y1}L${x2} ${y2}M${(x2 - h * Math.cos(a - 0.6)).toFixed(1)} ${(y2 - h * Math.sin(a - 0.6)).toFixed(1)}L${x2} ${y2}L${(x2 - h * Math.cos(a + 0.6)).toFixed(1)} ${(y2 - h * Math.sin(a + 0.6)).toFixed(1)}"/></g>`; };

export function islandBoard(seed = 'home', o = {}) {
  const g = generate({ map: 'base', seed, ...o });
  return drawing({ hexes: g.hexes, ports: g.ports, onHex: [{ type: 'robber', at: g.robber, scale: 1.5 }], corners: o.corners || [], edges: o.edges || [], water: 'frame', title: 'A Catan island of 19 tiles, with numbers and ports' });
}
export const homeBoard = () => islandBoard('harbor', {
  corners: [
    { type: 'settlement', at: [0, 0, 0], color: 'red' }, { type: 'city', at: [1, 0, 2], color: 'blue' }, { type: 'settlement', at: [-1, 1, 4], color: 'orange' },
    { type: 'settlement', at: [-1, -1, 1], color: 'white' }, { type: 'settlement', at: [0, 2, 0], color: 'red' }, { type: 'settlement', at: [2, -2, 3], color: 'blue' }],
  edges: [
    { type: 'road', at: [0, 0, 0], color: 'red' }, { type: 'road', at: [1, 0, 1], color: 'blue' }, { type: 'road', at: [1, 0, 2], color: 'blue' }, { type: 'road', at: [-1, 1, 4], color: 'orange' },
    { type: 'road', at: [-1, -1, 0], color: 'white' }, { type: 'road', at: [0, 2, 0], color: 'red' }, { type: 'road', at: [0, 1, 1], color: 'red' }, { type: 'road', at: [2, -2, 3], color: 'blue' }],
});

const sea = (list) => list.map(([q, r]) => H(q, r, 'sea'));
export const hero = {
  seafarers: () => drawing({
    title: 'A main island and two small islands, with ships sailing between them',
    hexes: [H(0, 0, 'forest', 8), H(0, -1, 'fields', 4), H(1, -1, 'mountains', 10), H(-1, 1, 'pasture', 5), H(0, 1, 'hills', 9), H(-1, 0, 'hills', 3),
      H(1, 0, 'sea'), H(2, -1, 'sea'), H(1, 1, 'sea'), H(2, 0, 'sea', null, { art: false }), H(3, -1, 'sea'), H(3, -2, 'gold', 11), H(3, -3, 'pasture', 6), H(2, -2, 'sea'), H(1, -2, 'forest', 12), H(2, -3, 'sea'), H(0, -2, 'pasture', 2), H(2, 1, 'fields', 8), H(3, 0, 'mountains', 4)].filter((h) => h.r > -3 || true),
    edges: [{ type: 'ship', at: [1, 0, 0], scale: 1.25 }, { type: 'ship', at: [2, -1, 1], scale: 1.25 }, { type: 'ship', at: [1, 1, 0], color: 'blue', scale: 1.25 }, { type: 'road', at: [0, 0, 3], color: 'blue' }, { type: 'road', at: [0, 0, 0] }],
    corners: [{ type: 'settlement', at: [0, 0, 1], scale: 1.4 }, { type: 'settlement', at: [0, 0, 2], color: 'blue', scale: 1.4 }],
    onHex: [{ type: 'pirate', at: [2, 0], scale: 1.7 }], pad: 14,
  }),
  ck: () => drawing({
    title: 'A city with a wall, knights standing on roads, and the barbarian ship at sea',
    hexes: [H(0, 0, 'mountains', 6), H(1, 0, 'pasture', 9), H(-1, 1, 'forest', 5), H(0, 1, 'fields', 8), H(1, 1, 'hills', 4), H(1, -1, 'forest', 10), H(2, -1, 'sea'), H(2, 0, 'sea', null, { art: false }), H(0, -1, 'fields', 3), H(-1, 0, 'pasture', 11)],
    edges: [{ type: 'road', at: [0, 0, 1] }, { type: 'road', at: [0, 0, 2] }, { type: 'road', at: [0, 0, 0] }, { type: 'road', at: [1, 1, 1], color: 'blue' }, { type: 'road', at: [1, 0, 2], color: 'blue' }],
    corners: [{ type: 'city', at: [0, 0, 2], scale: 1.45 }, { type: 'knight', at: [0, 0, 0], level: 2, scale: 1.3 }, { type: 'knight', at: [0, 0, 3], level: 1, scale: 1.3 }, { type: 'city', at: [1, 1, 1], color: 'blue', scale: 1.45 }, { type: 'knight', at: [1, 1, 0], level: 3, color: 'blue', scale: 1.3 }],
    onHex: [{ type: 'pirate', at: [2, 0], scale: 1.8 }], pad: 14,
  }),
  tb: () => drawing({
    title: 'A lake, wagons, a barbarian on the coast and a bridge',
    hexes: [H(0, 0, 'lake'), H(1, 0, 'forest', 6), H(-1, 1, 'hills', 9), H(0, 1, 'fields', 10), H(1, 1, 'pasture', 5), H(0, -1, 'mountains', 8), H(1, -1, 'fields', 4), H(-1, 0, 'forest', 3), H(2, -1, 'pasture', 9), H(2, 0, 'hills', null, { art: false })],
    edges: [{ type: 'bridge', at: [1, 0, 5], color: 'blue' }, { type: 'road', at: [1, 0, 0], color: 'blue' }, { type: 'road', at: [0, 0, 3] }, { type: 'wagon', at: [0, 1, 1], color: 'orange', scale: 1.25 }, { type: 'knight', at: [2, 0, 5], color: 'blue', scale: 1.15 }],
    corners: [{ type: 'settlement', at: [0, 0, 4], scale: 1.4 }, { type: 'city', at: [1, 0, 2], color: 'orange', scale: 1.35 }, { type: 'settlement', at: [1, 0, 0], color: 'blue', scale: 1.4 }],
    onHex: [{ type: 'barbarian', at: [2, 0], dx: -30, dy: -8, scale: 1.5 }, { type: 'barbarian', at: [2, 0], dx: 30, dy: -8, scale: 1.5 }], pad: 14,
  }),
  ep: () => drawing({
    title: 'Ships sailing from a starting island towards unexplored tiles',
    hexes: [H(0, 0, 'hills', 8), H(0, -1, 'forest', 5), H(-1, 1, 'fields', 10), H(1, -1, 'sea'), H(1, 0, 'sea'), H(0, 1, 'sea'), H(2, -1, 'sea'), H(2, 0, 'sea', null, { art: false }), H(1, 1, 'gold', 4), H(2, 1, 'fog'), H(3, -1, 'fog'), H(3, 0, 'fog'), H(2, -2, 'fog'), H(3, -2, 'fog'), H(1, -2, 'sea'), H(0, 2, 'sea'), H(-1, 2, 'sea'), H(1, 2, 'fog')].filter((h) => !(h.r === 2)),
    edges: [{ type: 'ship', at: [1, 0, 0], scale: 1.3 }, { type: 'ship', at: [1, 1, 5], color: 'orange', scale: 1.3 }, { type: 'road', at: [0, 0, 4] }],
    corners: [{ type: 'harbor', at: [0, 0, 1], scale: 1.45 }, { type: 'harbor', at: [0, 0, 3], color: 'orange', scale: 1.45 }, { type: 'settlement', at: [0, 0, 5], scale: 1.35 }],
    onHex: [{ type: 'pirate', at: [2, 0], color: 'blue', scale: 1.6 }], pad: 14,
  }),
  six: () => { const g = generate({ map: 'big', seed: 'six' }); return drawing({ hexes: g.hexes, ports: g.ports, onHex: g.hexes.filter((h) => h.t === 'desert').slice(0, 1).map((h) => ({ type: 'robber', at: [h.q, h.r], scale: 1.5 })), water: 'frame', title: 'The larger island of 30 tiles' }); },
};

export const figs = {
  setup: () => islandBoard('first', { corners: [], edges: [] }),
  distance: () => drawing({
    title: 'A settlement with the three corners next to it blocked, and corners two edges away open',
    hexes: [H(0, 0, 'pasture'), H(1, 0, 'forest'), H(0, 1, 'fields')],
    edges: [{ type: 'road', at: [0, 0, 1] }],
    corners: [{ type: 'settlement', at: [0, 0, 2], scale: 1.25 }, { type: 'no', at: [0, 0, 1] }, { type: 'no', at: [0, 0, 3] }, { type: 'no', at: [0, 1, 1] }, { type: 'ok', at: [0, 0, 0] }, { type: 'ok', at: [0, 0, 4] }, { type: 'ok', at: [1, 0, 0] }, { type: 'ok', at: [1, 0, 2] }, { type: 'ok', at: [0, 1, 4] }, { type: 'ok', at: [0, 1, 2] }],
    pad: 24,
  }),
  produce: () => drawing({
    title: 'An 8 is rolled. Red has a settlement on the wheat 8 and takes 1 wheat. Blue has a city there and takes 2 wheat',
    hexes: [H(0, 0, 'fields', 8), H(1, 0, 'mountains', 5), H(-1, 0, 'forest', 11)],
    corners: [{ type: 'settlement', at: [0, 0, 5], color: 'red', scale: 1.35 }, { type: 'city', at: [0, 0, 1], color: 'blue', scale: 1.3 }],
    extra: atCorner(0, 0, 5, -6, -52, '1 wheat', { bg: '#cf4630', ink: '#fff', size: 32 }) + atCorner(0, 0, 1, 10, -52, '2 wheat', { bg: '#2f69c4', ink: '#fff', size: 32 }), pad: 14, above: 28,
  }),
  port: () => drawing({
    title: 'A 2 to 1 wool port and a 3 to 1 port. The settlement on a dock corner can use the port',
    hexes: [H(0, 0, 'pasture', 9), H(1, 0, 'hills', 4)], water: 200, pad: 100,
    ports: [{ at: [0, 0, 5], type: 'wool' }, { at: [1, 0, 0], type: 'any' }],
    corners: [{ type: 'settlement', at: [0, 0, 0], color: 'blue', scale: 1.35 }],
  }),
  robber: () => drawing({
    title: 'The robber sits on a mountain tile, which produces nothing. Blue and red have buildings on it',
    hexes: [H(0, 0, 'mountains', 6), H(1, 0, 'pasture', 10), H(-1, 0, 'hills', 3)],
    onHex: [{ type: 'robber', at: [0, 0], dy: -46, scale: 1.4 }],
    corners: [{ type: 'settlement', at: [0, 0, 1], color: 'blue', scale: 1.35 }, { type: 'settlement', at: [0, 0, 4], color: 'red', scale: 1.35 }], pad: 22,
  }),
  route: () => drawing({
    title: 'Red has a line of six roads. White builds a settlement in the middle and splits it into three and three',
    hexes: [H(0, 0, 'forest'), H(1, 0, 'fields'), H(2, 0, 'pasture'), H(0, 1, 'hills'), H(1, 1, 'mountains')],
    edges: [{ type: 'road', at: [0, 0, 3] }, { type: 'road', at: [0, 0, 2] }, { type: 'road', at: [0, 1, 0] }, { type: 'road', at: [1, 0, 2] }, { type: 'road', at: [1, 1, 0] }, { type: 'road', at: [2, 0, 2] }, { type: 'road', at: [1, 0, 1], color: 'white' }],
    corners: [{ type: 'settlement', at: [1, 0, 2], color: 'white', scale: 1.35 }], pad: 20,
  }),
  // Seafarers
  ships: () => drawing({
    title: 'A road and a line of ships that meet at a settlement on the coast',
    hexes: [H(0, 0, 'forest', 5), H(1, 0, 'sea'), H(2, 0, 'sea'), H(0, 1, 'pasture', 9), H(1, 1, 'sea'), H(2, 1, 'gold', 4), H(3, 0, 'sea')],
    edges: [{ type: 'road', at: [0, 0, 2] }, { type: 'road', at: [0, 0, 3] }, { type: 'ship', at: [0, 1, 0] }, { type: 'ship', at: [1, 0, 2] }, { type: 'ship', at: [1, 1, 0] }, { type: 'ship', at: [2, 0, 2] }].filter((e, i) => i !== 2 || true),
    corners: [{ type: 'settlement', at: [0, 0, 2], scale: 1.35 }], pad: 16,
  }),
  pirate: () => drawing({
    title: 'The pirate on a sea tile with a blue ship on its edge',
    hexes: [H(0, 0, 'sea', null, { art: false }), H(-1, 0, 'forest', 8), H(1, 0, 'pasture', 4), H(-1, 1, 'hills', 5), H(0, 1, 'sea')],
    onHex: [{ type: 'pirate', at: [0, 0], scale: 1.7, dy: -4 }],
    edges: [{ type: 'ship', at: [0, 0, 3], color: 'blue', scale: 1.15 }, { type: 'ship', at: [0, 0, 2], color: 'blue', scale: 1.15 }], corners: [{ type: 'settlement', at: [0, 0, 4], color: 'blue', scale: 1.35 }], pad: 16,
  }),
  fog: () => drawing({
    title: 'A ship reaches the corner of an unexplored space, so the space is revealed',
    hexes: [H(0, 0, 'forest', 10), H(1, 0, 'sea'), H(2, 0, 'fog'), H(0, 1, 'sea'), H(1, 1, 'fog'), H(1, -1, 'pasture', 6), H(2, -1, 'fog')],
    edges: [{ type: 'ship', at: [0, 0, 1], scale: 1.1 }, { type: 'ship', at: [1, 0, 3], scale: 1.1 }].slice(1),
    corners: [{ type: 'settlement', at: [0, 0, 2], scale: 1.35 }], pad: 16,
  }),
  // Cities & Knights
  knights: () => {
    const it = [[1, 'Basic'], [2, 'Strong'], [3, 'Mighty']];
    return `<svg class="board" viewBox="0 0 600 176" role="img" aria-label="Three knights. Basic has strength 1, strong has 2, mighty has 3"><rect width="600" height="176" rx="22" fill="#2f6f4e"/>${it.map(([n, t], i) => `<g transform="translate(${100 + i * 200} 70) scale(2.1)">${PIECE.knight(PLAYER.red, n)}</g>${tag(100 + i * 200, 146, `${t}, ${n}`, { size: 25 })}`).join('')}</svg>`;
  },
  attack: () => {
    const city = (x) => `<g transform="translate(${x} 66) scale(1.35)">${PIECE.city(PLAYER.blue)}</g>`;
    return `<svg class="board" viewBox="0 0 640 190" role="img" aria-label="Four cities give the barbarians strength 4. Active knights worth 2, 1 and 1 also make 4, so the island is safe"><rect width="312" height="190" rx="22" fill="#6b4a2f"/><rect x="328" width="312" height="190" rx="22" fill="#2f6f4e"/>${[46, 118, 190, 262].map(city).join('')}${tag(156, 146, 'Barbarians 4', { size: 28 })}${[[388, 2], [484, 1], [580, 1]].map(([x, n]) => `<g transform="translate(${x} 62) scale(1.55)">${PIECE.knight(PLAYER.red, n)}</g>`).join('')}${tag(484, 146, 'Knights 4', { size: 28 })}</svg>`;
  },
  knightmove: () => drawing({
    title: 'A knight moves along its owner’s roads to another corner',
    hexes: [H(0, 0, 'forest', 9), H(1, 0, 'fields', 5), H(0, 1, 'mountains', 8), H(1, 1, 'pasture', 3)],
    edges: [{ type: 'road', at: [0, 0, 2] }, { type: 'road', at: [0, 1, 0] }, { type: 'road', at: [1, 0, 2] }],
    corners: [{ type: 'city', at: [0, 0, 3], scale: 1.3 }, { type: 'knight', at: [0, 0, 2], scale: 1.35, level: 1 }, { type: 'dot', at: [1, 0, 2], scale: 1.3 }], pad: 18,
  }),
  // Traders & Barbarians
  lake: () => drawing({
    title: 'The lake tile, which makes fish on 2, 3, 11 and 12',
    hexes: [H(0, 0, 'lake', [2, 3, 11, 12]), H(1, 0, 'forest', 6), H(-1, 0, 'pasture', 9)],
    corners: [{ type: 'settlement', at: [0, 0, 1], scale: 1.35 }], pad: 18,
  }),
  river: () => drawing({
    title: 'A bridge crossing a river between two tiles',
    hexes: [H(0, 0, 'mountains', null, { art: false }), H(1, 0, 'pasture', null, { art: false }), H(2, 0, 'swamp', null, { art: false }), H(0, 1, 'forest', 8), H(1, 1, 'fields', 4), H(1, -1, 'hills', 10)],
    edges: [{ type: 'bridge', at: [0, 0, 1] }, { type: 'road', at: [0, 0, 0] }, { type: 'road', at: [0, 0, 2] }],
    corners: [{ type: 'settlement', at: [0, 0, 0], scale: 1.35 }],
    extra: '', pad: 18,
  }).replace(/(<g stroke-linecap="butt">)/, () => { const [a] = edgeEnds(0, 0, 1); const y = 0; return `<path d="M-84 34Q-30 44 20 14T92 0 180 14 262-6 356 8 430 0" fill="none" stroke="#4f9db3" stroke-width="34" stroke-linecap="butt"/><path d="M-60 20Q-10 30 30 10M130 6Q180 16 230 2M300 0Q340 8 380 6" fill="none" stroke="#a9d6e2" stroke-width="5" stroke-linecap="round"/><g stroke-linecap="butt">`; }),
  train: () => drawing({
    title: 'A train of wagons from the watering hole. The settlement between two wagons is worth one more point',
    hexes: [H(0, 0, 'oasis'), H(1, 0, 'forest', 8), H(2, 0, 'hills', 5), H(0, 1, 'fields', 10), H(1, 1, 'pasture', 4)],
    edges: [{ type: 'wagon', at: [0, 0, 2], color: 'neutral' }, { type: 'wagon', at: [0, 1, 0], color: 'neutral' }, { type: 'wagon', at: [1, 0, 2], color: 'neutral' }].slice(1),
    corners: [{ type: 'settlement', at: [1, 0, 3], color: 'blue', scale: 1.35 }],
    extra: atCorner(1, 0, 3, 0, 52, '+1 point', { bg: '#2f69c4', ink: '#fff' }), pad: 18,
  }),
  coast: () => drawing({
    title: 'Three barbarians on a coast tile. Four knights on its edges are enough to win it back',
    hexes: [H(0, 0, 'fields', 9), H(1, 0, 'forest', 4), H(-1, 0, 'pasture', 6)],
    onHex: [{ type: 'barbarian', at: [0, 0], dx: -44, dy: -42, scale: 1.2 }, { type: 'barbarian', at: [0, 0], dx: 0, dy: -52, scale: 1.2 }, { type: 'barbarian', at: [0, 0], dx: 44, dy: -42, scale: 1.2 }],
    edges: [{ type: 'knight', at: [0, 0, 1], color: 'red', scale: 1.05 }, { type: 'knight', at: [0, 0, 2], color: 'red', scale: 1.05 }, { type: 'knight', at: [0, 0, 3], color: 'blue', scale: 1.05 }, { type: 'knight', at: [0, 0, 4], color: 'red', scale: 1.05 }], pad: 26,
  }),
  goods: () => {
    const P = [[320, 74, 'Quarry', 'needs tools'], [118, 262, 'Glassworks', 'needs sand'], [522, 262, 'Castle', 'needs glass, marble']];
    const ln = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" marker-end="url(#ah)"/>`;
    return `<svg class="board" viewBox="0 0 640 336" role="img" aria-label="The quarry sends sand to the glassworks and marble to the castle. The glassworks sends glass to the castle and tools to the quarry. The castle sends sand to the glassworks and tools to the quarry"><defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M1 1l7 4-7 4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><rect width="640" height="336" rx="22" fill="#2b5f66"/>${ln('M236 108L132 202')}${ln('M170 212L268 124')}${ln('M404 108L508 202')}${ln('M470 212L372 124')}${ln('M224 244H410')}${ln('M410 280H224')}${tag(148, 142, 'sand', { size: 22, bg: '#e6d5a6' })}${tag(250, 176, 'tools', { size: 22, bg: '#c8d3da' })}${tag(494, 142, 'marble', { size: 22, bg: '#ffffff' })}${tag(390, 176, 'tools', { size: 22, bg: '#c8d3da' })}${tag(318, 240, 'glass', { size: 22, bg: '#bfe3ea' })}${tag(318, 282, 'sand', { size: 22, bg: '#e6d5a6' })}${P.map(([x, y, a]) => tag(x, y, a, { size: 32 })).join('')}</svg>`;
  },
  // Explorers & Pirates
  explore: () => drawing({
    title: 'A ship leaves a harbor settlement and stops when it reaches unexplored tiles',
    hexes: [H(0, 0, 'hills', 8), H(1, 0, 'sea'), H(2, 0, 'sea'), H(3, 0, 'fog'), H(0, 1, 'fields', 5), H(1, 1, 'sea'), H(2, 1, 'fog'), H(3, -1, 'fog'), H(1, -1, 'pasture', 10), H(2, -1, 'sea')],
    corners: [{ type: 'harbor', at: [0, 0, 2], scale: 1.4 }],
    edges: [{ type: 'hint', at: [0, 1, 0] }, { type: 'hint', at: [1, 0, 2] }, { type: 'hint', at: [1, 1, 0] }, { type: 'ship', at: [2, 0, 2], scale: 1.25 }], pad: 14,
  }),
  hold: () => {
    const hold = (x, items, label) => `<g transform="translate(${x} 0)"><path d="M-92 70H92Q84 128 40 128H-40Q-84 128-92 70z" fill="#cf4630" stroke="#8e2716" stroke-width="6" stroke-linejoin="round"/><path d="M-70 70V48H70V70" fill="#fffaf0" stroke="#8e2716" stroke-width="6" stroke-linejoin="round"/>${items}${tag(0, 164, label, { size: 23 })}</g>`;
    const s = (n, x, k) => `<g transform="translate(${x} 38) scale(${k})">${n}</g>`;
    const settler = `<path d="M-22 20V-2Q0-26 22-2V20z" fill="#ef8d2e" stroke="#9c520c" stroke-width="4" stroke-linejoin="round"/><path d="M-6 20V8h12v12" fill="#9c520c"/>`;
    return `<svg class="board" viewBox="0 0 640 200" role="img" aria-label="A hold carries one settler or fish haul, or two crews or spice sacks"><rect width="640" height="200" rx="22" fill="#4f9db3"/>${hold(170, s(settler, 0, 1.35), 'One large')}${hold(470, s(PIECE.crew(PLAYER.orange), -32, 1.25) + s(PIECE.crew(PLAYER.orange), 32, 1.25), 'Two small')}</svg>`;
  },
};

// One-tile drawings for the home page list
const one = (inner, fill) => `<svg class="board" viewBox="-90 -103 180 206" aria-hidden="true"><path d="${hexPath(0, 0, 100)}" fill="${fill}"/>${inner}</svg>`;
const P = (t, x, y, s, c = 'red', n) => `<g transform="translate(${x} ${y}) scale(${s})">${PIECE[t](PLAYER[c], n)}</g>`;
export const badge = {
  base: () => one(P('road', 0, 0, 0) || '', '#000'),
};
badge.base = () => one(`<path d="M-86 50L0 8" stroke="${PLAYER.blue[1]}" stroke-width="19"/><path d="M-86 50L0 8" stroke="${PLAYER.blue[0]}" stroke-width="11"/><g transform="translate(30 -52) scale(.9)">${ART.fields}</g>` + P('settlement', 4, 6, 2.1, 'blue'), TERRAIN.fields.fill);
badge.seafarers = () => one(`<g transform="translate(0 52)">${ART.sea}</g>` + P('ship', 0, -14, 2.4, 'red'), TERRAIN.sea.fill);
badge.ck = () => one(P('city', -22, -14, 1.9, 'blue') + P('knight', 32, 24, 1.7, 'red', 2), '#b9b3a4');
badge.tb = () => one(P('wagon', 0, 26, 2.1, 'orange') + P('barbarian', 0, -44, 1.5), TERRAIN.pasture.fill);
badge.ep = () => one(`<text y="-14" text-anchor="middle" font-size="72" font-weight="750" fill="#fff" opacity=".9" font-family="${FONT}">?</text>` + P('harbor', 0, 36, 2, 'orange'), '#3c7f93');
badge.six = () => one(['red', 'blue', 'white', 'orange'].map((c, i) => P('settlement', i % 2 ? 26 : -26, i < 2 ? -26 : 14, 1.15, c)).join('') + `<g transform="translate(-26 54) scale(1.15)">${PIECE.settlement(['#3b8f58', '#1d5232'])}</g><g transform="translate(26 54) scale(1.15)">${PIECE.settlement(['#8a5a34', '#55341a'])}</g>`, TERRAIN.desert.fill);
badge.random = () => one(`<g transform="translate(0 0)"><g fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><path d="M-46-26h14c26 0 22 52 48 52h28M-46 26h14c10 0 15-7 19-15M2-10c4-9 9-16 20-16h22M32-40l14 14-14 14M32 12l14 14-14 14"/></g></g>`, '#176063');
badge.lost = () => one(`<g transform="scale(1.4)">${ART.fog}</g>`, TERRAIN.fog.fill);
