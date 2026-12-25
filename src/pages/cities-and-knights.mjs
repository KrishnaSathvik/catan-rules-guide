import { gamePage } from '../lib/layout.mjs';
import { steps, list, older, key, fig, table, defs, qa, costs, icon } from '../lib/html.mjs';
import { figs, hero } from '../lib/figures.mjs';

const cards = (rows) => table(['Card', 'What it does', 'Cards'], rows, 'num');
export default gamePage({
  path: '/cities-and-knights', file: 'cities-and-knights', og: 'cities-and-knights', modified: '2026-12-25', gameName: 'Catan: Cities & Knights',
  title: 'Catan Cities &amp; Knights Rules: Barbarians &amp; Progress Cards',
  desc: 'Catan Cities &amp; Knights rules made simple. Costs, commodities, city improvements, knights, barbarian attacks and what every progress card does.',
  h1: 'Catan Cities &amp; Knights rules',
  lede: 'Improve your cities and raise knights before the barbarians land.',
  facts: [['Players', '3–4'], ['You need', 'The base game'], ['To win', '13 points']],
  hero: hero.ck,
  sections: [
    ['What changes', () => `<p>The <a href="/base">base game</a> rules still apply, with these changes:</p>
${list('Cities also make <strong>commodities</strong>: paper, cloth and coins.', 'Commodities buy <strong>city improvements</strong>, which bring you progress cards.', '<strong>Knights</strong> are pieces on the board, and they defend the island from <strong>barbarians</strong>.', 'You play to 13 points. There are no development cards and no Largest Army.')}`],
    ['Setup', () => `${steps('Build the board as usual, using the frame piece with the barbarian track. Put the barbarian ship at the start of the track and the robber next to its last space.', 'Put the development cards and Largest Army back in the box. Shuffle the three progress card decks separately.', 'Place your starting pieces in the usual order, but your second building is a <strong>city</strong>.', 'Take 1 resource for each tile touching your city.')}`],
    ['Your turn', () => `${steps('Roll all three dice.', 'Check the event die first. A ship moves the barbarians one space closer. A colored gate may give players <a href="#progress-cards">progress cards</a>.', 'Add the red and yellow dice. Everyone collects as usual.', 'Trade, build, use knights and play progress cards, in any order.')}
${key('Until the barbarians attack for the first time, the robber stays off the island. On a 7 you only check for discards. Nobody steals.')}`],
    ['What cities make', () => `${table(['Tile', 'Settlement', 'City'], [
      ['Hills', '1 brick', `${icon('brick')}2 brick`], ['Fields', '1 wheat', `${icon('wheat')}2 wheat`],
      ['Forest', '1 wood', `${icon('wood')}1 wood and ${icon('paper')}1 paper`], ['Pasture', '1 wool', `${icon('wool')}1 wool and ${icon('cloth')}1 cloth`], ['Mountains', '1 ore', `${icon('ore')}1 ore and ${icon('coin')}1 coin`]])}
<p>You trade commodities just like resources, with players or the supply. They count towards your hand of 7 when a 7 is rolled, and they can be stolen.</p>`],
    ['Costs', () => `${costs([
      ['knight', 'Recruit a basic knight', 'wool, ore', 'Place it on an empty corner of your roads. It starts inactive.'],
      ['knight2', 'Promote a knight', 'wool, ore', 'One level higher. Each knight can go up once per turn.'],
      ['knight', 'Activate a knight', 'wheat', 'Turn it over to its active side.'],
      ['wall', 'City wall', 'brick 2', 'Hold 2 more cards safely on a 7. One per city, three at most.']])}
<p>Roads, settlements and cities cost the same as in the base game.</p>`],
    ['City improvements', () => `<p>You need a city to improve. Each level costs that many commodities: 1 for level one, 2 for level two, and so on up to 5.</p>
${table(['Track', 'Pay with', 'At level 3 you can'], [
      ['Science', `${icon('paper')}Paper`, 'Take any 1 resource when a roll gives you nothing. This doesn’t work on a 7.'],
      ['Trade', `${icon('cloth')}Cloth`, 'Swap 2 of the same commodity for any 1 resource or other commodity.'],
      ['Politics', `${icon('coin')}Coins`, 'Promote strong knights to mighty knights.']])}
<h3>Metropolis</h3>
<p>The first player to reach level 4 on a track puts that metropolis on one of their cities. It adds 2 points, so the city is worth 4, and barbarians can’t destroy it.</p>
<p>If another player reaches level 5 on that track first, they take the metropolis. Once a player at level 5 has it, it stays there for good.</p>`],
    ['Progress cards', () => `<p>When the event die shows a colored gate, look at the red die. If it is in your range on that track, take a card from that deck.</p>
${table(['Your level', 'Take a card on a red'], [['1', '1 or 2'], ['2', '1 to 3'], ['3', '1 to 4'], ['4', '1 to 5'], ['5', 'Any number']])}
${list('You can hold 4 cards. If you have more at the end of your turn, or on someone else’s turn, discard down to 4.', 'Play as many as you like on your turn, even ones you just drew.', 'Cards worth a point are placed face up straight away.')}
<h3>Science</h3>
${cards([['Alchemy', 'Play before rolling. Choose what the red and yellow dice show.', '2'], ['Crane', 'Pay 1 commodity less for a city improvement.', '2'], ['Engineering', 'Build a city wall for free.', '1'], ['Invention', 'Swap two number discs. Not 2, 6, 8 or 12.', '2'], ['Irrigation', 'Take 2 wheat for each field you have a building on.', '2'], ['Medicine', 'Upgrade to a city for 2 ore and 1 wheat.', '2'], ['Mining', 'Take 2 ore for each mountain you have a building on.', '2'], ['Printing', 'Worth 1 point.', '1'], ['Road Building', 'Build 2 roads for free.', '2'], ['Smithing', 'Promote up to 2 knights for free.', '2']])}
<h3>Trade</h3>
${cards([['Commercial Harbor', 'Offer each player 1 resource. If they have a commodity, they must swap you one, of their choice.', '2'], ['Guild Dues', 'Look at the hand of a player with more points and take 2 cards.', '2'], ['Merchant', 'Place the merchant on a tile next to your building. You trade that resource 2:1 and have 1 extra point while you hold it.', '6'], ['Merchant Fleet', 'Trade one kind of card 2:1 for the rest of your turn.', '2'], ['Resource Monopoly', 'Name a resource. Each player gives you 2 of it.', '4'], ['Trade Monopoly', 'Name a commodity. Each player gives you 1 of it.', '2']])}
<h3>Politics</h3>
${cards([['Constitution', 'Worth 1 point.', '1'], ['Diplomacy', 'Remove a road that is open at one end. If it is yours, you can build it again elsewhere.', '2'], ['Encouragement', 'Activate all your knights for free.', '2'], ['Espionage', 'Look at a player’s progress cards and take one.', '3'], ['Intrigue', 'Force an opponent’s knight off your route.', '2'], ['Sabotage', 'Everyone with as many points as you, or more, discards half their cards.', '2'], ['Taxation', 'Move the robber and steal a card from each player there. Only after the first barbarian attack.', '2'], ['Treason', 'A player removes one of their knights. You can place one of the same strength or lower.', '2'], ['Wedding', 'Everyone with more points gives you 2 cards.', '2']])}
${older('many cards are named after a person, like Alchemist, Spy and Deserter. The effects are the same.')}`],
    ['Knights', () => `${fig(figs.knights(), 'Each player has two knights of each strength.')}
<p>Knights stand on corners along your roads. They don’t follow the distance rule. Another player can’t build on that corner or run a road through it, and a knight there breaks their Longest Route.</p>
<h3>What an active knight can do</h3>
${list('<strong>Move</strong> along your own connected roads to an empty corner.', '<strong>Push out</strong> a weaker enemy knight it can reach. The owner moves that knight along their own roads, or takes it back if there is nowhere to go.', '<strong>Chase the robber</strong> away from a tile it touches, then move the robber and steal a card as usual.')}
${fig(figs.knightmove(), 'This knight can walk along its own roads to any empty corner.')}
${key('A knight can’t act on the turn you activate it. After it acts, it becomes inactive again.')}`],
    ['Barbarian attack', () => `<p>When the ship reaches the end of its track, the barbarians attack at once. Compare the two sides.</p>
${fig(figs.attack(), 'Count every city on the board, then add up everyone’s active knights. A tie means the island is safe.')}
<h3>If the knights hold</h3>
<p>The player who brought the most knight strength takes a token worth 1 point. If players tie for most, each of them takes a progress card instead, from whichever deck they like.</p>
<h3>If the barbarians win</h3>
<p>The player who brought the least strength loses a city, which turns back into a settlement. If players tie for least, each loses one. Anyone with no city to lose is skipped, so the loss passes to the player with the next least. A metropolis is always safe. A wall under a lost city goes too.</p>
<h3>Afterwards</h3>
<p>The ship goes back to the start and every knight becomes inactive. After the first attack, the robber moves to the desert and works as normal.</p>`],
    ['Winning', () => `${table(['What you have', 'Points'], [['Settlement', '1'], ['City', '2'], ['Metropolis', '2 more'], ['Longest Route', '2'], ['Defending the island', '1 each time'], ['The merchant', '1'], ['Printing or Constitution card', '1 each']], 'num')}
<p>Have 13 points on your own turn to win.</p>`],
    ['Playing with Seafarers', () => `${list('Add 2 points to the scenario’s goal.', 'Rules about roads also cover ships.', 'Gold fields give resources, never commodities.', 'The pirate waits next to the robber until the first attack.')}
<p>Heading for New Shores and Through the Desert work best. Skip The Fog Islands and The Four Islands.</p>`],
    ['Common questions', () => qa([
      ['Can I activate a knight as the barbarians land?', 'No. The attack happens the moment the ship arrives, so knights must already be active.'],
      ['Can I recruit and activate a knight on the same turn?', 'Yes, if you can pay for both. It will count in a barbarian attack, but it can’t act until your next turn.'],
      ['Can I promote a knight and then use it?', 'Yes, as long as it was activated on an earlier turn.'],
      ['Does a metropolis count for the barbarians?', 'Yes. It adds to their strength like any city, but it can’t be destroyed.'],
      ['What if I have no settlement piece left when I lose a city?', 'Lay the city on its side and treat it as a settlement. Upgrade that one before any other settlement.'],
      ['What happens to my improvements if I lose my last city?', 'You keep them. You just can’t improve again until you have a city.'],
      ['Do I get a progress card at level zero?', 'No. You need at least one improvement on that track.'],
      ['Can I use two Crane cards on one improvement?', 'No. One Crane per improvement.'],
      ['Do progress cards count towards my hand on a 7?', 'No. Only resources and commodities count.'],
    ])],
  ],
  next: ['Keep going', ['/traders-and-barbarians', 'Traders &amp; Barbarians rules'], ['/5-6-players', 'Rules for 5–6 players'], ['/cheat-sheet', 'Cheat sheet']],
});
