# Pixel Soccer: nightly reports (newest first)

The two reports below were written before this repository existed and were first kept in the Claude project (claude/pixel-soccer-nightly.md). From 25 Nov 2026 the nightly run writes here.

## 30 Nov 2026, late night 4 (Pixel Soccer project chat, not a nightly run): nets the ball goes into

**Short version:** nothing else was waiting to publish. The nets are rebuilt to look like real football nets, and the aiming is checked. Published and tested (zero errors).
- **Nets.** Side nets, a roof, a back net and pegged ropes, with a fine diamond mesh. The frame looks a little taller. When you score, the ball flies on into the net, shakes the back of it and drops onto the grass. A shot into the side netting makes that side ripple. The goal is exactly the same size for play.
- **Aiming.** Where shots go was already right for the bigger goal. But two things were still drawn for the old small goal: the seven aim targets all sat in the bottom half of the goal, and a top-corner shot looked low (a shot over the bar even looked like it went under it). Both are now drawn at the real heights.
- Tested: 12 computer-vs-computer matches against 8 on the old version (the same number of goals), a season, and the presentation. Pictures: nightly/2026-11-30/box-nets-goal-sequence.png, aim-targets-before-after.png.
- Page versions: started from **1796085262-8058**, published **1796100484-c589** (live). To roll back, republish 1796085262-8058.
- For the developer chat: notes/conversion-notes.md, Round 25.

## 30 Nov 2026, late night 3 (Pixel Soccer project chat): boots back to cosmetic only by default

**Short version:** Barry pointed out we had agreed boot styles are cosmetic only. Boot grip in the weather is now a choice: **Settings > Gameplay > BOOT GRIP IN WEATHER**, **OFF (LOOKS ONLY)** by default. Off: every boot style plays the same in all weather, the Look Studio shows no grip labels and the forecast names no best boots. On: everything from the previous entry. [Settings picture](nightly/2026-11-30/boot-grip-setting.png). Tested both ways plus 2 snow matches (all slips at neutral grip with it off), zero errors. Page versions: started from **1796084505-1e0b**, published **1796085262-8058** (live).

## 30 Nov 2026, late night 2 (Pixel Soccer project chat, not a nightly run): snow days and boots in the weather

**Short version:** both of Barry's picks, published and tested (zero errors).
- **Snow days.** A fourth weather, about one match day in 14: the pitch is white with the lines swept and painted blue, out comes the orange ball, snow falls with a low winter wind, and footprints, slide scrapes (the grass shows through) and the ball's track build up over the match (mud gets footprints too). The ball slows in the snow and barely bounces. Players can lose their footing on a sharp turn at speed ("SLIPPED!": down for a moment, and he loses the ball if he had it), about 3 times a match; the odd slip in the rain too. Keepers have slightly colder hands. Pictures: [snow match](nightly/2026-11-30/weather-snow.png), [the orange ball](nightly/2026-11-30/weather-snow-orange-ball.png), [forecast](nightly/2026-11-30/weather-forecast-snow.png).
- **Boots in the weather.** On a dry day every boot style is still the same. In rain, mud or snow some grip better (a touch quicker, half as many slips) and some worse (a touch slower, more slips): Classic never changes; Speed is good in the wet, poor in mud and snow; Classic Leather is good in mud and snow; Power is good in mud, poor in the wet; Sock is good in the wet, poor in snow; Street is poor in rain and mud but good in snow (like trainers). The Look Studio shows WET / MUD / SNOW under each boot style ([picture](nightly/2026-11-30/boot-grip-studio.png)), and the forecast names the BEST BOOTS for the day. Computer players are seeded a mix of styles, so it cuts both ways.
- Tested: 8 snow matches (about 3.8 goals and 3 slips a match; players in poor-grip boots slip more), 4 rain, 4 random-weather; screenshots of the pitch, ball, studio and forecast. No stalled restarts.
- Page versions: started from **1796083782-d2e6**, published **1796084505-1e0b** (live). To roll back, republish 1796083782-d2e6.
- For the developer chat: notes/conversion-notes.md, Round 24.

