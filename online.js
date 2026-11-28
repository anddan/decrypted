/* =====================================================================
   DECRYPTED – ONLINE MODE (Firebase Realtime Database)
   Every phone sees the game live. The cipher only exists on the reader's
   phone until the card is resolved, so nobody can read it in advance.
   ===================================================================== */
(function () {
const CFG = window.FIREBASE_CONFIG;
const SV = { '.sv': 'timestamp' };

/* ---------- texts ---------- */
Object.assign(T.sv, { playMulti: 'Spela online · alla mobiler', join: 'Gå med i rum', create: 'Skapa rum', roomCode: 'Rumskod', yourName: 'Ditt namn', waitingHost: 'Väntar på att värden startar…', startGame: 'Starta spelet', minPlayers: 'Minst 2 spelare behövs', leave: 'Lämna', picking: '{n} väljer nivå…', getReady: 'Gör er redo att lyssna!', startTime: 'Starta tiden', reading: '{n} läser – lyssna!', peeked: '{n} kikade på svaret!', leftApp: '{n} lämnade appen!', protest: 'Fusk!', revoked: 'Underkänt av gruppen!', next: 'Nästa', waiting: 'Väntar…', noFirebase: 'Firebase är inte inställt ännu (firebase-config.js).', roomMissing: 'Rummet finns inte.', host: 'Värd', newGame: 'Ny omgång', inRoom: 'spelare i rummet', protested: '{n} ropar fusk!' });
Object.assign(T.en, { playMulti: 'Play online · every phone', join: 'Join a room', create: 'Create room', roomCode: 'Room code', yourName: 'Your name', waitingHost: 'Waiting for the host to start…', startGame: 'Start game', minPlayers: 'At least 2 players needed', leave: 'Leave', picking: '{n} is choosing a level…', getReady: 'Get ready to listen!', startTime: 'Start the clock', reading: '{n} is reading – listen!', peeked: '{n} peeked at the answer!', leftApp: '{n} left the app!', protest: 'Cheat!', revoked: 'Overruled by the group!', next: 'Next', waiting: 'Waiting…', noFirebase: 'Firebase is not configured yet (firebase-config.js).', roomMissing: 'That room does not exist.', host: 'Host', newGame: 'New game', inRoom: 'players in the room', protested: '{n} calls cheat!' });
Object.assign(T.es, { playMulti: 'Jugar online · cada móvil', join: 'Unirse a sala', create: 'Crear sala', roomCode: 'Código de sala', yourName: 'Tu nombre', waitingHost: 'Esperando al anfitrión…', startGame: 'Empezar', minPlayers: 'Se necesitan 2 jugadores', leave: 'Salir', picking: '{n} elige nivel…', getReady: '¡Preparaos para escuchar!', startTime: 'Iniciar tiempo', reading: '{n} está leyendo – ¡escuchad!', peeked: '¡{n} miró la respuesta!', leftApp: '¡{n} salió de la app!', protest: '¡Trampa!', revoked: '¡Anulado por el grupo!', next: 'Siguiente', waiting: 'Esperando…', noFirebase: 'Firebase aún no está configurado (firebase-config.js).', roomMissing: 'Esa sala no existe.', host: 'Anfitrión', newGame: 'Nueva partida', inRoom: 'jugadores en la sala', protested: '¡{n} grita trampa!' });
T.sv.rulesList[5] = 'Online: skapa ett rum och dela koden. Alla ser tiden och poängen live, men bara läsaren ser kortet. Kikar läsaren på svaret ser alla det, och gruppen kan trycka ”Fusk!”.';
T.en.rulesList[5] = 'Online: create a room and share the code. Everyone sees the clock and score live, but only the reader sees the card. If the reader peeks, everyone knows, and the group can call “Cheat!”.';
T.es.rulesList[5] = 'Online: crea una sala y comparte el código. Todos ven el tiempo y los puntos en directo, pero solo el lector ve la carta. Si mira la respuesta, todos lo saben y el grupo puede gritar «¡Trampa!».';
const tn = (k, n) => t(k).replace('{n}', n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- styles ---------- */
document.head.insertAdjacentHTML('beforeend', `<style>
.ostrip{display:flex;gap:6px;overflow-x:auto;padding:4px 0 10px;margin:0 -20px;padding-left:20px;padding-right:20px;scrollbar-width:none}
.ostrip .pc{flex:none;display:flex;gap:6px;align-items:center;padding:6px 10px;border-radius:20px;background:#ffffff0b;border:1px solid #ffffff17;font:600 12px var(--sans);transition:all .3s}
.ostrip .pc b{font:800 14px var(--serif);color:var(--gold)}
.ostrip .pc.rd{border-color:var(--gold);background:#d4af6a22;box-shadow:0 0 18px #d4af6a44}
.ostrip .pc.off{opacity:.35}
.ostrip .pc.bump{animation:bump .6s}
@keyframes bump{40%{transform:scale(1.2)}}
.live{display:inline-flex;align-items:center;gap:6px;font:800 10px var(--sans);letter-spacing:2px;color:#ff5a5a}
.live::before{content:"";width:8px;height:8px;border-radius:50%;background:#ff3b3b;animation:blink 1.2s infinite}
@keyframes blink{50%{opacity:.25}}
.obody{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px}
.lobby-p{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:#ffffff09;border:1px solid #ffffff14;margin-bottom:8px;animation:in .4s both}
.lobby-p .pip{width:30px;height:40px;border-radius:6px;background:var(--paper);color:var(--ink);font:800 14px var(--serif);display:grid;place-items:center}
.lobby-p .hb{margin-left:auto;font:800 10px var(--sans);letter-spacing:2px;color:var(--gold)}
.backs{position:relative;height:200px;width:100%}
.backs .card{position:absolute;left:50%;top:0;width:120px;margin-left:-60px;animation:wig 1.6s ease-in-out infinite}
@keyframes wig{0%,100%{transform:rotate(var(--r)) translateY(0)}50%{transform:rotate(calc(var(--r) * -1)) translateY(-10px)}}
.spec{position:relative;transition:transform .5s}
.spec .card{width:min(62vw,250px)}
.qmark{font:800 110px var(--serif);color:#fff;text-shadow:0 6px 24px #0006}
.ear{font-size:28px;animation:beat 1.4s infinite}
.resolved{animation:pop .5s cubic-bezier(.3,1.6,.5,1)}
@keyframes pop{0%{transform:scale(.7) rotateY(90deg)}100%{transform:none}}
.card.good{box-shadow:0 0 0 4px #3ee08a,0 0 60px #3ee08a88,0 30px 60px #0009}
.card.bad{filter:grayscale(.9) brightness(.8)}
.card .ciph{font:600 13px var(--sans);letter-spacing:1px;opacity:.6;margin-bottom:10px}
.obanner{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 14px);transform:translate(-50%,-160%);z-index:45;max-width:92vw;width:max-content;padding:12px 18px;border-radius:16px;font:800 14px var(--sans);background:#1b2130;border:1px solid #ffffff2a;box-shadow:0 20px 40px #000a;transition:transform .45s cubic-bezier(.2,1.4,.4,1)}
.obanner.show{transform:translate(-50%,0)}
.obanner.warn{background:#3a1212;border-color:#e5312f;color:#ffd6d6}
.obanner.eye{background:#2b2210;border-color:var(--gold);color:#ffe9b8}
.protest{border:0;border-radius:14px;padding:14px 26px;font:800 15px var(--sans);letter-spacing:2px;text-transform:uppercase;background:#e5312f;color:#fff;box-shadow:0 10px 30px #e5312f66;animation:in .3s}
.protest:disabled{opacity:.4}
.pvbar{height:4px;background:#ffffff30;border-radius:4px;overflow:hidden;width:140px;margin:6px auto 0}
.pvbar i{display:block;height:100%;background:#fff;animation:pv 6s linear forwards}
@keyframes pv{from{width:100%}to{width:0}}
.podium{display:flex;align-items:flex-end;justify-content:center;gap:10px;height:200px;margin:10px 0 20px}
.podium div{width:90px;border-radius:12px 12px 0 0;background:linear-gradient(180deg,var(--gold),var(--gold2));color:#1a1408;display:flex;flex-direction:column;justify-content:flex-start;padding-top:10px;font:800 14px var(--sans);animation:grow .8s cubic-bezier(.3,1.4,.5,1) both}
.podium div b{font:800 26px var(--serif)}
.podium div:nth-child(1){height:70%;background:linear-gradient(180deg,#d9dde6,#9aa1ae);animation-delay:.3s}
.podium div:nth-child(2){height:100%;animation-delay:.6s}
.podium div:nth-child(3){height:50%;background:linear-gradient(180deg,#e3a36b,#a8683a)}
@keyframes grow{from{transform:scaleY(0);transform-origin:bottom}to{transform:scaleY(1);transform-origin:bottom}}
</style>`);

/* ---------- screens ---------- */
$('app').insertAdjacentHTML('beforeend', `
<section class="screen" id="s-ohost">
  <div class="top"><button class="icon-btn" data-back>‹</button></div>
  <div class="scroll"><h2 data-t="create"></h2>
    <div class="label" data-t="yourName"></div><input class="field" id="ohName" maxlength="16">
    <div class="label" data-t="difficulty"></div><div class="seg" id="ohDiff"></div>
    <div class="label" data-t="time"></div><div class="seg" id="ohTime"></div>
    <div class="label" data-t="rounds"></div><div class="seg" id="ohRounds"></div>
    <p class="sub" id="ohErr" style="color:var(--hard);margin-top:14px"></p></div>
  <button class="btn" id="ohGo" data-t="create"></button>
</section>
<section class="screen" id="s-ojoin">
  <div class="top"><button class="icon-btn" data-back>‹</button></div>
  <h2 data-t="join"></h2>
  <div class="label" data-t="roomCode"></div>
  <input class="field" id="ojCode" maxlength="4" placeholder="ABCD" style="text-align:center;font:800 34px var(--serif);letter-spacing:12px;text-transform:uppercase">
  <div class="label" data-t="yourName"></div><input class="field" id="ojName" maxlength="16">
  <p class="sub" id="ojErr" style="color:var(--hard);margin-top:12px;min-height:18px"></p>
  <div class="grow"></div><button class="btn" id="ojGo" data-t="join"></button>
</section>
<section class="screen" id="s-olobby">
  <div class="top"><button class="icon-btn" id="olLeave">✕</button><span class="live">LIVE</span><span style="width:44px"></span></div>
  <div class="center"><p class="tag" data-t="roomCode"></p><div class="code" id="olCode" style="letter-spacing:14px;padding:14px 26px"></div><p class="sub" id="olCount"></p></div>
  <div class="scroll" id="olPlayers" style="margin-top:14px"></div>
  <p class="sub center" id="olWait"></p>
  <button class="btn" id="olStart" data-t="startGame"></button>
</section>
<section class="screen" id="s-ogame">
  <div class="top"><button class="icon-btn" id="ogLeave">✕</button><span class="score-pill" id="ogRound"></span><span class="live">LIVE</span></div>
  <div class="ostrip" id="ogStrip"></div>
  <div class="obody" id="og"></div>
</section>`);
document.body.insertAdjacentHTML('beforeend', '<div class="obanner" id="oban"></div>');
applyLang();

/* ---------- firebase ---------- */
let db, ref, code, room = null, offset = 0, feedStart = 0, protests = {};
const me = localStorage.dPid || (localStorage.dPid = Math.random().toString(36).slice(2, 10));
const now = () => Date.now() + offset;
function init() {
  if (db) return true;
  if (!CFG || !CFG.databaseURL || !window.firebase) { alert(t('noFirebase')); return false; }
  firebase.initializeApp(CFG); db = firebase.database();
  db.ref('.info/serverTimeOffset').on('value', s => offset = s.val() || 0);
  return true;
}
const order = () => Object.entries(room.players || {}).map(([id, p]) => ({ id, ...p })).sort((a, b) => a.order - b.order);
const nameOf = id => (room.players && room.players[id] ? room.players[id].name : '?');
const need = () => Math.max(1, Math.ceil((order().filter(p => p.online !== false).length - 1) / 2));
const isRevoked = id => protests[id] && Object.keys(protests[id]).length >= need();

/* ---------- intercept home buttons ---------- */
document.addEventListener('click', e => {
  const h = e.target.closest('[data-go="setup-host"]'), j = e.target.closest('[data-go="join"]');
  if (!h && !j) return;
  e.stopImmediatePropagation(); SFX.tap();
  if (!init()) return;
  if (h) openHost(); else { $('ojName').value = localStorage.dName || ''; go('ojoin'); }
}, true);

let H = { diffMode: 'choose', time: 60, rounds: 3 };
function openHost() {
  $('ohName').value = localStorage.dName || '';
  seg($('ohDiff'), [['choose', t('choose')], ['random', t('random')]], H.diffMode, v => H.diffMode = v);
  seg($('ohTime'), [[30, '30s'], [45, '45s'], [60, '60s'], [90, '90s']], H.time, v => H.time = +v);
  seg($('ohRounds'), [[1, 1], [2, 2], [3, 3], [5, 5], [8, 8]], H.rounds, v => H.rounds = +v);
  go('ohost');
}
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
$('ohGo').onclick = async () => {
  const name = $('ohName').value.trim() || t('host'); localStorage.dName = name;
  let c, tries = 0;
  do { c = Array.from({ length: 4 }, () => ABC[Math.floor(Math.random() * ABC.length)]).join(''); tries++; }
  while ((await db.ref('rooms/' + c + '/host').get()).exists() && tries < 8);
  await db.ref('rooms/' + c).set({
    host: me, seed: Math.floor(Math.random() * 1e9), created: SV,
    settings: { lang: S.lang, time: H.time, rounds: H.rounds, diffMode: H.diffMode },
    players: { [me]: { name, score: 0, order: Date.now(), online: true } },
    state: { phase: 'lobby', round: 1, turn: 0, ver: Date.now() }
  });
  enter(c);
};
$('ojCode').oninput = e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, ''); $('ojErr').textContent = ''; };
$('ojGo').onclick = async () => {
  const c = $('ojCode').value, name = $('ojName').value.trim() || t('player'); localStorage.dName = name;
  const snap = await db.ref('rooms/' + c).get();
  if (!snap.exists()) { $('ojErr').textContent = t('roomMissing'); buzz(80); return; }
  const existing = snap.val().players && snap.val().players[me];
  await db.ref(`rooms/${c}/players/${me}`).update({ name, online: true, score: existing ? existing.score : 0, order: existing ? existing.order : Date.now() });
  enter(c);
};

function enter(c) {
  code = c; localStorage.dRoom = c; ref = db.ref('rooms/' + c);
  const on = ref.child(`players/${me}/online`); on.set(true); on.onDisconnect().set(false);
  feedStart = now();
  ref.on('value', s => {
    room = s.val();
    if (!room) { leave(); return; }
    if (room.settings.lang !== S.lang) { S.lang = room.settings.lang; applyLang(); }
    render();
  });
  ref.child('feed').on('child_added', s => onFeed(s.key, s.val()));
  ref.child('protest').on('value', s => onProtest(s.val() || {}));
}
function leave() {
  if (ref) { ref.off(); ref.child('feed').off(); ref.child('protest').off(); if (room) ref.child(`players/${me}/online`).set(false); }
  ref = null; room = null; code = null; lastKey = ''; delete localStorage.dRoom;
  cancelAnimationFrame(raf); $('vig').classList.remove('on'); hist = []; go('home', false);
}
$('olLeave').onclick = $('ogLeave').onclick = () => { if (confirm(t('quit'))) leave(); };

/* ---------- state transitions ---------- */
function setTurn(turn, round) {
  const pl = order().filter(p => p.online !== false);
  if (turn >= pl.length) { turn = 0; round++; }
  ref.child('protest').remove();
  if (round > room.settings.rounds) return ref.child('state').set({ phase: 'final', round: room.settings.rounds, turn: 0, ver: Date.now() });
  const st = { phase: room.settings.diffMode === 'choose' ? 'pick' : 'reveal', round, turn, reader: pl[turn].id, ver: Date.now(), pts: 0 };
  if (st.phase === 'reveal') st.level = randomLevel(Math.random);
  ref.child('state').set(st);
}
$('olStart').onclick = () => { if (order().length >= 2) { ac(); setTurn(0, 1); } };
function advance() {
  const v = room.state.ver;
  ref.child('state').transaction(st => (st && st.phase === 'sum' && st.ver === v) ? { ...st, phase: 'next' } : undefined)
    .then(r => { if (r.committed) setTurn(room.state.turn + 1, room.state.round); });
}
let finishing = 0;
function finishTurn(pts) {
  const v = room.state.ver; if (finishing === v) return; finishing = v;
  const reader = room.state.reader;
  ref.child('state').transaction(st => (st && st.phase === 'play' && st.ver === v) ? { ...st, phase: 'sum', pts } : undefined)
    .then(r => { if (r.committed && pts > 0) ref.child(`players/${reader}/score`).transaction(x => (x || 0) + pts); });
}

/* ---------- reader: cards ---------- */
let rd = { cards: [], cur: null };
function drawOnline(level) {
  return ref.child('ptr/' + level).transaction(v => (v || 0) + 1).then(r => {
    const i = r.snapshot.val() - 1, list = W[level][room.settings.lang];
    const deck = shuffle(list.map((_, k) => k), mulberry(room.seed + LVKEYS.indexOf(level) * 7919));
    return list[deck[i % list.length]];
  });
}
function readerPts() { return rd.cards.reduce((s, c) => s + (isRevoked(c.id) ? 0 : c.pts), 0); }
function pushFeed(ev) { const r = ref.child('feed').push(); r.set({ ...ev, by: me, tk: room.state.ver, ts: SV }); return r.key; }
async function readerNext(dir) {
  const slot = $('ocard'); const old = slot && slot.firstElementChild;
  const w = await drawOnline(room.state.level);
  rd.cur = { c: w[0], a: w[1], peeked: false };
  const put = () => {
    if (!$('ocard')) return;
    $('ocard').innerHTML = cardHTML(room.state.level, w, { cls: 'flip' }); SFX.flip();
    const a = $('ocard').querySelector('.ans');
    if (a) a.addEventListener('click', () => { if (!rd.cur.peeked) { rd.cur.peeked = true; pushFeed({ type: 'peek' }); } });
  };
  if (old && dir) { old.classList.add(dir); setTimeout(put, 260); } else put();
}
function readerResolve(ok) {
  if (!rd.cur || room.state.phase !== 'play') return;
  const L = LV[room.state.level], c = rd.cur; rd.cur = null;
  if (ok) {
    const p = L.p;
    const id = pushFeed({ type: 'correct', ans: c.a, ciph: c.c, pts: p, peeked: c.peeked });
    rd.cards.push({ id, pts: p }); SFX.ok(); buzz(25);
    plus(p ? '+' + p : '0'); burst(innerWidth / 2, innerHeight * .5, ['#3ee08a', '#d4af6a', '#f6f0e3', L.hex], 30, 7);
    ref.child('state/pts').set(readerPts());
    readerNext('flyR');
  } else { pushFeed({ type: 'skip', ans: c.a, ciph: c.c }); SFX.skip(); readerNext('flyL'); }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && room && room.state.phase === 'play' && room.state.reader === me) pushFeed({ type: 'left' });
});

