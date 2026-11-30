'use strict';
// ====================================================================
//  GAMEPAD (Nov 22, rebuilt Nov 30): any standard controller: Xbox, PlayStation, Switch Pro, 8BitDo and most
//  Bluetooth / USB pads, in Chrome, Edge, Firefox and Safari.
//  - Analog running: a little tilt of the left stick jogs, all the way runs (padStickXY, read by thinkHuman /
//    thinkGoalieHuman). The d-pad runs at full speed like the keyboard.
//  - Two button layouts (Settings > Controls > CONTROLLER): CLASSIC (A shoot, X pass) and FOOTBALL (A pass, B shoot,
//    X cross, like the big football games). Saved on this device ('psbk-pad').
//  - Sprint is held on a trigger (L3 locks it on); Y is "kick it long" when you have the keeper.
//  - Button names follow the controller you plug in: A/B/X/Y, cross/circle/square/triangle, or Nintendo's B/A/Y/X.
//  - Rumble on shots, passes, tackles, fouls and goals (can be switched off).
//  - Menus: the stick / d-pad moves to the nearest button in that direction, A selects, B goes back,
//    LB / RB switch tabs, left / right change a dropdown or slider.
//  - Unplugged mid-match: the game pauses.
//  Buttons press the keys bound to each action, so the game itself never needs to know a controller is there.
// ====================================================================
const PAD_LAYOUTS = {
  classic: { name: 'CLASSIC', note: n => `The original Pixel Soccer layout: ${n(0)} shoots, ${n(2)} passes, ${n(7)} crosses.`,
    map: { 0: 'shoot', 1: 'poke', 2: 'check', 3: 'deke', 4: 'dangle', 5: 'spin', 6: 'sprintHold', 7: 'loft', 8: 'line', 9: 'pause', 10: 'sprint', 11: 'help', 17: 'line' } },
  football: { name: 'FOOTBALL', note: n => `Like the big football games: ${n(0)} passes, ${n(1)} shoots, ${n(2)} crosses, ${n(7)} sprints.`,
    map: { 0: 'check', 1: 'shoot', 2: 'loft', 3: 'poke', 4: 'deke', 5: 'spin', 6: 'dangle', 7: 'sprintHold', 8: 'line', 9: 'pause', 10: 'sprint', 11: 'help', 17: 'line' } },
};
const PAD_KEEPER_BTN = 3;   // the top face button kicks it long when you're steering the keeper
const PAD_WHAT = {
  shoot: 'Shoot (hold to charge) · switch player without the ball',
  check: 'Pass (hold to aim) · tackle: tap = poke, hold = shoulder charge',
  poke: 'Slide tackle (get the ball first!)',
  loft: 'Cross / chip the keeper / long ball',
  deke: 'Drag-back (hold for close control)',
  dangle: 'Dangle: juke past the man in front',
  spin: 'Roulette: spin around a tackle',
  sprintHold: 'Sprint (hold)',
  sprint: 'Sprint: lock on / off',
  line: 'Rolling sub',
  pause: 'Pause',
  help: 'Controls cheat sheet',
};
const PAD = { prev: {}, dirs: {}, on: false, seen: false, rep: {}, idx: null, stick: null, dpad: false, gp: null, brand: 'xbox', blocked: false,
  used: false, sprintHold: false, lastStun: 0, lastSlide: 0, chargeAt: 0, cfg: { layout: 'classic', rumble: true, dz: 0.22, glyphs: 'auto' } };
try { Object.assign(PAD.cfg, JSON.parse(localStorage.getItem('psbk-pad') || '{}')); } catch (e) {}
if (!PAD_LAYOUTS[PAD.cfg.layout]) PAD.cfg.layout = 'classic';
function padSave() { try { localStorage.setItem('psbk-pad', JSON.stringify(PAD.cfg)); } catch (e) {} }
const padMap = () => PAD_LAYOUTS[PAD.cfg.layout].map;

