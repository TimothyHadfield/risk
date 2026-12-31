# Risk — progress

## START HERE
2026-12-31 (pwa 32, kit pilot): profile 2.5.2, online.js ff38d24e, fx 1.0.4. A join you left says nothing; a table just left never comes back on the screen (`app.leaving`, read in `onNet`). Leaving with internet gives the seat up; the same seat comes back only if the goodbye was never read. Checks: `Code Projects/manager-data/briefs/kit-browser-check.mjs` (how to run: `kit-rollout-2026-12-31.md` beside it).
2026-12-30 (style v18, pwa 26): the blue and orange buttons (Start, Roll, Blitz) turned dark under their dark text when pointed at or just tapped (contrast 1.2). `.btn.primary` / `.btn.warm` have their own `:hover` now; a new coloured `.btn` needs one too. Test: `node tests/hover-ui.mjs` (serves itself; failed 10 checks before).
2026-12-14 (v1.1, pwa 22): **game log + challenge games** (profile kit 2.0, copied unchanged). `logSync()` in `js/app.js` runs on every `render()`; names and per-game numbers are `LOG`/`details` in `js/profile-risk.js`. A challenge game has no Undo, Hint, battle odds (map, attack box, Odds tab) or forecast; its mark sits in the header. Pass-and-play is logged but never a challenge. Online games are now logged (not rated); not checked on live Firebase. Test: `node tests/challenge-ui.mjs <url> <outDir>`.
Read this, then `CLAUDE.md`, then `docs/rules-check.md`. Last updated: 2026-11-27 (fit pass: bigger map/seat numbers, laptop hand side by side; build 20). Before that 2026-10-28 (wave 3: Future Earth board, three house rules, learn videos, Hard values enemy HQs; see "Wave 3" below; build 15). Before that 2026-10-27 (follow-up: ending a game vs computers after your first move (End game, new game, Daily, Basic Training) counts as a loss in My stats, `abandonGame()` + `app.gm.moved`; never for Basic Training, pass-and-play or online; a Daily counts from the start as before; the Start over sheet says "This game ends and counts as a loss." when it will (wording not Tim's, flagged); `tests/quit.browser.mjs` (WebKit 393, in `npm test`, seen failing on the old build); build 14. Before that, improve pass: names, Hard, kits, Undo, replay).

## Goal right now
A finished Risk site: full play with every variant, exact odds, measured computers, online seats. Next work only on Tim's request.

## Status
| Part | State |
|---|---|
| Board: 42 territories, 6 continents + bonuses, 83 borders, 44 cards | done, tested |
| World map from real coastlines (Natural Earth, public domain) | done 2026-10-20; `npm install` then `node tools/buildgeo.mjs` rebuilds `js/geo.js` (143 KB) and checks drawn borders against the official list |
| Rules: deal/claim setup, 2-player neutral, escalating/fixed/+1 cards, +2 card land, forced trade, elimination cards, connected/adjacent move | done, tested |
| Goals: world, secret missions (14 or 12), capitals (+ short game) | done, tested |
| Odds: per-roll tables, full battle, chain of territories, stack needed, curve, card ladder, continent value | done, tested |
| Computers Easy/Medium/Hard, measured (`js/strength.js`) | done |
| Online rooms (shared `_online` module, project th-board-games) | done; two-browser run on the real project |
| Study: lenses, luck, timeline, forecast | done |
| Sounds, celebrations, effects (shared `js/fx.js` 1.0.4 + `js/fxrisk.js`), Settings > Sound & effects | done 2026-10-20 |
| Real-table look (shared `css/table.css` + `js/table.js` kit, copies of `../_table/`) | done 2026-10-20 |
| Basic Training guided game + rules sheet (`_coach` kit, `js/tutorial.js`), My stats / achievements / Daily game (`_profile` kit, `js/profile-risk.js`), home-screen install + offline (`_pwa` kit, `sw.js`, `js/pwa.js`, `tests/pwa-check.json`) | done 2026-10-27 |
| Undo against the computer (one person vs computers only, never in the Daily), end-of-game replay (one frame per turn, scrubber) | done 2026-10-27 |
| Future Earth board, house rules (no first-round attacks, many moves, teams), learn videos | done 2026-10-28, tested |
| Fit pass 2026-11-27 (crowded 6-player game, long names, 6-card hand, 5 sizes) | done; `tests/fit-ui.mjs` (serve, then `node tests/fit-ui.mjs http://127.0.0.1:<port>/ [webkit\|chromium] [shotDir]`, not in `npm test`) |

## Standing instructions (Tim's words)
- "add risk, clue, battleship, connect four, stratego, clue, checkers, pandemic, splendor, king of tokyo, 7 wonders, and evolution to the list of games."
- "the map of the US in TTR looks nothing like the US. Fix this and any other similar problems accross the games" (2026-10-20): maps must read as the real place (real coastlines, lakes, islands).
- "some games have maps and whatnot you can zoom in and out of often. Make it so that there is only an auto zoom that automatically fits the whole board in sight and then you can zoom if you want with easily reseting back to auto mode." (2026-10-20; same behaviour in TTR, Risk, Pandemic, Carcassonne)
- "add opptional sounds you can add to the games that reflect what's happening in the game accurately as well as win celebrations, and other fun annimations to go along with everything. Just make sure everything is customizable in the settings so the user can play as preffered." (2026-10-20)
- "Could you focus on making each game perfect especially in scenarios that the game doesn't expect or are a little weird." (2026-10-20)
- "could you also make sure that each of the games also have a look to them so that the game (either board or card layout) looks almost identical to how the board or card layout looks like in real life, so it's easy to understand if you've already played it before, and also so it feels more like you're actually playing in real life rather than you're playing it online. Even things like how youre cards or other things are laid out infront of you, make it look like they are actual cards laid out similar to how it looks like in real life. Make the decks look like actual decks. Make the board have the same design as it does in real life with the same layouts. It should look kind of like you're looking through a camera that is connected to a user's glasses that is playing in real life (not actually, but the layout and style of everything should be similar)." (2026-10-20)
- "for a lot of the games the cards or board layout is too small to easily see what's going on. Some games just need small design imporvements like filling the screen with the board view and fitting the cards and other things in the empty space, some have severe errors like TTR. Fix this so the view of what's happening and where everything is is very clear. Consider parts of the board that are dense in what's happening and if the user can reasonably see it." (2026-10-21)
- From the briefs: exact classic board, 44-card deck, starting armies by player count, escalating and fixed card values, capital and secret-mission variants, own SVG map; exact battle odds, chain odds, expected losses, continent value; computers at measured strength; seats can be you, computer or online in any mix. $0, no copyrighted art or rulebook text.

## Measured computer strength (tools/measure.js, 400 games each, 2026-10-27, after the Hard look-ahead)
3 players Hard/Medium/Easy: 78% / 22% / 0%. Hard vs two Medium: Hard 56% (fair share 33%). 2p Hard vs Medium 73-27, Hard vs Easy 99-1, Medium vs Easy 98-2. (Before, 2026-10-19: 63/37/1, 42%, 57-43.) Ran as 5 parallel `node` processes (`measure.js` alone took over an hour).

## Traps
- 2026-12-01: My stats tabs carry `data-tab` too; `js/profile.js` now stops that tap from reaching the page's tab handler (it changed the screen behind). Keep it when re-copying the kit.
- **2026-12-30: profile kit 2.4.2 + shared `online.js` a77165e1** (build 28; a winner who leaves a finished online game keeps their name): the phone's Back closes My stats and Rules instead of leaving the site (`Profile.backStep` in `openRules`). Games between friends aren't wired here, so that part of the kit stays off.
- **2026-12-30: game-pwa kit 1.5.0** (build 24): the "New version" check no longer fires on a deploy that didn't happen. A newer server date is only a hint now; the live files must really differ (`js/pwa.js`, `sw.js`, `tools/pwa-check.mjs` copied unchanged).
- **Kits 2026-10-28 (sweep):** game-coach 1.2.0 (offer `place:'auto', avoid:['#startBtn']`) + game-pwa 1.4.0 (data-version 18).
- **Kits re-copied 2026-10-27 (kitfix):** game-coach 1.1.0 (rules tabs wrap instead of scrolling sideways; a note beside a tall target keeps title + 2 lines + buttons) and game-pwa 1.3.0 (`data-extra` on the pwa.js tag caches files loaded later by script). Copies stay byte-identical to `../_coach` / `../_pwa`.
- **Kit copies:** a kit's folder on this laptop can have Windows line endings, so `Copy-Item` gives other bytes than GitHub's. Copy with `node "Code Projects/manager-data/briefs/kit-copy.mjs" <this folder>`.
- **online.js cache stamp:** every import of `js/online.js` uses the `_online` content stamp (`?v=ff38d24e` since 2026-12-31). After a re-copy: put the new stamp from `node ../_online/tools/stamp.mjs` there, bump the importing file's `?v=` (and pwa.js `data-version`), then `node ../_online/tools/stamp.mjs --check .` must say OK.
- Ports 8731 etc. are used by other game agents; this project was served on 18947 (`scratchpad/serve.js`).
- `node --test tests/` fails on Windows (treats the folder as a file): use `node --test "tests/*.test.*"`.
- `js/online.js` must stay a byte-for-byte copy of `../_online/online.js`. Risk is gameId `risk`.
- Online writes: one state per move, and setup is one army per move, so a full online game is several thousand writes of the shared 20,000/day free quota (it stops, never bills).
- WebKit offset bug: animating `transform` on an SVG `<g>` badge moved it; the pop now animates the circle's `r`.
- The map box is overflow-hidden and its scroll is always reset (taps near the edge used to shift it). Zoom changes the SVG viewBox only (mapview.js `initZoom`); `#map` has `touch-action: none`, so pinch/drag never reach the page.
- Zoom check: serve the folder, then `node tools/zoomcheck.mjs http://127.0.0.1:<port>/` (WebKit at 393x659, 659x393, 1280x800; 19 checks each; uses Playwright from `~/.claude/tools`). Not part of `npm test`.
- Map build: dev dependencies only (`node_modules` is gitignored, site loads nothing from them). topojson-simplify weights are square DEGREES, not steradians. Cut lines must get T-junction vertices before the Europe warp, or borders open tiny gaps. The map test skips the rebuild check when `node_modules` is missing.
- The Russia sliver touching North Korea is given to Mongolia (else China would touch Kamchatka); Kazakhstan's far east tip is Ural and Mongolia's far west tip is Siberia so Ural-China and Siberia-China touch, as on the board; Egypt includes eastern Libya.

## Decisions (one line each)
- 2026-11-27 Fit pass: map army numbers 15 -> 17.5 units (3 digits 11.5 -> 13.5): 10.5 -> 12.3 px at 393/659, 8.6 -> 10.0 at 320, 13.5 -> 15.8 laptop; pieces unchanged (no new overlaps). Rivals' numbers 10 -> 12 px (320: 8.5 -> 10), names at 320 9.5 -> 10 px; laptop seats 190 px wide so full names show. Laptop hand lies side by side (fan spread 1.06 at >= 900 px, card names >= 10 px, was 9 px half-covered); phone spread 0.66 -> 0.78; 320 px "You" column 74 -> 62 px. Build 20.
- 2026-11-25 Catan lessons (b0179a5): winning move stays 5 s (2.5 s Fast) with "X wins!", the winning move + dice, winner's plate glowing gold, then Game over; Game over table adds a Cards column (every hand) + every secret mission; random first player vs computers + online (`E.newGame(..., first)`: claims/places/plays first, rounds count from them; Basic Training keeps you first, Daily from its seed). Already fine: hands/missions hidden online until over (engine view), 380 ms per computer move, no duplicate controls. Checked headless WebKit 393×659 + 1280×720 from a saved near-end Missions game (no scroll, no errors).
- Defender always rolls the most dice allowed (no prompt each roll).
- Two players: neutral leftovers spread evenly; neutral never attacks.
- Capitals with 6 players need every enemy HQ (the rulebook covers 3-5).
- Card symbol per territory follows the common card listing (counts verified, pairing not).
- Fixed values: 3 infantry 4, 3 cavalry 6, 3 artillery 8, one of each 10 (sources disagree on the pairing).
- Online: host's phone runs computers; forecast and "Finish setup for me" are hidden online (forecast needs the secret deck).
- Seat choice "Online friend" in the New game panel; Start becomes "Make room"; Join by code below it.
- Pass-the-phone cover screen between people sharing one phone.

## QA pass (fresh agent, live site, 2026-10-20) and fixes
- Fixed + rechecked headless: other players' HQ rings showed during HQ picks (now hidden until all chose); "Finish setup for me" also did other people's setup (now only yours); reload removed the pass-the-phone cover (now covers after a reload); Forecast froze the page up to 7.5 s (now one move per 30 ms slice: worst pause 0.73 s, 6 players, ~90 s total); "stack needed" took 11 s at 200 armies (binary search on the cached table, same answers); bad room code like "A/B/" showed a database error; damaged localStorage crashed the page.
- Held up: rapid double/triple taps, taps during computer turns, reload in every phase, Back with sheets, 2p neutral limit, zoom taps, 163-game random-move engine fuzz.
- Still slow (low): the Odds chain with ~200-army stacks takes ~1 s per tap.

## Design pass (2026-10-20)
- Phone: map badges, +bonus boxes and odds tags drawn 1.36x (`.sc` groups in mapview.js, set by a 899px media query); invisible tap circle per badge (r = min(24, half the distance to the nearest badge)).
- Laptop: board box fills the column height; the SVG sea runs past the viewBox (`#map { overflow: visible }` on desktop only, so phone zoom scroll is unaffected). Panel 400px, cards 68x92.
- Fixed: Settings switches were stretched full width (label.switch had flex:1); toggles no longer wrap; Safari grey select boxes replaced; "?" dots have a 40px tap ring; .btn.sm/stepper/zoom 40px; log fades at the top; dice picker uses the drawn die; computer turn shows from → to; current player chip tinted; continent outlines dimmed once a game is on.
- Before/after screenshots: scratchpad `design/risk/before|after` (states built by `gen.js`, shot by `shoot.sh`).

## Real maps (2026-10-20)
- Board redrawn from Natural Earth (Miller projection, centre 11E so Alaska/Kamchatka sit on the edges, Europe enlarged by one smooth warp). Big lakes from `tools/data/lakes.json`. Grey = land not in the game (New Zealand, Philippines, Pacific islands). Coasts = each territory stroked in its continent colour; dark inner borders on top.
- Every territory has an invisible sea tap area (circle, never past halfway to another badge, under the land). Phone tap sampling: smallest 330 px² (Irkutsk), before 291 (Iceland).
- Card icons redrawn: Cavalry = horse and rider, Artillery = cannon on a wheel.

## Zoom (2026-10-20)
- One zoom only: auto mode fits the whole board (page load, tab change, new game, joining a room, phone rotation). Pinch, wheel / trackpad pinch, or + / - zoom in (max 6x); drag pans only when zoomed, clamped to the board; zooming out stops at the fit = auto again. Fit button (corner brackets) glides back; lit amber when zoomed, dimmed in auto.
- Controls bottom-left of the map, now on laptop too: + above -, fit beside +, placed in empty Pacific so they cover no territory or bonus badge at 393px.
- Removed the old 2.1x zoom toggle (phone only). Turned phone: the board box shrinks (`max-height`) so the whole board stays on screen (it ran 24px off-screen before).

## Sound & effects (2026-10-20)
- `js/fx.js` is a byte-for-byte copy of `../_fx/fx.js` (never edit it; re-copy when the library changes). `js/fxrisk.js`: `events(prev, next, me)` diffs two tables (so your moves, computers' and online players' all sound the same; online = your seat, local = every person, computers-only = none) and `run()` plays them. Hooked in `render()` (`fxStep`); `fxReset()` on new game / reload / joining or leaving a room so nothing replays.
- Event -> sound (+ effect): claim / setup army = `place` (quieter); reinforce = `place` + "+n" float on the badge; card trade = `cardSlide` + `cardFlip` + "+armies" float; one roll = one `dieRoll` per die thrown (attack + defence, 45 ms apart), `diceLand` at 330 ms as the drawn dice settle, then one `thud` per army lost (max 3) + "−n" floats on both badges, dice row shakes when only the attacker lost; blitz = `diceShake` + quick burst of up to 6 `dieRoll`, `diceLand`, up to 5 thuds; move in / end-of-turn move = `slide` + "+n"; territory taken = `stamp` + a flag stamped on the badge, old colour holds then the new colour floods in; continent taken = celebrate 'big' (ding + stars) at its bonus badge + "+bonus"; player wiped out = `explosion` (neutral: `whoosh`) + chip shakes + "Out"; card drawn = `cardDeal` + "+1 card"; cards taken from a wiped-out player = `cardSlide`; your turn starts (reinforce, or your HQ pick) = `turn` + your chip flashes; illegal tap (the existing red toasts) = `error`; Start = `shuffle`; game over = celebrate 'win' (confetti in winner colours) or 'lose' for you; computers-only game shows the win. Others' moves play at 0.75 volume. `dieRoll` and `thud` are Risk's own `FX.define` sounds.
- Animations off (Settings) also stops the old CSS dice tumble / badge pop / target pulse / marching arrow (`.fx-still` on `<html>`); Fast halves them (`.fx-fast`).
- Tests: `tests/fx.test.js` (real fx.js + fake AudioContext + fake elements): scripted game sounds, one sound per die, chime only on your turn, win / lose / computers-only, Sound off = 0 plays, Animations off = 0 animations, no sounds on reload / new game. Failed before `fxrisk.js` existed; mutation-checked (no thuds, always-win, one sound per roll, chime every move, no reload guard all fail it).
- Screenshots: scratchpad `design/risk-fx/` (settings, midgame, win at 393 px and laptop; states from `gen.js` there).

## Real-table look (2026-10-20)
- Play tab = a dark wood table (`main.tbl-surface.tbl-wood-dark`): opponents across the far edge (`#seats .opp`: name plate, face-down card backs + count, armies/lands), the framed printed board in the middle, your place at the near edge (`#mine`: your plate + tray of army pieces to place, your fanned hand of Risk cards, the deck as a stack, traded cards in a messy discard pile). Laptop: board centred at its real shape (container query), helpers in a 380px side panel; phone: helpers in the panel between board and hand (scrolls inside itself); turned phone: two columns.
- Board printed in continent colours (`MapView.BOARD/EDGE`); owners shown only by their army pieces (glossy tokens with the count). Study's owner lens still paints owner colours.
- Cards: paper face with name, the territory's own shape (from the map path) and the troop symbol; wild = three symbols. Red diamond backs.
- Dice: shared `.tbl-die`, red attack, ivory defence, tumble via `TABLE.roll` (fxrisk `env.roll`). Card motion via `env.cards`: a drawn card flies off the deck and flips into your hand (or onto the opponent's backs); traded cards fly onto the discard pile.
- "Done attacking" moved up into the Attack head row (it was below the fold on phone). Hand stays visible all game; tapping it outside your trade phase shows "Trade cards at the start of your turn".
- Zoom knobs are 34px walnut/brass. Short phones (≤600px tall, e.g. 320x568) get a tighter table so Roll/Blitz stay on screen.
- Real-game notes: scratchpad `table/risk/real.md`; before/after shots: scratchpad `table/risk/before|after` (`gen.js` states, `shoot.mjs` = 4 sizes + overflow/scroll/error check). Two reviewer rounds done.
- Kept on purpose after review: numbered army tokens (real figures unreadable at phone size), dark helper panel, app tabs; not built: printed bonus legend / card-trade track on the board, opponents' army piles.

## Edge pass (2026-10-20)
48 odd scenarios tested (scratchpad `edge/risk/`: `scenarios.md`, `edge-engine.js` rules checks, `edge-ui.mjs` WebKit checks at 320x568 / 393x659 / 659x393 / 640x400 / 1280x800 / 1920x1080, `gen-states.js` saved games). 13 failed, all fixed:
- Rule: after a wipe-out you trade only down to 4 cards; a 4-card hand with a set could trade again (engine + AI + no Trade button). Dice must be 1-3 whole numbers.
- End screen says how: "Conquered the world." / "Mission: <winner's mission>." / "Took the headquarters." / "Turn limit: most land." (engine `st.how`; old saves show nothing). Turn-limit log no longer says "You holds".
- Study Threat lens crashed during claiming (AI.threat on unclaimed land). Odds tab: tapping unclaimed land set defender 0 (now 1). Hint while a trade is due says "Trade a card set first". HQ pick on someone else's land says "Pick one of your own".
- Two people on one phone: no "Pass the phone" cover between setup armies unless missions are dealt (nothing secret then).
- Same game in two tabs: the other tab follows each move (`storage` event; new games get `gid`).
- Crowded seats (5 opponents, many cards or big army totals): rows ran into each other; `fitSeats()` now shows one card back + count, then smaller print.
Held up: all-computer table, reload in every phase, storage blocked, damaged saves, Back with sheets, 9-card hand, empty deck, long/emoji/blank/duplicate names, double taps (no double moves).

## Visibility pass (2026-10-21)
- Army pieces scale with the board: drawn at least 17.5 px wide on screen, up to 1.88x (mapview.js `PIECE_PX`/`KMAX`, recomputed on resize; replaces the fixed 1.36x phone boost). Number font 12.5 -> 15 units (3 digits 11.5). Phone 393: pieces 12.8 -> 17.5 px, numbers 6.4 -> 15 px box; 320 px: 10.3 -> 14.3 px; laptop 1280: 20.5 -> 22.5 px.
- Pieces in crowded spots moved a little apart on their own land (`SPOT` table: Peru/Brazil/Argentina, W. Europe, Egypt/E. Africa, Irkutsk/Mongolia, China/Siam); every pair now 50+ units apart, 0 overlaps at every size (was Irkutsk/Mongolia touching). Links, arrows, names use the same spots (`MapView.POS`).
- Odds tags: sized to their text, placed on the side of the piece that covers the fewest other pieces/tags, drawn under the pieces (never hide armies).
- + button zooms on the picked territory when one is picked (zoom to the action); otherwise the middle. Auto-fit unchanged.
- Laptop: side panel 380 -> 330 px, tighter paddings: board 822x460 (37%) -> 900x504 (44%) at 1280x800, 982x550 -> 1060x594 (48.5%) at 1440x900. Panel tables keep rows on one line. Map names 10.5 units on laptop.
- Turned phone: tabs move up into the header (no bottom bar), zoom knobs inside the board's corner: board 293x164 (18.5%) -> 375x210 (30.4%).
- Short phone (320x568): attack box tightened so Roll / Blitz clear your hand (were half hidden with 6 players).
- Check: serve, then `node tools/vischeck.mjs http://127.0.0.1:<port>/ [webkit|chromium]` (6 players round 12, attack out of Ukraine, 5 sizes, 45 checks; 18 failed on the old build, 0 now in both engines). `tools/zoomcheck.mjs` now taps whichever tab bar is showing.
- Still small (accepted): hand card names (5.4 px phone; the troop symbol is the readable part), territory names on the phone's whole-board view (~3 px; zoom in; fixed 2026-10-27), seat-row numbers 10 px with 5 opponents. Shots: scratchpad `vis/risk/before|after`, audit `vis/risk/audit.md`.

## Improve pass (2026-10-27)
- Names readable on the phone: 10 px on screen (11 on laptop), was ~3 px and hidden in play. `mapview.js layoutNames()`: greedy, collision-free (pieces hard, bonus boxes/odds tags soft), attacker + target always named (ring search + leader line if crowded), targets when free, all names when zoomed >= 1.8x or the setting is on. Short forms on a phone's whole-board view (`MapView.SHORT`: W. US, N. Europe, C. America...). vischeck adds 2 checks per size (failed on the old build at all 5 sizes, pass now in WebKit + Chromium). Tap any territory when it's not your move: its name toasts.
- Hard computer: before placing its armies it plays each of ~4-6 choices forward 6 times (`ai.js lookPlace`, `H.roll`), redealing the hidden cards and dropping others' secret missions. Hard vs Medium 2p 57% -> 72% (300 games). Think time on the laptop: median 18-34 ms, max 217 ms (4 players). `{ fast: true }` skips it (forecast uses that).
- Bug fixed: on the Odds tab, a map tap fell through to the Play tab (a comment had swallowed `store/render/return`).
- Army slide: each attack sends a piece in the attacker's colour charging toward the defender; moving in / end-of-turn move slides one across (`fxrisk.js slide`, off with Animations or reduced motion). Test watched failing first.
- Laptop: the game log fills the side column (was an empty band below it).
- Kits copied byte-identical (checked with cmp). Profile levels: Easy 1000, Medium 1400 (capped step; measured 98%), Hard 1560 (72%). Daily game: you vs two Hard, standard rules, today's seed. Games with Hint or Undo count "with help".
- Tests: `tests/profile.test.js` (4, failed on the old build), fx slide test; PWA `node tools/pwa-check.mjs` 18/18 in Chromium; WebKit 18/18 earlier, then 13/18 for Risk and for Checkers alike (offline cold open serves the "Offline" page in WebKit on this laptop: environment, not this game).
- Kit flow check: scratchpad `improve/risk/kits.mjs` (offer, Basic Training steps, Undo, Rules, Daily, play to the end, replay scrub, My stats, no errors) 14/14 at 393 px.
- Reviewer findings fixed: Undo leaked the last player's hand in pass-and-play (now one person only), pass-and-play games weren't recorded, Undo kept achievement progress, tab-swapped game kept Undo/replay, damaged `risk.gm`/`risk.rec` could wipe the game (now validated), look-ahead knew secret missions.
- Rules variants: already 5/5 with rivals on base options (setup, card values, +2, move, missions, capitals). Fog of war / blizzards are not base Risk: skipped.

## Wave 3 (2026-10-28)
- Tim: "Just make the games better… variations like common house rules, future risk…, links to youtube videos on strategies/how to play".
- **Future Earth board** (our own design, picked on the New game panel under the goal; Classic stays default): 46 territories, 8 regions (N. America 5, S. America 2, Europe 4, Africa 3, Asia 7, Oceania 2, Sea Colonies 3, Moon 2), 92 borders, 48 cards. Drowned coasts drawn as shallow water; 4 hex ocean colonies link far coasts; 2 space elevators (Indian Ocean Colony-Tranquility, W. Australia-Shackleton) reach a 3-sector Moon. No secret missions there (Missions button disabled; they name classic continents); Capitals work.
- `js/map.js` is a board registry: `M.use(id)` refills T/ADJ/CONTINENTS/CARDS/EDGES **in place** (modules keep their destructured arrays; never cache `N`, use `T.length`). `E.apply` and `AI.choose` call `M.use(st.map)`; `render()` calls `view.useMap(...)` (MapView `draw()` redraws). `M.geo` = RiskGeo or RiskGeoFuture. Drawing: `node tools/buildgeo-future.mjs` writes `js/geo-future.js` (148 KB, closest badges 31.6).
- **House rules** (Settings, off by default, `?` one-liners): No attacks in round 1 (`noFirstAttack`), End-of-turn move "Many" (`fortify:'unlimited'`), Teams of two for 4/6 players in World games (`teams`, partner = seat i % (n/2), `E.ally`/`E.teamWon`; a partner's win counts in My stats).
- **Hard + Capitals:** Hard now values an enemy HQ (+6 in `gain`); before, 4 Hard on Future Earth stalled 100+ rounds with 2000-army stacks. 6 seeds each board now end in 7-26 rounds.
- **Videos** (Rules sheet > Videos, new tab, oEmbed 200 + title checked 2026-10-28): Xo8RSozX6Ac Watch It Played how-to, 5g48vXnnf30 Gather Together Games how-to, Ltf7NldY-Nc and fCmvhmxDh6I Legendary Tactics strategy.
- Future Earth ladder (`node tools/sim.js <games> <players> <mode> future`, full Hard): 2p Hard v Medium 58-22, Hard v Easy 80-0, Medium v Easy 80-0 (80 games each); 3p Capitals H/M/E 48/11/1 of 60 (classic board Capitals 43/17/0); 3p World H/M/E 83/37/0 of 120 (4 hit the turn limit, avg 21.9 rounds; 29 min).
- Tests: `tests/future.test.js` (10; each seen failing on the old build). Screens: WebKit 393, 320, 659x393, 1280, 1440: no overflow, no errors.

## NOT verified
- Kits of 2026-12-31: checked in WebKit and Chromium on the emulators only, not on a real iPhone or the live database.
- Known fault in the shared `online.js` (measured 2026-12-31, old and new version alike): the host reloads within 20 s of the friend's moves and both screens say it is the other's turn for about 45 s, until the friend's page takes over as host. Not Risk's to fix.
- Online records are keyed by the room code only (seen in the code, not tried): 2-digit codes come back, so a later game in a room with the same code could be taken for the earlier one. Checkers uses the room's match id.
- Fit pass 2026-11-27: phone hand card names stay small (5.4 px at 393, cards overlap; troop symbol 21 px and the shape are the readable part) — 10 px names need a layout change that is Tim's call; 3-digit stacks draw 9.4 px at 393; 320 px numbers floor 10 px (board ~300 px wide); real iPhone. `tools/zoomcheck.mjs` fails 10-11 clicks on both old and new builds on this laptop (timeouts, pre-existing).
- Wave 3: Future Earth online (rules carry `map`, guests redraw from `st.map`; reasoned, no two-browser run); team games played by a person to the end; Teams with 6 players finished by computers (only 4 tested); Medium/Easy in a Future Capitals game besides the 60-game ladder.
- Improve pass: real iPhone; Hard's think time on a real phone (laptop max 217 ms); the guided game played start to finish by a person (steps checked headless through the first attack); "Move armies" tutorial step layout (reasoned same as the measured "New armies" one); Hard's strength in Missions mode after dropping others' missions from its look-ahead.
- Edge pass: online leave / AFK / host hand-over only through the shared module's tests; two-tab sync while both tabs run computer turns (reasoned: equal versions are ignored).
- The table look on a real iPhone; real card size feel (reasoned); the card flip on a real device.
- Sounds by ear on a real iPhone (headless WebKit on Windows has no Web Audio; sound tested with a fake AudioContext only). Confetti in headless WebKit runs at a low frame rate, so screenshots show it early.
- `tools/zoomcheck.mjs` after this change: its clicks time out on this busy laptop for both the old and new build (4-5 of 57 checks each run); zoom code was not touched.
- Zoom on a real iPhone (pinch tested with synthetic touch pointers in WebKit) and Safari's laptop trackpad pinch (gesture events); no double-tap reset (it would clash with tapping territories).
- Per-territory card symbols against a physical deck; fixed-value symbol pairing.
- On a real iPhone (only WebKit at iPhone size, headless).
- Online with three or more real people, and host hand-over after the host vanishes (module's own tests cover it).
- Free-quota use of a long online game (estimated, not measured).
- Live online run 2026-10-20 (49 moves, two headless phones): once a move took over 10 s to show on both phones, then play carried on in sync. Cause not found (network delay or a tap ignored while the previous move was still sending; the app unblocks after 8 s).