## 30 Nov 2026, late night (Pixel Soccer project chat, not a nightly run): headers, volleys and weather

**Short version:** both of Barry's picks, published and tested (zero errors).
- **Headers and volleys feel special.** A ball met in the air at goal gets its own move: a jumping HEADER (arms out, a dull leather THOCK and a grunt), a DIVING HEADER for a low ball (flat out, lands on the grass), a VOLLEY (leg high, a deep THUMP with a crack), a SCISSOR KICK at waist height (side-on in the air) and, now and then, a BICYCLE KICK when a ball comes over his head with his back to goal (upside down, the game stops for a beat, the crowd gasps). The acrobatic ones are harder to aim. Each has its own goal calls ("A BICYCLE KICK!!! GOAL OF THE SEASON!"). [Picture of the five moves](nightly/2026-11-30/headers-volleys-poses.png).
- **Weather matches.** About one match day in three: **RAIN** (the pitch darker with puddles, rain falling and its hiss, the ball skids on and a pass rolls about a quarter further, slide tackles go further, keepers spill more) or a **HEAVY PITCH** (mud in the goalmouths and down the middle, flecks flying, the ball dies and rolls about a quarter shorter, barely bounces, everyone a step slower and tiring faster). The commentators mention it at kickoff. Season games show the **forecast** on the pre-match screen; Quick Play has a **WEATHER** pick (random or choose); **Settings > Gameplay > WEATHER** can keep every match clear. Your BALL FEEL settings are never changed: the weather sits on top for that match. Pictures: [rain](nightly/2026-11-30/weather-rain.png), [heavy pitch](nightly/2026-11-30/weather-heavy-pitch.png), [forecast](nightly/2026-11-30/weather-forecast.png), [Quick Play pick](nightly/2026-11-30/weather-quickplay.png).
- Tested: 21 computer-vs-computer matches (6 clear-weather with the new moves, 5 rain, 5 heavy, 5 random): goals about 2.4 a match in rain, 3.8 heavy, 4.2 random; headers and volleys 2 to 3 a match; no stalled restarts; poses checked frame by frame; season forecasts and menus. Zero page errors.
- Page versions: started from **1796082717-92a9**, published **1796083782-d2e6** (live). To roll back, republish 1796082717-92a9.
- For the developer chat: notes/conversion-notes.md, Round 23.

## 30 Nov 2026, night (Pixel Soccer project chat, not a nightly run): the ball rolls like it's on grass

**Short version:** the ball used to lose the same share of its speed every moment, which is how a puck slides on ice: quick passes faded fast, then the ball crept along for seconds. Now it rolls like a ball on grass: it holds its pace, then grips and stops. Passes still reach their man in the same time and roll about as far, but a hard pass now stops in about 2.5 seconds instead of 5.
- **Landings:** a driven ball skids on when it lands; a high chip checks up with backspin and stops within a few yards; small hops before it settles.
- **Curled passes:** hold a direction well across your pass (like bending a shot) and it curls. Straight passes are unchanged.
- **Settings > BALL FEEL:** pick the pitch: GRASS (the new default), FAST PITCH (short dry grass, the ball runs on), HEAVY PITCH (long wet grass, passes need weight) or CLASSIC (the old feel). Sliders fine-tune it, and the page tells you in yards and seconds what a pass does. Saved on this device. [The BALL FEEL page](nightly/2026-11-30/ball-feel.png).
- **Fixed on the way:** on grass a ball could now stop dead inside a keeper box, where only the keeper may go, and the keeper didn't come for a ball that wasn't rolling towards his goal (one test match had the ball sit there for most of a half). Keepers now always collect a dead ball in their own box.
- Tested: rolling distances on all four pitches, chips and driven balls landing, curled passes, about 60 computer matches across the pitches (goals 4 to 6 a match, same as before; the ball never stuck after the fix), zero page errors.
- Page versions: built on the other chat's **1796081424-47bc** (aimed throw-ins, set pieces), published **1796082367-afe8**. To roll back just this, republish 1796081424-47bc, or simply pick CLASSIC in BALL FEEL.
- For the developer chat: notes/conversion-notes.md, Round 21.

