import { ART, TERRAIN, PIECE, PLAYER, corner } from '../static/board.js';

const hex = (r) => 'M' + [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 180) * (60 * i - 90); return (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1); }).join('L') + 'Z';
const tile = (fill, art, scale = 1) => `<path d="${hex(66)}" fill="${fill}"/><g transform="scale(${scale})">${art}</g>`;
const J = 'stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const res = (t, y = 0, k = 0.86) => tile(TERRAIN[t].fill, `<g transform="translate(0 ${y})">${ART[t]}</g>`, k);

// Game icons live on a hex, 132 units tall
const GAME = {
  wood: tile(TERRAIN.forest.fill, ART.tree, 0.94), wool: res('pasture', -2), wheat: res('fields', 9, 0.92), brick: res('hills', -8, 0.88), ore: res('mountains', 0, 0.84), gold: res('gold', -6, 0.86),
  any: tile('#16343a', `<text y="24" text-anchor="middle" font-size="68" font-weight="700" fill="#fff" font-family="Gabarito Variable,sans-serif">?</text>`),
  paper: tile('#4f9a6d', `<g ${J} stroke="#1d4a33"><path d="M-27-38H12L28-22V38H-27z" fill="#fffaf0"/><path d="M12-38V-22H28z" fill="#cfe3d3"/><path d="M-13-10H14M-13 5H14M-13 20H4" fill="none"/></g>`),
  cloth: tile('#d9a52a', `<g ${J} stroke="#6b3a10"><path d="M-36 30V-18a13 13 0 0 1 26 0V30z" fill="#b14a78"/><path d="M-23-31H26a12 12 0 0 1 12 13V30H-10V-18a13 13 0 0 0-13-13z" fill="#d86f9c"/><path d="M6-14V16M22-14V16" stroke="#ffd3e4" fill="none"/></g>`),
  coin: tile('#3f77b0', `<g ${J} stroke="#1a3557">${[26, 12, -2, -16].map((y) => `<path d="M-30 ${y}v10a30 12 0 0 0 60 0V${y}" fill="#c3cdd4"/><ellipse cy="${y}" rx="30" ry="12" fill="#f3f6f7"/>`).join('')}</g>`),
  fish: tile(TERRAIN.lake.fill, ART.lake, 0.8),
  spice: tile('#a14a6b', `<g ${J} stroke="#4c1c31"><path d="M-13-20Q-22-38-14-40 0-32 14-40 22-38 13-20 38 0 33 26 30 40 0 40T-33 26Q-38 0-13-20z" fill="#f1d9a6"/><path d="M-15-19H15" stroke="#c2442c" stroke-width="9"/><circle cx="-9" cy="14" r="6" fill="#c2442c"/><circle cx="10" cy="20" r="6" fill="#c2442c"/><circle cx="6" cy="4" r="6" fill="#c2442c"/></g>`),
};
const c = PLAYER.red;
const rim = (d, w = 11) => `<path d="${d}" fill="#fff" stroke="#fff" stroke-width="${w}" stroke-linejoin="round"/>`;
const pieceTile = (art, s = 1.7) => tile('var(--tile)', art, s);
const PIECES = {
  road: pieceTile(`<g stroke-linecap="round"><path d="M-22 13L22-13" stroke="#fff" stroke-width="21"/><path d="M-22 13L22-13" stroke="${c[1]}" stroke-width="16"/><path d="M-22 13L22-13" stroke="${c[0]}" stroke-width="9"/></g>`),
  settlement: pieceTile(PIECE.settlement(c), 1.3), city: pieceTile(PIECE.city(c), 1.15), ship: pieceTile(PIECE.ship(c), 1.15),
  harbor: pieceTile(PIECE.harbor(c), 1.15), knight: pieceTile(PIECE.knight(c, 1), 1.15), knight2: pieceTile(PIECE.knight(c, 2), 1.15), knight3: pieceTile(PIECE.knight(c, 3), 1.15),
  crew: pieceTile(PIECE.crew(c), 1.15), settler: pieceTile(`<g transform="translate(0 2)">${rim('M-22 20V-2Q0-26 22-2V20z')}<path d="M-22 20V-2Q0-26 22-2V20z" fill="${c[0]}" stroke="${c[1]}" stroke-width="4" stroke-linejoin="round"/><path d="M-6 20V8h12v12" fill="${c[1]}"/></g>`, 1.4),
  wagon: pieceTile(PIECE.wagon(c), 1.15), robber: pieceTile(PIECE.robber(), 1.23), pirate: pieceTile(PIECE.pirate(), 1.08), barbarian: pieceTile(PIECE.barbarian(), 1.23),
  card: pieceTile(`<rect x="-16" y="-23" width="32" height="46" rx="5" fill="#fff" stroke="#fff" stroke-width="10"/><rect x="-16" y="-23" width="32" height="46" rx="5" fill="#fffaf0" stroke="#6d777a" stroke-width="3"/><path d="M0-13l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#cf4630"/>`, 1.5),
  wall: pieceTile(`${rim('M-26 18V-10h10v7h8v-7H8v7h8v-7h10v28z')}<path d="M-26 18V-10h10v7h8v-7H8v7h8v-7h10v28z" fill="${c[0]}" stroke="${c[1]}" stroke-width="4" stroke-linejoin="round"/>`, 1.5),
  bridge: pieceTile(`${rim('M-26 14V-4Q0-24 26-4V14H16Q0-6-16 14z')}<path d="M-26 14V-4Q0-24 26-4V14H16Q0-6-16 14z" fill="${c[0]}" stroke="${c[1]}" stroke-width="4" stroke-linejoin="round"/>`, 1.5),
};
export const icons = { ...GAME, ...PIECES };
export const NAMES = { any: 'any resource', card: 'development card', harbor: 'harbor settlement', knight: 'knight' };

