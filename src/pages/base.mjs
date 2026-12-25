import { gamePage } from '../lib/layout.mjs';
import { steps, list, older, key, fig, table, defs, qa, costs, cost, icon } from '../lib/html.mjs';
import { figs } from '../lib/figures.mjs';

const odds = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
export default gamePage({
  path: '/base', file: 'base', og: 'base', modified: '2026-12-25', gameName: 'Catan',
  title: 'Catan Rules: Setup, Building Costs, Robber &amp; How to Win',
  desc: 'How to play Catan, step by step. Board setup, building costs, trading and ports, the robber, development cards, Longest Road and answers to common questions.',
  h1: 'Catan base game rules',
  lede: 'Collect resources, trade with each other, and build your way to 10 points.',
  facts: [['Players', '3–4'], ['Time', 'About an hour'], ['To win', '10 points']],
  hero: () => figs.setup(),
  sections: [
    ['How it works', () => `<p>You are settling an island made of 19 tiles. Each tile makes one kind of resource. Build next to a tile, and you collect from it whenever its number is rolled.</p>
<ul class="five">${[['Brick', 'hills', 'brick'], ['Wood', 'forest', 'wood'], ['Wool', 'pasture', 'wool'], ['Wheat', 'fields', 'wheat'], ['Ore', 'mountains', 'ore']].map(([a, b, c]) => `<li>${icon(c)}<strong>${a}</strong><span>${b}</span></li>`).join('')}</ul>
<p>The desert makes nothing. The first player to have 10 victory points on their own turn wins.</p>`],
    ['Setup', () => `${steps('Join the sea frame, then fill it with the 19 tiles in any order.', 'Put a number disc on every tile except the desert. Go in letter order, starting at any corner and circling inward counterclockwise.', 'Stand the robber on the desert.', 'Stack the resource cards by type. Shuffle the development cards and leave them face down.', 'Everyone rolls. The highest roll goes first.')}
<p>Want a ready-made layout? The <a href="/randomizer">board randomizer</a> gives you one to copy.</p>
<h3>Place your first settlements</h3>
${steps('In turn order, each player places one settlement and one road next to it.', 'Then go backwards. The last player places first, and everyone adds a second settlement and road.', 'Take one resource card for each tile touching your <strong>second</strong> settlement.')}
${fig(figs.distance(), 'The distance rule. The three corners next to any settlement or city must stay empty.')}`],
    ['Your turn', () => `<p>A turn has two parts. You can play one development card at any point in it, even before you roll.</p>
<h3>1. Roll the dice</h3>
<p>Every tile showing that number makes resources, for all players. Take one card for each settlement touching the tile and two for each city.</p>
${fig(figs.produce(), 'An 8 is rolled. Red takes 1 wheat and Blue takes 2.')}
<p>If you roll a 7, nobody collects. <a href="#robber">The robber</a> moves instead.</p>
<h3>2. Trade and build</h3>
<p>Do as much as you can afford, in any order. Then pass the dice to your left.</p>
${older('you finish all your trading before you build. Many tables ignore this, so agree before you start.')}`],
    ['Building costs', () => `${costs([
      ['road', 'Road', 'brick, wood', '0 points. Connect it to your own road, settlement or city.'],
      ['settlement', 'Settlement', 'brick, wood, wool, wheat', '1 point. Collects 1 card from each tile it touches.'],
      ['city', 'City', 'wheat 2, ore 3', '2 points. Replaces one of your settlements and collects 2.'],
      ['card', 'Development card', 'wool, wheat, ore', 'Keep it secret until you use it.']])}
<h3>Where you can build</h3>
${list('A settlement goes on an empty corner touched by one of your roads. The three corners next to it must be empty too.', 'A road goes on an empty edge. You can’t build a road through another player’s settlement or city.', 'You have 15 roads, 5 settlements and 4 cities. When you upgrade to a city, the settlement piece comes back to you.')}`],
    ['Trading', () => `<h3>With other players</h3>
<p>On your turn you can make any deal with anyone. Other players can only trade with you, not with each other. You can’t give cards away or swap a card for the same kind.</p>
<h3>With the supply</h3>
${table(['You have', 'You give', 'You get'], [['No port', '4 of one kind', '1 of your choice'], ['A 3:1 port', '3 of one kind', '1 of your choice'], ['A 2:1 port', '2 of the kind shown', '1 of your choice']])}
${fig(figs.port(), 'You have a port when your settlement or city sits on one of its two corners.')}`],
    ['Rolling a 7 and the robber', () => `<p>When you roll a 7, nobody collects resources. Do this instead:</p>
${steps('Anyone holding more than 7 resource cards discards half, rounded down. With 9 cards, you discard 4.', 'Move the robber to a different tile.', 'Steal one random resource card from a player with a building on that tile.')}
${fig(figs.robber(), 'While the robber stands here, a 6 brings no ore from this tile.')}
<p>Playing a Knight card also moves the robber and steals a card, but nobody discards.</p>`, 'robber'],
    ['Development cards', () => `<p>There are 25 cards. Each costs ${cost('wool, wheat, ore')}</p>
${table(['Card', 'What it does', 'In the deck'], [
      ['Knight', 'Move the robber and steal a card.', '14'],
      ['Victory Point', 'Worth 1 point. Keep it hidden until it wins you the game.', '5'],
      ['Road Building', 'Build 2 roads for free.', '2'],
      ['Invention', 'Take any 2 resource cards from the supply. Called Year of Plenty in older editions.', '2'],
      ['Monopoly', 'Name a resource. Every player gives you all of theirs.', '2']], 'num')}
${key('Play one card per turn, and never one you bought this turn. Victory Point cards are the exception: reveal as many as you need to win, even new ones.')}`],
    ['Longest Route and Largest Army', () => `<p>These two tiles are worth 2 points each and can change hands.</p>
<h3>Longest Route</h3>
<p>The first player with 5 connected roads takes it. Branches don’t count, only the longest single line. To take it from someone, your line must be longer, not equal.</p>
${fig(figs.route(), 'White settles in the middle of Red’s six roads. Red now has two lines of three.')}
${older('this tile is called Longest Road. The rule is the same.')}
<h3>Largest Army</h3>
<p>The first player to play 3 Knight cards takes it. To take it from someone, you must have played more knights than they have.</p>`, 'longest-route'],
    ['Winning', () => `${table(['What you have', 'Points'], [['Settlement', '1'], ['City', '2'], ['Longest Route', '2'], ['Largest Army', '2'], ['Victory Point card', '1']], 'num')}
<p>You win as soon as you have 10 points during your own turn. If you reach 10 on someone else’s turn, wait for yours.</p>`],
    ['Dice odds', () => `<p>Settle next to 6s and 8s when you can. This is how many times each number comes up in 36 rolls, on average.</p>
<ul class="odds">${odds.map((n, i) => `<li class="${i === 5 ? 'robber' : n === 5 ? 'hot' : ''}"><i style="height:${n * 24}px"></i>${i + 2}<small>${n}</small></li>`).join('')}</ul>
<div class="roll"><button class="btn quiet" type="button">Roll the dice</button><output aria-live="polite"></output></div>`],
    ['Common questions', () => qa([
      ['What if there aren’t enough cards of a resource?', 'If more than one player should get that resource, nobody gets any. If only one player should, they take whatever is left.'],
      ['Can I leave the robber where it is?', 'No. It must move to a different tile every time. You can send it back to the desert.'],
      ['What if the player I rob has no cards?', 'You get nothing. If more than one player has a building on the tile, you choose who to rob.'],
      ['Can I play a Knight before I roll?', 'Yes. It’s a good way to push the robber off your tile before you collect. It counts as your one card for the turn.'],
      ['Can I use a port on the turn I build there?', 'Yes. In the current rules you can trade and build in any order.'],
      ['Who gets Longest Route when a road is broken?', 'Count every player’s longest line again. If one player now has the longest, with at least 5, they take the tile. If several other players tie for longest, or nobody has 5, set it aside until one player is ahead. A holder who is still tied for longest keeps it.'],
      ['Can I build a settlement on another player’s road?', 'Yes, if one of your own roads reaches that corner and the distance rule allows it. It can break their Longest Route.'],
      ['What happens when I run out of settlements?', 'Upgrade one to a city first. That gives you the settlement piece back.'],
      ['Can I build a city straight away?', 'You need a settlement on that corner first. You can build both on the same turn if you can pay for both.'],
      ['Do I have to say how many cards I have?', 'Yes, tell people how many resource cards you hold if they ask. You don’t have to say which ones.'],
      ['Can I trade development cards?', 'No. They can’t be traded, given away or stolen, and they don’t count when a 7 is rolled.'],
      ['Can I win on another player’s turn?', 'No. You need to have 10 points during your own turn.'],
    ])],
    ['Which edition do you have?', () => `<p>This page follows the 2025 edition. The game is the same in older boxes, with a few different words.</p>
${table(['2025 edition', 'Older editions'], [['Wood, wheat', 'Lumber, grain'], ['Port', 'Harbor'], ['Supply', 'Bank'], ['Number disc', 'Number token'], ['Longest Route', 'Longest Road'], ['Invention', 'Year of Plenty']])}`, 'editions'],
  ],
  next: ['Ready for more?', ['/cheat-sheet', 'Cheat sheet'], ['/randomizer', 'Make a board'], ['/seafarers', 'Seafarers rules'], ['/5-6-players', 'Rules for 5–6 players']],
});
