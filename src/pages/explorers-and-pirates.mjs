import { gamePage } from '../lib/layout.mjs';
import { steps, list, older, key, fig, table, defs, qa, costs, cost, icon } from '../lib/html.mjs';
import { figs, hero } from '../lib/figures.mjs';

export default gamePage({
  path: '/explorers-and-pirates', file: 'explorers-and-pirates', og: 'explorers-and-pirates', modified: '2026-12-25', gameName: 'Catan: Explorers & Pirates',
  title: 'Catan Explorers &amp; Pirates Rules: Ships, Missions &amp; Exploring',
  desc: 'Catan Explorers &amp; Pirates rules made simple. Building costs, moving ships, exploring new land, and the pirate lair, fish and spice missions.',
  h1: 'Catan Explorers &amp; Pirates rules',
  lede: 'Load your ships, find new land and bring back what the island needs.',
  facts: [['Players', '2–4'], ['You need', 'The base game'], ['To win', '17 points in the full game']],
  hero: hero.ep,
  sections: [
    ['What changes', () => `<p>You share a small starting island, and most of the map is face down. The <a href="/base">base game</a> rules apply, except:</p>
${list('There are no cities, development cards, Longest Route, Largest Army or robber.', '<strong>Harbor settlements</strong> take the place of cities, and that’s where ships are built.', 'Ships <strong>move</strong> every turn and carry people and goods.', 'If a roll gives you nothing, you take 1 gold from the supply. Not on a 7.')}`],
    ['Which game to play', () => `<p>The box teaches the rules in four short games. Each one adds to the last.</p>
${table(['Game', 'What it adds', 'To win'], [['1. Land Ho!', 'Ships, settlers and exploring', '8 points'], ['2. Pirate Lairs', 'Crews, pirates and gold fields', '12 points'], ['3. Fish for Catan', 'Catching and delivering fish', '15 points'], ['4. Spices for Catan', 'Trading for spices', '15 points'], ['Full game', 'All three missions together', '17 points']])}`],
    ['Setup', () => `${steps('Build the map from the rulebook. The unexplored tiles stay face down.', 'In turn order, place a harbor settlement on a marked spot. Then, in reverse order, place a settlement on the starting island.', 'In turn order, add a road next to your settlement, and a ship carrying a settler next to your harbor settlement.', 'Take 2 gold, and 1 resource for each tile touching your settlement.')}`],
    ['Costs', () => costs([
      ['road', 'Road', 'brick, wood', '0 points.'],
      ['settlement', 'Settlement', 'brick, wood, wool, wheat', '1 point.'],
      ['settler', 'Settler', 'brick, wood, wool, wheat', 'Goes on a ship or in a harbor settlement. Becomes a settlement on new land.'],
      ['harbor', 'Harbor settlement', 'wheat 2, ore 2', '2 points. Replaces a settlement on the coast. Still collects 1 card per tile.'],
      ['ship', 'Ship', 'wood, wool', 'Starts next to one of your harbor settlements. You have 3.'],
      ['crew', 'Crew', 'wool, ore', 'Works on missions. Starts on a ship or in a harbor settlement.']])],
    ['Your turn', () => `${steps('<strong>Roll</strong> and collect resources.', '<strong>Trade and build</strong> in any order.', '<strong>Move your ships.</strong> Once you start, you can’t go back to trading or building.')}
<h3>Trading with the supply</h3>
${list('Give 3 of the same resource for 1 resource or 1 gold.', 'Twice per turn, pay 2 gold for any 1 resource.')}
<h3>Rolling a 7</h3>
<p>Discard as in the base game. Then put your own pirate ship on a different sea tile, and send back any pirate ship that was already out. It can’t go next to the starting island. Steal 1 resource from a player with a ship there, or 1 gold if they have no resources.</p>`],
    ['Ships', () => `<p>Each ship can move along 4 edges. Pay 1 wool to give a ship 2 more. Finish moving one ship before you start the next.</p>
${fig(figs.hold(), 'Ships and harbor settlements hold the same amount.')}
${list('A settler or a fish haul is large. A crew or a spice sack is small.', 'You can load and unload during a ship’s move, next to a harbor settlement or where a mission allows it.', 'No more than 2 ships can share an edge.')}
<h3>Exploring</h3>
<p>When your ship reaches the corner of a face-down tile, turn it over. The ship stops there for this turn.</p>
${fig(figs.explore(), 'This ship reached an unexplored tile, so it turns the tile over and stops.')}
${list('<strong>Land that makes a resource:</strong> add a number disc and take 1 of that resource.', '<strong>Anything else:</strong> take 2 gold.')}
<h3>Settling new land</h3>
<p>Move a ship with a settler next to a free corner of the coast. Swap the ship and settler for a settlement, and take both pieces back. The distance rule still applies.</p>`],
    ['Pirate ships', () => `<p>Only one pirate ship is out at a time. If it belongs to someone else, pay 1 gold to the supply for each ship you move onto, off or along the edges of its tile.</p>
<p>You can try to chase it away first. Roll a die for each of your ships that is next to it and hasn’t moved yet. On a 6, it leaves. Then put your own pirate ship out and steal, as on a 7.</p>`],
    ['Missions', () => `<p>Each mission has its own track. When you make progress, move up one space, and score the points shown there. The player furthest along each track has 1 extra point. If two players are level, whoever got there first keeps it.</p>
<p>You can’t build on a gold field until its lair is captured, or on a spice farm until your crew is there.</p>
<h3>Pirate lairs</h3>
${steps('A gold field starts with a pirate lair on it. Land crews next to it.', 'The third crew captures it. Once that player has finished moving, everyone with a crew there takes 2 gold and moves up one space.', 'Each of those players rolls a die and adds their number of crews. The highest is the hero, and more crews breaks a tie. The hero moves up one more space and takes one crew back.', 'Turn the lair token over for its number. From now on, that gold field pays 2 gold per building.')}
<h3>Fish for Catan</h3>
${steps('Once in each movement phase, roll a die. If a shoal with that number has been found, and has no fish or pirate ship on it, put a fish haul there.', 'Sail a ship with an empty hold there and load the fish.', 'Deliver it to the Council of Catan’s island and move up one space.')}
<h3>Spices for Catan</h3>
${steps('When a spice farm is found, it gets one spice sack for each player.', 'Leave one of your crews there and load a sack. The crew stays for good, and you can do this once at each farm.', 'Deliver the sack to the Council of Catan and move up one space.')}
<p>Each farm where you have a crew also helps you:</p>
${defs([['Swift Voyage', 'All your ships can move 1 edge further.'], ['Pirate Bonus', 'It’s easier to chase pirates away.'], ['Fast Gold', 'Once per turn, swap 1 resource for 1 gold.']])}`],
    ['Common questions', () => qa([
      ['Can I build a ship away from my harbor settlement?', 'No. New ships always start next to one of your harbor settlements. That’s why it helps to upgrade on new islands.'],
      ['What if all three of my ships are in use?', 'You can remove one and pay to build it again next to a harbor settlement. Anything it was carrying is lost.'],
      ['Does a harbor settlement collect 2 cards like a city?', 'No. It collects 1 card per tile, like a settlement, but it is worth 2 points.'],
      ['How many harbor settlements can I have?', 'Four.'],
      ['Can two people play?', 'Yes. During setup, the two players also place harbor settlements and settlements for a color nobody is using.'],
      ['Can I build on the edge of an unexplored tile?', 'No. Explore the tile first.'],
    ])],
  ],
  next: ['Keep going', ['/seafarers', 'Seafarers rules'], ['/base', 'Base game rules'], ['/cheat-sheet', 'Cheat sheet']],
});
