import { gamePage } from '../lib/layout.mjs';
import { steps, list, older, key, fig, table, defs, qa, costs, cost, icon } from '../lib/html.mjs';
import { figs, hero } from '../lib/figures.mjs';

const goal = (t) => `<p class="goal"><strong>${t}</strong></p>`;
export default gamePage({
  path: '/traders-and-barbarians', file: 'traders-and-barbarians', og: 'traders-and-barbarians', modified: '2026-12-25', gameName: 'Catan: Traders & Barbarians',
  title: 'Catan Traders &amp; Barbarians Rules: All 5 Scenarios &amp; 2-Player',
  desc: 'Catan Traders &amp; Barbarians rules made simple: Fishing, Rivers, Merchant Trains (Caravans), Barbarian Attack, the main scenario and Catan for Two.',
  h1: 'Catan Traders &amp; Barbarians rules',
  lede: 'Five scenarios to play on their own, and four small extras you can add to almost any game.',
  facts: [['Players', '2–4'], ['You need', 'The base game'], ['To win', '10 to 13 points, by scenario']],
  hero: hero.tb,
  sections: [
    ['Pick a scenario', () => `<p>Each one starts from the <a href="/base">base game</a> and changes a few things. They get longer as you go down the list.</p>
${table(['Scenario', 'What it adds', 'To win'], [['Fishing on Catan', 'Fish you can spend', '10 points'], ['Rivers of Catan', 'Bridges and gold', '10 points'], ['Merchant Trains', 'Wagons and voting', '12 points'], ['Barbarian Attack', 'Knights defending the coast', '12 points'], ['Traders &amp; Barbarians', 'Delivering goods by wagon', '13 points']])}
${older('Fishing is called The Fishermen of Catan, and Merchant Trains is called The Caravans.')}`],
    ['Fishing on Catan', () => `${goal('10 points, or 11 with the old boot')}
<h3>Setup</h3>
${list('The lake replaces the desert. Put it in the inner part of the island.', 'Put the six fishing grounds on the coast, between the ports.', 'Mix the fish tokens and the old boot face down. The robber starts off the board.', 'If your second settlement is on the lake or a fishing ground, start with one fish token.')}
<h3>Catching fish</h3>
<p>When the number of a fishing ground or the lake is rolled, each settlement there draws 1 fish token and each city draws 2. A token shows 1, 2 or 3 fish. You can hold 7 tokens.</p>
${fig(figs.lake(), 'The lake makes fish on a 2, 3, 11 or 12. The robber can block it.')}
<h3>Spending fish</h3>
${table(['Pay', 'To do this'], [['2 fish', 'Send the robber off the board'], ['3 fish', 'Steal a random resource card from a player'], ['4 fish', 'Take any resource from the supply'], ['5 fish', 'Build a road for free'], ['7 fish', 'Take a development card for free']])}
<p>You don’t get change if your tokens add up to more than the price.</p>
<h3>The old boot</h3>
<p>Whoever draws the boot shows it right away. While you have it, you need 1 more point to win. On your turn, you can hand it to any player with as many points as you, or more.</p>`],
    ['Rivers of Catan', () => `${goal('10 points')}
<h3>Setup</h3>
${list('Lay the two river pieces, then fill in the rest of the island. Leave out 2 hills, 2 pastures, 2 mountains and the desert.', 'Put the 2 and the 12 on the same tile. The swamps have no number, and the robber starts on one of them.', 'Everyone takes 3 bridges and a Poor Catanian tile.')}
<h3>Bridges</h3>
${costs([['bridge', 'Bridge', 'brick 2, wood', 'Crosses a river. Counts as a road for Longest Route.']])}
${fig(figs.river(), 'Where the river crosses an edge, you need a bridge instead of a road.')}
<h3>Gold</h3>
${table(['You build', 'You earn'], [['A bridge', '3 gold'], ['A road on a river tile', '1 gold'], ['A settlement on a river tile', '1 gold']])}
${list('Twice per turn, pay 2 gold for any 1 resource.', 'You can trade gold with other players, and trade resources to the supply for gold at your usual rates.', 'Gold can’t be stolen, and it doesn’t count towards your hand.')}
${key('The player with the most gold has 1 extra point. A tie means nobody does. Whoever has the least gold loses 2 points, and so does anyone tied with them.')}`, 'rivers-of-catan'],
    ['Merchant Trains of Catan', () => `${goal('12 points')}
<p>The watering hole goes in the center of the island instead of the desert. The robber starts off the board.</p>
<h3>Placing wagons</h3>
<p>If you build a settlement or city on your turn, one wagon joins the board at the end of it. Everyone votes on where.</p>
${steps('Starting with you, each player can lay down any number of wool and wheat cards. Each card is one vote.', 'Players talk it over and put their votes on a spot. You can’t split your votes.', 'The spot with the most votes gets the wagon. If spots tie, the player with the most votes decides. If that ties too, you decide.', 'All the cards that were laid down go to the supply.')}
<p>Three trains start at the watering hole. Each new wagon follows the last one, nose to tail, and a train never branches.</p>
<h3>What wagons are worth</h3>
${fig(figs.train(), 'A settlement or city between two wagons is worth 1 extra point.')}
<p>A wagon on the same edge as your road counts as one more road for Longest Route.</p>`, 'merchant-trains'],
    ['Barbarian Attack', () => `${goal('12 points')}
<h3>Setup</h3>
${list('The castle and the desert go in fixed places. There is no robber and no Largest Army.', 'Put 1 barbarian on the coast tile numbered 2 and 1 on the tile numbered 12.', 'Your second building is a city. Take your 6 knights.')}
<h3>Barbarians land</h3>
<p>Each time you build a settlement or city, stop and roll the dice three times, until you have three different numbers that aren’t 7. Put 1 barbarian on the coast tile with each number.</p>
<p>A tile with 3 barbarians is conquered. It makes nothing, and nobody can build on it. If a building touches only conquered tiles and the frame, it is worth no points and can’t use its port.</p>
<h3>Knights</h3>
<p>Buy a development card for ${cost('wool, wheat, ore')} and play it immediately. Most let you place a knight at the castle.</p>
${table(['Card', 'What it does', 'Cards'], [['Knighthood', 'Place a knight on an empty edge of the castle.', '14'], ['Swift Knight', 'Place a knight on any empty edge.', '4'], ['Capture', 'Take 1 barbarian as your prisoner.', '4'], ['Treason', 'Take 2 gold and move 2 barbarians to other coast tiles.', '4']], 'num')}
<p>At the end of your turn, move each of your knights up to 3 edges, or 5 if you pay 1 wheat for it. A knight at the castle must leave.</p>
<h3>Driving them out</h3>
${fig(figs.coast(), 'Four knights beat three barbarians, so this tile is free again.')}
<p>A tile is won when there are more knights on its edges than barbarians on it, counting everyone’s knights. The players with knights there share out the prisoners. If you helped and got none, take 3 gold.</p>
<p>Then roll a die. It points to two edges of the tile. Knights on those edges go back to their owners, who take 3 gold for each.</p>
${key('Every 2 prisoners are worth 1 point.')}
<p>On a 7, discard as usual, then steal 1 card from any player. Gold works as it does in <a href="#rivers-of-catan">Rivers of Catan</a>.</p>`],
    ['Traders &amp; Barbarians', () => `${goal('13 points')}
<h3>Setup</h3>
${list('Place the castle, quarry and glassworks as shown on the map, with 3 barbarians on edges. Leave out the 2 and the 12.', 'There is no robber and no Longest Route tile.', 'Your second building is a city. Your wagon starts there, and you have 5 gold.')}
<h3>Moving your wagon</h3>
<p>At the end of your turn, move your wagon along the edges. You start with 4 moves, and you can pay 1 wheat once per turn for 2 more.</p>
${table(['Edge', 'Cost'], [['With no road', '2 moves'], ['With your road', '1 move'], ['With another player’s road', '1 move, and pay them 1 gold'], ['With a barbarian on it', '2 extra moves']])}
<h3>Delivering goods</h3>
<p>Stop in the center of the quarry, glassworks or castle. Your first visit gives you a goods token to carry. Take it to the place that needs it.</p>
${fig(figs.goods(), 'Where each kind of goods is made, and where it is needed.')}
<p>Each delivery is worth 1 point and some gold. Then take the next token. You can carry one at a time.</p>
<h3>A better wagon</h3>
<p>Upgrading your wagon gives you more moves, more gold for each delivery, and a chance to chase barbarians off the road. Your wagon board shows the cost of each step. The first is ${cost('wood, wool, ore')} and the fourth earns 1 point.</p>
<h3>Changes to the dice</h3>
${list('Roll again on a 2 or a 12.', 'On a 7, discard as usual, then move a barbarian to another edge. If there is a road there, steal a card from its owner.')}
<p>Gold works as it does in <a href="#rivers-of-catan">Rivers of Catan</a>.</p>`, 'traders-and-barbarians-scenario'],
    ['Catan for Two', () => `${goal('10 points')}
<p>Two unused colors join the game as neutral players. They never collect or take a turn.</p>
<h3>Setup</h3>
<p>Each neutral color starts with one settlement on the board. You and the other player each take 5 trade tokens.</p>
<h3>Your turn</h3>
${list('Roll and collect twice before you trade and build. If the second roll matches the first, roll it again.', 'When you build a road, also build a road for either neutral color, for free.', 'When you build a settlement, also build a neutral settlement for free. If there’s no space for one, build a neutral road.')}
<p>A neutral color can take Longest Route.</p>
<h3>Trade tokens</h3>
<p>Once per turn, spend tokens to do one of these. It costs 1 token if you have the same points as the other player or fewer, and 2 if you are ahead.</p>
${list('<strong>Force a trade.</strong> Take 2 random cards from the other player and give them any 2 of yours.', '<strong>Move the robber</strong> to the desert.')}
<p>You earn more tokens like this:</p>
${table(['You do this', 'You earn'], [['Build a settlement by the desert', '2 tokens'], ['Build a settlement on the coast', '1 token'], ['Discard one of your played Knight cards, once per turn', '2 tokens']])}`],
    ['Small extras', () => `<p>Add any of these to your next game.</p>
<h3>Friendly Robber</h3>
<p>The robber can’t go to a tile where a player with only 2 points has a building. If no other tile is left, it goes to the desert.</p>
<h3>Harbors of Catan</h3>
<p>Settlements on ports count 1 and cities on ports count 2. The first player with 3 takes a tile worth 2 points, and anyone who gets more takes it from them. Play to 1 point more than usual.</p>
<h3>Event cards</h3>
<p>Turn over a card instead of rolling the dice. The numbers come out more evenly, and most cards add a small event. For example, an earthquake can damage a road, and it costs 1 brick and 1 wood to repair.</p>`],
    ['Common questions', () => qa([
      ['Can I combine scenarios?', 'The small extras mix with everything. Scenarios are made to be played one at a time, though the rulebook allows combinations.'],
      ['Do I need Traders & Barbarians to play with two people?', 'You need its trade tokens and rules, or something to stand in for the tokens. The base game alone is for 3 or 4.'],
      ['Can Road Building place a bridge?', 'No. It only builds roads.'],
      ['Can Monopoly take gold?', 'No. Gold can’t be taken by cards or stolen by the robber.'],
      ['Can 5 or 6 people play?', 'Yes, with the Traders &amp; Barbarians 5–6 player expansion and the base game one. See <a href="/5-6-players">rules for 5–6 players</a>.'],
    ])],
  ],
  next: ['Keep going', ['/explorers-and-pirates', 'Explorers &amp; Pirates rules'], ['/base', 'Base game rules'], ['/cheat-sheet', 'Cheat sheet']],
});