## 30 Nov 2026, night (Pixel Soccer project chat, not a nightly run): set pieces, part 2

**Short version:** Barry said yes to all three set-piece ideas; all built, published and tested (zero errors).
- **Aimed throw-ins:** your throw-ins show targets like corners: DOWN THE LINE, INFIELD, BACK, and LONG THROW into the box when you're near their goal. The player holds the ball over his head and throws it (no kick sound); a teammate runs onto it. PASS still plays a quick one.
- **The computer shows its set piece:** before the computer takes a corner or free kick, a red ring and label (SHOT!, NEAR POST, FAR POST, MIDDLE, KEEPER UP!) show where it's going: about 0.75 s on Easy, 0.5 s on Normal, 0.35 s on Hard. Time to get a man there.
- **Set-Piece Training** (Challenges & Drills > Shooting): 5 free kicks over a two-man wall and 5 corners into a crowded box, against a keeper. Medals at 2 / 4 / 6 goals. A test bot picking targets at random scores about 1 in 8; picking the open target about 3 in 10.
- **Fixed:** free kicks after a foul came in through a different route and never got the wall or your aiming menu. They do now. Also, the near-post and far-post targets moved just outside the keeper box: inside it the keeper caught every single one (26 of 26 in testing).
- Pictures: [throw-in](nightly/2026-11-30/throw-in-aim.png), [computer corner warning](nightly/2026-11-30/cpu-corner-warning.png), [computer free kick warning](nightly/2026-11-30/cpu-free-kick-warning.png), [foul free kick with the wall](nightly/2026-11-30/foul-free-kick-wall.png), [training ground](nightly/2026-11-30/set-piece-training.png), [drill card](nightly/2026-11-30/set-piece-training-card.png).
- Tested: 13 computer-vs-computer matches (about 3.5 goals a match; walls now go up in real matches), 140 bot reps of Set-Piece Training, throw-in, foul free kick and computer warning checks. No stalled restarts.
- Page versions: started from **1796080584-1b6e**; the desk chat published 1796080929-9a6f meanwhile (merged, no conflicts); published **1796081424-47bc** (live). To roll back just this, republish 1796080929-9a6f.
- For the developer chat: notes/conversion-notes.md, Round 20.

## 30 Nov 2026, evening (Pixel Soccer project chat, not a nightly run): BALL TALK LIVE grows up

