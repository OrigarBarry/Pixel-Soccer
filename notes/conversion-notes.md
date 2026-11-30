# Pixel Soccer: conversion notes

Built from Pixel Hockey (artifact 3850523d…, unchanged). Pixel Soccer artifact: d709d040-1b8c-484b-a6a5-32bd7e068c54. Own storage keys (ps*-, pixelsoccer-franchise), so saves never collide with hockey. Audit doc: https://claude.ai/artifact/Fb6bUdFtGvoRcsvGxneEgB.

The user knows hockey well but not soccer, and has given creative liberty on soccer rules and gameplay: pick what makes it most fun and explain it.

Nightly runs (from Nov 24): two a night, run 1 at 11:09 pm and run 2 at 4:09 am America/Dawson_Creek. Both prompts were rewritten on Nov 24 (about 10:15 Whitehorse) for the new repo below; they no longer mention the sin bin.

Repository: **OrigarBarry/Pixel-Soccer** (Barry, Nov 24: Pixel Soccer should not depend on Pixel Hockey). It holds game/ (copy of the live page, synced at version 1795533811-0755), NIGHTLY-LIST.md (the to-do list), NIGHTLY.md (the nightly reports), notes/conversion-notes.md (this doc) and CLAUDE.md (working rules). Earlier on Nov 24 another chat had put a soccer/ folder inside OrigarBarry/pixel-hockey (commit 2e90712) with its own list and reports. That folder has since been removed from pixel-hockey (commit f2913eb); its list items, done items, afternoon report and screenshots were merged into this repo on Nov 24 evening.

## Design decisions
- Stays 3-on-3 with rolling line changes (the AI, tactics and league are built around it). No offside.
- Pitch = TL_L..TL_R × GL_TOP..GL_BOT inside the old rink walls; the strip beyond is run-off grass to the hoardings. Every glass option is drawn as netting (glass = 'netting' is forced in drawBoardsStatic / drawBoardsLive); another chat (page version 1795563851-4b63) is adding a proper ball-stop net behind the far goal (ballStopSpan / drawBallStopNet, BSN_UP).
- Halves: the match starts in internal period 2 (1ST HALF); period 3 = 2ND HALF; 4+ = extra time. Labels via halfName().
- Out of play: throw-in / corner / goal kick. The taker is pinned until he plays it; CPU corners are crossed, free kicks within 150 of goal are shot with bend.
- Kickoffs go to the team that conceded; halves alternate.
- Keepers never freeze the ball; they punt it upfield in the air. Icing, fights and pulling the keeper are off (canPull() returns false).
- Goals: GOAL_HW 28, NET_H 16, NET_D 15. GK_REACH 1.9 (was 1.8 until round 6).
- Keepers use the outfield body with a keeper kit and gloves.

## Barry's decisions (24 Nov 2026, 16:38 Whitehorse)
- Goals stay high (about 4–5 a match): arcade scoring is fine, don't tune it down.
- Keeper goes up for a last-minute corner: yes (built in round 8).
- No video-review moment for penalties.
- Cup extra time stays: full extra time, then penalties (no golden goal).

## Round 4 systems (audit follow-up)
- **Cards, no sin bin.** Fouls give a free kick and a yellow; a foul in the box gives a penalty kick. Second yellow or straight red (15% of fouls from behind, BAL.card.straightRed) sends the player off for the match, but his team is never a man down: the next man on the bench comes on (sendOff → refillIce). Only if no sub is left does the team play short. Cards are stored in the old PIM field (cards = pim / BAL.pen.len).
- **Draws.** League games can end level (decider 'draw'); points are 3-1-0, draws are stored in the old `otl` field. Cups/playoffs still go to extra time and shootouts.
- **Aerial game.** Ball has height (puck.h / vh, AIR constants). Loft key (E / RT) chips, crosses or plays a long ball depending on context. Headers, volleys, chest control, keeper claims and punches (aerialContact). CPU crosses out wide.
- **Slide tackle** replaces the stick poke (SLIDE constants). Ball first = tackle (TKL stat); man first = foul, likely if from behind.
- **Bend.** Holding a direction after shooting curves the ball (humanBend, curveTick).
- **Penalties** from the spot with the keeper on his line; shooter has 8 s.
- **Shoulder charges** knock players down far less often.
- **Sound.** Referee whistles, terrace drums, trumpet band instead of organ and horns.
- Stats renamed: INT/TKL/CRD/CS; W-D-L everywhere.

