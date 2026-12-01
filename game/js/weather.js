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
};
const WX_ODDS = [['clear', 0.68], ['rain', 0.2], ['heavy', 0.12]];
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
  WXS.ground = null;                                                             // built on the first frame drawn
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
  wxSound(k === 'rain' && live ? 1 : 0);
  if (S.fastSim) return;
  const sp = Math.hypot(puck.vx || 0, puck.vy || 0);
  if (!puck.owner && sp > 1.6 && !(puck.h > 1) && Math.random() < (k === 'rain' ? 0.7 : 0.35))   // the ball sprays water / throws up mud
    particles.push({ x: puck.x - puck.vx * 1.5 + rand(-1, 1), y: puck.y - puck.vy * 1.5, vx: -puck.vx * 0.25 + rand(-0.4, 0.4), vy: -puck.vy * 0.25 - rand(0, 0.5), life: rand(8, 16), color: k === 'rain' ? '#d6ecff' : (Math.random() < 0.5 ? '#5b4128' : '#7a5a37') });
  for (const p of skaters) {
    if (p.on === false) continue;
    const v = Math.hypot(p.vx || 0, p.vy || 0), sliding = p.slide > 0;
    if ((sliding && Math.random() < 0.8) || (v > 1.7 && Math.random() < (k === 'rain' ? 0.12 : 0.2)))
      for (let i = 0; i < (sliding ? 2 : 1); i++) particles.push({ x: p.x + rand(-3, 3), y: p.y + rand(-1, 1), vx: -(p.vx || 0) * 0.3 + rand(-0.6, 0.6), vy: -(p.vy || 0) * 0.3 - rand(0.2, 0.8), life: rand(8, 18), color: k === 'rain' ? '#cfe8ff' : (i ? '#4e3822' : '#6e5232') });
  }
  if (k === 'rain' && puck.bounced && puck.h < 0.5 && WXS.lastBounce !== puck.bounced) { WXS.lastBounce = puck.bounced;   // a splash where it lands
    for (let i = 0; i < 6; i++) particles.push({ x: puck.x, y: puck.y, vx: rand(-1.2, 1.2), vy: rand(-1.5, -0.2), life: rand(8, 14), color: '#e6f4ff' }); }
}
// the rain's hiss on the roof and the pitch (a looped noise, faded in and out)
function wxSound(on) {
  if (typeof AC === 'undefined' || !AC || !master || !noiseBuf) return;
  try {
    if (!WXS.sound && on) {
      const s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.playbackRate.value = 0.7;
      const hp = AC.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = 3200; hp.Q.value = 0.4;
      const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7000;
      const g = AC.createGain(); g.gain.value = 0;
      s.connect(hp).connect(lp).connect(g).connect(master); s.start();
      WXS.sound = { s, g, on: 0 };
    }
    if (WXS.sound && WXS.sound.on !== on) { WXS.sound.on = on; WXS.sound.g.gain.setTargetAtTime(on && S.sound ? 0.05 : 0, AC.currentTime, on ? 0.6 : 0.25); }
  } catch (e) {}
}
// ---------- drawing (world space)
// puddles (rain) or mud (heavy), drawn once per match onto their own layer, over the pitch markings
function weatherGround() {
  const k = WXS.key; if (k === 'clear') return;
  const gk = k + ':' + WXS.seed;
  if (WXS.groundKey !== gk || !WXS.ground) { WXS.ground = wxBuildGround(k); WXS.groundKey = gk; }
  ctx.drawImage(WXS.ground, 0, 0, W, H);
}
function wxBuildGround(k) {
  const SC = 2, cv = document.createElement('canvas'); cv.width = W * SC; cv.height = H * SC;
  const c = cv.getContext('2d'); c.scale(SC, SC);
  let seed = WXS.seed || 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pl = TL_L, pr = TL_R, pt = GL_TOP, pb = GL_BOT;
  c.save(); c.beginPath(); c.rect(pl, pt, pr - pl, pb - pt); c.clip();
  if (k === 'rain') {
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