**Short version:** the broadcast desk on the season hub now has everything Pixel Hockey's show has, rewritten for soccer, plus three soccer extras. All published in three steps, all tested (zero errors).
- **New co-hosts** (Barry's picks, same as hockey): Sterling Vance (the snob in oatmeal), Deb Kowalchuk (23 years a youth-soccer mom, orange slices at the desk), Skip Merriweather (41 years the groundsman, on the mower, backs Bone on the saucers), Todd Pruitt (everything is rigged) and Brooke Lindqvist (the 19-year-old intern). Each has their own voice and their own way of needling Bone. [The new co-hosts](nightly/2026-11-30/desk-new-cohosts.png).
- **Looks that change:** T's facial hair changes every few shows (clean-shaven with a tuxedo on big nights); Mr Anderson's beard changes, and some nights he does the Replay Centre in a club's shirt (the league leader, or the favourite on a final). [Anderson's shirts](nightly/2026-11-30/desk-anderson-shirts.png).
- **The studio** changes colour and background with the season (special nights like the Opening Invitational, rivalry nights, finals).
- **About four times the banter:** Bone's wife (hates every suit, secretly loves them), T at 52 getting dad-age jokes, Anderson's brawn over brain, and each co-host's own running jokes. Jokes are dealt like cards, so none repeats until the rest have been told. [A whole show, start to finish](nightly/2026-11-30/desk-show.png).
- **New for soccer:** Bone reacts the show after you change your look in the Look Studio (a loud new kit makes him jealous); a **Golden Boot race** every third show (the league's top 3 scorers); and on the STRICT or LENIENT referee setting, the hosts joke about the card-happy (or whistle-shy) refs.
- **In matches, Deb and Skip call the big moments out loud** (goals, penalties, cards, breakaways, the woodwork, headers, kickoffs); the crowd dips under them and the other one sometimes adds a word after a goal. Their name shows on the caption. Settings > Audio: COMMENTARY VOICES (on/off) and COMMENTARY VOLUME. [Deb calls it](nightly/2026-11-30/booth-deb-calls-it.png).
- Tested: 60 game days of shows, every co-host on the desk, whole shows played through, kit / referee / Golden Boot segments, 6 full computer matches with the commentary on (2 to 9 goals a match), switching it off. Zero page errors.
- Page versions: built on **1796079934-20f4**; published 1796080466-b614 (cast, looks, studio, banter), 1796080584-1b6e (kit reaction, Golden Boot, referee jokes) and **1796080929-9a6f** (commentary, live). To roll back everything here, republish 1796079934-20f4.
- For the developer chat: notes/conversion-notes.md, Round 19.

## 30 Nov 2026, evening (Pixel Soccer project chat, not a nightly run)

**Short version:** two things Barry asked for, published and tested (zero errors). **Set pieces you aim:** on your corners and close free kicks, target rings appear in the box; LEFT / RIGHT picks near post, far post or the penalty spot (or SHOOT from a close free kick), SHOOT or LOFT sends it, PASS still plays it short. Your nearest teammate runs onto the spot you picked. Close free kicks get a two-man wall. **Club chants:** every club's fans sing their own short chant (8 original tunes, with the club's name in the words) when the crowd gets going and after goals; the away end sings theirs too. You pick yours in CUSTOMIZE > IDENTITY > TERRACE CHANT, with a HEAR IT button.
- Pictures: [free kick: aiming and the wall](nightly/2026-11-30/free-kick-aim-and-wall.png), [picking the chant](nightly/2026-11-30/studio-terrace-chant.png); sound: [club chants](nightly/2026-11-30/club-chants.mp3).
- **The Look Studio chat published (version 1796077705-eef0) in the middle of this round.** This chat synced its files first, merged, and moved the chant picker into the new studio (the old team editor where it first went is no longer used). The studio now also keeps the chant when it saves, and so does teamIdentity(), so the picked chant reaches the match.
- Tested: 8 + 5 + 3 computer-vs-computer matches on the merged build and 8 on the live build side by side (about 3 to 4 goals a match on both; the difference is normal match-to-match swing), keyboard set-piece tests, the studio chant picker (pick, save, carried into the match). Zero page errors; no restart stalls (the longest pause, about 13 s, happens on the old build too: a penalty).
- Page versions: started from **1796077705-eef0**, published **1796079934-20f4** (live). To roll back, republish 1796077705-eef0.
- Still open: see NIGHTLY-LIST.md (ball physics, the broadcast desk; three new ideas under "Ask Barry first").
- For the developer chat: details in notes/conversion-notes.md, Round 19.

## 30 Nov 2026, late afternoon (Pixel Soccer project chat, not a nightly run)

**Short version:** your team's whole look is now in one place, the **Look Studio**, like in Pixel Hockey. On the season hub, **CUSTOMIZE** opens it (GEAR opens it on the Player Gear tab). Tabs: IDENTITY (name, crest, badge), COLOURS, KITS (each kit's colours, shirt back and details, plus a pattern picker shown on a player), PLAYER GEAR (each player, with presets shown on him), STADIUM and SAVED LOOKS (keep whole looks on your account, share them as a code). The preview shows the team, the shirt back, or your kit ON THE PITCH next to any opponent, with a warning when the two are hard to tell apart. Nothing changes until SAVE. My Club uses the same studio, so club players can each have their own boots and look, and the club wears full home / away / alternate kits.
- Pictures: [identity](nightly/2026-11-30/look-studio-identity.png), [kits](nightly/2026-11-30/look-studio-kits.png), [player gear](nightly/2026-11-30/look-studio-gear.png), [on the pitch](nightly/2026-11-30/look-studio-pitch.png).
- Tested: every tab and gear part for an outfield player and a keeper, the keeper shirt shop, saving, share codes, the new-franchise path, My Club, part of a club match: zero page errors.
- Page versions: built on the other chat's **1796077631-eb90** (first touch, terrace chants), published **1796077705-eef0**. To roll back just this, republish 1796077631-eb90.
- For the developer chat: notes/conversion-notes.md, Round 18.

