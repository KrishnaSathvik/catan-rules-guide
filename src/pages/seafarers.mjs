import { gamePage } from '../lib/layout.mjs';
import { steps, list, older, key, fig, table, qa, costs } from '../lib/html.mjs';
import { figs, hero } from '../lib/figures.mjs';

const scen = (n, name, goal, ...ps) => `<article class="scen" id="${name.toLowerCase().replace(/[^a-z]+/g, '-')}"><h3>${n ? n + '. ' : ''}${name}</h3><p class="goal">${goal}</p>${ps.map((p) => `<p>${p}</p>`).join('')}</article>`;
export default gamePage({
  path: '/seafarers', file: 'seafarers', og: 'seafarers', modified: '2026-12-25', gameName: 'Catan: Seafarers',
  title: 'Catan Seafarers Rules: Ships, Pirate, Gold &amp; All Scenarios',
  desc: 'Catan Seafarers rules made simple. How to build and move ships, use the pirate and gold fields, and win all eight scenarios, with the points each one needs.',
  h1: 'Catan Seafarers rules',
  lede: 'Build ships, cross the sea and settle new islands.',
  facts: [['Players', '3–4'], ['You need', 'The base game'], ['To win', '10 to 14 points, by scenario']],
  hero: hero.seafarers,
  sections: [
    ['What changes', () => `<p>Everything in the <a href="/base">base game</a> still applies. Seafarers adds:</p>
${list('<strong>Ships</strong>, which work like roads on water.', '<strong>The pirate</strong>, a robber for the sea.', '<strong>Gold fields</strong>, which give any resource you like.', '<strong>Scenarios</strong>, each with its own map and points to win.')}
<p>When you place a starting settlement on the coast, you can put a ship next to it instead of a road.</p>`],
    ['Ships', () => `${costs([['ship', 'Ship', 'wood, wool', '0 points. You have 15.']])}
<h3>Building</h3>
${list('A ship goes on an empty edge of a sea tile, including the coast. An edge holds a road or a ship, never both.', 'It must connect to one of your own ships, settlements or cities. A ship can’t join straight onto a road.', 'You can’t build past another player’s settlement or city.', 'You can’t build on the edges of the pirate’s tile.')}
${fig(figs.ships(), 'Roads and ships join only at your own settlement or city.')}
<h3>Moving</h3>
<p>Once per turn, you can pick up one ship and place it somewhere else you could build it.</p>
${list('One end of the ship must be open, with no ship or building of yours touching it.', 'You can’t move a ship you built this turn.', 'You can’t move a ship to or from the pirate’s tile.', 'You can’t move a ship that is part of a line joining two of your buildings.')}`],
    ['Longest Route', () => `<p>Roads and ships both count towards the 2-point Longest Route tile. They only count as one line where they meet at your own settlement or city.</p>`],
    ['The pirate', () => `<p>When you roll a 7 or play a Knight card, choose one to move: the robber or the pirate.</p>
<p>Move the pirate to another sea tile, or to the frame. Then steal one random resource card from a player with a ship on that tile.</p>
${fig(figs.pirate(), 'Nobody can build or move ships on the edges of the pirate’s tile.')}
<p>Each scenario map shows where the pirate and the robber start.</p>`],
    ['Gold fields', () => `<p>When a gold field’s number is rolled, each settlement on it takes 1 resource of any kind. Each city takes 2, and they can be different.</p>`],
    ['New islands', () => `${key('In several scenarios, your own first settlement on each new island earns extra points. It doesn’t matter if someone else got there first.')}
<p>Put the point tokens under the settlement. The scenario tells you how many.</p>`],
    ['Fog', () => `<p>Some maps have empty spaces to explore. Place a ship or road that reaches the corner of an empty space, then take the top tile from the stack and lay it there.</p>
${fig(figs.fog(), 'This ship touches an empty space, so a new tile goes there.')}
${list('<strong>Land:</strong> add a number disc and take 1 resource of that kind.', '<strong>Sea:</strong> you get nothing this time.')}`],
    ['Scenarios', () => `<p>Start with the first one. The first four are simple, and the next four add rules of their own.</p>
${table(['Scenario', 'New island bonus', 'To win'], [['1. Heading for New Shores', '2 points', '14 points'], ['2. The Four Islands', '2 points', '13 points'], ['3. The Fog Islands', 'None', '12 points'], ['4. Through the Desert', '2 points', '14 points'], ['5. The Forgotten Tribe', 'None', '13 points'], ['6. Cloth for Catan', 'None', '14 points'], ['7. The Pirate Islands', 'None', '10 points and your fortress'], ['8. The Wonders of Catan', '1 point', 'Your wonder'], ['New World', '1 point', '12 points']])}
${scen(1, 'Heading for New Shores', '14 points', 'Everyone starts on the main island. Sail to the small islands for 2 points each.')}
${scen(2, 'The Four Islands', '13 points', 'Start on one or two islands. Those are your home islands, and every other island is worth 2 extra points to you.')}
${scen(3, 'The Fog Islands', '12 points', 'The middle of the map is empty. Explore it tile by tile as your ships and roads arrive.')}
${scen(4, 'Through the Desert', '14 points', 'A desert cuts off a strip of land. Settle that strip, or any small island, for 2 points each time.')}
${scen(5, 'The Forgotten Tribe', '13 points', 'You can only settle on tiles with a number, so the small islands are off limits. Reach their edges with ships to collect point tokens, development cards and ports.', 'A port you collect goes next to one of your coastal settlements, with at least one edge between ports. You can use it right away.')}
${scen(6, 'Cloth for Catan', '14 points', 'Everyone places three starting settlements, and there is no Longest Route tile. You can’t settle the small islands, which hold eight villages.', 'Connect a ship line to a village to take 1 cloth. After that, you get 1 more each time its number is rolled. Every 2 cloth are worth 1 point.', 'The game also ends after a turn that leaves 5 or more villages with no cloth. The player with the most points wins, and cloth breaks a tie.')}
${scen(7, 'The Pirate Islands', '10 points and your fortress', 'Each player has a settlement to win back from the pirates. Build one line of ships to it, the shortest way, through your marked landing spot.', 'There is no robber. After each dice roll, the pirate fleet sails on by the lower die. If it stops next to your building, compare that die with your warships. If the pirates are stronger, you lose 1 random card, plus 1 for each city. If you are stronger, take 1 resource.', 'Play a Knight card to turn a ship into a warship.', 'Once your line reaches the fortress, attack it at the end of your turn by rolling a die for the pirates. More warships than the roll removes one of its three tokens. Fewer costs you 2 ships, and a tie costs you 1. Remove all three tokens to take the fortress.')}
${scen(8, 'The Wonders of Catan', 'Finish your wonder', 'Meet the condition on a wonder tile to claim it. Only one player can build each wonder, and you can only build one.', 'Every wonder has four levels, and each level costs the 5 resources shown on its tile. Finish all four to win. You also win with 10 points if your wonder is further along than anyone else’s.', 'There is no pirate. Your first settlement on each small island is worth 1 extra point.')}
${scen(0, 'New World', '12 points', 'Shuffle all the land and sea tiles and lay them face up. The <a href="/randomizer?map=islands">randomizer</a> can do this for you. Your first settlement on each new island is worth 1 extra point.')}`],
    ['Common questions', () => qa([
      ['Can I build a ship from the end of my road?', 'No. You need a settlement or city on that corner first.'],
      ['Can I build ships and roads from the same settlement?', 'Yes. A settlement or city on the coast can start both.'],
      ['Does the pirate block a port or a settlement?', 'No. It only stops ships from being built on or moved along its tile.'],
      ['Can I play a Knight to move the pirate?', 'Yes. You choose the robber or the pirate each time.'],
      ['Does Road Building work for ships?', 'Yes. Build 2 roads, 2 ships, or one of each for free.'],
      ['Do I get the island bonus if someone is already there?', 'Yes. Every player can earn it once on each new island, in the scenarios that have it.'],
      ['Can 5 or 6 people play?', 'Yes, with the Seafarers 5–6 player expansion and the base game one. See <a href="/5-6-players">rules for 5–6 players</a>.'],
    ])],
  ],
  next: ['Keep going', ['/randomizer?map=islands', 'Make an island map'], ['/cities-and-knights', 'Cities &amp; Knights rules'], ['/cheat-sheet', 'Cheat sheet']],
});
