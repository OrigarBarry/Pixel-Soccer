# Pixel Soccer: to-do list

The nightly run takes the top unticked item under "Next up". Barry and his chats edit this list. Anything under "Ask Barry first" is never built until Barry decides.

## Next up
(Everything below is done as of 30 Nov night. New ideas go here or under "Ask Barry first".)
- [ ] **ON HOLD (Barry, 3 Dec: no new features while the code is reorganised; see ARCHITECTURE-INITIATIVE.md). The nightly run skips this until Barry lifts the hold.** **Half-time show instead of the Mower** (Barry, 30 Nov, from the Pixel Lacrosse chat): replace the half-time pitch mowing with a show, like Pixel Lacrosse's intermission: the home club's dance squad (cheerleaders with pom-poms in the club colours) runs out of the tunnel, does a routine at the centre circle (formations, jumps, kicks, a toss at the end), and runs off while the big screen shows the highlights. Pixel Lacrosse's version is `game/js/laxcheer.js` in OrigarBarry/Pixel-Lacrosse (page 1796098414-c07a or later): it plugs into `startIntermission` / `interTick` in arena.js and the depth-sorted draw list in engine.js, and the Alien Ice Crew secret still takes over now and then. Keep Skip the groundsman's desk banter (he can grumble about the dancers on his grass). Update How to Play and the half-time bar text.
- [x] **From Pixel Hockey (compared 24 Nov with hockey page version 1795563867-b742), one at a time:**
  - [x] **Real-name guard:** *(done 24 Nov, version 1795570671-461c)* generated players never share a full name with a famous real player. Hockey uses NHL names; soccer needs a list of famous footballers (realnames.js).
  - [x] **Small screen fixes:** *(done 24 Nov, version 1795570671-461c)* coach tips sized to the real text, never more than two pop-up messages piled up, help lines as "plain sentence, details underneath", side-screen captions and star card text that no longer wrap or get cut off (coach.js, broadcast.js, help.js, index.html).
  - [x] **Smaller saves that never lose anything:** *(done 24 Nov, version 1795570913-2b76: saves about 5x smaller; round-trip, old-save and storage tests pass in this browser; the account-storage path is hockey's, untested here)* season saves compressed (about 5 times smaller), and old records go to a "vault" instead of being deleted (store.js, league.js). Old saves must still load.
  - [x] **Highlights kept until you delete them:** *(done 24 Nov, version 1795571007-98ff)* with DELETE and SELECT in League History > Highlights (legacy.js, present.js, league.js).
  - [x] **"While you were away" card:** *(done 24 Nov, version 1795571054-dfe0)* everything that happened since you last looked, biggest moments first (ui2.js).
  - [x] **Jersey backs:** *(done 30 Nov, version 1796076084-a94e)* a player's shirt back with his name and number on cards, captions and the scoreboard; each kit picks its number style (plain, shadow, outline) and colour (clubjersey.js, sprites.js, art.js, scenery.js, broadcast.js, present.js).
  - [x] **The Look Studio:** *(done 30 Nov, version 1796077705-eef0)* one screen for identity, colours, kits, player gear, stadium and saved looks with share codes (studio.js); also used by My Club. Its IDENTITY tab also holds the club's TERRACE CHANT picker (30 Nov evening, 1796079934-20f4).
  - [x] **Broadcast desk:** *(done 30 Nov, versions 1796080466-b614, 1796080584-1b6e, 1796080929-9a6f)* Barry's new co-hosts (Sterling; Deb, the youth-soccer mom; Skip, the groundsman; Todd; Brooke) with their own voices; T's and Mr Anderson's changing looks (Anderson sometimes in a club's shirt); a studio set that changes with the season; about four times the banter, dealt so jokes don't repeat; Bone reacts to your new kit; a Golden Boot race segment; referee-setting jokes; and in matches Deb and Skip call the big moments out loud (Settings > Audio: COMMENTARY VOICES on/off and volume).
  - Skipped (hockey only): fight changes (players fired up / rattled after a fight).