## 30 Nov 2026, afternoon (Pixel Soccer project chat, not a nightly run)

**Short version:** a big polish round, all published and tested (zero errors). The pitch is now the 3v3 tour size (40 x 30 yards) with one keeper box per goal. Tackling has arcade rules and a new REFEREE setting (Lenient / Normal / Strict). Players run with real footwork (planted feet, touches in stride, plant-and-swing kicks) and show foot "tells" before jukes and slide tackles, side-on when running across. Boots are wider, with six boot styles that each have their own kick sound (Sock boots unlock at 15 Quick Play wins, Street boots at 3 Daily Challenge wins, each with a "new boots" reveal). Shirts have names and numbers on the back with number styles per kit. Keepers now come out and catch crosses, shouting "KEEPER'S!" (a real shouted voice), and the crowd goes OOOH when they pluck one. The terraces chant OLE! on passing moves and do the thunder clap for home corners. Players can take a first touch into space.
- Pictures: [pitch](nightly/2026-11-30/pitch-40x30.png), [footwork](nightly/2026-11-30/footwork-strip.png), [side-on run](nightly/2026-11-30/side-on-run.png), [referee setting](nightly/2026-11-30/referee-setting.png), [boot styles](nightly/2026-11-30/boot-styles.png), [boot reveal](nightly/2026-11-30/boot-reveal.png), [shirt backs](nightly/2026-11-30/jersey-backs.png), [kit editor](nightly/2026-11-30/kit-editor-shirt-back.png), [OLE](nightly/2026-11-30/ole-chant.png); sounds: [keeper call](nightly/2026-11-30/keeper-call-and-crowd.mp3), [chants](nightly/2026-11-30/terrace-chants.mp3).
- Tested: about 40 computer-vs-computer matches across the rounds (3 to 5 goals a match), keyboard-played matches, the Settings and kit screens, unlock checks.
- Page versions: started from **1795672662-d6e8**; published 1796072672-858f, 1796073560-5f58, 1796075173-5f95, 1796075638-ac8c, 1796075763-672f, 1796076084-a94e, 1796076691-ff7b, 1796077087-0cbf, 1796077429-f169, 1796077618-a2c4 and **1796077631-eb90** (live). To roll back everything, republish 1795672662-d6e8.
- For the developer chat: details in notes/conversion-notes.md, Round 17.

## 25 Nov 2026, evening (Pixel Soccer project chat, not a nightly run)

**Short version:** bigger goals, as Barry asked: about 20% wider and taller. Keepers reach further to match, so a good keeper can still get across to the posts, and only keepers with good reflexes jump high enough for the top of the bar. Goals went from about 5 to about 6 a match. Published, zero errors.
- [Before (left) and after (right)](nightly/2026-11-25/bigger-goals.png).
- Tested: 10 computer-vs-computer matches (6.1 goals a match), one-on-one shot tests, a real-time match with intro and celebrations, a season sim.
- Page versions: started from **1795583122-8d57**, published **1795672662-d6e8**. To roll back, republish 1795583122-8d57.

## 24 Nov 2026, last thing (Pixel Soccer project chat, not a nightly run)

**Short version:** bigger, more detailed boots, as Barry asked: an ankle collar, laces, a toe pointing outward, the stripes down the side and a studded sole. [Picture](nightly/2026-11-24/boots.png). Published, zero errors (3 computer matches, a real-time match with intro and celebrations, gear screens).
- Page versions: started from **1795581487-cef7**, published **1795583122-8d57**. To roll back, republish 1795581487-cef7.

## 24 Nov 2026, later still (Pixel Soccer project chat, not a nightly run)

