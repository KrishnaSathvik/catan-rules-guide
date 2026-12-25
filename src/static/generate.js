// Board generator. The same seed and settings always give the same board, so a link can hold one.
import { DIRS, key, pips, coastLoop, edgeEnds, pointId } from './board.js';

const rep = (o) => Object.entries(o).flatMap(([k, n]) => Array(n).fill(isNaN(k) ? k : +k));
const rows = (lens, shift = 0) => {
  const mid = (lens.length - 1) / 2, out = [];
  lens.forEach((L, i) => { const r = i - mid; for (let j = 0; j < L; j++) out.push([j - (L - 1) / 2 - r / 2 + shift, r]); });
  return out;
};

export const MAPS = {
  base: {
    spots: rows([3, 4, 5, 4, 3]),
    tiles: rep({ forest: 4, pasture: 4, fields: 4, hills: 3, mountains: 3, desert: 1 }),
    numbers: rep({ 2: 1, 3: 2, 4: 2, 5: 2, 6: 2, 8: 2, 9: 2, 10: 2, 11: 2, 12: 1 }),
    ports: rep({ any: 4, wood: 1, wool: 1, wheat: 1, brick: 1, ore: 1 }),
    portsAt: [1, 4, 8, 11, 14, 18, 21, 24, 28],
    fixedPorts: ['any', 'wheat', 'ore', 'any', 'wool', 'any', 'any', 'brick', 'wood'],
  },
  big: {
    spots: rows([3, 4, 5, 6, 5, 4, 3]),
    tiles: rep({ forest: 6, pasture: 6, fields: 6, hills: 5, mountains: 5, desert: 2 }),
    numbers: rep({ 2: 2, 3: 3, 4: 3, 5: 3, 6: 3, 8: 3, 9: 3, 10: 3, 11: 3, 12: 2 }),
    ports: rep({ any: 5, wood: 1, wool: 2, wheat: 1, brick: 1, ore: 1 }),
  },
  islands: {
    spots: rows([5, 6, 7, 6, 7, 6, 5], 0.5),
    land: 23,
    tiles: rep({ forest: 5, pasture: 5, fields: 5, hills: 4, mountains: 4 }),
    numbers: rep({ 2: 1, 3: 3, 4: 3, 5: 3, 6: 2, 8: 2, 9: 3, 10: 3, 11: 2, 12: 1 }),
    ports: rep({ any: 5, wood: 1, wool: 1, wheat: 1, brick: 1, ore: 1 }),
  },
};

export function random(seed) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const shuffle = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const near = (hexes) => { const m = new Map(hexes.map((h, i) => [key(h.q, h.r), i])); return hexes.map((h) => DIRS.map(([a, b]) => m.get(key(h.q + a, h.r + b))).filter((x) => x != null)); };

// Swap values until no neighbouring pair breaks a rule. Returns the number of pairs still breaking one.
function settle(vals, nb, bad, rnd, spare = () => true) {
  const count = (i) => nb[i].reduce((s, j) => s + (bad(vals[i], vals[j]) ? 1 : 0), 0);
  const total = () => vals.reduce((s, _, i) => s + count(i), 0) / 2;
  let t = total();
  for (let k = 0; k < 4000 && t > 0; k++) {
    const hurt = vals.map((_, i) => i).filter((i) => count(i) > 0);
    const i = hurt[Math.floor(rnd() * hurt.length)], j = Math.floor(rnd() * vals.length);
    if (vals[i] === vals[j] || !spare(i) || !spare(j)) continue;
    [vals[i], vals[j]] = [vals[j], vals[i]];
    const n = total();
    if (n <= t || rnd() < 0.02) t = n; else [vals[i], vals[j]] = [vals[j], vals[i]];
  }
  return t;
}

function fairness(hexes, nb) {
  let cost = 0;
  // three matching tiles touching
  hexes.forEach((h, i) => { const same = nb[i].filter((j) => hexes[j].t === h.t).length; if (same > 1) cost += 12 * (same - 1); else cost += same * 0.7; });
  // strong numbers shared out between the resources
  const sum = {}, num = {};
  hexes.forEach((h) => { if (h.n) { sum[h.t] = (sum[h.t] || 0) + pips(h.n); num[h.t] = (num[h.t] || 0) + 1; } });
  const all = Object.values(sum).reduce((a, b) => a + b, 0) / Object.values(num).reduce((a, b) => a + b, 0);
  for (const t in sum) cost += 5 * Math.abs(sum[t] / num[t] - all) ** 1.5;
  // no single corner far better than the rest
  hexes.forEach((h, i) => { for (const j of nb[i]) for (const k of nb[i]) if (j < k && i < j && nb[j].includes(k)) { const p = pips(h.n) + pips(hexes[j].n) + pips(hexes[k].n); if (p > 12) cost += (p - 12) * 3; } });
  return cost;
}

