'use strict';
// ====================================================================
//  THE LOOK STUDIO (Nov 30, ported from Pixel Hockey's studio.js and rebuilt for football)
//  One place for everything your team wears. It replaces three screens that had grown apart: TEAM LOOK (name, colours,
//  jersey, kits, emblem, logo), PLAYER GEAR & LOOK (each player's boots, stripes, shin pads, sock tape, extras, keeper
//  shirt and gloves, face and hair) and Quick Play's MY CLUB > LOOK & GEAR (a smaller copy of both).
//
//  Tabs: IDENTITY (name, crest, logo) · COLOURS (the club colours) · KITS (home, away, alternates: soccer's own kit
//  editor, plus a pattern picker drawn on a player) · PLAYER GEAR (one player at a time, presets drawn on him) · ARENA
//  (franchise only: opens the arena screen) · SAVED LOOKS (whole looks kept on your account, share codes).
//  The preview on the right always shows what you are changing: TEAM (front, back, keeper), SHIRT BACK, and ON THE
//  PITCH next to an opponent, with a warning when the two kits are hard to tell apart.
//
//  Nothing is kept until SAVE. The one exception: buying a keeper shirt spends money at once (as it always has).
//  Save keys are unchanged: the kits, logo and player gear are stored where the old screens stored them.
// ====================================================================
const LOOK_CODE_TAG = 'PSLOOK1:';
const studioOwn = c => !c || (typeof hasCosmetic === 'function' && hasCosmetic(c));
const studioClone = o => JSON.parse(JSON.stringify(o));
const STUDIO_NUM_STYLES = [['plain', 'Plain'], ['shadow', 'Shadow'], ['outline', 'Outline']];
const STUDIO_HAIR = ['SHORT', 'MULLET', 'CURLY', 'LONG', 'BUZZ', 'MOHAWK', 'MAN BUN', 'SHAVED'];
const STUDIO_BEARD = ['CLEAN', 'STUBBLE', 'MOUSTACHE', 'GOATEE', 'FULL BEARD'];

// every kit written out in full (the old team-wide pattern and gold trim carried in), so the editor and codes see every field
function studioKits(id) {
  const K = teamKits(id), gold = id.trim === 'gold';
  const fill = k => Object.assign({ gold: k.gold != null ? k.gold : gold, numStyle: 'plain', nameStyle: 'outline', nameOn: true }, k);
  id.kits = { home: fill(K.home), away: fill(K.away), alts: K.alts.map(fill) };
  return id.kits;
}
// the identity as the rest of the game stores it
function studioOut(id) {
  const kits = studioClone(id.kits);
  return { city: id.city.trim(), nick: id.nick.trim(), abbr: (id.abbr || id.nick.slice(0, 3)).toUpperCase().slice(0, 3), colors: { ...id.colors },
    style: kits.home.style || id.style, emblem: id.emblem, logo: id.logo ? { ...id.logo } : null, trim: kits.home.gold ? 'gold' : null, kits, chant: id.chant || null };
}
// a small "name it" dialog
function studioNameDlg(title, start, okLabel, onOk) {
  modal(close => { const inp = h('input', { type: 'text', value: start || '', maxLength: 20, style: { width: '100%' } });
    setTimeout(() => { inp.focus(); inp.select(); }, 30);
    const ok = () => { const v = inp.value.trim(); if (!v) return toast('Give it a name.'); close(); onOk(v); };
    inp.onkeydown = e => { if (e.key === 'Enter') ok(); if (e.key === 'Escape') close(); };
    return h('div', null, h('h2', null, title), inp, h('div', { class: 'row', style: { marginTop: '10px' } }, h('button', { class: 'primary', onclick: ok }, okLabel || 'SAVE'), h('button', { onclick: close }, 'CANCEL'))); });
}

// ---------- share codes: a whole look (name, colours, crest, logo, every kit) as one line of text
function lookCode(out) { const o = { c: out.city, n: out.nick, a: out.abbr, col: out.colors, e: out.emblem, l: out.logo, k: out.kits };
  return LOOK_CODE_TAG + btoa(unescape(encodeURIComponent(JSON.stringify(o)))); }
// read a code back; anything unknown is dropped and anything not unlocked on this account falls back to the plain version
function readLookCode(str) {
  const s = String(str || '').replace(/\s+/g, ''); if (!s.startsWith(LOOK_CODE_TAG)) return { error: 'That is not a look code (they start with ' + LOOK_CODE_TAG + ').' };
  let o; try { o = JSON.parse(decodeURIComponent(escape(atob(s.slice(LOOK_CODE_TAG.length))))); } catch (e) { return { error: 'That code is damaged. Copy it again.' }; }
  if (!o || typeof o !== 'object') return { error: 'That code is damaged. Copy it again.' };
  const hex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : null, txt = (v, n, d) => typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : d;
  let swapped = 0;
  const col = o.col || {}, colors = { p: hex(col.p) || '#2a4fa0', s: hex(col.s) || '#141832', a: hex(col.a) || '#ffd23f' };
  let emblem = EMBLEMS[o.e] ? o.e : 'star'; if (!studioOwn(EMBLEMS[emblem].cos)) { emblem = 'star'; swapped++; }
  const logo = {}; for (const k of Object.keys(LOGO_OPTS)) { const v = o.l && o.l[k]; if (v != null && LOGO_OPTS[k][v]) { if (studioOwn(LOGO_LOCK[k + ':' + v])) logo[k] = v; else swapped++; } }
  if (o.l) { logo.flip = !!o.l.flip; logo.ribbon = !!o.l.ribbon; }
  const styleOk = v => { const st = JERSEY_STYLES.find(x => x.id === v); if (!st) return null; if (!studioOwn(st.cos)) { swapped++; return null; } return v; };
  const optOk = (part, v, d) => { if (!GEAR_OPTS[part] || !(v in GEAR_OPTS[part])) return d; if (gearLocked(v, part)) { swapped++; return d; } return v; };
  const ns = v => STUDIO_NUM_STYLES.some(n => n[0] === v) ? v : null;
  const kit = (x, d) => { x = x || {}; const g = !!x.gold && studioOwn('gold_trim'); if (x.gold && !g) swapped++;
    return { name: txt(x.name, 16, d), main: hex(x.main) || colors.p, dark: hex(x.dark) || colors.s, trim: hex(x.trim) || colors.a, pants: hex(x.pants), num: hex(x.num),
      numStyle: ns(x.numStyle) || 'plain', style: styleOk(x.style) || 'classic', gold: g,
      nameOn: x.nameOn !== false, nameCol: hex(x.nameCol), nameStyle: ns(x.nameStyle) || 'outline',
      helmet: optOk('helmet', x.helmet, 'team'), gloves: optOk('gloves', x.gloves, 'team'), socks: optOk('socks', x.socks, 'team'), fit: optOk('jersey', x.fit, 'standard'), shorts: optOk('shorts', x.shorts, 'standard') }; };
  const K = o.k || {}, alts = (Array.isArray(K.alts) ? K.alts : []).slice(0, 8).map((a, i) => kit(a, 'Alternate ' + (i + 1)));
  const out = { city: txt(o.c, 14, 'New City'), nick: txt(o.n, 12, 'United'), abbr: txt(o.a, 3, 'NEW').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3) || 'NEW', colors, emblem, logo,
    kits: { home: kit(K.home, 'Home'), away: kit(K.away, 'Away'), alts: alts.length ? alts : [] } };
  if (!out.kits.alts.length) delete out.kits.alts;
  for (const k of ['pants', 'num', 'nameCol']) for (const x of [out.kits.home, out.kits.away, ...(out.kits.alts || [])]) if (!x[k]) delete x[k];
  return { look: out, swapped };
}
const savedLooks = () => (PROFILE.looks = PROFILE.looks || []);