**Short version:** slimmer waists, as Barry asked. The shirt now tapers from the chest to a narrow waist, and the shorts and legs are slimmer too, so players have an athletic V shape. Keepers match. Published, zero errors.
- [Before (top) and after (bottom)](nightly/2026-11-24/slim-waist.png).
- Tested: 4 computer-vs-computer matches, a real-time match with intro, goal card and three stars, a season sim, and the gear screens: no page errors.
- Page versions: started from **1795580776-74a0**, published **1795581487-cef7**. To roll back, republish 1795580776-74a0.

## 24 Nov 2026, late night (Pixel Soccer project chat, not a nightly run)

**Short version:** as Barry asked, players are now a little taller and slimmer, and keepers have exactly the same build, just with gloves. Referees and bench players match. The pixels stay sharp. Published, zero errors.

### What I did
- Every player, keeper, referee and bench player is about 12% taller and 14% slimmer, standing on the same spot. [Before (left) and after (right)](nightly/2026-11-24/taller-slimmer.png).
- The ball still sits at the player's feet.
- Small wording fixes: the first-goal unlock is orange **sock** tape, the first-win unlock is purple **boot stripes**, and the legends screen says "Keeper shirt" instead of "Mask".

### Health
- 4 computer-vs-computer matches, a real-time match with intro, goal card and three stars, a 115-game season sim, every menu screen and the gear screens: no page errors (the Dream Builder note from earlier still applies).
- Speed: about 1 to 3 thousandths of a second more per frame in testing, too little to notice.

### What Barry should check
- Play a match and see if the new build feels right. It's one setting, so it's easy to make them even taller or slimmer.

### Page versions
- Started from **1795579059-7bca**, published **1795580776-74a0**. To roll back, republish 1795579059-7bca.

## 24 Nov 2026, night (Pixel Soccer project chat, not a nightly run)

**Short version:** every player and all the customisation are now football kit. Player cards show footballers instead of hockey helmets and goalie masks. The gear menus offer boots, socks, shorts, shirts, shin pads, sock tape and extras, and keepers get shirt designs (52 of them) instead of masks. Published, zero errors.

### What I did
- **Player cards:** a footballer's head with his hairstyle, plus a headband, keeper cap or snood if he wears one. Keepers wear their own shirt. [Portraits](nightly/2026-11-24/portraits.png).
- **Player Gear & Look:** Boots (11 colours, gold boots unlocked by the Golden Boot award), Boot stripes, Shin pads, Sock tape and Extras (wristbands, taped wrists, snood, long undershirt, keeper cap, armband). [Boots page](nightly/2026-11-24/gear-boots.png).
- **Team kit (Team Look > Uniforms):** shirt fit (long or short sleeves, polo or laced collar), shorts colour and style (retro short-shorts, long and baggy, cycling shorts under), socks (rolled down showing the shin pads, over the knee, hoops, stripes), gloves and headbands.
- **Keepers:** the Mask Studio is now the **Keeper Shirt Studio**: 52 shirt designs (tiger, shark teeth, galaxy, hornet, camo, flames and more) with the same shop, legendary unlocks and paint shop. Keepers also pick glove colours and glove designs. [Keeper Shirt Studio](nightly/2026-11-24/keeper-shirt-studio.png).
- **Hair:** three new hairstyles: mohawk, man bun and shaved.
- **Variety:** every player now wears his own boots, stripes, sock tape and extras, the same every season.
- [All the kit options on players](nightly/2026-11-24/kit-options.png).
- Old saves load fine: any old hockey item turns into the football default.

### Health
- 4 computer-vs-computer matches, a real-time match with intro, goal card and three-stars outro, a 115-game season sim, every menu screen, and the gear, keeper shirt and uniform screens: no page errors.
- Found, already there before tonight: the Dream Builder screen errors if opened directly without a player. The normal menus always open it with one.

### What Barry should check
- Season > Gear & Look: step through the parts for an outfield player and for a keeper.
- Team Look > Uniforms: try the shorts and socks styles.
- Look at a few player cards (roster, draft).

