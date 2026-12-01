'use strict';
// ====================================================================
//  WEATHER MATCHES (Nov 30, Barry: "rain or a heavy pitch on some match days, so matches feel different")
//  Each match gets CLEAR, RAIN or a HEAVY PITCH. It changes the ball (on top of the pitch picked in Settings >
//  BALL FEEL, which it never overwrites), the players and the keepers for that match only, and it looks and sounds
//  the part: rain falling with splashes and puddles, or mud in the goalmouths with flecks flying.
//   - Season games: the forecast is fixed per game (seeded by season + game), shown on the pre-match screen.
//   - Quick Play: RANDOM, or pick it. Drills, challenges and test matches: always clear.
//   - Settings > Gameplay > WEATHER: OFF keeps every match clear (Quick Play's own pick still wins).
//  Engine hooks: WXF (engine.js: ball multipliers wxB, player speed, tiredness, slides, keeper rebounds and catches),
//  weatherStart / weatherStop (startMatch / leaveMatch), weatherTick (update), weatherGround / weatherSky (render).
// ====================================================================
const WEATHER = {
  clear: { name: 'CLEAR', icon: '☀', short: 'A DRY DAY', desc: 'A dry day on a good pitch.',
    fx: { ball: {}, spd: 1, stam: 1, slide: 1, reb: 0, spill: 0 } },
  rain: { name: 'RAIN', icon: '🌧', short: 'THE BALL SKIDS ON', desc: 'A wet, slick pitch: the ball skids on and runs further, slide tackles go further, and keepers spill more.',
    fx: { ball: { roll: 0.72, drag: 0.88, skidT: 1.8, skidRoll: 0.7, skidKeep: 1.06, checkKeep: 1.25, hop: 1.2 }, spd: 1, stam: 1.05, slide: 1.22, reb: 1.1, spill: 0.12 },
    say: ["IT'S POURING DOWN TONIGHT. A SLICK SURFACE: THE BALL WILL SKID ON.", 'WET, WET, WET. KEEPERS BEWARE: THIS BALL WILL BE SLIPPERY.', 'THE RAIN IS LASHING DOWN. EXPECT A FEW SPILLS AND SKIDDING TACKLES.'] },
  heavy: { name: 'HEAVY PITCH', icon: '🟫', short: 'THE BALL STICKS IN THE MUD', desc: 'Mud after a week of rain: the ball dies in the mud and barely bounces, legs tire faster and everyone is a step slower.',
    fx: { ball: { roll: 1.55, drag: 1.25, skidT: 0.4, skidKeep: 0.82, checkKeep: 0.75, hop: 1.8 }, spd: 0.94, stam: 1.3, slide: 0.85, reb: 0.4, spill: 0.04 },
    say: ["A HEAVY PITCH TONIGHT. THE BALL WILL STICK IN THAT MUD.", "IT'S A QUAGMIRE OUT THERE. LEGS WILL TIRE EARLY.", 'MUD IN BOTH GOALMOUTHS. PASSES WILL NEED SOME WEIGHT TONIGHT.'] },
  // (Nov 30, Barry) SNOW DAYS: a white pitch with the lines swept and painted blue, an orange ball, footprints that
  // build up over the match, snow falling, and players losing their footing on sharp turns now and then
  snow: { name: 'SNOW', icon: '❄', short: 'ORANGE BALL, WATCH YOUR FOOTING', desc: 'Snow on the pitch: an orange ball that slows in the snow and barely bounces, players can slip on a sharp turn, and keepers have cold hands.',
    fx: { ball: { roll: 1.4, drag: 1.15, skidT: 0.3, skidKeep: 0.8, checkKeep: 0.6, hop: 2.0 }, spd: 0.96, stam: 1.15, slide: 1.12, reb: 0.3, spill: 0.05, slip: 0.09 },
    say: ['SNOW AT KICKOFF! OUT COMES THE ORANGE BALL.', "IT'S A WINTER WONDERLAND OUT THERE. WATCH YOUR FOOTING, LADS.", 'THE GROUNDSTAFF HAVE SWEPT THE LINES. IT WILL BE SLIPPERY TONIGHT.'] },
};
WEATHER.rain.fx.slip = 0.015;                                                     // a wet pitch: the odd slip too
const WX_ODDS = [['clear', 0.64], ['rain', 0.18], ['heavy', 0.11], ['snow', 0.07]];
// (Nov 30, Barry) BOOTS IN THE WEATHER, an OPTION (Settings > Gameplay > BOOT GRIP IN WEATHER, S.bootGrip, off by
// default: boot styles are cosmetic only, Barry's rule). When on: on a clear day every style is the same; on a rough day some grip better.
// +1: a touch quicker (x1.03) and half as likely to slip; -1: a touch slower (x0.97) and slips more (x1.5).
const BOOT_GRIP = {
  classic: { rain: 0, heavy: 0, snow: 0, why: 'the all-rounder: never better, never worse' },
  speed:   { rain: 1, heavy: -1, snow: -1, why: 'light blades bite a wet top, but sink in mud and skate on snow' },
  leather: { rain: 0, heavy: 1, snow: 1, why: 'long screw-in studs: made for mud and snow' },
  power:   { rain: -1, heavy: 1, snow: 0, why: 'chunky studs dig into mud, but clog on a wet top' },
  sock:    { rain: 1, heavy: 0, snow: -1, why: 'snug and quick in the wet, cold and slippy in snow' },
  street:  { rain: -1, heavy: -1, snow: 1, why: 'a flat rubber sole: hopeless in mud, but like trainers in snow' },
};
const WX_GRIP_SPD = 0.03, WX_GRIP_SLIP = [1.5, 1, 0.5];
function wxGripLevel(p) { const k = WXS.key; if (k === 'clear' || !p || p.g || !S.bootGrip) return 0; const cut = typeof bootCutOf === 'function' ? bootCutOf(p) : 'classic'; return ((BOOT_GRIP[cut] || BOOT_GRIP.classic)[k]) || 0; }
function wxGrip(p) { return WXS.key === 'clear' || !S.bootGrip ? 1 : 1 + WX_GRIP_SPD * wxGripLevel(p); }   // engine.js baseSpeed
// the best boot styles for a weather (the pre-match tip)
function wxBestBoots(k) { if (!S.bootGrip) return []; return Object.keys(BOOT_GRIP).filter(c => BOOT_GRIP[c][k] > 0).map(c => String(GEAR_OPTS.bootcut[c] || c).replace(' ★', '')); }
const WX_KEYS = Object.keys(WEATHER);
// a number 0..1 from a string (the same string always gives the same number), or random
function wxRand(seed) {
  if (seed == null) return Math.random();
  let h = 2166136261; for (const ch of String(seed)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995) >>> 0; h ^= h >>> 15; return (h >>> 0) / 4294967296;
}
function weatherRoll(seed) { let r = wxRand(seed); for (const [k, p] of WX_ODDS) { if (r < p) return k; r -= p; } return 'clear'; }
// a season game's forecast (the pre-match screen and the match agree); null when weather is switched off
function weatherForGame(save, gid) {
  if (S.wxOn === false) return 'clear';
  const yr = save && save.season ? save.season.year : 0;
  return weatherRoll('wx:' + yr + ':' + (gid != null ? gid : 'exh:' + Math.floor(Date.now() / 3.6e6)));
}
// ---------- the match
const WXS = { key: 'clear', said: false, ground: null, groundKey: null, rain: null, drops: [], sound: null };
function weatherStart(cfg) {
  let k = cfg && WEATHER[cfg.weather] ? cfg.weather : null;
  if (!k) k = !cfg || cfg.mode || cfg.test || cfg.soOnly || S.wxOn === false ? 'clear' : weatherRoll();
  WXS.key = k; WXS.said = false; S.wx = k;
  const fx = WEATHER[k].fx;
  Object.assign(WXF, { ball: Object.assign({}, fx.ball), spd: fx.spd, stam: fx.stam, slide: fx.slide, reb: fx.reb, spill: fx.spill });
  WXS.ground = null; WXS.prints = null;                                          // built on the first frame drawn
  WXS.seed = Math.floor(wxRand((cfg && cfg.teams && cfg.teams.map(t => t && (t.nick || t.abbr)).join('-')) || 'x') * 1e9);
}
function weatherStop() {
  WXS.key = 'clear'; S.wx = 'clear';
  Object.assign(WXF, { ball: {}, spd: 1, stam: 1, slide: 1, reb: 0, spill: 0 });
  wxSound(0);
}
// each frame of play: the line at kickoff, splashes and mud, the rain's sound
function weatherTick() {
  const k = WXS.key; if (k === 'clear') { wxSound(0); return; }
  const live = S.screen === 'play' && !S.demo;
  if (!WXS.said && S.phase === 'live' && !S.fastSim) {
    WXS.said = true; const W0 = WEATHER[k];
    if (W0.say && !S.demo) say(W0.say, 1, 0.9);
    floaters.push({ x: CX, y: CY - 50, text: W0.name + ' · ' + W0.short, life: 120, color: k === 'rain' ? '#bfe0ff' : '#e0b98a' });
  }
  wxSound(live && (k === 'rain' || k === 'snow') ? 1 : 0, k);
  if (S.fastSim) return;
  const sp = Math.hypot(puck.vx || 0, puck.vy || 0);
  if (k !== 'snow' && !puck.owner && sp > 1.6 && !(puck.h > 1) && Math.random() < (k === 'rain' ? 0.7 : 0.35))   // the ball sprays water / throws up mud
    particles.push({ x: puck.x - puck.vx * 1.5 + rand(-1, 1), y: puck.y - puck.vy * 1.5, vx: -puck.vx * 0.25 + rand(-0.4, 0.4), vy: -puck.vy * 0.25 - rand(0, 0.5), life: rand(8, 16), color: k === 'rain' ? '#d6ecff' : (Math.random() < 0.5 ? '#5b4128' : '#7a5a37') });
  for (const p of skaters) {
    if (p.on === false) continue;
    const v = Math.hypot(p.vx || 0, p.vy || 0), sliding = p.slide > 0;
    if ((sliding && Math.random() < 0.8) || (v > 1.7 && Math.random() < (k === 'rain' ? 0.12 : k === 'snow' ? 0.15 : 0.2)))
      for (let i = 0; i < (sliding ? 2 : 1); i++) particles.push({ x: p.x + rand(-3, 3), y: p.y + rand(-1, 1), vx: -(p.vx || 0) * 0.3 + rand(-0.6, 0.6), vy: -(p.vy || 0) * 0.3 - rand(0.2, 0.8), life: rand(8, 18), color: k === 'rain' ? '#cfe8ff' : k === 'snow' ? '#ffffff' : (i ? '#4e3822' : '#6e5232') });
  }
  wxSlips(k);
  if (k === 'snow' || k === 'heavy') wxPrints(k);
  if (k === 'rain' && puck.bounced && puck.h < 0.5 && WXS.lastBounce !== puck.bounced) { WXS.lastBounce = puck.bounced;   // a splash where it lands
    for (let i = 0; i < 6; i++) particles.push({ x: puck.x, y: puck.y, vx: rand(-1.2, 1.2), vy: rand(-1.5, -0.2), life: rand(8, 14), color: '#e6f4ff' }); }
}
// the rain's hiss on the roof and the pitch (a looped noise, faded in and out)
function wxSound(on, k) {
  if (typeof AC === 'undefined' || !AC || !master || !noiseBuf) return;
  try {
    if (WXS.sound && on && WXS.sound.k !== k) { try { WXS.sound.s.stop(); } catch (e) {} WXS.sound = null; }   // rain hiss <-> snow wind
    if (!WXS.sound && on) {
      const s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.playbackRate.value = k === 'snow' ? 0.35 : 0.7;
      const hp = AC.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = k === 'snow' ? 420 : 3200; hp.Q.value = k === 'snow' ? 0.7 : 0.4;   // snow: a low winter wind
      const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7000;
      const g = AC.createGain(); g.gain.value = 0;
      s.connect(hp).connect(lp).connect(g).connect(master); s.start();
      WXS.sound = { s, g, on: 0, k };
    }
    if (WXS.sound && WXS.sound.on !== on) { WXS.sound.on = on; WXS.sound.g.gain.setTargetAtTime(on && S.sound ? (k === 'snow' ? 0.06 : 0.05) : 0, AC.currentTime, on ? 0.6 : 0.25); }
  } catch (e) {}
}
// ---------- drawing (world space)
// puddles (rain) or mud (heavy), drawn once per match onto their own layer, over the pitch markings
function weatherGround() {
  const k = WXS.key; if (k === 'clear') return;
  const gk = k + ':' + WXS.seed;
  if (WXS.groundKey !== gk || !WXS.ground) { WXS.ground = wxBuildGround(k); WXS.groundKey = gk; }
  ctx.drawImage(WXS.ground, 0, 0, W, H);
  if (WXS.prints) ctx.drawImage(WXS.prints.cv, 0, 0, W, H);                       // footprints, slide marks and the ball's track
}
const SNOW_EDGE = 24;                                                             // snow on the grass apron beside the touchlines too
function wxBuildGround(k) {
  const SC = 2, cv = document.createElement('canvas'); cv.width = W * SC; cv.height = H * SC;
  const c = cv.getContext('2d'); c.scale(SC, SC);
  let seed = WXS.seed || 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pl = TL_L, pr = TL_R, pt = GL_TOP, pb = GL_BOT;
  c.save(); c.beginPath(); if (k === 'snow') c.rect(R.l - SNOW_EDGE, R.t, R.r - R.l + SNOW_EDGE * 2, R.b - R.t); else c.rect(pl, pt, pr - pl, pb - pt); c.clip();   // snow covers the run-off too
  if (k === 'snow') {
    c.fillStyle = 'rgba(244,248,255,0.9)'; c.fillRect(R.l - SNOW_EDGE, R.t, R.r - R.l + SNOW_EDGE * 2, R.b - R.t);   // a blanket of snow
    for (let i = 0; i < 900; i++) { c.fillStyle = rnd() < 0.5 ? 'rgba(205,218,238,0.6)' : 'rgba(255,255,255,0.9)'; c.fillRect(pl + rnd() * (pr - pl), pt + rnd() * (pb - pt), 1 + (rnd() < 0.2), 1); }   // drifts
    // the lines swept clear and painted blue
    c.strokeStyle = '#2f62d8'; c.lineWidth = 1.6;
    c.strokeRect(pl, pt, pr - pl, pb - pt);
    c.beginPath(); c.moveTo(pl, CY); c.lineTo(pr, CY); c.stroke();
    c.beginPath(); c.arc(CX, CY, CIRCLE_R, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#2f62d8'; c.beginPath(); c.arc(CX, CY, 1.6, 0, Math.PI * 2); c.fill();
    for (const [gy, d] of [[pt, 1], [pb, -1]]) { c.strokeRect(CX - SIX_HW, Math.min(gy, gy + d * SIX_D), SIX_HW * 2, SIX_D); c.beginPath(); c.arc(CX, gy + d * PEN_SPOT, 1.4, 0, Math.PI * 2); c.fill(); }
  } else if (k === 'rain') {
    c.fillStyle = 'rgba(12,32,60,0.16)'; c.fillRect(pl, pt, pr - pl, pb - pt);          // the whole pitch darker, wet
    const spots = [];                                                                // puddles: goalmouths, the middle, a few anywhere
    for (const gy of [pt + 22, pb - 22]) for (let i = 0; i < 3; i++) spots.push([CX + (rnd() - 0.5) * 80, gy + (rnd() - 0.5) * 30, 6 + rnd() * 9]);
    for (let i = 0; i < 4; i++) spots.push([CX + (rnd() - 0.5) * 70, CY + (rnd() - 0.5) * 90, 5 + rnd() * 7]);
    for (let i = 0; i < 7; i++) spots.push([pl + 20 + rnd() * (pr - pl - 40), pt + 30 + rnd() * (pb - pt - 60), 3 + rnd() * 6]);
    for (const [x, y, r] of spots) {
      c.fillStyle = 'rgba(70,95,120,0.45)'; c.beginPath(); c.ellipse(x, y, r * 1.5, r * 0.75, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(170,200,230,0.35)'; c.beginPath(); c.ellipse(x - r * 0.4, y - r * 0.2, r * 0.6, r * 0.18, 0, 0, Math.PI * 2); c.fill();   // the sky in it
    }
  } else {
    c.fillStyle = 'rgba(60,45,20,0.10)'; c.fillRect(pl, pt, pr - pl, pb - pt);          // churned, browner grass
    const blob = (x, y, rx, ry, a) => { for (let i = 0; i < 14; i++) { const ox = (rnd() - 0.5) * rx * 1.2, oy = (rnd() - 0.5) * ry * 1.2, r = 0.4 + rnd() * 0.6;
      c.fillStyle = `rgba(${84 + rnd() * 20 | 0},${60 + rnd() * 14 | 0},${34 + rnd() * 10 | 0},${a})`; c.beginPath(); c.ellipse(x + ox, y + oy, rx * r * 0.6, ry * r * 0.6, rnd() * 3, 0, Math.PI * 2); c.fill(); } };
    blob(CX, pt + 18, 46, 22, 0.55); blob(CX, pb - 18, 46, 22, 0.55);                // the goalmouths
    blob(CX, CY, 40, 30, 0.45);                                                         // the centre circle
    for (let y = pt + 60; y < pb - 60; y += 40) blob(CX + (rnd() - 0.5) * 50, y, 16, 22, 0.32);   // worn down the middle
    for (let i = 0; i < 260; i++) { c.fillStyle = rnd() < 0.5 ? 'rgba(52,36,20,0.55)' : 'rgba(110,84,52,0.45)'; c.fillRect(pl + rnd() * (pr - pl), pt + rnd() * (pb - pt), 1, 1); }   // clods
  }
  c.restore();
  return cv;
}
// the rain falling over the view (and a darker sky); a heavy pitch gets a grey, overcast light
function weatherSky() {
  const k = WXS.key; if (k === 'clear') return;
  const vw = viewW(), vh = viewH();
  if (k === 'heavy') { ctx.fillStyle = 'rgba(40,34,26,0.10)'; ctx.fillRect(camX, camY, vw, vh); return; }
  if (k === 'snow') {                                                                  // flakes drifting down and swaying
    ctx.fillStyle = 'rgba(120,140,170,0.10)'; ctx.fillRect(camX, camY, vw, vh);
    const n = Math.round(vw * vh / 1100), t = S.t || 0;
    if (WXS.drops.length < n) for (let i = WXS.drops.length; i < n; i++) WXS.drops.push([wxRand('d' + i), wxRand('e' + i)]);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < n; i++) { const a = WXS.drops[i][0], b = WXS.drops[i][1], fall = 0.6 + b * 0.7;
      const x = camX + ((a * vw + Math.sin(t * 0.03 + i) * 6 + vw) % vw), y = camY + ((b * vh + t * fall) % vh), sz = b > 0.8 ? 1.6 : 1;
      ctx.fillRect(x, y, sz, sz); }
    return;
  }
  ctx.fillStyle = 'rgba(16,26,48,0.16)'; ctx.fillRect(camX, camY, vw, vh);
  const n = Math.round(vw * vh / 900), t = S.t || 0;
  ctx.strokeStyle = 'rgba(205,225,255,0.38)'; ctx.lineWidth = 0.6; ctx.beginPath();
  if (WXS.drops.length < n) for (let i = WXS.drops.length; i < n; i++) WXS.drops.push([wxRand('d' + i), wxRand('e' + i)]);
  for (let i = 0; i < n; i++) {
    const a = WXS.drops[i][0], b = WXS.drops[i][1], spd = 5 + b * 3;
    const x = camX + ((a * vw * 1.2 + t * 1.1 + i * 7) % (vw * 1.2)) - vw * 0.1, y = camY + ((b * vh + t * spd) % vh);
    ctx.moveTo(x, y); ctx.lineTo(x - 1.6, y + 6);
  }
  ctx.stroke();
  if ((t & 3) === 0) for (let i = 0; i < 3; i++) particles.push({ x: camX + Math.random() * vw, y: camY + Math.random() * vh, vx: rand(-0.4, 0.4), vy: -rand(0.2, 0.6), life: rand(5, 9), color: '#dcefff' });   // splashes on the grass
}

// (Nov 30) SLIPPING: on snow (and now and then in the rain) a sharp turn at speed can take his feet away. Boots that grip
// (BOOT_GRIP) halve it; boots that don't make it half as likely again. He goes down for a moment and loses the ball.
function wxSlips(k) {
  const base = WEATHER[k].fx.slip || 0; if (!base || S.phase !== 'live') return;
  for (const p of skaters) {
    if (p.on === false || p.g || p.stun > 0 || p.restart || p.slide > 0) { p._wxv = null; continue; }
    const v = Math.hypot(p.vx || 0, p.vy || 0);
    if (v < 1.4) { p._wxv = null; continue; }
    const ux = p.vx / v, uy = p.vy / v, pv = p._wxv;
    if (!pv) { p._wxv = [ux, uy, S.t]; continue; }
    if (S.t - pv[2] < 8) continue;                                                  // his heading now vs. 8 frames ago
    p._wxv = [ux, uy, S.t];
    if (ux * pv[0] + uy * pv[1] > 0.55) continue;                                 // only a sharp cut (more than about 55 degrees)
    const ch = base * WX_GRIP_SLIP[wxGripLevel(p) + 1] * (p.sprint ? 1.5 : 1);
    if (Math.random() >= ch) continue;
    p._wxv = null; p.stun = 22; p.stunType = 'trip'; p.vx *= 0.45; p.vy *= 0.45;
    if (puck.owner === p && typeof releasePuck === 'function') releasePuck(p, p.vx * 1.4 + rand(-0.5, 0.5), p.vy * 1.4 + rand(-0.5, 0.5), 12);
    if (!S.fastSim) { floaters.push({ x: p.x, y: p.y - 34, text: 'SLIPPED!', life: 40, color: k === 'snow' ? '#e8f2ff' : '#bfe0ff' }); if (sfx.bump) sfx.bump(0.4);
      for (let i = 0; i < 8; i++) particles.push({ x: p.x + rand(-3, 3), y: p.y, vx: rand(-1.2, 1.2), vy: rand(-1.4, -0.2), life: rand(10, 20), color: k === 'snow' ? '#ffffff' : '#d6ecff' });
      if (Math.random() < 0.35) say(["HE'S LOST HIS FOOTING!", 'DOWN HE GOES. NOTHING TO DO WITH THE DEFENDER!', 'THE CONDITIONS CLAIM ANOTHER ONE.'], 1, 0.5); }
    if (MS && p.pl) { const st = pst(p.pl, p.team); st.slips = (st.slips || 0) + 1; }
  }
}
// FOOTPRINTS (snow and mud): stamped onto their own layer as players run, so the pitch fills with tracks as the match
// goes on; a slide tackle leaves a long scrape and a rolling ball a thin line
function wxPrints(k) {
  if (S.fastSim) return;
  if (!WXS.prints) { const cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2; const c = cv.getContext('2d'); c.scale(2, 2); WXS.prints = { cv, c, n: 0 }; }
  const P = WXS.prints, c = P.c, t = S.t || 0;
  const foot = k === 'snow' ? 'rgba(120,140,170,0.45)' : 'rgba(52,36,20,0.38)', scrape = k === 'snow' ? 'rgba(110,150,110,0.45)' : 'rgba(50,34,18,0.40)';
  for (const p of skaters) {
    if (p.on === false) continue;
    const v = Math.hypot(p.vx || 0, p.vy || 0);
    if (p.slide > 0) { c.fillStyle = scrape; c.fillRect(p.x - 1.5, p.y - 0.5, 3, 2); continue; }   // the grass shows through
    if (v < 0.5 || ((t + (p.id || 0)) % 7)) continue;
    const side = ((t / 7) | 0) % 2 ? 1 : -1, nx = -(p.vy || 0) / v, ny = (p.vx || 0) / v;
    c.fillStyle = foot; c.fillRect(p.x + nx * side * 1.6 - 0.8, p.y + ny * side * 1.6 - 0.5, 1.8, 1.3);
  }
  for (const g of goalies) if (g && g.on !== false && Math.hypot(g.vx || 0, g.vy || 0) > 0.4 && !(t % 9)) { c.fillStyle = foot; c.fillRect(g.x - 1, g.y, 2, 1); }   // the keeper wears his goalmouth bare
  if (!puck.owner && !(puck.h > 1) && Math.hypot(puck.vx || 0, puck.vy || 0) > 0.6) { c.fillStyle = k === 'snow' ? 'rgba(160,180,200,0.22)' : 'rgba(60,42,22,0.18)'; c.fillRect(puck.x - 0.5, puck.y - 0.5, 1, 1); }
}

// (Nov 30) the boot's grip at a glance (the Look Studio's boot style buttons): WET / MUD / SNOW, green up, red down
function bootGripTag(cut) {
  const G = BOOT_GRIP[cut]; if (!G || typeof h !== 'function' || !S.bootGrip) return null;   // only with the option on
  const bit = (lab, v) => h('span', { style: { color: v > 0 ? '#5ee07a' : v < 0 ? '#ff8a7a' : '#7a83a8', marginRight: '3px' } }, lab + (v > 0 ? '▲' : v < 0 ? '▼' : '·'));
  return h('div', { class: 'bootgrip', style: { fontSize: '7px', marginTop: '2px', whiteSpace: 'normal', lineHeight: '1.3', textAlign: 'center' }, 'data-help': 'In the weather: ' + G.why + '. On a dry day every boot style is the same.' }, bit('WET', G.rain), ' ', bit('MUD', G.heavy), ' ', bit('SNOW', G.snow));
}