// Line icons for the interface, 24 grid
const UI = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',
  down: '<path d="M6 9.500l6 6 6-6"/>',
  right: '<path d="M5 12h13M13 6.500l5.500 5.500-5.500 5.500"/>',
  shuffle: '<path d="M4 7h3.500c5 0 4.500 10 9.500 10H20M4 17h3.500c1.800 0 2.900-1.300 3.700-2.900M13 9.700C13.900 8.200 15 7 17 7h3M17.500 4.300L20.200 7l-2.700 2.700M17.500 14.300l2.700 2.700-2.700 2.700"/>',
  share: '<path d="M9.500 14.500l5-5M8 11.500l-2.300 2.300a3.200 3.200 0 0 0 4.500 4.500L12.500 16M16 12.500l2.300-2.300a3.200 3.200 0 0 0-4.500-4.500L11.500 8"/>',
  print: '<path d="M7 9V4h10v5M7 17H4.500V9.500h15V17H17M7 14h10v6H7z"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3.500"/><g fill="currentColor" stroke="none"><circle cx="8.500" cy="8.500" r="1.400"/><circle cx="15.500" cy="15.500" r="1.400"/><circle cx="12" cy="12" r="1.400"/></g>',
  check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
};
export const ui = (n, cls = '') => `<svg class="ui ${cls}" viewBox="0 0 24 24" aria-hidden="true">${UI[n]}</svg>`;

// Logo: the site's hexagonal C, redrawn small
export function logo() {
  const cells = [[0, -1, '#e0a93a'], [1, -1, '#f4c04b'], [-1, 0, '#2f8f88'], [0, 1, '#4fb3a0'], [-1, 1, '#2a7a78'], [1, 0, null], [0, 0, null]];
  const R = 11, w = R * Math.sqrt(3);
  return `<svg class="logo" viewBox="-29 -28 58 56" aria-hidden="true">${cells.filter((x) => x[2]).map(([q, r, col]) => {
    const cx = w * (q + r / 2), cy = R * 1.5 * r;
    return `<path d="M${[0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 180) * (60 * i - 90); return (cx + (R - 0.9) * Math.cos(a)).toFixed(1) + ' ' + (cy + (R - 0.9) * Math.sin(a)).toFixed(1); }).join('L')}Z" fill="${col}"/>`;
  }).join('')}</svg>`;
}