## Wording pass (Nov 24, version 1795503411-be28)
Swept every player-visible string literal for hockey terms. Changed:
- Scoreboard half label: "P1/P2" → "1H/2H" (scenery.js); last-goal HUD "OT" → "ET" (broadcast.js).
- "Power play" / "shorthanded" → "man advantage" / "man up" / "man down" (hlgen highlight captions, crowd signs, input help, 4th-player chooser in rules.js, special-teams panel in ui3.js).
- Sportsmanship award said "penalty minutes" (and divided pim by 60, wrong): now shows cards (pim / BAL.pen.len).
- goalie/skater → keeper/outfield player in farm, finance and gear prompts; promise "the starter's net / top-line minutes" → "the No. 1 shirt / first-team minutes".
- Skills coach "FO" → "set pieces"; "CPU check" → "CPU shoulder charge"; tactics "zone" / "shorthanded chances" text.
Deliberately kept: hat trick, glove save, hits the crossbar, empty net (all fine in soccer); "Dangle"/"Deke" move names; internal identifiers (puck, pim, otl, rink geo); code comments; debug screens; fight.js text (never triggers).

## Round 5: match-flow rules (Nov 24, version 1795504071-a256)
All new code is the "SOCCER MATCH FLOW" section at the end of rules.js; unit-tested in Node with a stubbed engine (19 checks). Round 6 ran it in browser CPU matches too: no errors.
- **Added time.** When a half's clock hits 0, addedTimeTick() (called from the engine's clock check) starts added time: mins = clamp(1 + floor(0.5·goals + 0.5·fouls/cards + 1·penalties/injuries + coin flip), 1, 5). One added minute = max(3, periodLen/30) game seconds (+3 in a 100 s half ≈ 10 s). Board floater + commentary; HUD, scoreboards and pause screen show "+0:07" in green (clockText()). At zero the ref lets an attack near either box finish (addedAttackOn), for at most one more added minute. Clock is held at 0 meanwhile, so all "late game" logic stays on. Only real matches: off when S.mode (challenges, drills, daily), S.so. State keyed on S.match, so a new match starts clean. Tuning: ADDED constants.
- **Advantage.** callFoul → advantageCheck(): a foul in the fouled team's attacking half, with a teammate first to the loose ball (within RK(55), 8 px closer than any opponent; loosened in round 8, see there), is not whistled: "ADVANTAGE! PLAY ON", the yellow is still given at once. If the fouling team wins clean possession within ADV.callback (90 frames) it comes back for the free kick (advTick in rulesTick). Never for box fouls (penalty), fouls on the keeper, straight reds, or a man already on a yellow. S.adv is cleared by whistle(), setupFaceoff() and endPeriod().
- Goals flagged in the scorer's stat line: addg (added time), advg (during advantage), with "IN ADDED TIME!" / "ADVANTAGE PAYS OFF!" floaters.
- **Achievements** that needed keeper pulling or long man advantages were replaced in place (same ids, same rewards): pp3 → Stoppage-Time Hero (score in added time), eng → Play On! (score during advantage), xatk → Last-Gasp Winner (win after an added-time goal). "Pull the keeper" removed from the in-game cheat sheet (already hidden on the controls screen).
- Help: new ADVANTAGE and ADDED TIME entries; TIES rewritten as DRAWS & TIES (league draws, cups go to extra time + penalties).
- Removed the `<script src="js/present.js">` tag because the file was missing from the page (it 404'd). Round 6 uploaded the file and restored the tag.

## Round 6: chips, keepers, present.js restored (Nov 24, version 1795505280-8255)
Merged on top of round 5 (the other chat's added time / advantage / wording pass), keeping its wording ("man advantage") where both chats had changed the same text.
- **present.js is back.** It did exist: it holds the match intros (starting lineups), goal celebrations and goal cards, the end-of-match three stars / stats outro, walkouts and tournament dressing. The first full publish left it out by mistake, so the page 404'd and the engine's `typeof` guards silently skipped all of that. Now uploaded and its script tag restored. Tested in a real-time browser match: intro, goal card, three-stars outro, no page errors. Its outro stats card shows CARDS and SAVES instead of POWER PLAY and KICKOFFS.
- **Chips work.** Before, 0 of 90 chips scored in a clean 1v1: the keeper stood 13–17 px out (hockey crease depth) and could reach any height up to ~32, above the chip's peak. Now:
  - 1v1 keepers come further off their line (GK.chal 18 → 26; mid-range depth 0.7×).
  - Keeper air reach AIR.keeperReach 30 → 20 (+ref×0.6). Still above the bar (16), so a keeper on his line claims anything under it.
  - A chip has a higher arc (hang 40–54 frames) and lands just inside the net, with a scatter from the shooter's accuracy, so an overhit sails over.
  - A keeper caught more than 14 px off his line is "lobbed": he scrambles back at about half speed and can only claim a ball dropping right on him.
  - Result in 1v1 tests from mid-range: chip about 40%, shot about 20–45% depending on angle; against a keeper who stays home the chip is claimed.
- **Lofted balls land where aimed.** loftBall() now allows for air drag over the whole flight (it only allowed 3%, so long chips and crosses dropped about 9% short).
- **Keepers come for crosses** that will drop in or near their six-yard box. They mostly collect on the bounce; few clean catches yet.
- **Goal rate:** added time and the keeper changes together pushed goals to about 3.7 a match, so GK_REACH went 1.8 → 1.9 with GK.chal 26. In 22 CPU matches since: about 3.4 a match (small samples swing between 2.9 and 4.8). Season sim: 2.8 a game, points correct. These numbers were measured while the clock bug was still in (see the correction below). With full-length halves the nightly run measured about 5 goals a match.
- **Wording:**
  - Sponsors: Puckstop → Kickstop, Slapshot → Screamer, with ball and boot board icons.
  - The memorabilia "stick" is now drawn as a boot, with BOOT, LACES and STUDS options (saved values are unchanged).
  - Crowd sign, "on the tape", "Goal guard, box man, presser", "Boots, shin pads, tape".
  - The pause-screen controls now show loft, bend and slide tackle, and no longer show pull or fight.
- **Gear screen:** it only failed with no season loaded, which a player can't reach. A guard message has been added anyway.
- **Correction:** I called "a new match carries the clock over" a test-harness artifact. It was a real bug: matches after the first started their first half on 0:00. The nightly run fixed it on Nov 24 (version 1795533811-0755). It also means the round 6 goal-rate tuning ran mostly on short matches.

## Round 8: keeper up, advantage tune, fixes (Nov 24 evening, version 1795564774-6935)
Merged on top of the other chat's 1795563851-4b63 (ball-stop net work in engine.js and gear.js; three-way merge, no conflicts). First chat round with a real browser test harness: 48 full CPU matches plus targeted tests, zero page errors.
- **Keeper up for a late corner** (KUP section at the end of rules.js). keeperUpCheck(team) runs in setupRestart for corners: losing side, S.period >= 3, last 15% of the half (min 10 s), added time or late extra time; not in modes/shootouts; never a keeper the human is steering. g.kUp = { st: 'up' | 'back', target }. thinkGoalie hands him to keeperUpThink (before goalieFetch); movement bounds are lifted while p.kUp is set (like outroFree). The corner waits up to KUP.waitMax 420 frames for him: restartTick holds the taker and pushes defenders 30 px away; the taker's thinkAI is skipped while waiting. Crosses go to him 45% of the time once he arrives; aerialContact lets an up-keeper head it like an outfield player. He turns back the moment the other side has the ball, the ball crosses halfway, or KUP.maxUp 600 frames pass, and the clamp returns once he is within 24 px of home. setupFaceoff and endPeriod clear it. Goal by an up-keeper: "THE KEEPER SCORES!!!" (stat kupg). Test: 16 corners, keeper arrived every time (about 3.7 s), trailing side equalised 5 times, conceded into the empty net once.
- **Advantage loosened:** measured 1 advantage in 15 fouls (most fouls were in the fouled side's own half or the fouler was nearer the ball). Now: anywhere outside the fouled side's own defensive third ((vic.y - CY)·dir ≥ −pitch/6), a teammate within RK(70) and no further from the ball than the nearest opponent (ADV.near 70, margin 0). Now about 1 foul in 4; most are called back when the defenders win it straight back. Help text updated.
- **Added time** in 48 matches: +1 to +4 a half; never froze a restart.
- **Fixes:** half-time mower line joined onto a comment (wetCtx.save() with no restore every frame); drop-ball restarts could wait for ever on the big-screen replay or on a referee who never got set: capped at 12 s and 3 s (S.fo.jbN, S.fo.refN), like kickoffs already were.
- **Small items:** head-to-head after a sim shows W-D-L (start.otl recorded); The Hammer = most tackles (the hit stat, shown as TKL); challenge "pulled" is now "Last Gasp" (no pulled keeper, 1:00, id kept for saves) and the other challenge texts say "second half" / "throw everyone forward" / "level after 90 minutes"; pixel soccer-ball tab icon (inline SVG in index.html).
- **Test harness** (kept outside the repo in the chat's tools folder): serves game/, steps the loop directly (update / interTick / introTick / celebTick), presses continue at half-time, treats the outro as full time. The jumbotron runs on real time, so a fast-forward harness can see it hold a drop-ball restart longer than real play would.

## Round 9: brought over from Pixel Hockey (Nov 24 evening, versions 1795570671-461c to 1795571054-dfe0)
Compared file by file with the hockey page (version 1795563867-b742; read through the artifact tools, not the hockey repo). Every item tested in the browser harness before publishing; all published one at a time.
- **Real-name guard:** js/realnames.js (new; loaded before data.js) blocks generated names that match a famous footballer (REAL_FOOTBALL_NAMES, about 300) or a well-known NHL player, plus single-name surnames (Messi, Haaland, ...). data.js takes hockey's larger NAME_POOLS (adds SVK; nationality is only stored) and the guarded genName/genName0. 5,000 generated names: 0 matches.
- **Screen fixes:** textW() added to engine.js; coach tips sized from real text widths (wrap to two lines); at most two name tags (broadcast.js), measured at real text size; help tooltips 'lead line\ndetails' (help.js + .ht-lead/.ht-more); index.html undoes the page host's 14px / light wrapper defaults, disabled buttons .55, hub captions wrap, big-screen star card bigger, side screens one-line, spectator badge bottom-right, --line2/--edge colour variables.
- **Saves:** store.js is hockey's with soccer's storage names (psbk-, psph98-profile, pixelsoccer-franchise), W-D-L record. Sections core/active/older/retired/vault/archive/clips-N, gzip+base64 (Z), unchanged sections not rewritten. league.js SAVE_VERSION 7, vaultPush, compactRetired keeps what it removes in p.vault, saveReplacer rounds floats to 3 decimals, migrateSave fills save.vault. Tests: split/join, compress/uncompress, Store save/load (local mode) round trips equal; a version-6 save loads. 1.0 MB -> 0.19 MB. Cloud mode not testable from a chat's local server.
- **Highlights:** CLIP_RECYCLE = false (pruneClips returns early); League History > Highlights has a season filter, pages, DELETE, SELECT / select all shown / delete selected with confirmation; present.js drops the "K = KEEP" hint.
- **While You Were Away:** showNotices() is hockey's: big moments, sponsor offers grouped (one per player, still-open only) with SEE PLAYER DEALS, then club news, capped lists.
- Not yet ported (big jobs, on the list): jersey backs and kit number styles, the Look Studio, the broadcast desk expansion.

## Round 10: football hoardings (Nov 24 evening, version 1795575974-d33a)
- Corners: R.cr 16 → 7. The corners sit behind the goal lines (out of play), so in-play ball physics is unchanged; 7 stays above the keeper's radius (6.2), which the corner collision maths in constrain() needs. The boards, grass clip and pitch edge are drawn with HOARD_R = 1.5, so they meet at square corners.
- Default board style "classic" is now a dark steel frame round the ad panels (no white hockey boards). No style draws the yellow kickplate any more; only LED keeps its dark base strip. The Arena label is "Steel frame" ("Classic hoardings" was cut off in the dropdown).

## Round 11: commentary sweep (Nov 24 evening, version 1795577594-2097)
- Every upper-case commentary line in engine, rules, broadcast, hlgen, crowd, present, jumbo, modes and daily was read. Rewritten: blue paint, fakes him out of his jock, what a snipe, past the glove, lights out on that hit, what a hit, loses the handle, "we'll have a kickoff" after a smother, glove saves, pad save, off the iron, "over the net and off the back hoardings" (now into the ball-stop net), change in net. Big screen: taste the pitch, sharper every shift, cold pitch, fresh pitch. Tournament: The Winter Classic is now The Boxing Day Classic.
- Labels: the PP/PK challenge HUD labels are now OVERLOAD / HOLD OUT (the menu names; longer text ran under the report button); "Power play:" in tactics; organ loft / organ stings are now band stand / band stings; "harder punches" is now "harder challenges"; odd-man rushes are now counter-attacks; "dasher" removed; Heavyweight Gloves are now Golden Keeper Gloves; "never body checked" is now "never shoulder-charged".
- Deliberately left: lines that can't fire any more (offside, icing "long ball", pulling the keeper, keeper freezing the ball); move names Dangle/Feint; "hat trick", "shootout", "breakaway", "rebound".
- devlog.js: the report button's x used c.width (the sharp-screen backing size), which put it on the scoreboard label; it now uses the 640-unit layout scale, 62 units right of centre.

## Round 12: football kit and gear overhaul (Nov 24 evening, version 1795579059-7bca)
- **Save keys unchanged.** Each gear part keeps its hockey key with a football meaning: helmet = headband, visor = extras, skates = boots, stick = boot stripes, tape = sock tape, pads = shin pads, jersey = shirt fit, mask = keeper shirt design, gloves = gloves, blocker = keeper glove backs. New part: shorts (team kit). gearOf() maps any value a part no longer has (e.g. visor 'cage', stick 'wood') to the default, so old saves load. GEAR_DEFAULT holds the defaults.
- **Personal vs kit.** The team kit (C.uni, set in TEAM LOOK > UNIFORMS) covers headband, gloves, socks, shirt fit and shorts style, plus a shorts colour (kit.pants, used as is). Each player's own gear covers boots, boot stripes, shin pads, sock tape and extras; keepers also have their shirt, glove colour and glove backs.
- **Seeded kit.** aiKitFor(pl) gives every player seeded boots, stripes, tape and extras for any part he hasn't set by hand.
- **Drawing (sprites.js).** drawLegsKit / drawShortsKit / keeperShirt() are shared helpers. Socks rolled down show the shin pads. A keeper's shirt is his mask design's colours (maskSpec, including paint jobs) on a jersey pattern (KEEPER_STYLE, or a seeded one from KEEPER_STYLE_POOL). New jersey patterns: tiger, zigzag, stars. Hair styles 5 mohawk, 6 man bun, 7 shaved (LOOK_PARTS.style 8).
- **Portraits (art.js drawPortrait).** Rewritten with no helmet and no mask: hair by style, a headband, keeper cap or snood, keepers in their shirt colours. drawPortrait16 (unused) still has the old helmet.
- **Masks to keeper shirts (masks.js).** drawMaskAt draws a flat keeper shirt (drawKeeperShirtIcon), so the Studio, cabinet and memorabilia show shirts. The paint shop keeps only the shirt slots (SHIRT, SECOND, TRIM, accents). The built-in names and unlock names are rewritten. The 'mask' crest emblem is now a pair of keeper gloves.
- **Previews.** Gear option previews zoom in on the legs (boots, stripes, pads with socks rolled, tape) and the upper body (extras).
- **Known, not changed:** the Dream Builder screen errors when opened without a player (it was already like that); the dropdown text "Shoulder Strip..." is cut off on the kit editor.

## Round 13: taller, slimmer bodies (Nov 24 night, version 1795580776-74a0)
- Barry asked for taller, slimmer players, keepers included (same build as players, plus gloves). sprites.js BODY_SX 0.86 / BODY_SY 1.12.
- drawBodyFit(x, y, draw) draws a figure at native sprite-pixel size on a small offscreen canvas (BODY_BOX: sprite x -42..42, y -58..18), then stretches it onto the screen with nearest-neighbour scaling from the feet. It keeps the pixels crisp; a plain fractional ctx.scale would smear them. drawShadowed's dark pass (a patched fillRect on the screen canvas) is carried over with a source-atop fill.
- Wrapped entry points: drawSkater, drawGoalie (drawGoalieRaw), drawRef (drawRefRaw), drawBenchie (drawBenchieRaw), drawBenchGoalie (drawBenchGoalieRaw). Officials and attendants are unchanged. The ball-at-feet offset (p._blade) is scaled to match.
- Cost: about 1 to 3 ms a frame in headless tests (14.3 ms becomes 15.8 to 17 ms). A first attempt that snapped every rectangle to the pixel grid cost about 15 ms and was dropped.
- Also: the Lucky Orange Tape unlock is described as sock tape, Victory Boot became Victory Stripes (boot stripes), and the legend screen says "Keeper shirt:" instead of "Mask:".

## Round 14: slim waist (Nov 24 night, version 1795581487-cef7)
- Barry: "still too thick in the waist". The shirt now tapers: waistIn(j, h) brings each side in by up to 3 pixels over the bottom rows (14 wide at the chest, 8 at the waist). drawShortsKit is 8 wide (x -4..3). Legs are LW = 3 wide at x -4..-2 and 1..3, with boots one pixel wider. The bench players' shirt uses the same taper. The sliding, lying and dive poses are unchanged.

## Round 15: boots (Nov 24 night, version 1795583122-8d57)
- drawBoot(lx, up, toe, sk, stripe, G) in sprites.js: 5 wide (2 past the leg on the toe side; the toes point outward) and 3 rows plus the sole: ankle collar (dark), upper with a lace pixel and the toe, the foot row with the toe shine and 2-pixel side stripes, the sole with two studs (light when the foot is lifted). Two-tone, retro (white stripes) and gold (shine) are handled there. Sliding, lying and dive poses keep their own simple boots.

## Round 16: bigger goals (Nov 25, version 1795672662-d6e8)
- Barry: nets "a good bit bigger", but a good enough keeper should still be able to jump and reach them. GOAL_HW 28 -> 34, NET_H and AIR.bar 16 -> 19.
- Sideways reach: GK_REACH 1.9 -> 2.3, about in step with the goal. Reach is measured from where the keeper stands and keepers shift across to the shooter, so they still reach most shots near the post. Measured from the reach log (window.__gkdbg): average reach about 20 -> 23 at an intermediate 2.15, max about 27.
- Jump: aerialContact now has AIR.keeperReach 15 + reflexes x 0.65 (was 20 + reflexes x 0.6). Reflexes 5 reaches 18.25, just under the bar at 19; 7 or more reaches the top.
- Goals: 10 CPU matches at 6.1 a match (was 4.9 over 8). An intermediate 2.15 gave 8.9, too many.

## Round 17: tour pitch, referee, footwork (Nov 30, version 1796072672-858f)
Barry's answers (Nov 30): pitch 40 x 30 yards; one keeper box wrapping the goal (keep the bigger goals); "Arcade + ref setting" for contact; the full footwork pass.
- **Pitch 40 x 30 yards** (3v3 tour chart). About 12.5 world units a yard: goal line to goal line 499 (40 yd), touchlines 376 apart (30 yd). W 532 -> 590, R.r 432 -> 490 (left side unchanged, so the benches and tunnel stay put). FULL camera 392 -> 450 wide. Centre circle 5 yd radius (CIRCLE_R 44 -> 62).
- **Keeper box:** SIX_HW x SIX_D = 44 x 33 (about 21 ft x 8 ft; the goal mouth is 68 = 16 ft). The penalty area, its arc and the six-yard box are no longer drawn; PEN_HW / PEN_D stay as the AI's invisible "danger area" (crossing targets, keeper claims). keeperBoxBlock() (engine.js, called after pushOutOfNets) holds every outfield player of both sides at the box edge while the keeper is home (in live play and restarts); the ball can go in. If the keeper is up for a corner the box is open, so a ball is never stranded. Measured: a loose ball sat in a box at most 14 frames in 18 matches.
- **Penalty rule:** a foul in or within about 3 yards of the keeper box (|x| < SIX_HW + 14, depth < SIX_D + 38), or a foul from behind that stops a clear run on goal (the old clearChance test, no longer limited to near the box). Everything else is a free kick.
- **Referee setting** (Settings > Gameplay > REFEREE: LENIENT / NORMAL / STRICT, saved as S.ref; REF table in rules.js). Not every foul is a card any more: each kind has a booking chance; unbooked fouls are "FREE KICK" with a talking-to (stat fls). Straight reds only for fouls from behind or late ones (3% / 7% / 14%, x2.5 when it denied a clear chance). The missed-poke trip chance is scaled by the ref. New foul kind 'late' (LATE CHALLENGE): a slide or charge on a man who let the ball go more than lateGrace frames ago (30 / 18 / 10).
- **Arcade contact:** a clean slide (ball first) now always knocks the ball loose AND puts the dribbler down (30 frames), legally. Strict only: a clean slide through from behind is called 30% of the time. Man-first slides are whistled 30-75% (front) / 75-100% (behind) by ref.
- **Footwork beats the slide:** a carrier mid-roulette (in its window) or mid-drag-back away from the slider can skip over a ball-first slide ("HURDLED IT!" when he read the tell); chance from stickhandling vs. defending, like the poke evade.
- **Footwork animation** (sprites.js footwork(), FOOT constants). Replaces the two-pose leg flip: a real stance/swing cycle per leg, the planted foot moving back under him at running speed (no skating feet), knee lift and a 1 px bob at speed. Cadence p.anim += speed x 0.13 (was 0.22; about 4.5 steps a second flat out). Ball touches: touchOffset() knocks the ball out ahead as the ball-side foot comes through, and he runs onto it (the ball's real position moves with it). Kick: standing foot planted by the ball, kicking leg drawn back while charging, follow-through across and up (p.kickFT, set in shoot / pass / loftBall).
- **Foot tells (gameplay):** CPU slides are now telegraphed: p.windUp kind 'slide' for 14 / 10 / 6 frames (Easy / Normal / Hard; the '!' only where the difficulty shows tells): he sinks and plants his lead foot toward the carrier, then slides. A human who jukes during it gets the "read" bonus. Against a human defender the CPU plants before a juke (p.dkPrep, 12 / 9 / 6 frames): outside foot wide, opposite the cut (a stutter step for a dangle). Hurdling a slide draws a hop (p.hop).
- **Tests:** 18 CPU matches (Normal 6+8, Lenient 4, Strict 4), a 70 s keyboard match on Strict, the Settings screen. Zero page errors, no stalled restarts. Goals about 3.0-4.5 a match. Normal: about 3 fouls and 2 cards a match; Lenient 2 fouls / 1 card; Strict about 4 fouls.
- Old highlight clips were recorded on the narrower pitch, so they now play slightly off to the left.
- **Wider boots** (Barry, Nov 30, version 1796073560-5f58: "a couple pixels wider, for clarity and more detail"). drawBoot is 7 wide (BOOT_W = LW + 4, was 5); the extra two are at the toe, which points outward, so the gap between the legs is unchanged. Detail: toe cap and shine, one lace on the instep, a 2-pixel side stripe mid-foot (kept apart from the lace so they don't merge into a white blob), a dark heel counter, three studs.
- **Boot styles** (Barry, Nov 30, version 1796075173-5f95: "cosmetic only, with their own sounds; you decide unlocks and colours"). New gear part `bootcut` (Boot style; GEAR_DEFAULT 'classic', so old saves load as Classic): CLASSIC, SPEED (low cut so the sock shows, toe sticking out past the sole, diagonal flash in the stripe colour, blade studs), CLASSIC LEATHER (tongue folding over and up past the ankle, heel tab in the stripe colour, round white studs), POWER (a pixel taller: high toe box, bold panel in the stripe colour, grey midsole, chunky studs), SOCK BOOT (knitted collar 3 rows up the ankle, laceless, swoosh), STREET (flat dimpled gum sole, no studs, contrast heel panel). All in drawBoot (sprites.js); the boot colour and stripe colour still apply. The boot colour "retro" is now labelled "Retro black" (key unchanged) so it doesn't clash with the Classic leather style.
  - Unlocks: Classic, Speed, Power and Classic leather are open from the start. Sock boot = cosmetic boot_sock (win 15 Quick Play games; 10 already unlocks the Bullseye keeper shirt); Street = boot_street (win 3 Daily Challenges); both in QP_UNLOCKS with HK_PROG progress. Your own players are never seeded a locked style (gearOf falls back to Classic).
  - Computer players are seeded a style (AI_CUTS: about 32% classic, 24% speed, 17% power, 12% street, 8% sock, 8% leather) usually in colours that suit it (BOOT_CUT_COLS: speed bright, power blue/black/red, leather retro black with white, sock pink/black/blue, street white).
  - Sounds: sfx.bootKick(cut, power) layered on every shot, pass and lofted ball: Speed a crisp tick, Leather a woody thud, Power a heavy low thump, Sock a soft clean pop, Street a rubbery slap; Classic keeps the plain kick. Speed boots kick up turf flecks when sprinting; a Street-boot goal sometimes gets a "STREET BALLER!" call. bootCutOf(p) caches the style per player per match.
  - The gear screen's leg previews are drawn at scale 4 (was 6), so the wider boots fit the frame.
  - Tests: 6 CPU matches, a keyboard match, unlock checks (locked before, unlocked at the QP-win / daily-win marks), 400 seeded players. Zero errors.

- **Boot reveal** (Barry, Nov 30, version 1796075638-ac8c). bootReveal(cos) in gear.js: earning boot_sock or boot_street (qpCheckUnlocks) opens a pop-up instead of the toast: "NEW BOOTS UNLOCKED", the pair close up on grass (drawFigureOn at scale 7, showcase colours in BOOT_SHOW), they drop in and stamp tap, tap, BOOM with the style's kick sound and a small cheer, then HEAR THEM / NICE! and where to put them on (MY TEAM > GEAR > BOOT STYLE). Two at once are queued. Picking a boot style or boot colour on the gear screen plays that style's kick (bootTryOn). The hub's GEAR tile now says "Boots, keeper shirts, extras".

- **Side-on run** (Nov 30, version 1796075763-672f; my suggestion, Barry said go ahead). footwork() returns side = ±1 when he runs mostly across the screen (p._sideOn: on above 0.82 of his speed sideways, off below 0.7, over 0.8 speed): legs together under him (x -3 and 0), striding forward and back along the run (2-4 px), both boots pointing the way he runs (legs entries take an optional third value, the toe direction), the far leg drawn first; he leans 1 px into the run and the arms pump, the lead arm and the trailing arm on their own sides (never across the chest). The torso and head stay the three-quarter front view: a true profile body is a bigger art job.

- **Jersey backs** (Nov 30, version 1796076084-a94e; the to-do list's next item, ported from Pixel Hockey version 1796074947-f4ec, read through the artifact tools). Each kit has numCol (num), numStyle (plain / shadow / outline), nameOn, nameCol and nameStyle (teamPalette in art.js; numColor honours numCol; numEdge picks the shadow / outline colour). clubjersey.js is hockey's (bare jerseys, styled names and numbers, jerseyBackCanvas cached, matchJerseyBack for tonight's kit). The shirt back shows on the walkout big screen (scenery.js, when the screen is tall enough), the goal card (broadcast.js, when the text leaves room) and the three stars (present.js). The sprite's back number uses the kit's number style. TEAM LOOK > UNIFORMS (kitEditor in ui.js) has NUMBERS and NAMES colour rows with AUTO, NUMBER / NAMES (on the back or none) / LETTER selects and a live SHIRT BACK preview. Soccer has no Look Studio yet, so the controls live in the kit editor.

## Known leftovers / ideas
The live to-do list is NIGHTLY-LIST.md in the Pixel-Soccer repo. Background:
- Goal rate about 4–5 a match: Barry is happy with it (24 Nov). Levers if that changes: GK_REACH (1.9), GK.chal (26), ADDED.
- Keepers rarely catch crosses cleanly (they collect on the bounce); could tune the claim reach if crosses feel too strong.
- fight.js is still loaded (other files call it) but never triggers.
- Overload and Hold Out challenges keep 4v3 / 3v2 as optional arcade modes.
