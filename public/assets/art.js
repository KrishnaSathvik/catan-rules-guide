// Option A: our own drawings. Each picture is about 120 wide and 92 tall, centred on 0,0. SCENE fills the whole tile behind it.
const f = (n) => +n.toFixed(1);
const tree = (x, y, h, l = '#7fc06a', d = '#3f8f4c', o = '#143d26') => { const w = h * 0.36; const t = (a, b, k) => [f(y - h * a), f(y - h * b), f(w * k)];
  const L = [t(0.1, 0.52, 1), t(0.36, 0.76, 0.8), t(0.62, 1, 0.58)];
  return `<g stroke="${o}" stroke-width="3.5" stroke-linejoin="round"><path d="M${f(x - h * .055)} ${f(y - h * .12)}h${f(h * .11)}V${y}h${f(-h * .11)}z" fill="#7a4a26"/>${L.map(([b, a, k]) => `<path d="M${x} ${a}L${f(x + k)} ${b}H${f(x - k)}z" fill="${d}"/><path d="M${x} ${a}L${f(x + k * .12)} ${b}H${f(x - k)}z" fill="${l}" stroke="none"/><path d="M${x} ${a}L${f(x + k)} ${b}H${f(x - k)}z" fill="none"/>`).join('')}</g>`; };