// ---------- the contexts: who is being dressed, where it is saved
function studioFranchise(tab, pid) {
  const save = UI.save, user = T(save.userTeamId);
  save.gearPresets = save.gearPresets || [];
  return { title: 'CUSTOMIZE', arena: true, ident: teamIdentity(user), defaults: user.defaults, tab, pid, team: user,
    players: () => rosterIds(user).map(id => Pl(id)), masks: true,
    presets: () => save.gearPresets, presetsChanged: () => Store.autosave(save),
    opponents: () => LEAGUE_TEAM_IDS.filter(id => id !== user.id && save.teams[id]).map(id => teamIdentity(save.teams[id])),
    onSave: (out, draft) => { Object.assign(user, out, { id: user.id });
      for (const d of draft) { const p = Pl(d.id); if (p) { p.gear = d.gear; p.look = d.look; } }
      Store.autosave(save); toast('Look saved.'); go(scrHub); },
    onCancel: () => go(scrHub) };
}
function studioClub() {
  const c = clubData(), me = clubTeam(); c.pgear = c.pgear || {};
  const q = qpProg(); q.gearPresets = q.gearPresets || [];
  const id = Object.assign(studioClone(me.ident), { kits: c.kits ? studioClone(c.kits) : me.ident.kits, logo: c.logo || null });
  return { title: 'MY CLUB · LOOK STUDIO', ident: id, defaults: null, tab: null, team: me.t,
    players: () => rosterIds(me.t).map(i => me.fake.players[i]), masks: false,
    presets: () => q.gearPresets, presetsChanged: () => { PROFILE.dirty = true; },
    opponents: () => { try { return clubLadderTeams().map(x => x.ident); } catch (e) { return []; } },
    onSave: (out, draft) => {
      Object.assign(c, { city: out.city, nick: out.nick, abbr: out.abbr, colors: out.colors, emblem: out.emblem, style: out.style, trim: out.trim, logo: out.logo, kits: out.kits, chant: out.chant });
      const hk = out.kits.home; c.uni = { helmet: hk.helmet, gloves: hk.gloves, socks: hk.socks, fit: hk.fit };          // (older readers)
      for (const d of draft) c.pgear[d.id] = { gear: d.gear, look: d.look };
      PROFILE.dirty = true; toast('Look saved.'); go(scrClub); },
    onCancel: () => go(scrClub) };
}