- [x] **Football feel** *(from the old list)*, piece by piece:
  - [x] **Keeper positioning and saves:** one keeper box he plays in (30 Nov, 1796072672-858f); keepers come out and catch crosses with a shouted "KEEPER'S!" and a crowd OOOH (30 Nov, 1796076691-ff7b and 1796077087-0cbf).
  - [x] **First touch:** take a pass in your stride by holding a direction (30 Nov, 1796077618-a2c4).
  - [x] **Crowd and chants:** OLE! on passing moves, the thunder clap for home corners, football shouts (30 Nov, 1796077429-f169); **every club has its own sung chant** (8 original tunes), fans pick theirs in CUSTOMIZE > IDENTITY > TERRACE CHANT (30 Nov evening, 1796079934-20f4).
  - [x] **Set pieces:** you aim your own corners and free kicks (near post / far post / penalty spot, or SHOOT from a close free kick), a teammate attacks the spot, and a two-man wall lines up for close free kicks (30 Nov evening, 1796079934-20f4).
  - [x] **Set pieces, part 2** (Barry, 30 Nov evening, 1796081424-47bc): **aimed throw-ins** (down the line / infield / back, and a long throw into the box near their goal; thrown from over the head, no kick); **the computer shows its target** (a red ring and label: SHOT!, NEAR POST, FAR POST, MIDDLE, KEEPER UP!) for about half a second before its corners and free kicks; **Set-Piece Training** in Challenges & Drills > Shooting (5 free kicks, 5 corners, medals at 2 / 4 / 6 goals); and a **fix**: free kicks after a foul now get the wall and your aiming menu too (before, only out-of-play restarts did).
  - [x] **Ball physics:** *(done 30 Nov, 1796082367-afe8)* grass friction (the ball holds its pace, then grips and stops: no more ice-like crawl); a driven ball skids on when it lands, a chip checks up; small hops before it settles; curled passes (hold a direction well across the pass); Settings > BALL FEEL with GRASS (default), FAST PITCH, HEAVY PITCH and CLASSIC (the old feel), plus sliders. Keepers now always collect a dead ball in their own box. Still open as ideas: headers and volleys off a bounce, wet-weather matches.

- [x] **Headers and volleys** (Barry, 30 Nov night, 1796083782-d2e6): five moves with their own poses and sounds: jumping HEADER, DIVING HEADER, VOLLEY, SCISSOR KICK, BICYCLE KICK (rare); the acrobatic ones stop the game for a beat, make the crowd gasp, are harder to aim and leave him on the grass; their own goal calls.
- [x] **Weather matches** (Barry, 30 Nov night, 1796083782-d2e6): about 1 match day in 3 is RAIN (ball skids on, slides go further, keepers spill) or a HEAVY PITCH (ball dies in the mud, legs tire, a step slower). Puddles and falling rain with its sound, or mud with flecks flying. Season games show the forecast before kickoff; Quick Play has a WEATHER pick; Settings > Gameplay > WEATHER can keep every match clear.

- [x] **Snow days and boot grip** (Barry, 30 Nov late night, 1796084505-1e0b): SNOW is the fourth weather (about 1 match day in 14): white pitch with blue lines, orange ball, snow falling, footprints and slide scrapes that build up, players slipping on sharp turns (about 3 a match; a slip loses the ball). Boot grip in the weather is an OPTION (Settings > Gameplay > BOOT GRIP IN WEATHER, off by default, 1796085262-8058): when on, boot styles grip differently in rain, mud and snow, shown under each boot style in the Look Studio and as BEST BOOTS on the forecast.

## Ask Barry first
(Nothing waiting. Barry said yes to all three set-piece ideas on 30 Nov; see below.)

