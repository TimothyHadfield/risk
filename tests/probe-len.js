// Probe: length of an all-Hard game with the look-ahead switched off (fast), to see whether Hard stalls.
//   node tests/probe-len.js <players> <seed> [old]
const E = require('../js/engine.js');
const AI = process.argv[4] === 'old' ? require('./baseline-ai.js') : require('../js/ai.js');
AI.H.roll = 0;
const n = +process.argv[2] || 3, seed = +process.argv[3] || 1;
let st = E.newGame(Array.from({ length: n }, (_, i) => ({ name: 'P' + i, kind: 'cpu', level: 'hard' })), { maxTurns: 300 }, seed);
let steps = 0, t0 = Date.now();
while (st.phase !== 'over' && steps < 400000) { st = E.apply(st, AI.choose(st, st.turn)); steps++; }
const tot = st.armies.reduce((a, b) => a + b, 0);
console.log(JSON.stringify({ n, seed, winner: st.winner, round: st.round, turns: st.turns, steps, stop: st.stop || null, totalArmies: tot, sec: (Date.now() - t0) / 1000 }));