// (Nov 30) the fans' chant, picked in IDENTITY: one line with ◀ ▶, HEAR, and the words with the club's name
function studioChantRow(id, redraw) {
  if (typeof CHANTS === 'undefined') return null;
  const cur = chantOf(id), i = CHANT_KEYS.indexOf(cur);
  const step = d => { id.chant = CHANT_KEYS[(i + d + CHANT_KEYS.length) % CHANT_KEYS.length]; redraw(); };
  const hear = () => { try { initAudio(); if (AC && AC.resume) AC.resume(); singChant(chantOf(id), 1); } catch (e) {} };
  return h('div', null,
    h('div', { class: 'idcyc' }, h('span', { class: 'gold' }, 'TUNE'), h('button', { class: 'small', onclick: () => step(-1) }, '◀'),
      h('span', { class: 'idval' }, CHANTS[cur].name.toUpperCase()), h('button', { class: 'small', onclick: () => step(1) }, '▶')),
    h('div', { class: 'row', style: { justifyContent: 'flex-start', gap: '6px', margin: '3px 0 0', alignItems: 'center' } },
      h('button', { class: 'small', onclick: hear }, '♪ HEAR IT'),
      h('div', { class: 'muted', style: { fontSize: '7px' } }, '"' + chantWords(cur, id) + '" · sung at home games and after your goals')));
}
// ---------- the studio screen
function scrStudio(ctx) {
  const id = studioClone(ctx.ident); if (!id.colors) id.colors = { p: '#2a4fa0', s: '#141832', a: '#ffd23f' }; studioKits(id);
  const start = JSON.stringify(studioOut(id));
  // players are edited as copies; SAVE writes them back
  const draft = ctx.players ? ctx.players().filter(Boolean).map(p => Object.assign({}, p, { gear: Object.assign({}, gearOf(p)), look: Object.assign({}, lookOf(p)) })) : [];
  const gStart = JSON.stringify(draft.map(d => [d.gear, d.look]));
  const gear0 = {}; for (const d of draft) gear0[d.id] = Object.assign({}, d.gear);   // what each player wore when the studio opened (his own items are never locked)
  const st = UI.studio = Object.assign({ tab: 'identity', kit: 'home', view: 'team', opp: 0, oppAway: false, pid: null }, UI.studio || {});
  if (ctx.tab) st.tab = ctx.tab; if (ctx.pid) st.pid = ctx.pid;
  if (st.tab === 'arena' && !ctx.arena) st.tab = 'identity';
  if (!draft.length && st.tab === 'gear') st.tab = 'identity';
  if (!draft.some(d => d.id === st.pid)) st.pid = draft.length ? draft[0].id : null;
  const dirty = () => JSON.stringify(studioOut(id)) !== start || JSON.stringify(draft.map(d => [d.gear, d.look])) !== gStart;
  const left = h('div', { class: 'panel studioL' }), right = h('div', { class: 'panel studioR' });
  const kitKeysS = () => ['home', 'away'].concat(id.kits.alts.map((_, i) => 'alt' + i));
  const kitOfKeyIn = (o, kk) => kk === 'home' ? o.kits.home : kk === 'away' ? o.kits.away : o.kits.alts[+kk.slice(3)];
  const kitOfKey = k => kitOfKeyIn(id, k) || id.kits.home;
  const curP = () => draft.find(d => d.id === st.pid) || draft[0];
  const redraw = () => { renderLeft(); renderRight(); };

  // ===== IDENTITY: name, crest, logo (one page; the big preview shows the result)
  const identityEl = () => {
    const inp = (k, max) => h('input', { type: 'text', value: id[k], maxLength: max, oninput: e => { id[k] = e.target.value; if (k === 'nick' && !id._abbrTouched) id.abbr = (e.target.value.replace(/[^a-z]/gi, '').slice(0, 3) || 'XXX').toUpperCase(); if (k === 'abbr') { id._abbrTouched = true; id.abbr = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3); } renderRight(); } });
    const L = logoOf(id);
    const emblems = h('div', { class: 'idemb' }, EMBLEM_IDS.map(e => {
      const lock = !studioOwn(EMBLEMS[e].cos) && e !== id.emblem, b = badge(Object.assign({}, id, { emblem: e }), 30);
      b.style.cursor = lock ? 'help' : 'pointer'; b.style.outline = e === id.emblem ? '3px solid #ffd23f' : 'none';
      if (lock) { silhouette(b, '#2a3050'); { const c = b.getContext('2d'), em = EMBLEMS[e], ps = (b.width * 0.6) / 16, x0 = b.width / 2 - ps * 8; c.fillStyle = '#0e1124'; for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const ch = (em.rows[y] || '')[x]; if (ch && ch !== '.') c.fillRect(x0 + x * ps, x0 + y * ps, ps + 0.05, ps + 0.05); } } b.title = unlockHint(EMBLEMS[e].cos); b.onclick = () => toast(unlockHint(EMBLEMS[e].cos)); }
      else { b.title = EMBLEMS[e].name; b.onclick = () => { id.emblem = e; redraw(); }; }
      return b; }));
    const cyc = (k, lab) => { const opts = Object.entries(LOGO_OPTS[k]), ok = opts.filter(([v]) => { const cos = LOGO_LOCK[k + ':' + v]; return !cos || studioOwn(cos) || L[k] === v; });
      const i = Math.max(0, ok.findIndex(([v]) => v === L[k])), locked = opts.length - ok.length;
      const step = d => { const nx = ok[(i + d + ok.length) % ok.length]; id.logo = Object.assign({}, L, { [k]: nx[0] }); redraw(); };
      return h('div', { class: 'idcyc' }, h('span', { class: 'gold' }, lab), h('button', { class: 'small', onclick: () => step(-1) }, '◀'),
        h('span', { class: 'idval' }, (ok[i] ? ok[i][1] : '?').toUpperCase()), h('button', { class: 'small', onclick: () => step(1) }, '▶'),
        locked ? h('span', { class: 'muted idlock', 'data-help': `${locked} more to unlock: ${opts.filter(([v]) => !ok.some(o => o[0] === v)).map(([v]) => unlockHint(LOGO_LOCK[k + ':' + v])).slice(0, 2).join(' · ')}` }, '🔒' + locked) : null); };
    return h('div', { class: 'idpage' },
      h('div', { class: 'idcol' },
        h('div', { class: 'idname' }, h('div', null, h('label', { class: 'f' }, 'CITY / LOCATION'), inp('city', 14)), h('div', null, h('label', { class: 'f' }, 'NICKNAME'), inp('nick', 12)), h('div', { class: 'idabbr' }, h('label', { class: 'f' }, 'ABBR.'), inp('abbr', 3))),
        h('div', { class: 'grouplab' }, 'BADGE'),
        cyc('shape', 'SHAPE'), cyc('fill', 'COLOUR'), cyc('border', 'BORDER'), cyc('orn', 'ORNAMENT'), cyc('bg', 'BACKGROUND'), cyc('tint', 'CREST COLOURS'),
        h('div', { class: 'row', style: { justifyContent: 'flex-start', margin: '4px 0 0', gap: '4px' } },
          h('button', { class: 'small' + (L.flip ? ' sel' : ''), onclick: () => { id.logo = Object.assign({}, L, { flip: !L.flip }); redraw(); } }, 'MIRROR: ' + (L.flip ? 'ON' : 'OFF')),
          h('button', { class: 'small' + (L.ribbon ? ' sel' : ''), onclick: () => { id.logo = Object.assign({}, L, { ribbon: !L.ribbon }); redraw(); } }, 'NAME RIBBON: ' + (L.ribbon ? 'ON' : 'OFF'))),
        typeof fansEditor === 'function' && typeof CHANTS !== 'undefined' ? h('div', { class: 'grouplab' }, 'TERRACE CHANT') : null,
        typeof fansEditor === 'function' ? studioChantRow(id, redraw) : null),
      h('div', { class: 'idcol' }, h('div', { class: 'grouplab' }, 'CREST'), emblems));
  };

  // ===== COLOURS: the club colours (badge, menus, hoardings, stadium) and a one-click recolour of the kits
  const coloursEl = () => h('div', null,
    h('div', { class: 'sub', style: { margin: '0 0 4px' } }, 'Your club colours: used by your badge, menus, hoardings and stadium. Kits have their own colours (KITS tab).'),
    [['p', 'PRIMARY COLOUR'], ['s', 'SECONDARY COLOUR'], ['a', 'ACCENT COLOUR']].map(([k, lab]) => h('div', null, h('label', { class: 'f' }, lab),
      h('div', null, PRESET_COLORS.map(c => h('span', { class: 'sw' + (c.toLowerCase() === id.colors[k].toLowerCase() ? ' on' : ''), title: c, style: { background: c }, onclick: () => { id.colors[k] = c; redraw(); } })), ' ',
        h('input', { type: 'color', value: id.colors[k], oninput: e => { id.colors[k] = e.target.value; renderRight(); }, onchange: () => renderLeft(), style: { verticalAlign: 'middle', width: '40px', height: '26px', padding: 0 } })))),
    h('div', { class: 'row', style: { justifyContent: 'flex-start', marginTop: '8px' } },
      h('button', { class: 'small', 'data-help': 'Home: primary shirt, secondary and accent. Away: white with your primary and accent. Alternates keep their own colours. Patterns and details stay.',
        onclick: () => { const K = id.kits, A = id.colors.a, P = id.colors.p, Sx = id.colors.s;
          Object.assign(K.home, { main: P, dark: Sx, trim: A }); Object.assign(K.away, { main: '#eef1f6', dark: P, trim: lum(A) > 0.82 ? Sx : A }); delete K.home.pants; delete K.away.pants; redraw(); toast('Home and away kits recoloured.'); } }, '⇣ USE THESE ON THE HOME & AWAY KITS')));

  // ===== KITS: soccer's kit editor (colours, shirt back, details) and a pattern picker drawn on a player
  const kitsEl = () => {
    if (!kitKeysS().includes(st.kit)) st.kit = 'home';
    const k = kitOfKey(st.kit), set = patch => { Object.assign(k, patch); redraw(); };
    const tools = h('div', { class: 'row', style: { justifyContent: 'flex-start', gap: '4px', margin: '0 0 4px' } },
      h('button', { class: 'small', title: 'Copy this kit as a new alternate', onclick: () => { if (id.kits.alts.length >= 8) return toast('Up to 8 alternates.'); id.kits.alts.push(Object.assign(studioClone(k), { name: (k.name + ' copy').slice(0, 16) })); st.kit = 'alt' + (id.kits.alts.length - 1); redraw(); } }, '⧉ COPY THIS KIT'),
      /^alt/.test(st.kit) ? null : h('label', { class: 'kitrow', style: { margin: 0 } }, h('span', { class: 'gold' }, 'NAME'), h('input', { type: 'text', value: k.name, maxLength: 16, style: { width: '110px' }, onchange: e => { k.name = e.target.value.trim() || k.name; redraw(); } })));
    const editor = () => h('div', null, tools, kitEditor(id, () => st.kit, v => { st.kit = v; }, redraw));
    const pattern = () => { const lockT = !studioOwn('gold_trim') && !k.gold;
      return h('div', null, pages('stpat', JERSEY_STYLES, 10, list => h('div', { class: 'row', style: { justifyContent: 'flex-start', gap: '4px' } }, list.map(s => {
        const lock = !studioOwn(s.cos) && s.id !== k.style, cv = h('canvas', { width: 36, height: 66, class: 'px', style: { width: '36px', height: '66px', display: 'block', margin: '0 auto' } });
        const tmp = studioClone(id); kitOfKeyIn(tmp, st.kit).style = s.id;
        drawFigureOn(cv, teamPalette(tmp, st.kit), [fakeSkater({ num: 9, px: 18, py: 60 })], 2);
        if (lock) silhouette(cv);
        return h('button', { class: 'small styleopt gearopt' + (s.id === k.style ? ' sel' : '') + (lock ? ' locked' : ''), title: lock ? unlockHint(s.cos) : s.name,
          onclick: () => { if (lock) return toast(unlockHint(s.cos)); set({ style: s.id }); } }, cv, h('div', null, lock ? ' ???' : s.name.toUpperCase()));
      }))),
      h('div', { class: 'row', style: { justifyContent: 'flex-start', marginTop: '6px' } },
        h('button', { class: 'small' + (k.gold ? ' sel' : '') + (lockT ? ' locked' : ''), title: lockT ? unlockHint('gold_trim') : '', onclick: () => { if (lockT) return toast(unlockHint('gold_trim')); set({ gold: !k.gold }); } }, lockT ? '🔒 GOLD TRIM' : 'GOLD TRIM: ' + (k.gold ? 'ON' : 'OFF')))); };
    return h('div', null, h('div', { class: 'sub', style: { margin: '0 0 4px' } }, 'EDITING: ', h('b', { class: 'gold' }, k.name.toUpperCase()), h('span', { class: 'muted' }, ' (or pick a kit under the preview)')),
      tabbed('stkit', [{ label: 'COLOURS & DETAILS', el: editor }, { label: 'PATTERN', el: pattern }]));
  };

  // ===== PLAYER GEAR: one player, one part at a time; presets drawn on him before you apply them
  const gearEl = () => {
    const p = curP(); if (!p) return h('div', { class: 'sub' }, 'No players to dress here.');
    const C = teamPalette(id, st.kit);
    const parts = p.pos === 'G' ? GEAR_PARTS_G : GEAR_PARTS_S;
    const cats = parts.map(k => ({ k, kind: 'gear', name: (GEAR_NAMES[k] || k).toUpperCase() })).concat(Object.keys(LOOK_PARTS).map(k => ({ k, kind: 'look', name: LOOK_NAMES[k].toUpperCase() })));
    let ci = Math.max(0, cats.findIndex(c => c.k === UI.gearPart)); UI.gearPart = cats[ci].k; const cat = cats[ci];
    const ids = draft.map(d => d.id), step = d => { const i = ids.indexOf(p.id); st.pid = ids[(i + d + ids.length) % ids.length]; redraw(); };
    const pick = h('select', { onchange: e => { st.pid = draft.find(d => String(d.id) === e.target.value).id; redraw(); } }, draft.map(d => h('option', { value: d.id, selected: d.id === p.id }, '#' + d.num + ' ' + (d.first ? d.first[0] + '. ' : '') + d.last + ' (' + (typeof posLabel === 'function' ? posLabel(d) : d.pos) + ')')));
    // soccer: small kit is shown close up (the legs for boots, stripes, shin pads and sock tape; the upper body for extras)
    const fig = (gear, look, part) => { const cv = h('canvas', { width: 54, height: 96, class: 'px', style: { width: '54px', height: '96px', display: 'block', margin: '0 auto 3px' } });
      const legs = ['bootcut', 'skates', 'stick', 'pads', 'tape'].includes(part), top = part === 'visor';
      let C2 = C; const g2 = Object.assign({}, gear); if (part === 'pads') { C2 = Object.assign({}, C, { uni: Object.assign({}, C.uni, { socks: 'rolled' }) }); g2.socks = 'rolled'; }
      drawFigureOn(cv, C2, [fakeSkater({ pl: Object.assign({}, p, { gear: g2, look }), num: p.num, g: p.pos === 'G', fy: 1, px: 27, py: legs ? 90 : top ? 150 : 88, hand: p.hand || 'L' })], legs ? 4 : top ? 4.5 : 3);
      return cv; };
    let opts;
    if (cat.kind === 'gear') opts = Object.entries(GEAR_OPTS[cat.k]).map(([v, label]) => {
      const lockId = gearLockId(cat.k, v), lock = gearLocked(v, cat.k) && p.gear[cat.k] !== v && (gear0[p.id] || {})[cat.k] !== v, cv = fig(Object.assign({}, p.gear, { [cat.k]: v }), p.look, cat.k); if (lock) silhouette(cv);
      return h('button', { class: 'small gearopt' + (p.gear[cat.k] === v ? ' sel' : '') + (lock ? ' locked' : ''), title: lock ? unlockHint(lockId) : label,
        onclick: () => { if (lock) return toast(unlockHint(lockId)); p.gear[cat.k] = v; if ((cat.k === 'bootcut' || cat.k === 'skates') && typeof bootTryOn === 'function') bootTryOn(p.gear.bootcut || 'classic'); redraw(); } }, cv, h('div', null, lock ? ' ???' : label.replace(' ★', '')), cat.k === 'bootcut' && !lock && typeof bootGripTag === 'function' ? bootGripTag(v) : null); });
    else opts = Array.from({ length: LOOK_PARTS[cat.k] }, (_, i2) => {
      const sw = cat.k === 'skin' ? SKIN_COL[i2] : cat.k === 'hair' ? (typeof HAIR !== 'undefined' && HAIR[i2]) : null;
      return h('button', { class: 'small gearopt' + (p.look[cat.k] === i2 ? ' sel' : ''), onclick: () => { p.look[cat.k] = i2; redraw(); } }, fig(p.gear, Object.assign({}, p.look, { [cat.k]: i2 })),
        sw ? h('div', { style: { height: '10px', background: sw, border: '2px solid #141832', margin: '0 8px' } }) : h('div', null, (cat.k === 'style' ? STUDIO_HAIR : STUDIO_BEARD)[i2] || String(i2 + 1))); });
    // every part at a glance: what he wears now; click one to change it (the arrows still step through them)
    const curName = c => c.kind === 'gear' ? String((GEAR_OPTS[c.k] || {})[p.gear[c.k]] || p.gear[c.k] || '—').replace(' ★', '')
      : c.k === 'skin' || c.k === 'hair' ? '#' + ((p.look[c.k] || 0) + 1) : (c.k === 'style' ? STUDIO_HAIR : STUDIO_BEARD)[p.look[c.k] || 0] || '';
    const go2 = d => { UI.gearPart = cats[(ci + d + cats.length) % cats.length].k; redraw(); };
    const head = h('div', { class: 'gearstrip' }, h('button', { class: 'gearnav', onclick: () => go2(-1) }, '◀'),
      h('div', { class: 'gearparts' }, cats.map((c, k) => h('button', { class: 'small gearsum' + (k === ci ? ' sel' : ''), onclick: () => { UI.gearPart = c.k; redraw(); } }, h('div', { class: 'muted' }, c.name), h('div', { class: 'gsv' }, curName(c).toUpperCase())))),
      h('button', { class: 'gearnav', onclick: () => go2(1) }, '▶'));
    // the keeper shirt shop (franchise: shirts can be bought) works on the draft player; buying is immediate
    const partsEl = cat.k === 'mask' && ctx.masks && typeof maskStudio === 'function' ? maskStudio(p, ctx.team, redraw) : pages('stgear' + cat.k, opts, 8, sl => h('div', { class: 'gearopts' }, sl));
    // presets: the right kind for this player, each drawn on him
    const all = ctx.presets(), mine = all.filter(pr => !!pr.g === (p.pos === 'G'));
    const presetCards = mine.length ? pages('stpre' + (p.pos === 'G' ? 'g' : 's'), mine, 5, sl => h('div', { class: 'row', style: { justifyContent: 'flex-start', gap: '4px', flexWrap: 'nowrap' } }, sl.map(pr => {
      const on = JSON.stringify(Object.assign({}, gearOf({ pos: p.pos }), pr.gear)) === JSON.stringify(Object.assign({}, gearOf({ pos: p.pos }), p.gear));
      const cv = h('canvas', { width: 40, height: 70, class: 'px', style: { width: '40px', height: '70px', display: 'block', margin: '0 auto 3px' } });
      drawFigureOn(cv, C, [fakeSkater({ pl: Object.assign({}, p, { gear: Object.assign({}, p.gear, pr.gear) }), num: p.num, g: p.pos === 'G', fy: 1, px: 20, py: 64, hand: p.hand || 'L' })], 2.2);
      return h('div', { class: 'stpre' + (on ? ' sel' : '') }, h('button', { class: 'small gearopt', title: 'Put ' + pr.name + ' on ' + p.last, onclick: () => { p.gear = Object.assign({}, p.gear, pr.gear); redraw(); } }, cv, h('div', null, pr.name)),
        h('div', { class: 'row', style: { gap: '2px', margin: 0, justifyContent: 'center' } },
          h('button', { class: 'small ghost', title: 'Rename', onclick: () => studioNameDlg('RENAME PRESET', pr.name, 'RENAME', v => { pr.name = v; ctx.presetsChanged(); redraw(); }) }, '✎'),
          h('button', { class: 'small ghost', title: 'Delete', onclick: () => confirmDlg('Delete the preset "' + pr.name + '"?', 'DELETE', () => { all.splice(all.indexOf(pr), 1); ctx.presetsChanged(); redraw(); }, true) }, '✕'))); }))) : h('div', { class: 'muted', style: { fontSize: '7px' } }, 'No ' + (p.pos === 'G' ? 'keeper ' : '') + 'presets yet: dress him, then SAVE AS PRESET.');
    return h('div', null,
      h('div', { class: 'row', style: { gap: '6px', flexWrap: 'nowrap', margin: '0 0 6px' } }, h('button', { class: 'small', onclick: () => step(-1) }, '◀'), pick, h('button', { class: 'small', onclick: () => step(1) }, '▶')),
      head, partsEl,
      p.pos !== 'G' ? h('div', { class: 'muted', style: { fontSize: '7px', margin: '4px 0' } }, 'Headband, gloves, shirt, shorts and socks come from the kit (KITS tab).') : null,
      h('div', { class: 'grouplab' }, 'PRESETS'), presetCards,
      h('div', { class: 'row', style: { gap: '6px', marginTop: '4px', justifyContent: 'flex-start' } },
        h('button', { class: 'small', onclick: () => { if (all.length >= 24) return toast('Presets are full (24). Delete one first.'); studioNameDlg('NAME THIS PRESET', (p.pos === 'G' ? 'Keeper ' : 'Preset ') + (mine.length + 1), 'SAVE', v => { all.push({ name: v, gear: Object.assign({}, p.gear), g: p.pos === 'G' }); ctx.presetsChanged(); toast('Saved ' + v + '.'); redraw(); }); } }, 'SAVE AS PRESET'),
        h('button', { class: 'small', onclick: () => confirmDlg('Give every ' + (p.pos === 'G' ? 'keeper' : 'outfield player') + ' this player\'s gear? (Faces and hair stay their own.)', 'APPLY TO TEAM', () => { for (const d of draft) if ((d.pos === 'G') === (p.pos === 'G')) d.gear = Object.assign({}, p.gear); redraw(); }) }, 'APPLY TO WHOLE TEAM')));
  };

  // ===== SAVED LOOKS: whole looks kept on your account (any franchise or My Club can load them), plus share codes
  const looksEl = () => {
    const L = savedLooks();
    const card = (lk, i) => { const t = Object.assign({ id: 'look' + i }, lk.look), cvH = h('canvas', { width: 40, height: 60, class: 'px' }), cvA = h('canvas', { width: 40, height: 60, class: 'px' });
      drawFigureOn(cvH, teamPalette(t, 'home'), [fakeSkater({ num: 9, px: 20, py: 54 })], 2); drawFigureOn(cvA, teamPalette(t, 'away'), [fakeSkater({ num: 9, px: 20, py: 54 })], 2);
      return h('div', { class: 'panel stlook' }, h('div', { class: 'row', style: { gap: '4px', margin: 0, flexWrap: 'nowrap', alignItems: 'center' } }, badge(t, 34), cvH, cvA),
        h('div', { class: 'gold', style: { fontSize: '8px', margin: '3px 0' } }, lk.name), h('div', { class: 'muted', style: { fontSize: '6px' } }, (t.city + ' ' + t.nick).toUpperCase()),
        h('div', { class: 'row', style: { gap: '3px', margin: '4px 0 0', justifyContent: 'flex-start' } },
          h('button', { class: 'small', onclick: () => confirmDlg('Load "' + lk.name + '"? It replaces the name, badge, colours and kits in the studio (nothing is saved until you press SAVE).', 'LOAD', () => { loadLook(lk.look); toast('Loaded ' + lk.name + '. Press SAVE to keep it.'); }) }, 'LOAD'),
          h('button', { class: 'small ghost', onclick: () => studioNameDlg('RENAME LOOK', lk.name, 'RENAME', v => { lk.name = v; PROFILE.dirty = true; redraw(); }) }, '✎'),
          h('button', { class: 'small ghost', title: 'Share code', onclick: () => showCode(lk.look, lk.name) }, 'CODE'),
          h('button', { class: 'small ghost', onclick: () => confirmDlg('Delete the saved look "' + lk.name + '"?', 'DELETE', () => { L.splice(i, 1); PROFILE.dirty = true; redraw(); }, true) }, '✕'))); };
    return h('div', null,
      h('div', { class: 'sub', style: { margin: '0 0 6px' } }, 'Keep whole looks (name, badge, colours and every kit) to switch back to later, in any franchise or My Club.'),
      h('div', { class: 'row', style: { justifyContent: 'flex-start', gap: '6px', margin: '0 0 6px' } },
        h('button', { class: 'small primary', onclick: () => { if (L.length >= 20) return toast('Up to 20 saved looks. Delete one first.'); studioNameDlg('NAME THIS LOOK', (id.nick + ' ' + kitOfKey(st.kit).name).slice(0, 20), 'SAVE', v => { L.push({ name: v, look: studioOut(id), at: Date.now() }); PROFILE.dirty = true; redraw(); toast('Saved ' + v + '.'); }); } }, '★ SAVE THIS LOOK'),
        h('button', { class: 'small', onclick: () => showCode(studioOut(id), id.nick) }, 'SHARE THIS LOOK'),
        h('button', { class: 'small', onclick: pasteCode }, 'LOAD A CODE')),
      L.length ? pages('stlooks', L.map(card), 4, sl => h('div', { class: 'grid g2', style: { gap: '6px' } }, sl)) : h('div', { class: 'muted', style: { fontSize: '7px' } }, 'No saved looks yet.'));
  };
  const loadLook = lk => { Object.assign(id, studioClone({ city: lk.city, nick: lk.nick, abbr: lk.abbr, colors: lk.colors, emblem: lk.emblem, logo: lk.logo, kits: lk.kits })); id._abbrTouched = true; studioKits(id); st.kit = 'home'; redraw(); };
  const showCode = (out, nm) => { const code = lookCode(out);
    modal(close => { const ta = h('textarea', { readonly: true, style: { width: '100%', height: '90px', fontSize: '8px', wordBreak: 'break-all' } }, code);
      setTimeout(() => { ta.focus(); ta.select(); }, 30);
      return h('div', null, h('h2', null, 'SHARE: ' + String(nm).toUpperCase()), h('div', { class: 'sub' }, 'Copy this code. Anyone can paste it in CUSTOMIZE > SAVED LOOKS > LOAD A CODE. Items they have not unlocked fall back to plain ones.'), ta,
        h('div', { class: 'row', style: { marginTop: '8px' } }, h('button', { class: 'primary', onclick: () => { try { navigator.clipboard.writeText(code).then(() => toast('Copied.'), () => toast('Select the code and copy it.')); } catch (e) { toast('Select the code and copy it.'); } } }, 'COPY'), h('button', { onclick: close }, 'DONE'))); }); };
  const pasteCode = () => modal(close => { const ta = h('textarea', { style: { width: '100%', height: '90px', fontSize: '8px' }, placeholder: LOOK_CODE_TAG + '...' });
    setTimeout(() => ta.focus(), 30);
    return h('div', null, h('h2', null, 'LOAD A LOOK CODE'), ta, h('div', { class: 'row', style: { marginTop: '8px' } },
      h('button', { class: 'primary', onclick: () => { const r = readLookCode(ta.value); if (r.error) return toast(r.error, 3500); close(); loadLook(r.look); toast('Loaded ' + r.look.city + ' ' + r.look.nick + (r.swapped ? ` (${r.swapped} locked item${r.swapped > 1 ? 's' : ''} swapped for plain ones)` : '') + '. Press SAVE to keep it.', 4200); } }, 'LOAD'),
      h('button', { onclick: close }, 'CANCEL'))); });

  // ===== left panel
  const renderLeft = () => {
    left.innerHTML = '';
    const tabs = [['identity', 'IDENTITY'], ['colours', 'COLOURS'], ['kits', 'KITS']].concat(draft.length ? [['gear', 'PLAYER GEAR']] : []).concat(ctx.arena ? [['arena', 'STADIUM']] : []).concat([['looks', 'SAVED LOOKS']]);
    if (st.tab === 'uniforms') st.tab = 'kits';
    const toArena = () => dirty() ? confirmDlg('Save your look changes before opening the stadium? (CANCEL keeps you here.)', 'SAVE & OPEN STADIUM', () => { doSave(); go(() => scrCustomize('arena')); }) : go(() => scrCustomize('arena'));
    left.append(h('div', { class: 'tabs tabbar studiotabs' }, tabs.map(([k, lab]) => h('button', { class: k === st.tab ? 'sel' : '', onclick: () => { if (k === 'arena') return toArena(); st.tab = k; redraw(); } }, lab))),
      h('div', { class: 'studiobody' }, st.tab === 'identity' ? identityEl() : st.tab === 'colours' ? coloursEl() : st.tab === 'kits' ? kitsEl() : st.tab === 'gear' ? gearEl() : looksEl()));
  };

  // ===== right panel: the preview. TEAM: badge, name, the kit (front, back, keeper); SHIRT BACK; ON THE PITCH: vs an opponent
  const opps = ctx.opponents ? ctx.opponents().filter(Boolean) : [];
  const renderRight = () => {
    right.innerHTML = '';
    right.appendChild(h('div', { class: 'tabs', style: { margin: '0 0 6px', justifyContent: 'center' } },
      h('button', { class: 'small' + (st.view === 'team' ? ' sel' : ''), onclick: () => { st.view = 'team'; renderRight(); } }, 'TEAM'),
      h('button', { class: 'small' + (st.view === 'back' ? ' sel' : ''), onclick: () => { st.view = 'back'; renderRight(); } }, 'SHIRT BACK'),
      opps.length ? h('button', { class: 'small' + (st.view === 'ice' ? ' sel' : ''), onclick: () => { st.view = 'ice'; renderRight(); } }, 'ON THE PITCH VS…') : null));
    // the one kit selector: edits and preview follow it
    const thumbs = () => h('div', { class: 'kitpick' }, h('div', { class: 'grouplab', style: { textAlign: 'center', margin: '4px 0 2px' } }, 'KIT: EDIT & PREVIEW'),
      h('div', { class: 'row', style: { gap: '4px', justifyContent: 'center', flexWrap: 'wrap', margin: 0 } }, kitKeysS().map(kk => { const c2 = h('canvas', { width: 30, height: 50, class: 'px' });
        drawFigureOn(c2, teamPalette(id, kk), [fakeSkater({ num: 9, px: 15, py: 45 })], 1.6);
        return h('button', { class: 'small kitthumb' + (kk === st.kit ? ' sel' : ''), title: kitOfKey(kk).name, onclick: () => { st.kit = kk; redraw(); } }, c2, h('div', { style: { fontSize: 'calc(5px * var(--ts, 1.2))' } }, kitOfKey(kk).name.toUpperCase().slice(0, 12))); })));
    if (st.view === 'ice' && opps.length) { right.appendChild(pitchView()); right.appendChild(thumbs()); return fitPreview(); }
    if (st.view === 'back') { right.appendChild(backView()); right.appendChild(thumbs()); return fitPreview(); }
    const big = h('canvas', { width: 220, height: 220, style: { width: '72px', height: '72px' } });
    drawEmblemBadge(big.getContext('2d'), id, 110, 110, 100);
    right.append(h('div', { style: { textAlign: 'center' } }, big,
      h('div', { style: { fontSize: '11px', margin: '4px 0', color: teamTextColor(id) } }, (id.city + ' ' + id.nick).toUpperCase() + '  (' + id.abbr + ')')));
    const C = teamPalette(id, st.kit), p = st.tab === 'gear' ? curP() : null;
    const bw = UI.stBigW || 360, cv = h('canvas', { width: 220, height: 120, class: 'px stbig', style: { width: bw + 'px', height: (bw * 120 / 220) + 'px', background: '#dfe9f4', display: 'block', margin: '0 auto' } });
    if (p) drawFigureOn(cv, C, [fakeSkater({ pl: p, num: p.num, g: p.pos === 'G', fy: 1, px: 60, py: 104, hand: p.hand || 'L', cap: ctx.team && typeof leaderOf === 'function' ? leaderOf(ctx.team, p.id) : null }), fakeSkater({ pl: p, num: p.num, g: p.pos === 'G', fy: -1, px: 160, py: 104, hand: p.hand || 'L' })], 8 / 3);
    else { const sk = draft.find(d => d.pos !== 'G'), gl = draft.find(d => d.pos === 'G');
      drawFigureOn(cv, C, [fakeSkater({ pl: sk || null, num: sk ? sk.num : 9, fy: 1, px: 40, py: 106, cap: 'C' }), fakeSkater({ pl: sk || null, num: sk ? sk.num : 9, fy: -1, px: 102, py: 106 }), fakeSkater({ pl: gl || null, num: gl ? gl.num : 1, g: true, fy: 1, px: 166, py: 106 })], 2.1); }
    right.append(cv, h('div', { class: 'muted', style: { fontSize: '7px', textAlign: 'center', margin: '3px 0 6px' } }, p ? ('#' + p.num + ' ' + p.last + ' · ' + kitOfKey(st.kit).name) : kitOfKey(st.kit).name.toUpperCase() + ' · FRONT · BACK · KEEPER'));
    right.appendChild(thumbs());
    fitPreview();
  };
  // use the space: the preview grows to fill the panel, and shrinks if anything would scroll
  const fitPreview = () => setTimeout(() => { if (!right.isConnected) return;
    const cv = right.querySelector('canvas.stbig'), last = right.lastElementChild; if (!cv || !last) return;
    const R0 = right.getBoundingClientRect(), k = R0.height / Math.max(1, right.offsetHeight) || 1;   // screen px per layout px (the stage scales)
    const room = (R0.bottom - last.getBoundingClientRect().bottom) / k - 12, ratio = cv.height / cv.width, w = cv.offsetWidth;
    const nw = Math.round(Math.max(220, Math.min(right.clientWidth - 24, w + room / ratio)));
    if (Math.abs(nw - w) > 3) { UI.stBigW = nw; cv.style.width = nw + 'px'; cv.style.height = Math.round(nw * ratio) + 'px'; } }, 0);
  // SHIRT BACK: the back big, with a player's name and number (the one being dressed, or your first outfield player)
  const backView = () => {
    const p = (st.tab === 'gear' && curP()) || draft.find(d => d.pos !== 'G') || { last: 'STRIKER', num: 9 };
    const img = typeof jerseyBackCanvas === 'function' ? jerseyBackCanvas(id, st.kit, p.last, p.num) : null;
    const cv = h('canvas', { width: CJ_W * 5, height: 46 * 5, class: 'px', style: { width: (CJ_W * 5) + 'px', height: (46 * 5) + 'px', maxWidth: '100%', display: 'block', margin: '4px auto', background: '#0e1226' } });
    if (img) { const c = cv.getContext('2d'); c.imageSmoothingEnabled = false; c.drawImage(img, 0, 0, CJ_W * 5, 46 * 5); }
    const k = kitOfKey(st.kit);
    return h('div', null, cv,
      h('div', { class: 'muted', style: { fontSize: '7px', textAlign: 'center', margin: '4px 0' } }, (k.nameOn === false ? 'NO NAMES · ' : '') + k.name.toUpperCase() + ' · #' + p.num + ' ' + String(p.last).toUpperCase()),
      h('div', { class: 'hint', style: { textAlign: 'center' } }, 'Names show wherever players appear big: the walkout screen, the goal card and the three stars. On the pitch they are too small to read.'));
  };
  // ON THE PITCH: your kit next to an opponent's, picked the way a real match picks them (the computer side changes when the two look alike)
  const pitchView = () => {
    st.opp = ((st.opp % opps.length) + opps.length) % opps.length;
    const o = opps[st.opp], youHome = !st.oppAway;
    const mineKey = st.kit, theirs0 = youHome ? 'away' : 'home';
    let A = teamPalette(id, mineKey), B = teamPalette(o, theirs0), switched = null;
    if (colorDist(A.main, B.main) < 80) { const best = kitKeys(o).map(k => [k, teamPalette(o, k)]).sort((a, b) => colorDist(b[1].main, A.main) - colorDist(a[1].main, A.main))[0];
      if (best && best[0] !== theirs0) { switched = kitByKey(o, best[0]).name; B = best[1]; } }
    const ok = colorDist(A.main, B.main) >= 80;
    const bw = UI.stBigW || 360, cv = h('canvas', { width: 220, height: 140, class: 'px stbig', style: { width: bw + 'px', height: (bw * 140 / 220) + 'px', display: 'block', margin: '0 auto' } });
    const c = cv.getContext('2d');
    for (let y = 0; y < 140; y += 14) { c.fillStyle = (y / 14) % 2 ? '#3f9a45' : '#47a74c'; c.fillRect(0, y, 220, 14); }        // mown stripes
    c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(0, 79, 220, 1); c.fillRect(0, 30, 220, 1); c.fillRect(0, 128, 220, 1);
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1; c.beginPath(); c.arc(110, 79.5, 18, 0, Math.PI * 2); c.stroke(); c.fillRect(109, 78, 2, 3);
    vsFigures(cv, A, B, [[45, 134, -1, 0], [110, 126, -1, 0], [175, 134, -1, 0], [45, 72, 1, 1], [110, 64, 1, 1], [175, 72, 1, 1]], 1.6);
    return h('div', null,
      h('div', { class: 'row', style: { gap: '6px', flexWrap: 'nowrap', justifyContent: 'center', margin: '0 0 6px' } }, h('button', { class: 'small', onclick: () => { st.opp--; renderRight(); } }, '◀'),
        h('div', { style: { minWidth: '160px', textAlign: 'center', fontSize: '8px', color: teamTextColor(o) } }, (o.city + ' ' + o.nick).toUpperCase()), h('button', { class: 'small', onclick: () => { st.opp++; renderRight(); } }, '▶')),
      h('div', { class: 'tabs', style: { justifyContent: 'center', margin: '0 0 6px' } }, h('button', { class: 'small' + (youHome ? ' sel' : ''), onclick: () => { st.oppAway = false; renderRight(); } }, 'YOU AT HOME'), h('button', { class: 'small' + (!youHome ? ' sel' : ''), onclick: () => { st.oppAway = true; renderRight(); } }, 'YOU AWAY')),
      cv,
      h('div', { class: ok ? (switched ? 'gold' : 'green') : 'red', style: { color: ok && !switched ? '#5ee07a' : null, fontSize: '8px', textAlign: 'center', margin: '6px 0 2px' } },
        !ok ? '⚠ HARD TO TELL APART, even after they change' : switched ? '⚠ TOO ALIKE: the ' + o.nick + ' would switch to their ' + switched : '✓ EASY TO TELL APART'),
      h('div', { class: 'muted', style: { fontSize: '7px', textAlign: 'center' } }, 'Your ' + kitOfKey(mineKey).name + ' vs their ' + (switched || kitByKey(o, theirs0).name) + '. Pick another kit below.'));
  };

  // ===== the screen
  const leave = () => dirty() ? confirmDlg('Leave without saving? Your changes in the studio will be lost.', 'LEAVE', ctx.onCancel, true) : ctx.onCancel();
  const doSave = () => { if (!id.city.trim() || !id.nick.trim()) { st.tab = 'identity'; redraw(); return toast('Give the team a city and a nickname.'); }
    ctx.onSave(studioOut(id), draft.map(d => ({ id: d.id, gear: d.gear, look: d.look }))); };
  redraw();
  return h('div', { class: 'screen custS studioS' }, header(ctx.title, leave, 'CANCEL',
      ctx.defaults ? h('button', { onclick: () => confirmDlg('Reset the name, colours, badge and kits to the original look? (Player gear stays.)', 'RESET', () => { const d = studioClone(ctx.defaults); for (const k of ['city', 'nick', 'abbr', 'colors', 'emblem', 'style', 'logo', 'trim']) id[k] = d[k] != null ? d[k] : null; if (!id.colors) id.colors = studioClone(ctx.ident.colors); id.kits = null; delete id._abbrTouched; studioKits(id); redraw(); }) }, 'RESET TO DEFAULT') : null,
      h('button', { class: 'primary', onclick: doSave }, 'SAVE')),
    h('div', { class: 'studiogrid' }, left, right));
}
// draw your team (team 0) and the opponent (team 1) together: [x, y, facing, team]
function vsFigures(cv, A, B, spots, scale) {
  const keepCtx = ctx, o0 = TEAM[0], o1 = TEAM[1], keepTo = toPSprite;
  try { TEAM[0] = A; TEAM[1] = B; ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;
    spots.forEach(([x, y, fy, t], i) => { const f = fakeSkater({ team: t, num: [9, 7, 4, 10, 11, 3][i % 6], fy, px: x, py: y }); toPSprite = () => ctx.setTransform(scale, 0, 0, scale, f.px, f.py); drawSkater(f); });
  } catch (e) {} finally { ctx = keepCtx; TEAM[0] = o0; TEAM[1] = o1; toPSprite = keepTo; }
}

