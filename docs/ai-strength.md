# Risk computer strength (ai-strength pass, 2026-12-01)

Written for the next Claude. This pass was cut short (about 15 minutes before a usage reset), so it is a foundation, not a finished upgrade.

## 1. What "perfect" means here
Risk is a multi-player stochastic game with hidden cards and a huge state space (42 territories, any army counts). It is not solved and cannot be computed exactly; "perfect" in 3+ players is not even well defined (kingmaking, alliances). What is exact and already in the repo: battle odds (`js/odds.js`, full Markov chain). Reachable goal on a phone: a strong search player (rollout/MCTS over turn plans using the exact odds), measured by win share against older computers at 2-6 seats.

## 2. Method
- Arena: `node tests/arena.js <games> <players> [newSeats] [seed] [--same]` plays full games, all seats Hard, `newSeats` with `js/ai.js`, the rest with the frozen `tests/baseline-ai.js`; seats rotate on the same deal; prints win share vs fair share with a 95% interval, stalls and average rounds. `--same` puts the baseline in every seat (fairness check).
- Change tried this pass: Hard fortify, when it has no idle inner stack, now shifts a safe border's spare armies to the most endangered border it can reach (before it ended the turn).

## 3. How others built it (from memory, NOT re-researched this pass: no time)
- Wolf, "An Intelligent Artificial Player for the Game of Risk" (2005): evaluation function over continent/border features plus hill-climbing over plans.
- Gibson, Desai, Zhao, "An Automated Technique for Drafting Territories in the Board Game Risk" (AIIDE 2010): UCT for the claim phase.
- Lux Delux bots (e.g. "Killbot", "Quo"): hand-built continent-focus heuristics; the strongest public bots.
- Blomqvist, "Deep reinforcement learning in Risk" (2020 thesis): AlphaZero-style, beats heuristic bots with large compute.

## 4. Measured results
Measured 2026-12-01 on a saturated laptop (25 node processes):
- 2 players, new fortify Hard vs frozen Hard: 7 of 12 won (58%, 95% interval 30-86%), 0 stalls, 9.3 rounds average. NOT a clear gain; the change is committed on branch `ai-strength` only, not shipped.
- 3 players, all seats Hard (both new-vs-old and old-vs-old `--same`): the first game did not finish in over 7 minutes, while the same deal with the look-ahead off (`node tests/probe-len.js 3 300009 [old]`) ends in 7 rounds in 0.3 s. So the cost is the Hard look-ahead in 3+ player Hard-only games (each placement plays 4-6 choices x 6 rollouts through the other seats' turns). Not yet known whether the game itself runs long (stalls) or each decision is just slow. FIRST THING NEXT: add `--v` with per-round timing inside a 3p all-Hard game and see which.
- Fairness: the look-ahead redeals hidden cards and drops others' missions (`rolloutFrom`), so Hard does not peek. No new fairness test was added this pass.

## 5. Next step toward perfect
1. Run the arena with 400+ games at 2, 3 and 4 seats (about 30 min per run on a quiet laptop).
2. Extend the rollout look-ahead (`lookPlace`) to the attack phase: compare "stop attacking now" vs the top 3 attacks by short rollouts, budgeted by node count, in a Web Worker if over 300 ms.
3. Rollout-based claim/setup (Gibson 2010 shows UCT drafting gains a lot).
4. Tune `H` weights by arena self-play (CMA-ES style), 2 processes.
