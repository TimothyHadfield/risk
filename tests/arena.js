// Head-to-head arena: new Hard (js/ai.js) vs frozen baseline Hard (tests/baseline-ai.js).
//   node tests/arena.js <games> <players> [newCount] [startSeed]
// Every seat plays Hard; `newCount` seats (default 1) use the new brain, the rest the baseline.
// Seats rotate every game so each brain sits in every position equally. Prints the new brain's
// win share vs its fair share (newCount/players) with a 95% interval, stalls and average rounds.
// Old-vs-old check: node tests/arena.js 200 3 1 --same  (baseline in every seat; must come out ~fair).
const E = require('../js/engine.js');
const NEW = require('../js/ai.js');
const OLD = require('./baseline-ai.js');

const games = +process.argv[2] || 100, n = +process.argv[3] || 2, k = +process.argv[4] || 1, s0 = +process.argv[5] || 1;
const same = process.argv.includes('--same');
let wins = 0, stalls = 0, rounds = 0, decided = 0;
const t0 = Date.now();
for (let g = 0; g < games; g++) {
  const brains = []; for (let i = 0; i < n; i++) brains.push(i < k ? (same ? OLD : NEW) : OLD);
  const rot = g % n; const seats = brains.slice(rot).concat(brains.slice(0, rot));
  const isNew = seats.map((b, i) => ((i - rot + n) % n) < k);
  let st = E.newGame(seats.map((b, i) => ({ name: 'P' + i, kind: 'cpu', level: 'hard' })), { maxTurns: 300 }, (s0 * 100003 + Math.floor(g / n) * 7919) >>> 0);
  let steps = 0;
  while (st.phase !== 'over' && steps < 200000) { st = E.apply(st, seats[st.turn].choose(st, st.turn)); steps++; }
  rounds += st.round;
  if (process.argv.includes('--v')) console.log('game', g, 'winner', st.winner, 'new?', st.winner >= 0 && isNew[st.winner], 'rounds', st.round, 'steps', steps, 'sec', ((Date.now() - t0) / 1000).toFixed(0));
  if (st.stop || steps >= 200000 || !(st.winner >= 0)) { stalls++; continue; }
  decided++; if (isNew[st.winner]) wins++;
}
const p = wins / games, se = Math.sqrt(p * (1 - p) / games);
console.log(JSON.stringify({ players: n, newSeats: k, same, games, newWins: wins, winRate: +(p * 100).toFixed(1), ci95: [+((p - 1.96 * se) * 100).toFixed(1), +((p + 1.96 * se) * 100).toFixed(1)], fair: +(k / n * 100).toFixed(1), stalls, avgRounds: +(rounds / games).toFixed(1), sec: +((Date.now() - t0) / 1000).toFixed(1) }));