function islands(M, rnd) {
  const all = M.spots.map(([q, r]) => ({ q, r }));
  const nb = near(all);
  const groups = (land) => { const seen = new Set(), g = []; all.forEach((_, i) => { if (!land[i] || seen.has(i)) return; let n = 0; const st = [i]; seen.add(i); while (st.length) { const x = st.pop(); n++; nb[x].forEach((y) => { if (land[y] && !seen.has(y)) { seen.add(y); st.push(y); } }); } g.push(n); }); return g.sort((a, b) => b - a); };
  const want = [[12, 4, 4, 3], [10, 6, 4, 3], [11, 5, 4, 2, 1], [9, 6, 5, 3], [13, 4, 3, 3]][Math.floor(rnd() * 5)];
  // compact islands hold more neighbouring pairs
  const enough = 0.88 * want.reduce((s, n) => s + 3 * n - Math.ceil(Math.sqrt(12 * n - 3)), 0);
  const pairs = (land) => nb.reduce((s, l, i) => s + (land[i] ? l.filter((j) => land[j]).length : 0), 0) / 2;
  const cost = (land) => { const g = groups(land); let c = Math.max(0, enough - pairs(land)) * 0.5 + Math.abs(g.length - want.length) * 4; for (let i = 0; i < Math.max(g.length, want.length); i++) c += Math.abs((g[i] || 0) - (want[i] || 0)); return c; };
  let best = null, bc = 1e9;
  for (let t = 0; t < 6 && bc > 0; t++) {
    const land = shuffle(all.map((_, i) => i < M.land), rnd);
    let c = cost(land);
    for (let k = 0; k < 1600 && c > 0; k++) {
      const a = Math.floor(rnd() * land.length), b = Math.floor(rnd() * land.length);
      if (land[a] === land[b]) continue;
      [land[a], land[b]] = [land[b], land[a]];
      const n = cost(land);
      if (n <= c || rnd() < 0.03) c = n; else [land[a], land[b]] = [land[b], land[a]];
    }
    if (c < bc) { bc = c; best = land.slice(); }
  }
  return all.map((h, i) => ({ ...h, land: best[i] }));
}

export function generate({ map = 'base', seed = 'a', red = true, same = true, low = false, apart = false, ports = true } = {}) {
  const M = MAPS[map];
  const rnd = random(map + seed + [red, same, low, apart].map(Number).join(''));
  const spots = map === 'islands' ? islands(M, rnd) : M.spots.map(([q, r]) => ({ q, r, land: true }));
  const ground = spots.filter((s) => s.land);
  const nb = near(ground);
  let best = null, bc = 1e9, bl = 1e9;
  for (let k = 0; k < 60; k++) {
    const tiles = shuffle(M.tiles, rnd);
    let left = apart ? settle(tiles, nb, (a, b) => a === b, rnd) : 0;
    const with_ = tiles.map((t, i) => (t === 'desert' ? -1 : i)).filter((i) => i >= 0);
    const pos = new Map(with_.map((i, n) => [i, n]));
    const nn = with_.map((i) => nb[i].filter((j) => pos.has(j)).map((j) => pos.get(j)));
    const nums = shuffle(M.numbers, rnd);
    const R = (n) => n === 6 || n === 8, L = (n) => n === 2 || n === 12;
    left += settle(nums, nn, (a, b) => (red && R(a) && R(b)) || (same && a === b) || (low && L(a) && L(b)), rnd);
    const hexes = ground.map((h, i) => ({ q: h.q, r: h.r, t: tiles[i], ...(pos.has(i) ? { n: nums[pos.get(i)] } : {}) }));
    const c = fairness(hexes, nb);
    if (left < bl || (left === bl && c < bc)) { bl = left; bc = c; best = hexes; }
  }
  const prnd = random('ports' + map + seed);
  let marks;
  if (map === 'islands') marks = islandPorts(best, spots, shuffle(M.ports, prnd), prnd);
  else {
    const loop = coastLoop(best)[0];
    // start from the west edge of the top-left tile
    const s = loop.findIndex((e) => e[0] === best[0].q && e[1] === best[0].r && e[2] === 4);
    const ring = loop.slice(s).concat(loop.slice(0, s));
    const at = M.portsAt || M.ports.map((_, i) => (1 + Math.round((i * ring.length) / M.ports.length)) % ring.length);
    const kinds = ports || !M.fixedPorts ? shuffle(M.ports, prnd) : M.fixedPorts;
    marks = at.map((i, n) => ({ at: ring[i], type: kinds[n] }));
  }
  const sea = spots.filter((s) => !s.land).map(({ q, r }) => ({ q, r, t: 'sea' }));
  const robber = best.find((h) => h.t === 'desert') || best.find((h) => h.n === 12);
  return { map, hexes: best, sea, ports: marks, robber: [robber.q, robber.r], left: bl };
}

function islandPorts(land, spots, kinds, rnd) {
  const isLand = new Set(land.map((h) => key(h.q, h.r))), inside = new Set(spots.map((h) => key(h.q, h.r)));
  let best = [];
  for (let k = 0; k < 40 && best.length < kinds.length; k++) {
    const edges = shuffle(land.flatMap((h) => DIRS.map(([a, b], e) => ({ at: [h.q, h.r, e], over: key(h.q + a, h.r + b) })).filter((x) => !isLand.has(x.over))), rnd);
    const pts = new Set(), over = new Set(), out = [];
    for (const e of edges) {
      const ends = edgeEnds(...e.at).map(pointId);
      if (ends.some((p) => pts.has(p)) || over.has(e.over)) continue;
      ends.forEach((p) => pts.add(p)); over.add(e.over);
      out.push({ at: e.at, type: kinds[out.length], frame: !inside.has(e.over) });
      if (out.length === kinds.length) break;
    }
    if (out.length > best.length) best = out;
  }
  return best;
}