const O = 'stroke-linejoin="round" stroke-linecap="round"';
const sheep = `<g ${O}><g stroke="#3a3330" stroke-width="9"><path d="M-22 22V38M-6 25V41M14 25V41M28 22V38"/></g>
<path d="M-38 24a17 17 0 0 1-10-29 18 18 0 0 1 17-24 20 20 0 0 1 33-7 19 19 0 0 1 31 9 17 17 0 0 1 12 26 16 16 0 0 1-14 25q-7 6-17 2-9 7-20 1-9 6-18 0-8 3-14-3z" fill="#fff" stroke="#4d5b3b" stroke-width="4"/>
<path d="M-46 8q12 14 30 6 14 10 30 1 14 6 28-7-3 15-13 16-7 6-17 2-9 7-20 1-9 6-18 0-14 3-20-19z" fill="#d9dfe4"/>
<path d="M-30-14q6-8 14-3M-4-22q8-6 14 1" fill="none" stroke="#c3ccd2" stroke-width="4"/>
<path d="M34-24q20-6 27 8 6 15-3 25-8 7-17-1-11-12-7-32z" fill="#4a403c" stroke="#2c2523" stroke-width="4"/><path d="M37-20q-13-4-16 5 8 7 17 1z" fill="#4a403c" stroke="#2c2523" stroke-width="4"/><path d="M32-27q8-12 18-4 9-1 9 9-12 5-27-5z" fill="#fff" stroke="#4d5b3b" stroke-width="3.500"/><circle cx="50" cy="-8" r="3.600" fill="#fff"/></g>`;
// one ear of wheat, pointing up from 0,0
const ear = (() => { let s = ''; for (let i = 0; i < 3; i++) { const y = -4 - i * 15; s += `<path d="M0 ${y}q-19-2-17-21 17 3 17 21zM0 ${y}q19-2 17-21-17 3-17 21z"/>`; } return s + '<path d="M0-44q-10-11 0-26 10 15 0 26z"/>'; })();
const wheat = `<g ${O}>${[[-36, .86], [36, .86], [0, 1]].map(([a, k]) => `<g transform="translate(0 40) rotate(${a}) scale(${k})"><path d="M0 0V-44" stroke="#7a4505" stroke-width="10"/><path d="M0 0V-44" stroke="#ffd95c" stroke-width="4"/><g transform="translate(0 -24)" fill="#fff0a6" stroke="#7a4505" stroke-width="3.600">${ear}</g></g>`).join('')}<path d="M-17 43L-10 20H10L17 43z" fill="#ffd95c" stroke="#7a4505" stroke-width="4"/><path d="M-13 17H13V28H-13z" fill="#c2442c" stroke="#7a4505" stroke-width="4"/></g>`;
const brick = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0l11-11h47l-11 11z" fill="#ffd2b3"/><path d="M47 0l11-11v24L47 25z" fill="#a8431f"/><path d="M0 0h47v25H0z" fill="#f08a5b"/><path d="M8 8h16" stroke="#ffc09b" stroke-width="4"/></g>`;
const bricks = `<g ${O} stroke="#641f0b" stroke-width="4">${brick(-54, 15)}${brick(-2, 15)}${brick(-28, -12)}</g>`;
const peaks = `<g ${O} stroke="#2f3a42" stroke-width="4"><path d="M-62 40L-32-12-6 40z" fill="#b9c4cc"/><path d="M-32-12L-6 40H-28l6-26z" fill="#7b8994"/><path d="M10 40L38-20 64 40z" fill="#b9c4cc"/><path d="M38-20L64 40H40l6-30z" fill="#7b8994"/><path d="M-38 40L2-46 44 40z" fill="#cfd8de"/><path d="M2-46L44 40H12l6-34-12-14z" fill="#8493a0"/><path d="M2-46L-17-5l9-4 9 9 8-9 11 5z" fill="#fff"/><path d="M-32-12l-9 16 9-3 8 5zM38-20l-10 21 10-4 9 4z" fill="#fff"/></g>`;
const cactus = `<g ${O} stroke="#2f4f22" stroke-width="4"><path d="M-11 40V-32a11 11 0 0 1 22 0V6h10v-20a9 9 0 0 1 18 0v24a13 13 0 0 1-13 13H11v17zM-11 14h-15a13 13 0 0 1-13-13v-14a9 9 0 0 1 18 0V-4h10z" fill="#5fa34a"/><path d="M-3-28V34M5-10V20" stroke="#a5d67f" stroke-width="3.500"/></g>`;
const bar = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0l9-17h32l9 17z" fill="#ffd23f"/><path d="M9-17l7-8h32l-7 8z" fill="#fff0a8"/><path d="M50 0l7-9-9-16-7 8z" fill="#c98a12"/></g>`;
const gold = `<g ${O} stroke="#5f3d06" stroke-width="4">${bar(-56, 34)}${bar(-1, 34)}${bar(-28, 6)}</g><path d="M44-44l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#fff"/>`;
const fish = `<g ${O} stroke="#123f57" stroke-width="4"><path d="M30 0L58-24V24z" fill="#f28c38"/><path d="M-10-24Q2-42 20-34L16-18z" fill="#f28c38"/><path d="M-56 2Q-28-36 14-20 30-13 38 0 30 13 14 21-28 36-56 2z" fill="#ffb04d"/><path d="M-22-19q12 20 0 42" fill="none"/><path d="M0-6q7 6 0 13M14-6q7 6 0 13" fill="none" stroke-width="3"/><circle cx="-36" cy="-4" r="5" fill="#123f57" stroke="none"/></g>`;
const castle = `<g ${O} stroke="#4a4136" stroke-width="4"><path d="M-30 40V-4h12v8h10v-8H8v8h10v-8h12v44z" fill="#e9e0d0"/><path d="M-52 40V-22h26v62zM26 40V-22h26v62z" fill="#d3c7b2"/><path d="M-56-22L-39-46-22-22zM22-22L39-46 56-22z" fill="#c2442c"/><path d="M-10 40V24a10 10 0 0 1 20 0v16z" fill="#6b4a2f"/></g>`;
const palm = `<g ${O}><path d="M6 36Q16 4 4-22" stroke="#5b3413" stroke-width="14" fill="none"/><path d="M6 36Q16 4 4-22" stroke="#a86f35" stroke-width="7" fill="none"/><g fill="#4f9d4c" stroke="#1f4d28" stroke-width="4"><path d="M4-22Q-20-40-46-12-18-20 4-22zM4-22Q30-40 54-10 26-20 4-22zM4-22Q-14-54-40-44-20-30 4-22zM4-22Q24-54 48-42 26-30 4-22z"/></g></g><ellipse cx="-22" cy="34" rx="30" ry="10" fill="#4fa3c4" stroke="#1f6480" stroke-width="4"/>`;
const reeds = `<g ${O} fill="none"><path d="M-30 38Q-28 4-40-18M-14 38V-22M4 38Q4 0 14-14M24 38Q26 6 40-10" stroke="#4c5f2a" stroke-width="6"/><g stroke="#5b3413" stroke-width="13"><path d="M-14-24V-40M14-18l4-14M-41-22l-5-14"/></g><path d="M-52 38H52" stroke="#6f9aa0" stroke-width="7"/></g>`;
const ask = (c) => `<text y="26" text-anchor="middle" font-size="88" font-weight="700" fill="${c}" font-family="Gabarito Variable,sans-serif">?</text>`;