/* ---------- effects ---------- */
let banT;
function banner(txt, cls) { const b = $('oban'); b.className = 'obanner ' + (cls || ''); b.textContent = txt; void b.offsetWidth; b.classList.add('show'); clearTimeout(banT); banT = setTimeout(() => b.classList.remove('show'), 3200); }
function plus(txt) { const pl = document.createElement('div'); pl.className = 'plus'; pl.textContent = txt; pl.style.left = '50%'; pl.style.top = '45%'; document.body.appendChild(pl); setTimeout(() => pl.remove(), 900); }
let feedLog = {};
function onFeed(id, ev) {
  (feedLog[ev.tk] = feedLog[ev.tk] || []).push({ id, ...ev });
  if (!room || ev.ts < feedStart || ev.tk !== room.state.ver) return;
  const n = nameOf(ev.by), mine = ev.by === me;
  if (ev.type === 'peek') { banner('👁  ' + tn('peeked', n), 'eye'); if (!mine) { SFX.skip(); buzz(60); } }
  if (ev.type === 'left') { banner('⚠  ' + tn('leftApp', n), 'warn'); SFX.end(); buzz([100, 50, 100]); }
  if (mine) return;
  if (ev.type === 'correct') specResolve(id, ev, true);
  if (ev.type === 'skip') specResolve(id, ev, false);
}
let announced = {};
function onProtest(p) {
  protests = p;
  if (!room) return;
  Object.keys(p).forEach(id => {
    const cnt = Object.keys(p[id]).length;
    if (!announced[id + 'c' + cnt] && cnt > 0) { announced[id + 'c' + cnt] = 1; if (!isRevoked(id)) banner('⛔  ' + tn('protested', cnt), 'warn'); }
    if (isRevoked(id) && !announced[id]) {
      announced[id] = 1; banner('⛔  ' + t('revoked'), 'warn'); SFX.end(); buzz([80, 40, 80]); flash();
      if (room.state.reader === me) {
        const card = rd.cards.find(c => c.id === id);
        if (room.state.phase === 'play') ref.child('state/pts').set(readerPts());
        else if (room.state.phase === 'sum' && card) {
          ref.child(`players/${me}/score`).transaction(x => Math.max(0, (x || 0) - card.pts));
          ref.child('state/pts').transaction(x => Math.max(0, (x || 0) - card.pts));
          lastKey = '';
        }
      }
    }
  });
}
let specT;
function specResolve(id, ev, ok) {
  const box = $('ospec'); if (!box) return;
  const k = room.state.level, L = LV[k];
  clearTimeout(specT);
  box.innerHTML = cardHTML(k, '', {}).replace(/<div class="face">[\s\S]*<\/div><\/div>$/, `<div class="face"><div class="ciph">“${esc(ev.ciph)}”</div><div class="word ${sizeOf(ev.ans)}">${esc(ev.ans)}</div><div class="lvl">${ok ? (ev.peeked ? '👁 ' : '') + '+' + ev.pts + ' ' + t('pts') : t('skip')}</div></div></div>`);
  const c = box.firstElementChild; c.classList.add('resolved', ok ? 'good' : 'bad');
  if (ok) {
    SFX.ok(); buzz(30); flash(); plus(ev.pts ? '+' + ev.pts : '0');
    const r = c.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, ['#3ee08a', '#d4af6a', '#f6f0e3', L.hex], 50, 9);
    $('oprot').innerHTML = ev.pts ? `<button class="protest" id="oprotBtn">✋ ${t('protest')}</button><div class="pvbar"><i></i></div>` : '';
    const pb = $('oprotBtn'); if (pb) pb.onclick = () => { ref.child(`protest/${id}/${me}`).set(true); pb.disabled = true; SFX.tap(); buzz(40); };
  } else { SFX.skip(); $('oprot').innerHTML = ''; }
  specT = setTimeout(() => { if ($('ospec')) { $('ospec').innerHTML = specBack(); $('oprot').innerHTML = ''; } }, ok ? 6000 : 2200);
}
const specBack = () => cardHTML(room.state.level, '', { back: true, cls: 'flip' }).replace(/<div>[^<]*<\/div><\/div><\/div>$/, '<div class="qmark">?</div></div></div>');