### Page versions
- Started from **1795577594-2097**, published **1795579059-7bca**. To roll back, republish 1795577594-2097.

## 24 Nov 2026, later evening (Pixel Soccer project chat, not a nightly run)

**Short version:** the commentary no longer sounds like hockey. I read every commentary line and big-screen ad and rewrote about 25 that still did, plus a few menu labels. I also fixed the in-match report button, which was covering the middle of the scoreboard. Published, zero errors.

### What I did
- Took the commentary item on the list and marked it taken first.
- Rewrote, for example:
  - "he was in the blue paint" is now "he went through the keeper"
  - "kicks it away with the pad" is now "saved with his feet"
  - "what a snipe" is now "what a strike"
  - "he loses the handle" is now "heavy touch! He loses it!"
  - "over the net and off the back hoardings" is now "over the bar and into the net behind"
- Big screen: "sharper every shift", "cold pitch" and "taste the pitch" now read like football ads. The Winter Classic tournament is now The Boxing Day Classic.
- Menus:
  - "PP / PK challenge" (in football PK means penalty kick) is now Overload / Hold Out.
  - "Organ" sound options are now "Band".
  - "Harder punches" is now "harder challenges".
  - "Odd-man rushes" are now "counter-attacks".
- **Bug fixed:** the little report flag in matches sat on top of the scoreboard's middle label on sharp screens. It now sits just to the right. [Picture](nightly/2026-11-24/scoreboard-report-button.png).
- Noticed, left for the Look Studio item: hockey gear in the cosmetics (keeper masks, cages, a "Gold Visor" reward).

### Health
- 7 computer-vs-computer matches, a real-time match with intro, goal card and three-stars outro, a 115-game season sim, the Overload challenge, and the Challenges, Arena, main menu and Settings screens: no page errors.

### What Barry should check
- Play a match and listen to the commentary.
- Start a challenge from Challenges & Drills: the scoreboard should read OVERLOAD with the flag button beside it, not on top.

### Page versions
- Started from **1795575974-d33a**, published **1795577594-2097**. To roll back, republish 1795575974-d33a.

## 24 Nov 2026, evening (Pixel Soccer project chat, not a nightly run)

**Short version:** the pitch is now edged like a football ground: straight advertising hoardings that meet at square corners, in a dark steel frame, with no yellow hockey kick strip. Published, zero errors.

### What I did
- Took the top item on the list (hoardings) and marked it taken first.
- The pitch's corners were the rink's rounded corners. They're now square. They sit behind the goal lines, so nothing changes while the ball is in play.
- The default boards were white hockey boards with a yellow strip along the bottom. They're now a dark steel frame around the adverts. No board style has the yellow strip any more.
- In Arena > Hoardings, the default is now called **Steel frame**.
- Picture: [the far end with the new hoardings and the net](nightly/2026-11-24/hoardings.png).

### Health
- 4 computer-vs-computer matches, a real-time match with intro, goal card and three-stars outro, a 115-game season sim, and the Arena, main menu and Settings screens: no page errors.

### What Barry should check
- Play a match and look at the corners and the far end.
- Season > Arena > Hoardings: Steel frame, Vintage wood, All black and Digital LED should all look right.

### Page versions
- Started from **1795571054-dfe0**, published **1795575974-d33a**. To roll back, republish 1795571054-dfe0.

## 24 Nov 2026, afternoon (Pixel Soccer project chat, not a nightly run)

**Short version:** the hockey glass is gone. Behind the far goal there's now a football-style ball-stop net: a straight run of netting on posts, standing in front of the fans, and it ripples when a shot flies over the bar. Published, zero errors.

### What I did
- Took the top item on the list (the hockey glass) and marked it taken first.
- The old "glass" (already drawn as netting) curved round the rink's corners on posts like hockey glass, and sat behind the crowd, so only a dark band showed. Now:
  - **One straight net behind the far goal**, about as wide as the penalty box, on seven posts with a sagging top cable. Nothing round the corners or down the sides.
  - **It stands in front of the fans** behind that goal, so you see them through the mesh.
  - **A shot over the bar ripples it.**
  - **Arena menu > Ball-stop nets** (White / Black / Gold) changes its colour, and the menu's preview shows it.