## Barry's decisions
- 30 Nov 2026 (later): **Boot styles stay cosmetic only by default.** Barry: boot grip in the weather becomes a Settings option (BOOT GRIP IN WEATHER), off unless the player turns it on. Done (1796085262-8058).
- 30 Nov 2026: **Snow days** (white pitch, orange ball, footprints, slips) and **boots in the weather** (boot styles grip differently on rough days; on a dry day they are still looks only). This changes the earlier "boot styles are cosmetic only" decision for weather matches. Done (1796084505-1e0b).
- 30 Nov 2026: **Headers and volleys that feel special** (a strike pose and a meatier sound) and **weather matches** (rain or a heavy pitch on some match days). Done (1796083782-d2e6).
- 30 Nov 2026: **Ball friction** ("ball friction is HUGE! go ahead"): replaced the agreed 0.983 with grass friction (BALL in engine.js, default pitch GRASS); the old feel stays selectable as CLASSIC in Settings > BALL FEEL.
- 30 Nov 2026: **Yes to all three set-piece ideas:** aimed throw-ins, the computer showing its set-piece target for a moment, and a training ground for free kicks and corners. All done (1796081424-47bc).
- 30 Nov 2026: **Broadcast desk port:** the same new co-hosts as hockey; **Deb and Skip** are soccer's match commentators (hockey uses Kenji and Marcus); the show stays **BALL TALK LIVE**; add Bone reacting to your new kit, a Golden Boot race segment, and jokes about the referee setting.
- 30 Nov 2026: **Club chants:** each club's fans sing their own short chant with its own melody; a franchise's fans pick theirs. **Set pieces you control:** aim corners and free kicks near post / far post / short (penalty spot). Both done (1796079934-20f4).
- 30 Nov 2026: **Boot styles are cosmetic only**, each with its own kick sound; Claude picked the unlocks (Sock boot 15 Quick Play wins, Street 3 Daily wins) and colours. A boot reveal pop-up on unlock. **Keeper's shout** as a real voice plus a crowd ooh. Done.
- 30 Nov 2026: **Pitch = the 3v3 tour chart, 40 x 30 yards**, 5-yard centre circle. **One keeper box** that wraps the goal (goals stay the bigger size); only the keeper plays in it. Done.
- 30 Nov 2026: **Arcade contact + a referee setting** (Lenient / Normal / Strict): clean slides knock the ball loose and trip the dribbler legally; man first, from behind or late is a foul; not every foul is a card. Done.
- 30 Nov 2026: **Full footwork pass**: real run cycle, touches in stride, plant-and-swing kick, readable foot tells before jukes and slides. Done.
- 25 Nov 2026: **Bigger goals** ("a good bit bigger"), as long as a good enough keeper can still jump to reach them. Done: 34 x 19.
- 24 Nov 2026: **Goals stay high** (about 5 a match). Arcade scoring is fine; don't tune it down.
- 24 Nov 2026: **Keeper goes up for a last-minute corner** when his team is losing: yes, build it.
- 24 Nov 2026: **No video-review moment** for penalties (keeps the game moving).
- 24 Nov 2026: **Cup extra time stays as it is**: full extra time, then penalties (no golden goal).

## Found by the nightly run
- 24 Nov 2026 (chat): the in-match REPORT button (flag) sat on top of the scoreboard's middle label on sharp screens, covering it. It now sits just right of it on every screen. Fixed.
- 24 Nov 2026 (chat): the half-time mowing machine left the drawing state stacked up every frame (a line of code joined onto a note). Fixed.
- 24 Nov 2026 (chat): a restart could wait for ever if the big-screen replay or a referee never got set. Each wait now has a limit (12 s and 3 s).
- 24 Nov 2026: half-time clock not reset at the start of a match. Fixed.
- 24 Nov 2026: results screen showed wins-losses-draws. Fixed.
- 24 Nov 2026: How to Play said a big tackle from behind "is a penalty". Fixed ("is a foul").
- 24 Nov 2026: main-menu backdrop and Settings camera preview still showed an ice rink. Fixed (grass pitch).

