import { icons, NAMES } from './icons.mjs';

let used = new Set();
export const resetIcons = () => { used = new Set(); };
export const sprite = () => used.size ? `<svg width="0" height="0" class="sprite" aria-hidden="true">${[...used].map((n) => `<symbol id="i-${n}" viewBox="-68 -68 136 136">${icons[n]}</symbol>`).join('')}</svg>` : '';

export function icon(n, { label = false, cls = '' } = {}) {
  if (!icons[n]) throw new Error('No icon ' + n);
  used.add(n);
  const name = NAMES[n] || n;
  return `<svg class="ic ${cls}" ${label ? `role="img" aria-label="${name}"` : 'aria-hidden="true"'}><use href="#i-${n}"/></svg>`;
}
export const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&amp;|&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// "wood 2, wheat" -> icons with an accessible text version
export function cost(list) {
  const items = list.split(',').map((s) => { const [n, k = '1'] = s.trim().split(' '); return [n, +k]; });
  const text = items.map(([n, k]) => `${k} ${NAMES[n] || n}`).join(', ');
  return `<span class="cost" role="img" aria-label="${text}">${items.map(([n, k]) => icon(n).repeat(k)).join('')}</span>`;
}
export const costs = (rows) => `<ul class="build">${rows.map(([ic, name, c, note]) => `<li>${icon(ic, { cls: 'big' })}<div class="what"><strong>${name}</strong><span>${note}</span></div><div class="pay">${cost(c)}<small>${c.split(',').map((s) => { const [n, k = 1] = s.trim().split(' '); return k + '&nbsp;' + (NAMES[n] || n); }).join(', ')}</small></div></li>`).join('')}</ul>`;

export const steps = (...items) => `<ol class="steps">${items.map((x) => `<li>${x}</li>`).join('')}</ol>`;
export const list = (...items) => `<ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
export const older = (t) => `<p class="older"><strong>In older editions</strong> ${t}</p>`;
export const key = (t) => `<p class="keyrule">${t}</p>`;
// Every drawing is shown at the same scale, so tiles are the same size across a page
const sized = (svg, k = 0.68) => svg.replace(/<svg class="board" viewBox="([^"]+)"/, (m, vb) => `${m} width="${Math.round(vb.split(' ')[2] * k)}"`);
export const fig = (svg, cap, k) => `<figure>${sized(svg, k)}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
const tight = (c) => c.replace(/(\d) (points?|fish|tokens?|gold|moves?)\b/g, '$1&nbsp;$2');
export const table = (head, rows, cls = '') => `<div class="scroll"><table class="${cls}"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => i ? `<td>${tight(c)}</td>` : `<th scope="row">${tight(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export const defs = (rows, cls = '') => `<dl class="defs ${cls}">${rows.map(([t, d, ic]) => `<div>${ic ? icon(ic, { cls: 'big' }) : ''}<dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
export const qa = (rows) => `<div class="qa">${rows.map(([q, a]) => `<details id="${slug(q).slice(0, 60)}"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