// ---------- which controller is it? (only for the button names and colours)
function padBrandOf(id) {
  id = String(id || '').toLowerCase();
  if (/045e|xbox|xinput/.test(id)) return 'xbox';
  if (/054c|dualsense|dualshock|playstation|wireless controller|ps[345]/.test(id)) return 'ps';
  if (/057e|nintendo|pro controller|joy-con|switch/.test(id)) return 'nin';
  return 'xbox';
}
const padBrand = () => PAD.cfg.glyphs !== 'auto' ? PAD.cfg.glyphs : PAD.brand;
const PAD_BRAND_NAME = { xbox: 'XBOX', ps: 'PLAYSTATION', nin: 'SWITCH' };
const PAD_NAMES = {
  xbox: { 0: 'A', 1: 'B', 2: 'X', 3: 'Y', 4: 'LB', 5: 'RB', 6: 'LT', 7: 'RT', 8: 'VIEW', 9: 'MENU', 10: 'L3', 11: 'R3', 17: 'SHARE' },
  ps: { 0: 'CROSS', 1: 'CIRCLE', 2: 'SQUARE', 3: 'TRIANGLE', 4: 'L1', 5: 'R1', 6: 'L2', 7: 'R2', 8: 'CREATE', 9: 'OPTIONS', 10: 'L3', 11: 'R3', 17: 'TOUCHPAD' },
  nin: { 0: 'B', 1: 'A', 2: 'Y', 3: 'X', 4: 'L', 5: 'R', 6: 'ZL', 7: 'ZR', 8: 'MINUS', 9: 'PLUS', 10: 'L3', 11: 'R3', 17: 'CAPTURE' },
};
const padName = (i, brand = padBrand()) => PAD_NAMES[brand][i] || ('BUTTON ' + i);
// a little drawn button: coloured face buttons, PlayStation shapes, pills for shoulders and START / BACK
function padGlyph(i, brand = padBrand()) {
  const e = document.createElement('span');
  e.className = 'padg';
  const face = i <= 3;
  if (face && brand === 'ps') {
    const col = ['#8fb4ff', '#ff7a7a', '#f19ee2', '#5fdcc0'][i];
    const shape = [`<path d="M4 4L12 12M12 4L4 12" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`, `<circle cx="8" cy="8" r="4.6" stroke="${col}" stroke-width="2.2" fill="none"/>`,
      `<rect x="3.6" y="3.6" width="8.8" height="8.8" stroke="${col}" stroke-width="2.2" fill="none"/>`, `<path d="M8 3.2L13 12H3Z" stroke="${col}" stroke-width="2.1" fill="none" stroke-linejoin="round"/>`][i];
    e.classList.add('padface'); e.innerHTML = `<svg viewBox="0 0 16 16" width="100%" height="100%">${shape}</svg>`; e.title = padName(i, brand);
  } else if (face) {
    e.classList.add('padface'); e.textContent = padName(i, brand);
    if (brand === 'xbox') e.style.background = ['#3f9a35', '#c8382e', '#2f6fd0', '#d9a514'][i];
  } else { e.classList.add('padpill'); e.textContent = padName(i, brand); }
  return e;
}
function padStickGlyph(txt = 'L STICK') { const e = document.createElement('span'); e.className = 'padg padpill padstk'; e.textContent = txt; return e; }
// the controller buttons for some actions (cheat sheet), [] when no controller is in use
function padChipsFor(ids) {
  if (!PAD.on) return [];
  if (ids.some(a => ['up', 'down', 'left', 'right'].includes(a))) return [padStickGlyph()];
  const out = [], m = padMap();
  for (const id of ids) {
    if (id === 'cover') { out.push(padGlyph(PAD_KEEPER_BTN)); continue; }
    for (const [i, a] of Object.entries(m)) if (a === id || (id === 'sprint' && a === 'sprintHold')) { out.push(padGlyph(+i)); break; }
  }
  return out;
}

// ---------- reading the controller
function padList() {
  try { return navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : []; }
  catch (e) { PAD.blocked = true; return []; }   // a page embedded without controller permission throws here
}
const padPressed = b => typeof b === 'object' ? b.pressed || b.value > 0.5 : b > 0.5;
// the stick, after the dead zone: { x, y } with a gentle ramp (a little tilt jogs, from about 90% it runs flat out)
function padStickXY() {
  const s = PAD.stick;
  if (!PAD.on || !s || PAD.dpad || typeof S === 'undefined' || S.autoAI) return null;
  const dz = PAD.cfg.dz, t = Math.max(0, Math.min(1, (s.m - dz) / (0.9 - dz)));
  const spd = 0.35 + 0.65 * t;
  return { x: s.x / s.m * spd, y: s.y / s.m * spd };
}
const PAD_GAME = ['play', 'paused', 'replay', 'intermission', 'intro', 'celebrate', 'outro', 'timeout'];
const padPlaying = () => typeof S !== 'undefined' && !S.demo && !(S.match && S.match.demo) && PAD_GAME.includes(S.screen);

