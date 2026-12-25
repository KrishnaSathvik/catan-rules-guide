import { gamePage } from '../lib/layout.mjs';
import { steps, list, older, key, fig, table, qa } from '../lib/html.mjs';
import { hero } from '../lib/figures.mjs';

export default gamePage({
  path: '/5-6-players', file: '5-6-players', og: '5-6-players', modified: '2026-12-25', gameName: 'Catan: 5–6 Player Expansion',
  title: 'Catan 5–6 Player Rules: Setup, Paired Turns &amp; Expansions',
  desc: 'How to play Catan with 5 or 6 people. The bigger board, how paired turns work, the older special building phase, and which expansion boxes you need.',
  h1: 'Catan rules for 5–6 players',
  lede: 'A bigger island, and two players acting on every turn so nobody waits long.',
  facts: [['Players', '5–6'], ['You need', 'The base game and its 5–6 player expansion'], ['To win', '10 points']],
  hero: hero.six,
  sections: [
    ['Setup', () => `${steps('Add the four small frame pieces between the larger ones.', 'Fill the frame with all 30 tiles, including 2 deserts.', 'Use the 28 number discs from the 5–6 player box, not the ones from the base game. Go in letter order from any corner and skip both deserts.', 'Shuffle in the 25 extra resource cards and 9 extra development cards.', 'Roll for first player. They take the player 1 marker. The third person to their left takes the player 2 marker.')}
<p>Place starting settlements the same way as in the <a href="/base#setup">base game</a>. The <a href="/randomizer?map=big">randomizer</a> can make the bigger board for you.</p>`],
    ['Paired turns', () => `<p>Two players act on each turn.</p>
${table(['', 'Player 1', 'Player 2'], [['Rolls the dice', 'Yes', 'No'], ['Builds', 'Yes', 'Yes'], ['Plays a development card', 'Yes', 'Yes'], ['Trades with the supply', 'Yes', 'Yes'], ['Trades with players', 'Yes', 'No']])}
${steps('Player 1 takes a full turn, just like in the base game.', 'Then player 2 trades with the supply and builds.', 'Pass both markers and the dice one seat to the left.')}
${key('If player 1 reaches 10 points, they win right away, before player 2 acts. Player 2 can also win during their part.')}
${older('there are no paired turns. After each turn, everyone else gets a special building phase. In turn order, they can build and buy development cards with what they have, but they can’t trade or play a card.')}`],
    ['With other expansions', () => `<p>To add an expansion, you need both its own box and its 5–6 player box, plus the two base game boxes. That makes four.</p>
${table(['Game', 'What to know', 'To win'], [
      ['<a href="/seafarers">Seafarers</a>', 'The same scenarios on larger maps. The Four Islands becomes The Six Islands. Both players can move a ship.', 'By scenario'],
      ['<a href="/cities-and-knights">Cities &amp; Knights</a>', 'Adds knights, cards and boards for two more players.', '13 points'],
      ['<a href="/traders-and-barbarians">Traders &amp; Barbarians</a>', 'Fishing gets a second lake. The main scenario gets five delivery places instead of three, and there you don’t roll again on a 2 or 12.', 'By scenario'],
      ['<a href="/explorers-and-pirates">Explorers &amp; Pirates</a>', 'Player 2 also moves their ships.', '17 points']])}
<p>All of them use paired turns, and player 2 can never trade with other players.</p>`],
    ['Common questions', () => qa([
      ['Who is player 2 when five people play?', 'Still the third player to the left of player 1.'],
      ['Can player 2 play a card they bought last turn?', 'Yes. A card you built as player 2 can be played when you are player 1, and the other way round. You still can’t play it in the same turn you built it.'],
      ['Does player 2 collect when player 1 rolls?', 'Yes. Everyone collects on every roll, as usual.'],
      ['Can we use the older rule instead?', 'Yes, if everyone agrees before you start.'],
      ['Can four people play on the big board?', 'The extra tiles are meant for five or six. With four, use the normal island.'],
    ])],
  ],
  next: ['Keep going', ['/randomizer?map=big', 'Make a bigger board'], ['/base', 'Base game rules']],
});
