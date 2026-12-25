import { ui } from '../lib/icons.mjs';
import { homeBoard, badge } from '../lib/figures.mjs';
import { SITE } from '../lib/layout.mjs';

const G = [
  ['/base', 'base', 'Base game', 'Setup, trading, building, the robber and how to win. Start here.'],
  ['/seafarers', 'seafarers', 'Seafarers', 'Ships, islands, gold and the pirate, with all eight scenarios.'],
  ['/cities-and-knights', 'ck', 'Cities &amp; Knights', 'Knights, city improvements, progress cards and barbarian attacks.'],
  ['/traders-and-barbarians', 'tb', 'Traders &amp; Barbarians', 'Five scenarios and four extras, including rules for two players.'],
  ['/explorers-and-pirates', 'ep', 'Explorers &amp; Pirates', 'Sail out, find new land and complete three missions.'],
  ['/5-6-players', 'six', '5–6 players', 'The bigger board and how turns change with more people.'],
];
export default {
  path: '/', file: 'index', cls: 'home', og: 'home',
  title: 'Catan Rules Guide: Base Game, Expansions &amp; Board Randomizer',
  desc: 'Clear Catan rules for the base game, Seafarers, Cities &amp; Knights, Traders &amp; Barbarians and Explorers &amp; Pirates, plus a free random board generator.',
  schema: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Catan Rules Guide', url: SITE + '/' }],
  body: () => `<main id="main">
<div class="sea"><div class="wrap"><div><h1>Catan rules, made clear</h1><p>Learn a game in a few minutes, or settle a question while you play.</p><button class="field" type="button" data-search>${ui('search')}<span>Search the rules</span></button></div>${homeBoard()}</div></div>
<div class="wrap pick" id="games"><h2>Pick your game</h2><ul class="games">${G.map(([h, b, t, d]) => `<li><a class="big-link" href="${h}">${badge[b]()}<span><strong>${t}</strong><span>${d}</span></span></a></li>`).join('')}<li><a class="big-link" href="/randomizer">${badge.random()}<span><strong>Board randomizer</strong><span>A fresh, fair board for your next game, ready to share.</span></span></a></li><li><a class="big-link" href="/cheat-sheet">${badge.sheet()}<span><strong>Cheat sheet</strong><span>Costs, turn steps, points and dice odds on one page to print.</span></span></a></li></ul></div>
</main>`,
};