// ---------- doors into the studio
// the new-franchise setup and anything else that edits a bare identity (the old TEAM CUSTOMIZER screen in ui.js is no longer used)
scrCustomizer = function (identity, defaults, onSave, onCancel) {
  return scrStudio({ title: 'LOOK STUDIO', ident: identity, defaults, onSave: out => onSave(out), onCancel, opponents: () => Object.keys(DEFAULT_TEAMS).map(k => Object.assign({ id: k }, DEFAULT_TEAMS[k])).filter(t => t.nick !== identity.nick) });
};
// CUSTOMIZE: the hub's door to the team's whole look. Tabs: identity, colours, kits, player gear, stadium, saved looks.
// The stadium keeps its own screen (it has its own APPLY and purchases) under the same title and tab bar.
function scrCustomize(tab, pid) {
  if (tab !== 'arena') return scrStudio(studioFranchise(tab || (UI.studio && UI.studio.tab) || 'identity', pid));
  const node = scrArena(), bar = node.querySelector('.bar'), tt = bar && bar.querySelector('.scrtitle');
  if (tt) tt.textContent = 'CUSTOMIZE';
  const tabs = [['identity', 'IDENTITY'], ['colours', 'COLOURS'], ['kits', 'KITS'], ['gear', 'PLAYER GEAR'], ['arena', 'STADIUM'], ['looks', 'SAVED LOOKS']];
  const tb = h('div', { class: 'tabs tabbar studiotabs custtabs' }, tabs.map(([k, lab]) => h('button', { class: k === 'arena' ? 'sel' : '', onclick: () => { if (k !== 'arena') { UI.studio = Object.assign(UI.studio || {}, { tab: k }); go(() => scrCustomize(k)); } } }, lab)));
  if (bar) bar.after(tb); else node.prepend(tb);
  node.classList.add('custArena');
  return node;
}
// My Club: the LOOK & GEAR tab shows the club and opens the studio
clubLookPanel = function () {
  const me = clubTeam(), cv = h('canvas', { width: 200, height: 120, class: 'px', style: { width: '300px', height: '180px', background: '#dfe9f4' } });
  setTimeout(() => { try { const sk = rosterIds(me.t).map(i => me.fake.players[i]), s1 = sk.find(p => p.pos !== 'G'), g1 = sk.find(p => p.pos === 'G');
    drawFigureOn(cv, teamPalette(me.ident, 'home'), [fakeSkater({ pl: s1, num: s1.num, fy: 1, px: 40, py: 104, cap: 'C' }), fakeSkater({ pl: s1, num: s1.num, fy: -1, px: 100, py: 104 }), fakeSkater({ pl: g1, num: g1.num, g: true, fy: 1, px: 160, py: 104 })], 2.4); } catch (e) {} }, 0);
  return h('div', { class: 'panel', style: { textAlign: 'center' } }, badge(me.ident, 48), h('div', { style: { margin: '6px 0', color: teamTextColor(me.ident) } }, fullName(me.ident).toUpperCase()), cv,
    h('div', { class: 'row', style: { justifyContent: 'center', marginTop: '8px' } }, h('button', { class: 'primary', onclick: () => go(() => scrStudio(studioClub())) }, '✎ OPEN THE LOOK STUDIO'),
      h('button', { class: 'small ghost', onclick: () => go(() => scrLocker(scrClub)) }, 'THE LOCKER')),
    h('div', { class: 'modetxt' }, 'Name, badge, colours, kits and every player\'s gear, in one place.'));
};
// My Club teams wear the full kits, the badge and each player's own gear from the studio
{ const _ct = clubTeam;
  clubTeam = function () {
    const base = _ct.apply(this, arguments); if (!base) return base;
    const c = clubData();
    if (c.kits) base.ident.kits = studioClone(c.kits);
    if (c.logo) base.ident.logo = Object.assign({}, c.logo);
    if (c.chant) base.ident.chant = c.chant;
    if (c.pgear) for (const pid of rosterIds(base.t)) { const p = base.fake.players[pid], pg = c.pgear[pid]; if (!pg) continue;
      p.gear = Object.assign({}, p.gear, pg.gear); for (const k of Object.keys(p.gear)) if (gearLocked(p.gear[k], k)) delete p.gear[k];
      if (pg.look) p.look = Object.assign({}, pg.look); }
    return base;
  }; }