// ---------- sending keys
function padKey(code, key, down) { dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code, key: key || code, bubbles: true })); }
function padTap(code) { padKey(code, null, true); padKey(code, null, false); }
function padAction(act, down) { const code = (Input.binds[act] || []).find(Boolean); if (code) padKey(code, null, down); }
const ARROW = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' };

// ---------- menus: move to the nearest button in the direction pushed
function padFocusables() {
  const mods = document.querySelectorAll('.modal'), root = mods.length ? mods[mods.length - 1] : document.getElementById('app');
  if (!root) return [];
  return [...root.querySelectorAll('button, select, a.lnk, .teamcard, .qp2side, input[type=range], input[type=checkbox], [tabindex]:not([tabindex="-1"])')]
    .filter(x => x.offsetParent !== null && !x.disabled);
}
function padFocus(el) {
  document.querySelectorAll('.padfocus').forEach(x => x.classList.remove('padfocus'));
  if (!el) return;
  if (!/^(BUTTON|SELECT|INPUT|A)$/.test(el.tagName) && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
  el.focus({ preventScroll: true }); el.classList.add('padfocus');
  try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
}
const padStart = els => els.find(x => x.classList.contains('primary')) || els[0];
// after a click or a changed setting the screen often redraws: stay on the same control (same text, nearest spot)
// if it is still there, otherwise start from the screen's main button
function padSnap(el) {
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, txt = (el.textContent || '').trim(), tag = el.tagName;
  return () => setTimeout(() => {
    if (el.isConnected && el.offsetParent !== null) { if (document.activeElement !== el) padFocus(el); return; }
    const els = padFocusables(); if (!els.length) return;
    let best = null, bd = 1e9;
    for (const e of els) {
      if (e.tagName !== tag) continue;
      const q = e.getBoundingClientRect(), d = Math.hypot(q.left + q.width / 2 - cx, q.top + q.height / 2 - cy) + ((e.textContent || '').trim() === txt ? 0 : 30);
      if (d < bd) { bd = d; best = e; }
    }
    padFocus(best && bd < 60 ? best : padStart(els));
  }, 60);
}
function padMenu(dir) {
  const els = padFocusables(); if (!els.length) return;
  const cur = els.includes(document.activeElement) ? document.activeElement : null;
  if (dir === 'ok') {
    const el = cur || padStart(els);
    if (el.tagName === 'SELECT') { const k = padSnap(el); el.selectedIndex = (el.selectedIndex + 1) % el.options.length; el.dispatchEvent(new Event('change', { bubbles: true })); k(); }
    else if (el.tagName === 'INPUT' && el.type === 'range') return;
    else { const k = padSnap(el); el.click(); k(); }
    return;
  }
  if (!cur) return padFocus(padStart(els));
  // left / right change a dropdown or a slider in place
  if ((dir === 'left' || dir === 'right') && (cur.tagName === 'SELECT' || (cur.tagName === 'INPUT' && cur.type === 'range'))) {
    const st = dir === 'left' ? -1 : 1, k = padSnap(cur);
    if (cur.tagName === 'SELECT') { const n = Math.max(0, Math.min(cur.options.length - 1, cur.selectedIndex + st)); if (n !== cur.selectedIndex) { cur.selectedIndex = n; cur.dispatchEvent(new Event('change', { bubbles: true })); } }
    else { if (st < 0) cur.stepDown(); else cur.stepUp(); cur.dispatchEvent(new Event('input', { bubbles: true })); cur.dispatchEvent(new Event('change', { bubbles: true })); }
    k(); return;
  }
  const r = cur.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const horiz = dir === 'left' || dir === 'right', sign = dir === 'left' || dir === 'up' ? -1 : 1;
  let best = null, bestS = 1e9;
  for (const e of els) {
    if (e === cur) continue;
    const q = e.getBoundingClientRect(); if (!q.width && !q.height) continue;
    const ex = q.left + q.width / 2, ey = q.top + q.height / 2;
    const along = (horiz ? ex - cx : ey - cy) * sign; if (along <= 4) continue;
    // sideways distance, 0 when the two overlap on that axis (same row / same column)
    const gap = horiz ? Math.max(0, Math.max(q.top, r.top) - Math.min(q.bottom, r.bottom)) : Math.max(0, Math.max(q.left, r.left) - Math.min(q.right, r.right));
    const s = along + gap * 3 + (gap > 0 ? 40 : 0);
    if (s < bestS) { bestS = s; best = e; }
  }
  if (!best && !horiz) { const i = els.indexOf(cur); best = els[(i + sign + els.length) % els.length]; }   // off the top / bottom: wrap round
  if (best) padFocus(best);
}
// LB / RB: the tab to the left / right on this screen
function padTab(st) {
  const mods = document.querySelectorAll('.modal'), root = mods.length ? mods[mods.length - 1] : document.getElementById('app'); if (!root) return;
  const vis = b => b.offsetParent !== null && b.querySelector('button');
  const bar = [...root.querySelectorAll('.tabbar, .qptabs')].find(vis) || [...root.querySelectorAll('.tabs')].find(vis);   // the screen's main tabs first
  if (!bar) return;
  const bs = [...bar.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled); if (bs.length < 2) return;
  let i = bs.findIndex(b => b.classList.contains('sel') || b.classList.contains('on')); if (i < 0) i = 0;
  const nb = bs[Math.max(0, Math.min(bs.length - 1, i + st))]; if (nb === bs[i]) return; const k = padSnap(nb); nb.click(); k();
}
addEventListener('mousedown', () => document.querySelectorAll('.padfocus').forEach(x => x.classList.remove('padfocus')), true);

// ---------- rumble
function rumble(strong, weak, ms) {
  if (!PAD.cfg.rumble || !PAD.on) return;
  const gp = padList().find(p => p.index === PAD.idx); if (!gp) return;
  try {
    const a = gp.vibrationActuator;
    if (a && a.playEffect) { a.playEffect('dual-rumble', { duration: ms, strongMagnitude: Math.min(1, strong), weakMagnitude: Math.min(1, weak) }).catch(() => {}); return; }
    const h = gp.hapticActuators && gp.hapticActuators[0]; if (h && h.pulse) h.pulse(Math.min(1, Math.max(strong, weak)), ms);
  } catch (e) {}
}
function rumbleSeq(steps) { let t = 0; for (const [s, w, ms, gap] of steps) { setTimeout(() => rumble(s, w, ms), t); t += ms + (gap || 0); } }
const padHuman = p => !!p && typeof ctrl !== 'undefined' && p === ctrl && !S.autoAI && !S.demo && !S.fastSim && PAD.used;
function padWrap(name, after) {
  const f = window[name]; if (typeof f !== 'function' || f.__pad) return;
  const w = function (...a) { const r = f.apply(this, a); try { after(r, ...a); } catch (e) {} return r; };
  w.__pad = true; window[name] = w;
}
addEventListener('load', () => {
  padWrap('shoot', (r, p, power) => { if (padHuman(p)) { const pw = Math.max(0, Math.min(1, power || 0.5)); rumble(0.25 + 0.6 * pw, 0.5, 90 + 90 * pw); } });
  padWrap('pass', (r, p) => { if (padHuman(p)) rumble(0, 0.3, 45); });
  padWrap('goaliePass', (r, g) => { if (padHuman(g)) rumble(0, 0.3, 45); });
  padWrap('loftBall', (r, p) => { if (padHuman(p)) rumble(0.15, 0.4, 70); });
  padWrap('slideTackle', (r, p) => { if (r && padHuman(p)) rumble(0.45, 0.25, 160); });
  padWrap('callFoul', (r, kind, off, vic) => { if (padHuman(vic)) rumble(0.8, 0.6, 220); else if (padHuman(off)) rumble(0.35, 0.2, 120); });
  padWrap('scoreGoal', (r, team) => {
    if (!PAD.used || S.autoAI || S.demo || S.fastSim) return;
    if (team === 0) rumbleSeq([[1, 1, 220, 110], [0.6, 0.9, 160, 110], [1, 1, 420]]);
    else rumble(0.55, 0.15, 300);
  });
});
// things that are easier to watch for than to hook: being knocked down, and the shot charging up
function padFeel(now) {
  if (typeof ctrl === 'undefined' || !ctrl || !PAD.used || S.autoAI || S.screen !== 'play') return;
  const p = ctrl;
  if (PAD.lastCtrl !== p) { PAD.lastCtrl = p; PAD.lastStun = p.stun || 0; }
  if ((p.stun || 0) > PAD.lastStun + 5 && p.stunType !== 'slide' && !(p.slide > 0)) rumble(0.75, 0.5, 180);   // you're down
  PAD.lastStun = p.stun || 0;
  if (p.charge >= 0 && now - PAD.chargeAt > 110) { PAD.chargeAt = now; rumble(0, 0.06 + 0.3 * Math.min(1, p.charge), 125); }
}

// ---------- the main loop
function padTick() {
  try { padStep(); } catch (e) { if (!PAD.err) { PAD.err = true; console.warn('pad', e); } }
  requestAnimationFrame(padTick);
}
function padStep() {
  const pads = padList();
  // the controller in use is the last one anybody pressed a button on
  for (const p of pads) if (p.index !== PAD.idx && p.buttons.some(padPressed)) { if (PAD.on) padRelease(); PAD.idx = p.index; PAD.seen = false; }
  let gp = pads.find(p => p.index === PAD.idx);
  if (!gp) { gp = pads.find(p => p.mapping === 'standard') || pads[0]; if (gp) PAD.idx = gp.index; }
  if (!gp) { if (PAD.on) { padRelease(); PAD.on = false; padPanelRefresh(); } return; }
  const wasOn = PAD.on, wasBrand = PAD.brand; PAD.on = true; PAD.gp = gp; PAD.brand = padBrandOf(gp.id);
  if (!wasOn || wasBrand !== PAD.brand) padPanelRefresh();
  if (!PAD.seen) {
    PAD.seen = true; const m = padMap(), btn = a => { const i = Object.keys(m).find(k => m[k] === a); return i == null ? '' : padName(+i); };
    try { toast(`${PAD_BRAND_NAME[padBrand()]} CONTROLLER READY · ${btn('shoot')} shoot · ${btn('check')} pass · ${btn('pause')} pause · every button: Settings > Controls`, 4500); } catch (e) {}
  }
  const now = performance.now(), screen = typeof S !== 'undefined' ? S.screen : '';
  const game = padPlaying(), live = game && screen === 'play';
  const btns = gp.buttons.map(padPressed);
  if (btns.some(Boolean)) PAD.used = true;
  // ---- directions: stick (analog) and d-pad
  const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0, m = Math.hypot(ax, ay);
  PAD.stick = m > PAD.cfg.dz ? { x: ax, y: ay, m: Math.min(1, m) } : null;
  if (PAD.stick) PAD.used = true;
  PAD.dpad = btns[12] || btns[13] || btns[14] || btns[15];
  const k = 0.383, sx = PAD.stick ? ax / m : 0, sy = PAD.stick ? ay / m : 0;   // eight-way from the stick
  const want = { up: btns[12] || sy < -k, down: btns[13] || sy > k, left: btns[14] || sx < -k, right: btns[15] || sx > k };
  if (live && (PAD.stick || PAD.dpad) && typeof input !== 'undefined') input.lastKeyAt = now;
  for (const d of ['up', 'down', 'left', 'right']) {
    const was = !!PAD.dirs[d];
    if (want[d] === was) {   // held: repeat in menus
      if (want[d] && !live && now > (PAD.rep[d] || 0)) { PAD.rep[d] = now + 110; game ? padTap(ARROW[d]) : padMenu(d); }
      continue;
    }
    PAD.dirs[d] = want[d];
    if (live) padAction(d, want[d]);
    else if (want[d]) { PAD.rep[d] = now + 320; game ? padTap(ARROW[d]) : padMenu(d); }
  }
  // ---- buttons: on and off edges only
  const map = padMap();
  btns.forEach((on, i) => {
    const was = !!PAD.prev[i]; if (on === was || (i >= 12 && i <= 15)) return;
    PAD.prev[i] = on;
    if (live) return padButton(i, map[i], on);
    if (game) {   // pause menu, replays, half-time, walkouts, celebrations, full time: A = OK, B = back
      if (i === 0) { if (on) padTap('Enter'); return; }
      if (i === 1) { if (on) padTap('Escape'); return; }
      if (map[i] === 'pause' || map[i] === 'help') return padAction(map[i], on);
      if (map[i] && !/sprint/.test(map[i])) padAction(map[i], on);
      return;
    }
    if (!on) return;   // menus
    if (i === 0) padMenu('ok');
    else if (i === 1) { const a = document.activeElement; if (a && /SELECT|INPUT/.test(a.tagName)) a.blur(); padTap('Escape'); }
    else if (i === 4) padTab(-1);
    else if (i === 5) padTab(1);
  });
  if (live) padFeel(now);
  if (PAD.sprintHold && !live) { PAD.sprintHold = false; if (S.sprintOn) S.sprintOn = false; }
  padPanelLive(btns);
}
function padButton(i, act, on) {
  if (!act) return;
  if (i === PAD_KEEPER_BTN && typeof ctrl !== 'undefined' && ctrl && ctrl.g) act = 'cover';   // you have the keeper: kick it long
  if (act === 'sprintHold') {   // held sprint: straight on and off, no SPRINT ON / OFF banner every time
    if (S.autoAI) return;
    if (on && !S.sprintOn) { S.sprintOn = true; PAD.sprintHold = true; }
    else if (!on && PAD.sprintHold) { S.sprintOn = false; PAD.sprintHold = false; }
    return;
  }
  if (act === 'sprint') { PAD.sprintHold = false; }   // L3 locks it (the normal toggle)
  if (on) PAD.actDown = PAD.actDown || {}, PAD.actDown[i] = act;
  else if (PAD.actDown && PAD.actDown[i]) { act = PAD.actDown[i]; delete PAD.actDown[i]; }
  padAction(act, on);
}
// let go of everything (controller unplugged, or a different controller took over)
function padRelease() {
  const map = padMap();
  for (const i in PAD.prev) if (PAD.prev[i]) { const a = (PAD.actDown && PAD.actDown[i]) || map[i]; if (a && a !== 'sprintHold') padAction(a, false); }
  for (const d in PAD.dirs) if (PAD.dirs[d]) padAction(d, false);
  if (PAD.sprintHold && typeof S !== 'undefined') S.sprintOn = false;
  PAD.prev = {}; PAD.dirs = {}; PAD.actDown = {}; PAD.stick = null; PAD.sprintHold = false;
}
addEventListener('gamepadconnected', () => { PAD.seen = false; });
addEventListener('gamepaddisconnected', () => {
  padRelease();
  if (padList().length) return;
  PAD.on = false; padPanelRefresh();
  if (PAD.used && typeof S !== 'undefined' && S.screen === 'play' && !S.demo && !S.autoAI && typeof togglePause === 'function') {
    togglePause(); try { toast('CONTROLLER DISCONNECTED · the game is paused. Plug it back in (or switch it on) and press START.', 5000); } catch (e) {}
  }
});
requestAnimationFrame(padTick);

// ---------- Settings > Controls > CONTROLLER
let padPanelEl = null;
function padPanel() {
  const box = document.createElement('div'); box.className = 'panel padpanel'; padPanelEl = box;
  padPanelDraw(box); return box;
}
function padPanelRefresh() { if (padPanelEl && document.body.contains(padPanelEl)) padPanelDraw(padPanelEl); }
function padPanelDraw(box) {
  box.innerHTML = '';
  const H = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const btn = (txt, on, fn, cls) => { const b = H('button', 'small' + (on ? ' sel primary' : '') + (cls ? ' ' + cls : ''), txt); b.onclick = fn; return b; };
  const status = H('div', 'padstatus');
  if (PAD.on && PAD.gp) status.append(H('b', 'green', PAD_BRAND_NAME[padBrandOf(PAD.gp.id)] + ' CONTROLLER CONNECTED'), H('span', 'muted', ' · ' + String(PAD.gp.id).replace(/\s*\(.*$/, '').slice(0, 48)));
  else if (PAD.blocked) status.append(H('b', 'red', 'THIS WINDOW CAN\'T SEE CONTROLLERS'), H('span', 'muted', ' · open the game in its own browser tab to play with one.'));
  else status.append(H('b', 'gold', 'NO CONTROLLER YET'), H('span', 'muted', ' · plug one in (or switch it on) and press any button. Xbox, PlayStation, Switch Pro and most USB / Bluetooth pads work.'));
  box.appendChild(status);
  // layout
  const lay = H('div', 'padrow');
  lay.append(H('span', 'optlab', 'BUTTON LAYOUT'));
  for (const [id, L] of Object.entries(PAD_LAYOUTS)) lay.append(btn(L.name, PAD.cfg.layout === id, () => { padRelease(); PAD.cfg.layout = id; padSave(); padPanelDraw(box); }));
  lay.append(H('span', 'muted padnote', PAD_LAYOUTS[PAD.cfg.layout].note(i => padName(i))));
  box.appendChild(lay);
  // the buttons
  const map = padMap(), grid = H('div', 'padgrid');
  const row = (glyphs, what, key) => { const r = H('div', 'padbtnrow'); if (key != null) r.dataset.btn = key; const g = H('div', 'padgs'); g.append(...glyphs); r.append(g, H('div', 'padwhat', what)); grid.appendChild(r); };
  row([padStickGlyph(), padStickGlyph('D-PAD')], 'Run · a little tilt of the stick jogs, all the way runs · aims shots and passes', 'stick');
  for (const i of [0, 1, 2, 3, 4, 5, 6, 7, 10, 8, 9, 11]) {
    const a = map[i]; if (!a) continue;
    row([padGlyph(i)], PAD_WHAT[a] + (i === PAD_KEEPER_BTN ? ' · keeper: kick it long' : ''), i);
  }
  box.appendChild(H('div', 'padhead', 'IN A MATCH'));
  box.appendChild(grid);
  box.appendChild(H('div', 'muted padnote', 'Menus: stick or d-pad to move · ' + padName(0) + ' select · ' + padName(1) + ' back · ' + padName(4) + ' / ' + padName(5) + ' switch tabs · left / right change a setting. Pause menu, replays and half-time: ' + padName(0) + ' OK, ' + padName(1) + ' back.'));
  // feel: dead zone, rumble, button names
  const feel = H('div', 'padrow');
  feel.append(H('span', 'optlab', 'STICK DEAD ZONE'));
  const dz = H('input'); dz.type = 'range'; dz.min = 10; dz.max = 40; dz.value = Math.round(PAD.cfg.dz * 100);
  const dzv = H('span', 'gold', dz.value + '%');
  dz.oninput = () => { PAD.cfg.dz = dz.value / 100; dzv.textContent = dz.value + '%'; padSave(); };
  const pad = H('div', 'padstickbox'); pad.innerHTML = '<div class="padring"></div><div class="paddot"></div>';
  feel.append(dz, dzv, pad, H('span', 'muted padnote', 'Raise it if your player creeps along on his own.'));
  box.appendChild(feel);
  const rr = H('div', 'padrow');
  rr.append(H('span', 'optlab', 'RUMBLE'), btn('ON', PAD.cfg.rumble, () => { PAD.cfg.rumble = true; padSave(); padPanelDraw(box); rumble(0.6, 0.6, 250); }), btn('OFF', !PAD.cfg.rumble, () => { PAD.cfg.rumble = false; padSave(); padPanelDraw(box); }),
    btn('TEST', false, () => { const u = PAD.used; PAD.used = true; rumbleSeq([[1, 1, 220, 110], [0.6, 0.9, 160, 110], [1, 1, 420]]); PAD.used = u; }));
  box.appendChild(rr);
  const gr = H('div', 'padrow');
  gr.append(H('span', 'optlab', 'BUTTON NAMES'));
  for (const [id, nm] of [['auto', 'AUTO'], ['xbox', 'XBOX'], ['ps', 'PLAYSTATION'], ['nin', 'SWITCH']]) gr.append(btn(nm, PAD.cfg.glyphs === id, () => { PAD.cfg.glyphs = id; padSave(); padPanelDraw(box); }));
  box.appendChild(gr);
  box.appendChild(H('div', 'muted padnote', 'Press any button on your controller: its line above lights up.'));
}
// live view on the panel: pressed buttons light up, the dot follows the stick
function padPanelLive(btns) {
  if (!padPanelEl || !padPanelEl.isConnected) return;
  padPanelEl.querySelectorAll('.padbtnrow').forEach(r => { const b = r.dataset.btn; r.classList.toggle('padlit', b === 'stick' ? !!(PAD.stick || PAD.dpad) : !!btns[+b]); });
  const dot = padPanelEl.querySelector('.paddot'), ring = padPanelEl.querySelector('.padring'), gp = PAD.gp;
  if (dot && gp) { dot.style.left = (50 + (gp.axes[0] || 0) * 42) + '%'; dot.style.top = (50 + (gp.axes[1] || 0) * 42) + '%'; dot.classList.toggle('on', !!PAD.stick); }
  if (ring) { const d = PAD.cfg.dz * 84; ring.style.width = ring.style.height = d + '%'; }
}