/* ---------- render ---------- */
let lastKey = '', prevScores = {};
function render() {
  const st = room.state;
  if (st.phase === 'lobby') return renderLobby();
  if (!$('s-ogame').classList.contains('on')) { hist = []; go('ogame', false); }
  $('ogRound').textContent = st.phase === 'final' ? t('final') : `${t('round')} ${st.round} ${t('of')} ${room.settings.rounds}`;
  $('ogStrip').innerHTML = order().map(p => {
    const bump = prevScores[p.id] !== undefined && prevScores[p.id] !== p.score;
    return `<div class="pc ${p.id === st.reader && st.phase !== 'final' ? 'rd' : ''} ${p.online === false ? 'off' : ''} ${bump ? 'bump' : ''}">${esc(p.name)} <b>${p.score || 0}</b></div>`;
  }).join('');
  order().forEach(p => prevScores[p.id] = p.score);
  const key = st.phase + st.ver;
  if (st.phase === 'play' && $('opts')) $('opts').textContent = st.pts || 0;
  if (key === lastKey) return;
  lastKey = key;
  ({ pick: rPick, reveal: rReveal, play: rPlay, sum: rSum, final: rFinal, next: () => { } })[st.phase]();
}
function renderLobby() {
  if (!$('s-olobby').classList.contains('on')) { hist = []; go('olobby', false); lastKey = ''; }
  $('olCode').textContent = code;
  const pl = order();
  $('olCount').textContent = `${pl.length} ${t('inRoom')}`;
  $('olPlayers').innerHTML = pl.map((p, i) => `<div class="lobby-p" style="${p.online === false ? 'opacity:.4' : ''}"><div class="pip">${i + 1}</div><b>${esc(p.name)}</b>${p.id === room.host ? `<span class="hb">${t('host').toUpperCase()}</span>` : ''}</div>`).join('');
  const host = room.host === me;
  $('olStart').style.display = host ? '' : 'none';
  $('olStart').disabled = pl.length < 2; $('olStart').style.opacity = pl.length < 2 ? .5 : 1;
  $('olWait').textContent = host ? (pl.length < 2 ? t('minPlayers') : '') : t('waitingHost');
}
const og = h => $('og').innerHTML = h;
function rPick() {
  const st = room.state;
  if (st.reader === me) {
    og(`<h2>${t('chooseLevel')}</h2><div class="diffgrid" id="odg" style="width:100%">${LVKEYS.map(k => { const L = LV[k]; return `<button class="mini ${k === 'insane' ? 'insane' : ''}" data-k="${k}" style="--c:${L.c}"><div><div class="s">${L.s}</div><div class="n">${lvName(k)}</div><div class="p">${L.p} ${t('pts').toUpperCase()}</div></div></button>`; }).join('')}</div>`);
    buzz([40, 40, 40]); SFX.go();
    $('odg').onclick = e => { const b = e.target.closest('[data-k]'); if (b) ref.child('state').update({ phase: 'reveal', level: b.dataset.k }); };
  } else {
    og(`<div class="backs">${LVKEYS.map((k, i) => cardHTML(k, '', { back: true }).replace('style="--c:', `style="--r:${(i - 1.5) * 9}deg;animation-delay:${i * .15}s;--c:`)).join('')}</div><h2>${esc(tn('picking', nameOf(st.reader)))}</h2>`);
  }
}
function rReveal() {
  const st = room.state, k = st.level, mine = st.reader === me;
  og(`<p class="tag">${esc(nameOf(st.reader))}</p><div id="orv">${cardHTML(k, '', { back: true })}</div><p class="sub" id="orvi"></p><div id="orvb" style="width:100%;visibility:hidden">${mine ? `<button class="btn" id="ostart">${t('startTime')}</button>` : `<p class="sub">${t('getReady')}</p>`}</div>`);
  SFX.drum();
  setTimeout(() => {
    if (!$('orv')) return;
    $('orv').innerHTML = cardHTML(k, '', { cls: 'flip' }); SFX.flip();
    if (k === 'insane') { flash(); buzz([60, 40, 120]); SFX.end(); } else SFX.ok();
    const r = $('orv').getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, k === 'insane' ? ['#d4af6a', '#fff', '#111'] : [LV[k].hex, '#f6f0e3', '#d4af6a'], k === 'insane' ? 90 : 40);
    $('orvi').textContent = `${LV[k].p} ${t('perWord')}`; $('orvb').style.visibility = 'visible';
    const b = $('ostart'); if (b) b.onclick = () => { b.disabled = true; ref.child('state').update({ phase: 'play', endsAt: now() + room.settings.time * 1000, pts: 0 }); };
  }, 1000);
}
const timerHTML = () => `<div class="timer" id="otimer" style="--tc:${LV[room.state.level].hex}"><svg viewBox="0 0 100 100"><circle class="track" cx="50" cy="50" r="44"/><circle class="bar" id="obar" cx="50" cy="50" r="44" stroke-dasharray="276.46"/></svg><div class="num" id="otnum"></div></div>`;
function rPlay() {
  const st = room.state;
  SFX.go(); flash(); buzz(40);
  if (st.reader === me) {
    rd = { cards: [], cur: null };
    og(`${timerHTML()}<span class="score-pill">★ <span id="opts">0</span></span><div id="ocard" class="center" style="flex:1;min-height:0"></div><div class="actions" style="width:100%"><button class="act skip" id="oskip">${t('skip')}</button><button class="act ok" id="ook">${t('correct')}</button></div>`);
    $('ook').onclick = () => readerResolve(true); $('oskip').onclick = () => readerResolve(false);
    readerNext();
  } else {
    og(`${timerHTML()}<div class="ear">👂</div><p class="sub">${esc(tn('reading', nameOf(st.reader)))}</p><span class="score-pill">★ <span id="opts">${st.pts || 0}</span></span><div class="spec" id="ospec">${specBack()}</div><div id="oprot" style="min-height:70px"></div>`);
  }
  startClock();
}
let raf, lastSec, endFx;
function startClock() {
  cancelAnimationFrame(raf); lastSec = -1; endFx = false;
  const total = room.settings.time * 1000;
  const step = () => {
    const st = room && room.state;
    if (!st || st.phase !== 'play') { $('vig').classList.remove('on'); return; }
    const ms = Math.max(0, st.endsAt - now()), sec = Math.ceil(ms / 1000);
    if ($('obar')) {
      $('obar').style.strokeDashoffset = 276.46 * (1 - ms / total); $('otnum').textContent = sec;
      const tm = $('otimer'); tm.classList.toggle('warn', sec <= 10); tm.classList.toggle('crit', sec <= 5);
      tm.style.setProperty('--tc', sec <= 10 ? '#e5312f' : LV[st.level].hex);
    }
    $('vig').classList.toggle('on', sec <= 5 && ms > 0);
    if (sec !== lastSec) { lastSec = sec; if (sec <= 10 && sec > 0) { SFX.tock(sec <= 3); buzz(sec <= 3 ? 50 : 20); } else if (sec > 0 && sec % 2 === 0) SFX.tick(); }
    if (ms <= 0) {
      if (!endFx) { endFx = true; $('vig').classList.remove('on'); SFX.end(); buzz([200, 80, 200]); flash(); }
      if (st.reader === me) finishTurn(readerPts());
      else if (room.host === me && now() > st.endsAt + 4000) finishTurn(st.pts || 0); // reader dropped
    }
    raf = requestAnimationFrame(step);
  };
  step();
}
function rSum() {
  const st = room.state, evs = (feedLog[st.ver] || []).filter(e => e.type === 'correct' || e.type === 'skip');
  const n = evs.filter(e => e.type === 'correct' && !isRevoked(e.id)).length;
  const canNext = st.reader === me || room.host === me;
  og(`<p class="tag">${t('timeUp')}</p><p class="sub">${esc(nameOf(st.reader))}</p><h2 style="font-size:64px;color:var(--gold)">+${st.pts || 0}</h2><p class="sub">${n} ${t('cracked')} · ${lvName(st.level)}</p>
    <div class="chips">${evs.map(e => { const rv = e.type === 'correct' && isRevoked(e.id); return `<span class="chip" style="opacity:${e.type === 'correct' && !rv ? 1 : .45}">${e.type === 'skip' ? '✗' : rv ? '⛔' : e.peeked ? '👁' : '✓'} ${esc(e.ans)}</span>`; }).join('')}</div>
    <div style="width:100%;margin-top:auto">${canNext ? `<button class="btn" id="onext">${t('next')}</button>` : `<p class="sub">${t('waiting')}</p>`}</div>`);
  if (st.pts > 0) setTimeout(() => burst(innerWidth / 2, innerHeight * .35, ['#d4af6a', '#f6f0e3', LV[st.level].hex], 60, 10), 300);
  const b = $('onext'); if (b) b.onclick = () => { b.disabled = true; advance(); };
}
function rFinal() {
  const pl = order().slice().sort((a, b) => (b.score || 0) - (a.score || 0));
  const pod = [pl[1], pl[0], pl[2]].map(p => p ? `<div><span>${esc(p.name)}</span><b>${p.score || 0}</b></div>` : '<div style="visibility:hidden"></div>').join('');
  og(`<p class="tag">${t('final')}</p><h2>♛ ${esc(pl[0].name)}</h2><div class="podium">${pod}</div>
    <div class="board" style="width:100%">${pl.slice(3).map((p, i) => `<div class="row"><div class="rank">${i + 4}</div><div class="nm">${esc(p.name)}</div><div class="pts">${p.score || 0}</div></div>`).join('')}</div>
    <div style="width:100%;margin-top:auto">${room.host === me ? `<button class="btn" id="oagain">${t('newGame')}</button>` : ''}<button class="btn ghost" id="oleave2">${t('leave')}</button></div>`);
  SFX.fan(); for (let i = 0; i < 5; i++) setTimeout(() => burst(Math.random() * innerWidth, innerHeight * .3, ['#d4af6a', '#2f7bff', '#ff8a1f', '#e5312f', '#f6f0e3'], 70, 12), i * 350);
  $('oleave2').onclick = leave;
  const a = $('oagain'); if (a) a.onclick = () => {
    const up = {}; order().forEach(p => up[`players/${p.id}/score`] = 0);
    up.state = { phase: 'lobby', round: 1, turn: 0, ver: Date.now() }; up.feed = null; up.protest = null; ref.update(up);
  };
}

/* ---------- rejoin after reload ---------- */
if (localStorage.dRoom && CFG && CFG.databaseURL && window.firebase && init()) {
  db.ref('rooms/' + localStorage.dRoom + '/players/' + me).get().then(s => s.exists() ? enter(localStorage.dRoom) : delete localStorage.dRoom);
}
})();
