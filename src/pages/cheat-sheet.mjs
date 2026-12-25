import { articleSchema } from '../lib/layout.mjs';
import { steps, costs, table } from '../lib/html.mjs';
import { ui } from '../lib/icons.mjs';

const odds = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
const block = (title, html, cls = '') => `<section class="${cls}"><h2>${title}</h2>${html}</section>`;
const extra = (href, title, goal, html) => `<section><h3><a href="${href}">${title}</a></h3><p class="goal">${goal}</p>${html}</section>`;

const p = {
  path: '/cheat-sheet', file: 'cheat-sheet', og: 'cheat-sheet', modified: '2026-12-25', gameName: 'Catan',
  title: 'Printable Catan Cheat Sheet: Building Costs, Points &amp; Odds',
  desc: 'One page to keep by the board. Catan building costs, turn steps, what to do on a 7, points and dice odds, plus the extra costs in every expansion.',
  h1: 'Catan cheat sheet',
  search: ['Cheat sheet', 'Cheat sheet to print', '/cheat-sheet', 'Building costs, turn steps, what to do on a 7, points and dice odds on one page, with the extra costs for every expansion.'],
};
const body = () => `<main id="main" class="wrap sheet">
<div class="head"><div><h1>${p.h1}</h1><p>Keep it open while you play, or print it.</p></div><button class="btn" type="button" data-print>${ui('print')}Print</button></div>
<div class="blocks">
${block('Building costs', costs([
    ['road', 'Road', 'brick, wood', '0 points'],
    ['settlement', 'Settlement', 'brick, wood, wool, wheat', '1 point'],
    ['city', 'City', 'wheat 2, ore 3', '2 points. Replaces a settlement.'],
    ['card', 'Development card', 'wool, wheat, ore', 'Use it from your next turn.'],
  ]))}
${block('Your turn', `${steps('Roll. Everyone takes 1 card for each settlement and 2 for each city on tiles with that number.', 'Trade and build in any order. With the supply, trade 4 of one kind for any 1. At a port, trade 3 or 2.', 'Pass the dice to your left.')}<p>Play one development card at any point in your turn, even before you roll.</p>`)}
${block('If you roll a 7', `${steps('Anyone with more than 7 resource cards discards half, rounded down.', 'Move the robber to a different tile.', 'Steal 1 random resource card from a player with a building there.')}<p>A Knight card does steps 2 and 3.</p>`)}
${block('Points', `${table(['What you have', 'Points'], [['Settlement', '1'], ['City', '2'], ['Longest Route, 5 roads or more', '2'], ['Largest Army, 3 Knight cards or more', '2'], ['Victory Point card', '1']], 'num')}<p>Have 10 on your own turn to win.</p>`)}
${block('Dice odds', `<ul class="odds">${odds.map((n, i) => `<li class="${i === 5 ? 'robber' : n === 5 ? 'hot' : ''}"><i style="height:${n * 13}px"></i>${i + 2}<small>${n}</small></li>`).join('')}</ul><p>How often each number comes up in 36 rolls, on average.</p>`, 'wide')}
</div>
<h2 class="more">Extra costs in the expansions</h2>
<div class="blocks">
${extra('/seafarers', 'Seafarers', 'Points to win depend on the scenario', costs([['ship', 'Ship', 'wood, wool', '0 points']]) + '<p>On a 7, move the robber or the pirate.</p>')}
${extra('/traders-and-barbarians', 'Traders &amp; Barbarians', '10 to 13 points to win', costs([['bridge', 'Bridge', 'brick 2, wood', 'In Rivers of Catan']]) + '<p>Fish: 2 sends the robber away, 3 steals a card, 4 buys any resource, 5 a road, 7 a development card.</p>')}
${extra('/cities-and-knights', 'Cities &amp; Knights', '13 points to win', costs([['knight', 'Recruit a knight', 'wool, ore', 'Starts inactive'], ['knight2', 'Promote a knight', 'wool, ore', 'One level higher'], ['knight', 'Activate a knight', 'wheat', 'Acts from your next turn'], ['wall', 'City wall', 'brick 2', 'Hold 2 more cards on a 7']]) + '<p>City improvements cost 1 commodity for level one, up to 5 for level five. Science takes paper, trade takes cloth, politics takes coins.</p>')}
${extra('/explorers-and-pirates', 'Explorers &amp; Pirates', '17 points to win the full game', costs([['harbor', 'Harbor settlement', 'wheat 2, ore 2', '2 points. Replaces a settlement.'], ['settler', 'Settler', 'brick, wood, wool, wheat', 'Becomes a settlement'], ['ship', 'Ship', 'wood, wool', 'Moves 4 edges, or 6 for 1 wool'], ['crew', 'Crew', 'wool, ore', 'Works on missions']]) + '<p>Twice per turn, pay 2 gold for any 1 resource.</p>')}
</div>
<p class="credit">catanrulesguide.com. An unofficial guide made by a fan.</p>
</main>`;
export default { ...p, body, schema: articleSchema(p) };