export const ART = {
  forest: `<g>${tree(-37, 38, 74)}${tree(37, 38, 74)}${tree(0, 44, 94)}</g>`,
  tree: tree(0, 46, 108), pasture: sheep, fields: wheat, hills: bricks, mountains: peaks, desert: cactus, gold,
  sea: `<g fill="none" stroke="#bfe6f2" stroke-width="6" ${O}><path d="M-44-12q11-11 22 0t22 0 22 0 22 0M-30 14q11-11 22 0t22 0 22 0"/></g>`,
  fog: ask('#7d8f98'), lake: fish, castle, oasis: palm, swamp: reeds,
};
export const FILL = { forest: ['#3b8a4c', '#2d6f3b'], pasture: ['#9ad35f', '#7dba45'], fields: ['#f5c23a', '#dca51f'], hills: ['#d2663c', '#b04e29'], mountains: ['#94a3af', '#75848f'], desert: ['#ecd9a4', '#d3bd80'], gold: ['#8b7350', '#6c5738'], sea: ['#4fa5c7', '#4596b8'], fog: ['#ced8db', '#b0bec2'], lake: ['#6cc3dc', '#48a2bd'], castle: ['#9fbf7a', '#83a45d'], oasis: ['#ecd9a4', '#d3bd80'], swamp: ['#a9b67d', '#8b985f'] };
const tuft = (x, y, c) => `<path d="M${x - 8} ${y}q2-8-3-13M${x} ${y}v-17M${x + 8} ${y}q-2-8 3-13" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const small = (x, y, h) => tree(x, y, h, '#5fa85a', '#317a40', '#1d5230');
export const SCENE = {
  forest: `<path d="M-90 20Q-40-14 4 6T90 0V110H-90z" fill="#317a40"/>${small(-66, 52, 46)}${small(66, 52, 46)}${small(-50, 78, 42)}${small(50, 78, 42)}`,
  pasture: `<path d="M-90 24Q-44 0 0 16T90 8V110H-90z" fill="#84c24c"/>${tuft(-60, 40, '#5e9a30')}${tuft(62, 34, '#5e9a30')}${tuft(-46, 66, '#5e9a30')}${tuft(48, 64, '#5e9a30')}`,
  fields: `<g stroke="#e0a823" stroke-width="7" fill="none"><path d="M-90 14Q0-10 90 14M-90 36Q0 12 90 36M-90 58Q0 34 90 58M-90 80Q0 56 90 80M-90 102Q0 78 90 102"/></g>`,
  hills: `<path d="M-90 26Q-52-8-14 20 24-10 90 22V110H-90z" fill="#bd5730"/><path d="M-90 62Q-40 34 8 60T90 54V110H-90z" fill="#a94a27"/>`,
  mountains: `<path d="M-90 40L-58 10-30 34 0 18 34 36 60 12 90 40V110H-90z" fill="#7f8e9a"/><path d="M-70 70l14-14 16 12M44 72l14-16 16 14" stroke="#5f6e79" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  desert: `<path d="M-90 24Q-40-6 10 20T90 14V110H-90z" fill="#dfc78a"/><path d="M-90 64Q-30 38 20 62T90 58V110H-90z" fill="#d2b673"/>`,
  gold: `<path d="M-90 26Q-50 0-6 20T90 14V110H-90z" fill="#786141"/>`,
  oasis: `<path d="M-90 30Q-40 4 10 26T90 20V110H-90z" fill="#dfc78a"/>`,
  castle: `<path d="M-90 40Q-40 14 10 36T90 30V110H-90z" fill="#8cae66"/>`,
  swamp: `<path d="M-90 40Q-40 20 10 38T90 34V110H-90z" fill="#97a56b"/>`,
};
