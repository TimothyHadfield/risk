// Challenge games + game log, headless: node tests/challenge-ui.mjs <url> [shotDir]
import { check } from '../../_profile/tools/challenge-check.mjs';
// plays n decisions (everybody's, by the game's own computer); true when the game is over
const steps = (p, n, mine) => p.evaluate(([n, mine]) => {
  const R = window.RiskApp, A = window.RiskAI;
  for (let i = 0; i < n || (mine && !R.app.gm.moved && i < 400); i++) { const g = R.app.game; if (!g || g.phase === 'over') break; R.act(A.choose(g, g.turn, { fast: true })); }
  R.afterAct(); return !R.app.game || R.app.game.phase === 'over';
}, [n, mine]);
const toAttack = p => p.evaluate(() => { const R = window.RiskApp, A = window.RiskAI; for (let i = 0; i < 3000; i++) { const g = R.app.game; if (g.phase === 'attack' && g.players[g.turn].kind === 'human') break; R.act(A.choose(g, g.turn, { fast: true })); } const g = R.app.game, M = RiskMap; for (let t = 0; t < g.owner.length; t++) if (g.owner[t] === g.turn && g.armies[t] > 1) { const d = M.ADJ[t].find(x => g.owner[x] !== g.turn); if (d != null) { R.app.sel = t; R.app.to = d; break; } } R.render(); });
await check({
  game: 'risk', url: process.argv[2], out: process.argv[3],
  init: () => { try { if (!localStorage.getItem('risk.settings')) localStorage.setItem('risk.settings', JSON.stringify({ speed: 'fast', nPlayers: 3, seats: [{ kind: 'human', level: 'medium' }, ...Array.from({ length: 5 }, () => ({ kind: 'cpu', level: 'easy' }))] })); } catch (e) {} },
  ready: async (p) => { await p.waitForTimeout(500); const no = p.getByText('No thanks', { exact: true }); if (await no.isVisible().catch(() => false)) await no.click(); },
  start: async (p) => { await p.waitForTimeout(400); const no = p.getByText('No thanks', { exact: true }); if (await no.isVisible().catch(() => false)) await no.click(); await p.click('#startBtn'); await p.waitForTimeout(400); },
  off: async (p) => {
    await toAttack(p); await p.waitForTimeout(300); if (process.argv[3]) await p.screenshot({ path: process.argv[3] + '/393-2b-attack.png' });
    const a = await p.evaluate(() => !document.querySelector('#undoBtn, #hintBtn, .odds') && !!document.querySelector('#rollBtn'));
    await p.evaluate(() => RiskApp.goTab('odds')); const b = await p.evaluate(() => /Off during a challenge/.test(document.querySelector('#panel').textContent));
    await p.evaluate(() => RiskApp.goTab('play')); return a && b;
  },
  move: async (p) => { await steps(p, 4, true); await p.waitForTimeout(300); },
  resume: async () => {},
  leave: (p) => p.click('#quitBtn'),
  home: async (p) => { await p.waitForTimeout(300); },
  lost: () => localStorage.removeItem('risk.game'),
  finish: async (p) => { for (let i = 0; i < 900; i++) { if (await steps(p, 40)) return; await p.waitForTimeout(2); } },
  finishMs: 8000, need: ['n', 'f', 'k', 'l', 'v', 'o', 'sc', 'os'], x: ['place', 'land', 'taken', 'conts', 'kills', 'luck'],
  verify: (g, p) => p.evaluate((g) => { const st = RiskApp.app.game, w = st.players.map((_, k) => st.owner.filter(o => o === k).length); return g.sc === w[0] && g.k === st.round && g.x.land >= g.sc && g.x.taken === st.stats[0].taken && (g.x.place === 1) === (g.r === 'w') ? true : JSON.stringify([w, st.round]); }, g),
});