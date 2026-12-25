import { ART, TERRAIN, PIECE, PLAYER, corner } from '../static/board.js';

const hex = (r) => 'M' + [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 180) * (60 * i - 90); return (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1); }).join('L') + 'Z';
const tile = (fill, art, scale = 1) => `<path d="${hex(66)}" fill="${fill}"/><g transform="scale(${scale})">${art}</g>`;

// Game icons live on a hex, 132 units tall
const GAME = {
  wood: tile(TERRAIN.forest.fill, ART.forest),
  wool: tile(TERRAIN.pasture.fill, ART.pasture),
  wheat: tile(TERRAIN.fields.fill, ART.fields, 1.1),
  brick: tile(TERRAIN.hills.fill, ART.hills),
  ore: tile(TERRAIN.mountains.fill, ART.mountains),
  gold: tile('#8a5f10', `<circle r="34" fill="#f3d36b" stroke="#fff2bf" stroke-width="6"/><path d="M0-20l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" fill="#8a5f10"/>`),
  any: tile('#16343a', `<text y="24" text-anchor="middle" font-size="68" font-weight="700" fill="#fff" font-family="Gabarito Variable,sans-serif">?</text>`),
  paper: tile('#3f7f5c', `<path d="M-22-32H12L26-18V32H-22z" fill="#fffaf0"/><path d="M-12-8H16M-12 4H16M-12 16H6" stroke="#3f7f5c" stroke-width="5" stroke-linecap="round"/>`),
  cloth: tile('#d2a01e', `<path d="M-32-20h48a12 12 0 0 1 0 24H-20v24h-12z" fill="#fffaf0"/><path d="M-20 4H16a12 12 0 0 1 12 12v0a12 12 0 0 1-12 12H-20z" fill="#f4e3b0"/><path d="M-22-20V28" stroke="#d2a01e" stroke-width="4"/>`),
  coin: tile('#3a6ea5', `<ellipse cx="0" cy="17" rx="27" ry="11" fill="#c8d3da"/><ellipse cx="0" cy="8" rx="27" ry="11" fill="#fffaf0"/><ellipse cx="0" cy="0" rx="27" ry="11" fill="#c8d3da"/><ellipse cx="0" cy="-10" rx="27" ry="11" fill="#fffaf0"/>`),
  fish: tile('#4f9db3', `<path d="M-36 0Q-10-30 18-4L36-20V20L18 4Q-10 30-36 0z" fill="#fff"/><circle cx="-18" cy="-4" r="4.500" fill="#1b2a2e"/>`),
  spice: tile('#a14a6b', `<path d="M-9-24H9l-3 10Q28 0 24 24 22 34 0 34T-24 24Q-28 0-6-14z" fill="#fffaf0"/><path d="M-10-12H10" stroke="#a14a6b" stroke-width="5" stroke-linecap="round"/>`),
};
const c = PLAYER.red;
const pieceTile = (art, s = 1.7) => tile('var(--tile)', art, s);
const PIECES = {
  road: pieceTile(`<path d="M-20 12L20-12" stroke="${c[1]}" stroke-width="15" stroke-linecap="round"/><path d="M-20 12L20-12" stroke="${c[0]}" stroke-width="8" stroke-linecap="round"/>`),
  settlement: pieceTile(PIECE.settlement(c)), city: pieceTile(PIECE.city(c), 1.5), ship: pieceTile(PIECE.ship(c), 1.5),
  harbor: pieceTile(PIECE.harbor(c), 1.5), knight: pieceTile(PIECE.knight(c, 1), 1.5), knight2: pieceTile(PIECE.knight(c, 2), 1.5), knight3: pieceTile(PIECE.knight(c, 3), 1.5),
  crew: pieceTile(PIECE.crew(c), 1.5), settler: pieceTile(`<g transform="translate(0 2)"><path d="M-22 20V-2Q0-26 22-2V20z" fill="${c[0]}" stroke="${c[1]}" stroke-width="4" stroke-linejoin="round"/><path d="M-6 20V8h12v12" fill="${c[1]}"/></g>`, 1.4),
  wagon: pieceTile(PIECE.wagon(c), 1.5), robber: pieceTile(PIECE.robber(), 1.6), pirate: pieceTile(PIECE.pirate(), 1.4), barbarian: pieceTile(PIECE.barbarian(), 1.6),
  card: pieceTile(`<rect x="-16" y="-23" width="32" height="46" rx="5" fill="#fffaf0" stroke="#6d777a" stroke-width="3"/><path d="M0-13l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#cf4630"/>`, 1.5),
  wall: pieceTile(`<path d="M-26 18V-10h10v7h8v-7H8v7h8v-7h10v28z" fill="${c[0]}" stroke="${c[1]}" stroke-width="4" stroke-linejoin="round"/>`, 1.5),
  bridge: pieceTile(`<path d="M-26 14V-4Q0-24 26-4V14H16Q0-6-16 14z" fill="${c[0]}" stroke="${c[1]}" stroke-width="4" stroke-linejoin="round"/>`, 1.5),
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