- Pictures: [the net, still and rippling](nightly/2026-11-24/ball-stop-net.png), [the Arena menu preview](nightly/2026-11-24/arena-preview.png).
- Added a new item to the list: the hoardings still have the rink's rounded corners and white hockey boards.

### Health
- 5 computer-vs-computer matches, a real-time match with intro, goal card and three-stars outro, a 115-game season sim, and the Arena, main menu and Settings screens: no page errors.
- Goals were about 5 a match, as the nightly run found. That question is still under "Ask Barry first".

### What Barry should check
- Play a match and look at the far end: the net behind the goal, and blaze one over the bar.
- Season > Arena > Ball-stop nets: try White, Black and Gold.

### Page versions
- Started from **1795533811-0755**, published **1795563851-4b63**. To roll back, republish 1795533811-0755.

## Night of 24 Nov 2026 (run at 04:10 Dawson Creek time)

**Short version:** published a fixed build. The half-time clock bug from last night is fixed (every match now starts its first half on the full time, and your very first game really gets one-minute halves). I also fixed two wording slips and replaced two leftover hockey pictures: the main-menu backdrop and the Settings camera preview now show a grass pitch instead of an ice rink. Zero errors in testing. Goals are running high (about 5 a match), which needs your call.

### Health (tests and errors)
- **Page errors:** none, across 24 computer-vs-computer matches, a keyboard-controlled match, every main menu and a new franchise with 3 simulated games. (The only failed load is the missing browser tab icon, which is harmless.)
- **Restarts never got stuck:** 65 throw-ins, free kicks and corners in the final 10 matches, plus kickoffs, goal kicks and penalties. The longest anyone stood over a restart was under 1 second of play; the longest stoppage of any kind was about 9 seconds (a goal celebration).
- **Clock:** all 24 matches started their first half at 1:40, including every match played straight after another one. Before the fix, matches after the first started on 0:00.
- **Your first game:** Quick Play started with one-minute halves (1:00 on the clock), as promised.
- **Goals:** about **5 a match** (4.8 over 12 matches, 5.5 over 10; one 9–5 thriller), well above the 2–3 target.
- **Season mode:** created a franchise, ran the draft lottery, auto-drafted and simulated 3 games. No errors; the results screen and the hub both show the record as wins-draws-losses.

### What I did
- Fixed: half-time clock not reset at the start of a match; results screen record order (now wins-draws-losses); How to Play "is a penalty" → "is a foul"; main-menu backdrop now a grass pitch; Settings camera preview now a green pitch with its two penalty boxes.
- Couldn't open the to-do list (no access to the repository it was pointed at).

### What Barry should check
- Play two Quick Play games in a row: both should start their first half at the full time.
- Main menu and Settings > Gameplay: grass, not ice.
- Season mode: the record on the results screen and the hub read the same way.

### Questions for Barry
- Goals are about 5 a match (target 2–3). Bring it down now, or play first and decide? (Now on the list under "Ask Barry first".)

### Page versions
- Started from 1795505280-8255, published 1795533811-0755 (version 7). To roll back, republish 1795505280-8255.

### For the developer chat (technical)
- js/engine.js (newGame: `S.clock = S.periodLen; S.saidMin = false; S.comm = null;` moved out of a comment), js/season2.js line 82 (`st.w-st.otl-st.l`), js/ui.js (help text; drawCamPreview grass + PEN boxes), js/music.js (MenuBG.draw: pitch, ball).
- Not changed: season2.js line 282 "Your record over them: w-l" leaves out draws (now on the list).

## Night of 23–24 Nov 2026 (run at 00:40 Dawson Creek time)

**Short version:** tested only, no changes made (the page had changed 12 minutes before the run). Zero errors, one real bug found: the first half often started with the wrong time on the clock (fixed by the 04:10 run). 20 computer-vs-computer matches, a keyboard match, menus and 6 simulated season games; 3.8 goals a match over 10 matches. Page left at 1795505280-8255.
