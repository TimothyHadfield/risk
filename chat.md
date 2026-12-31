# Risk — chat log

## 2026-10-19 — first build (builder agent, phase 2 brief)
- **Asked:** Tim: "add risk, clue, battleship, connect four, stratego, clue, checkers, pandemic, splendor, king of tokyo, 7 wonders, and evolution to the list of games." Manager brief: exact classic Risk with all variants, own SVG map, exact odds layer, measured computers, online/computer seats, rules-check and ideas docs.
- **Built:** map data + generated SVG map, dice Markov-chain odds, pure rules engine, three computer levels with a measured strength table, Play/Odds/Study/Settings tabs, online rooms via the shared `_online` module.
- **Verified:** 28 node tests (mutation-checked: card table, occupy minimum, tie rule x2, income floor, secrecy, out-of-turn); full games played by taps in headless WebKit at iPhone size and laptop width; two headless iPhones playing online against the real Firebase project with a mid-game reload.
- **Open:** see progress.md NOT verified.

## 2026-10-20 — design pass (builder agent)
- **Asked:** Tim: "once you're finished with all the games, review them again for design improvements especially visually."
- **Built:** phone map legibility + tap areas, laptop board fills height, settings switch/toggle fixes, drawn dice picker, log fade, turn chip tint (see progress.md "Design pass").
- **Verified:** 28 tests pass; before/after phone-view screenshots of 10 states at 393px and 1440px, plus 1280x720 and phone zoom; no console errors, no horizontal overflow.

## 2026-10-20 — real maps (builder agent)
- **Asked:** Tim: "the map of the US in TTR looks nothing like the US. Fix this and any other similar problems accross the games". Manager added: redraw the card Cavalry icon as horse and rider and Artillery as a cannon on wheels; make coasts read clearly.
- **Built:** `tools/buildgeo.mjs` draws the board from Natural Earth coastlines (Miller projection, Europe gently enlarged, big lakes cut out), countries assigned to the 42 territories with cut lines like the classic board; invisible sea tap areas per territory; grey non-game land; new card icons.
- **Verified:** 30 tests (new map tests failed on the old map, pass on the new); tap-area sampling at 393px: smallest 330 px² (Irkutsk) vs 291 before (Iceland), Iceland 291 -> 813; one read-only reviewer named the world and found nothing major; screenshots `scratchpad/design/risk-maps/before|after`.

## 2026-10-20 — one auto-fit zoom (builder agent)
- **Asked:** Tim: "some games have maps and whatnot you can zoom in and out of often. Make it so that there is only an auto zoom that automatically fits the whole board in sight and then you can zoom if you want with easily reseting back to auto mode."
- **Built:** viewBox zoom in mapview.js (auto fit, pinch, wheel, + / -, clamped pan, fit glide); + / - / fit buttons on phone and laptop; old 2.1x toggle removed; turned-phone board box fits the screen.
- **Verified:** `tools/zoomcheck.mjs` (WebKit, 3 sizes, 57 checks): 28 failed on the old code, all pass now; `npm test` 29 pass + 1 skip; screenshots `scratchpad/design/risk-zoom/before|after`.
- **Open:** real iPhone pinch, Safari trackpad pinch.

## 2026-10-20 — sounds, celebrations and effects (builder agent)
- **Asked:** Tim: "add opptional sounds you can add to the games that reflect what's happening in the game accurately as well as win celebrations, and other fun annimations to go along with everything. Just make sure everything is customizable in the settings so the user can play as preffered."
- **Built:** shared `js/fx.js` (1.0.3, unchanged copy) + `js/fxrisk.js` (table diff -> sounds/effects, see progress.md map); Settings > Sound & effects; error sound on illegal taps; flag stamp + colour flood on conquest; continent sparkle; win/lose celebration.
- **Verified:** `npm test` 34 pass + 1 skip (new `tests/fx.test.js` failed first, mutation-checked); phone-view WebKit 393 px + 1440 px of settings, mid-game roll, win (confetti), no console errors, no overflow; Chrome timing: blitz click handler +18 ms, worst frame gap no worse than before.
- **Open:** sound on a real iPhone.

## 2026-10-20 — real-table look (builder agent)
- **Asked:** Tim: make every game look "almost identical to how the board or card layout looks like in real life ... like you're looking through a camera that is connected to a user's glasses" (full words in progress.md). Manager: keep the real world map and auto-fit zoom.
- **Built:** wood table with opponents across, printed continent-coloured framed board, your hand fan / army tray / deck / discard pile at the near edge, paper Risk cards with territory shapes, real red/ivory dice, physical card motion (deal + flip, trade onto pile); shared `_table` kit copied in; fx.js re-copied.
- **Verified:** `node --test "tests/*.test.*"` 34 pass + 1 skip (incl. online); WebKit shots of 5 states at 393x659, 320x568, 659x393, 1280x800: no overflow, no page scroll, no console errors; Roll click shows red + ivory dice with animations, no errors; Effects speed and Computer speed change independently; two reviewer rounds, fixes applied; zoomcheck laptop flake same as before (4-5 click timeouts).
- **Open:** real iPhone look; printed bonus legend / trade track not built.