## Done
- [x] **Box nets the ball goes into, and aiming check** (Barry, 30 Nov): real-looking nets with depth, a roof and a back net that ripples, a slightly taller frame; the goal itself is unchanged. Shots and the aim targets are now drawn at the real goal's heights. (30 Nov late night, version 1796100484-c589)
- [x] **Bigger goals** (Barry, 25 Nov): 34 x 19 (was 28 x 16). Keepers reach further in step, a top keeper still covers the posts by moving across, and only keepers with good reflexes jump high enough to reach the top of the bar. About 6 goals a match (was about 5). (25 Nov, version 1795672662-d6e8)
- [x] **Bigger, more detailed boots** (Barry, 24 Nov): 5 wide and 3 tall, with an ankle collar, laces, a toe pointing outward, side stripes and a studded sole. (24 Nov night, version 1795583122-8d57)
- [x] **Slimmer waist** (Barry, 24 Nov): the shirt tapers from the chest to an 8-pixel waist, with slimmer shorts and legs. Keepers too. (24 Nov night, version 1795581487-cef7)
- [x] **Taller, slimmer players** (Barry, 24 Nov): every player, keeper, referee and bench player is about 12% taller and 14% slimmer. Keepers have the same build as the outfield players, just with gloves. (24 Nov night, version 1795580776-74a0)
- [x] **Football kit and gear overhaul** (24 Nov evening, version 1795579059-7bca):
  - Player cards show footballers' heads: hair on top (eight styles), a headband or keeper cap if worn. No more hockey helmets, visors, cages or goalie masks.
  - Gear is all football: boots (11 colours), boot stripes, shin pads, sock tape, and extras (wristbands, taped wrists, snood, undershirt, keeper cap, armband).
  - Team kit: shirt fit (long or short sleeves, polo or laced collar), shorts colour and style (short, baggy, cycling), socks (rolled down showing shin pads, over the knee, hoops), gloves, headbands.
  - Keepers: the 52 mask designs are now keeper shirts. The Mask Studio is now the Keeper Shirt Studio, with the same shop, legends and paint shop. Keepers also get glove colours and glove-back designs.
  - Three new hairstyles: mohawk, man bun, shaved.
  - Every player has his own seeded boots, stripes, tape and extras.
- [x] **Commentary that still read like hockey:** a full sweep of every commentary line and the big-screen ads. About 25 lines rewritten (e.g. "blue paint", "pad save", "lost the handle", "what a snipe", the Winter Classic, "sharper every shift"), plus menu labels (PP/PK challenge, organ, harder punches, odd-man rushes). The broadcast desk's chat is left for its own item. (24 Nov evening, version 1795577594-2097)
- [x] **Hoardings:** square corners, a dark steel frame round the ad panels, no hockey kickplate; Arena option renamed "Steel frame" (24 Nov evening, version 1795575974-d33a).
- [x] 24 Nov 2026: Merged the old soccer list from the pixel-hockey repo (its soccer/ folder has since been removed there).
- [x] 24 Nov 2026 (project chat, version 1795563851-4b63): Hockey glass replaced by a straight ball-stop net on posts behind the far goal that ripples when a shot flies over; White / Black / Gold in the Arena menu.
- [x] 23 Nov 2026: Golden Boot trophy drawn as a gold boot.
- [x] 23–24 Nov 2026: Team crests and board icons with puck or stick designs now show a ball or a boot.
- [x] 24 Nov 2026 (chat, page version 1795564774-6935): **Keeper goes up for a last-minute corner.** Losing side, last 15% of the second half, added time or late extra time. He sprints up, the corner waits for him (defenders keep their distance), the cross often goes to him, and he races back if it's cleared. In 16 test corners the trailing side equalised 5 times and conceded into the empty net once.
- [x] 24 Nov 2026: **Added time and advantage tested** in 48 full CPU matches: added time +1 to +4 a half, no freezes, no errors. Advantage was too rare (1 foul in 15): now allowed anywhere outside the fouled side's own third, with a teammate as close to the ball as any opponent; it now comes up on about 1 foul in 4.
- [x] 24 Nov 2026: Head-to-head record now shows wins-draws-losses.
- [x] 24 Nov 2026: Today's Challenge: "Extra Attacker" became "Last Gasp" (no pulled keeper, 1:00 to play); "the third" → "the second half"; "they will pull their keeper" → "they will throw everyone forward".
- [x] 24 Nov 2026: "The Hammer" award is for the best tackler (it counts the TKL stat).
- [x] 24 Nov 2026: Browser tab icon: a little pixel soccer ball.
- [x] 24 Nov 2026: Wording pass: hockey terms players could see replaced with soccer ones.
- [x] 24 Nov 2026: Added time and advantage rules; three unwinnable achievements replaced; help updated.
- [x] 24 Nov 2026: Moved to its own repository (OrigarBarry/Pixel-Soccer).