## 2026-10-20 — edge pass (builder agent)
- **Asked:** Tim: "Could you focus on making each game perfect especially in scenarios that the game doesn't expect or are a little weird."
- **Built:** 13 fixes (see progress.md "Edge pass"): wipe-out trade limit, dice check, end screen says how, Threat lens crash, Odds 0 defender, Hint/HQ messages, no setup covers, two-tab sync, crowded seat rows.
- **Verified:** 48 scenarios; new engine tests failed first then pass; `node --test "tests/*.test.*"` 38 pass + 1 skip; WebKit checks 74 (13 failed on the old build, 0 after) at 6 sizes.

## 2026-10-21 — visibility pass (builder agent)
- **Asked:** Tim: "for a lot of the games the cards or board layout is too small to easily see what's going on ... Consider parts of the board that are dense in what's happening and if the user can reasonably see it." (full words in progress.md)
- **Built:** pieces/numbers sized to the board with crowded spots spread apart, odds tags placed beside pieces and under them, + zooms on the picked territory, bigger laptop board (narrower panel), turned phone tabs in the header, tighter attack box on small phones.
- **Verified:** new `tools/vischeck.mjs` 18 fails on the old build, 0 after (WebKit + Chromium, 5 sizes); `npm test` 38 pass + 1 skip; zoomcheck only the known laptop click-timeout flake (old build too); 35 before/after shots, one reviewer round (study table wrap fixed; hand "collapse" was a mid-animation shot).
- **Open:** hand card names and phone whole-board territory names still small.

## 2026-10-27 — improve pass (builder agent, manager brief)
- **Asked:** per-game improvement pass: fix problems (names readable on the phone), Hard >= 65% vs Medium and a sound ladder, rivals' $0 features (bigger labels, battle animation, Basic Training, Undo, replay), shared kits (_coach, _profile, _pwa, fx re-copy), art/feel, no empty bands.
- **Built:** name layout (10 px phone), look-ahead Hard (72% vs Medium), Odds-tab tap fix, Basic Training + rules, My stats/achievements/Daily, offline + install, Undo, replay, army slide, laptop log fills the column; reviewer's 6 real findings fixed.
- **Verified:** `npm test` 43 pass + 1 skip; new tests failed on the old build first (profile, fx slide, vischeck names, PWA 3/18 -> 18/18); vischeck all passed WebKit + Chromium at 5 sizes; kit flow script 14/14; damaged-storage boot check; live phone-view of d280e45 clean.
- **Open:** see progress.md NOT verified (real iPhone, think time on a phone, WebKit offline cold open flaky on this laptop for every game).

## 2026-10-28 — wave 3 (builder agent, manager brief)
- **Asked:** Tim: "Just make the games better" (house rules, future risk, YouTube how-to/strategy links, iPhone layout). Brief: a Future board (our own design, 40-50 territories, computers + ladder), house rules off by default, 2-5 verified videos, small fixes.
- **Built:** Future Earth board (46 territories, 8 regions incl. sea colonies + Moon) with a board registry; house rules (no first-round attacks, many end-of-turn moves, teams of two); Hard values enemy HQs (fixed a Capitals stall); Rules sheet "Future Earth & house rules" + "Videos"; team win counts in My stats.
- **Verified:** `npm test` 54 pass + quit browser test; new tests seen failing first; ladder numbers in progress.md "Wave 3"; WebKit screenshots at 393, 320, 659x393, 1280, 1440 (no overflow, no errors).
- **Open:** progress.md NOT verified (Future Earth online, a person playing a team game).
- **Sweep (same day, d3012be):** coach 1.2.0 (offer `place:'auto'`, avoids Start: 0 px over tabs/Start at 393, 320, 659×393) + pwa 1.4.0 (data-version 18); npm test 53 pass/1 skip, quit test, pwa-check 18/18; settings 320 px no sideways scroll; selects already dark. Seen: "End-of-turn move" label squeezed to one word per line at 320 (left alone, not a sweep item).

## 2026-11-27 — fit pass (builder agent, manager brief)
- **Asked:** Tim: "make sure that the user can actually see the full screen and everything ... go through every game". Scope: spacing/sizing only.
- **Built:** map army numbers 12.3 px at 393 (was 10.5), rivals' numbers 12 px (was 10), full rival names on laptop, laptop hand side by side with 10 px names, wider phone fan, narrower "You" column at 320. Build 20.
- **Verified:** new `tests/fit-ui.mjs` (6 players, long names, 6-card hand, 5 sizes): 13 fails on the old build, all pass WebKit + Chromium; vischeck all passed; `npm test` 54 pass + quit test.
- **Open:** phone hand card names still ~5 px (Tim's call); progress.md NOT verified.

## 2026-12-31 — kit pilot, pwa 32 (builder `kit-pilot`)
- **Asked (manager, from the code review Tim ordered):** profile 2.5.2, online.js ff38d24e, fx 1.0.4 in three pilot games, proven in real browsers before going live.
- **Built:** the kits; no empty message after leaving a join; a table just left can't come back on the screen (`app.leaving`).
- **Verified:** `kit-browser-check.mjs` checks 1 to 8, WebKit and Chromium on the emulators: a finished game counts once (reload, second device), leaving and coming back, reload offline, a host who is away, old and new version in one room, an old 159-game record unchanged after the update, screenshots 393 and 1440. The live version failed the offline reload, the away host and the backup check. A forced last picture after leaving brings the table back without the new guard and not with it. Node tests pass.
- **Found, not new:** when the host's page reloads within 20 s of the friend's moves, the two screens disagree for about 45 s (check 10; the old version does the same). It is the shared `online.js`; reported to the manager.
