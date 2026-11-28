/* =====================================================================
   DECRYPTED – ONLINE MODE (Firebase Realtime Database)
   Every phone sees the game live. The cipher only exists on the reader's
   phone until the card is resolved, so nobody can read it in advance.
   ===================================================================== */
(function () {
const CFG = window.FIREBASE_CONFIG;
const SV = { '.sv': 'timestamp' };

/* ---------- texts ---------- */
Object.assign(T.sv, { playMulti: 'Skapa rum', join: 'Gå med i rum', create: 'Skapa rum', roomCode: 'Rumskod', yourName: 'Ditt namn', waitingHost: 'Väntar på att värden startar…', startGame: 'Starta spelet', minPlayers: 'Minst 2 spelare behövs', leave: 'Lämna', picking: '{n} väljer nivå…', getReady: 'Gör er redo att lyssna!', startTime: 'Starta tiden', reading: '{n} läser – lyssna!', peeked: '{n} kikade på svaret!', leftApp: '{n} lämnade appen!', protest: 'Fusk!', revoked: 'Underkänt av gruppen!', next: 'Nästa', waiting: 'Väntar…', noFirebase: 'Firebase är inte inställt ännu (firebase-config.js).', roomMissing: 'Rummet finns inte.', host: 'Värd', newGame: 'Ny omgång', inRoom: 'spelare i rummet', protested: '{n} ropar fusk!' });
Object.assign(T.en, { playMulti: 'Create room', join: 'Join a room', create: 'Create room', roomCode: 'Room code', yourName: 'Your name', waitingHost: 'Waiting for the host to start…', startGame: 'Start game', minPlayers: 'At least 2 players needed', leave: 'Leave', picking: '{n} is choosing a level…', getReady: 'Get ready to listen!', startTime: 'Start the clock', reading: '{n} is reading – listen!', peeked: '{n} peeked at the answer!', leftApp: '{n} left the app!', protest: 'Cheat!', revoked: 'Overruled by the group!', next: 'Next', waiting: 'Waiting…', noFirebase: 'Firebase is not configured yet (firebase-config.js).', roomMissing: 'That room does not exist.', host: 'Host', newGame: 'New game', inRoom: 'players in the room', protested: '{n} calls cheat!' });
Object.assign(T.es, { playMulti: 'Crear sala', join: 'Unirse a sala', create: 'Crear sala', roomCode: 'Código de sala', yourName: 'Tu nombre', waitingHost: 'Esperando al anfitrión…', startGame: 'Empezar', minPlayers: 'Se necesitan 2 jugadores', leave: 'Salir', picking: '{n} elige nivel…', getReady: '¡Preparaos para escuchar!', startTime: 'Iniciar tiempo', reading: '{n} está leyendo – ¡escuchad!', peeked: '¡{n} miró la respuesta!', leftApp: '¡{n} salió de la app!', protest: '¡Trampa!', revoked: '¡Anulado por el grupo!', next: 'Siguiente', waiting: 'Esperando…', noFirebase: 'Firebase aún no está configurado (firebase-config.js).', roomMissing: 'Esa sala no existe.', host: 'Anfitrión', newGame: 'Nueva partida', inRoom: 'jugadores en la sala', protested: '¡{n} grita trampa!' });
T.sv.rulesList[5] = 'I rum: läsaren ser bara det krypterade kortet, läser det högt och ropar vad det kan vara. De andra ser svaret och trycker Rätt när läsaren säger det. Då får läsaren poängen och trycker Nästa. Kör det fast går det att hoppa över.';
T.en.rulesList[5] = 'In a room: the reader only sees the scrambled card, reads it out loud and shouts what it could be. The others see the answer and hit Right when the reader says it. The reader gets the points and taps Next. Stuck? Skip.';
T.es.rulesList[5] = 'En sala: el lector solo ve la carta cifrada, la lee en voz alta y grita lo que podría ser. Los demás ven la solución y pulsan Bien cuando el lector la dice. El lector gana los puntos y pulsa Siguiente. ¿Atascado? Salta la carta.';
Object.assign(T.sv, { skip: 'Hoppa över', right: 'Rätt!', saidRight: '{n} sa Rätt!', youSaidRight: 'Du sa Rätt!', waitNext: 'Väntar på nästa kort…', hideFrom: 'Facit – visa inte för {n}', readerHint: 'Läs högt och ropa vad du hör!', reading: '{n} läser – tryck Rätt när {n} säger svaret', getReady: 'Gör dig redo att döma {n}!', skipped: 'Överhoppat', next: 'Nästa', joined: '{n} gick med', leftApp: '{n} lämnade appen!' });
Object.assign(T.en, { right: 'Right!', saidRight: '{n} said Right!', youSaidRight: 'You said Right!', waitNext: 'Waiting for next card…', hideFrom: 'Answer – don\'t show {n}', readerHint: 'Read it out loud and shout what you hear!', reading: '{n} is reading – hit Right when they say the answer', getReady: 'Get ready to judge {n}!', skipped: 'Skipped', next: 'Next', joined: '{n} joined', leftApp: '{n} left the app!' });
Object.assign(T.es, { right: '¡Bien!', saidRight: '¡{n} dijo Bien!', youSaidRight: '¡Dijiste Bien!', waitNext: 'Esperando la siguiente carta…', hideFrom: 'Solución: no se la enseñes a {n}', readerHint: '¡Lee en voz alta y grita lo que oyes!', reading: '{n} está leyendo: pulsa Bien cuando diga la respuesta', getReady: '¡Prepárate para juzgar a {n}!', skipped: 'Saltada', next: 'Siguiente', joined: '{n} se ha unido', leftApp: '¡{n} salió de la app!' });
const tn = (k, n) => t(k).split('{n}').join(n);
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
.waves{display:flex;align-items:center;gap:5px;height:26px;flex:none}
.waves i{width:4px;height:100%;border-radius:4px;background:linear-gradient(#f3dca0,#a9843f);animation:wave 1.1s ease-in-out infinite}
@keyframes wave{0%,100%{transform:scaleY(.2)}50%{transform:scaleY(1)}}
#s-ogame .timer{width:124px;height:124px;flex:none}
#s-ogame .timer .num{font-size:44px}
.cardzone{position:relative;flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;container-type:size}
.cardzone .card{width:min(70vw,290px,70cqh)}
.secret{flex:none;font:800 10px var(--sans);letter-spacing:2px;text-transform:uppercase;color:#1a1408;background:var(--gold);border-radius:20px;padding:6px 12px}
.act.wide{flex:none;width:100%;transition:background .25s,transform .1s}
.act.next{animation:ready .9s ease-in-out infinite;font-size:19px;padding:22px}
.act:disabled{opacity:.45}
.rightbtn{flex:none;display:flex;align-items:center;justify-content:center;gap:12px;width:100%;border:0;border-radius:999px;padding:20px;font:800 24px var(--sans);letter-spacing:2px;text-transform:uppercase;color:#04210f;background:linear-gradient(180deg,#4cf09a,#17a257);box-shadow:0 8px 0 #0b5c31,0 18px 40px #18a85b66,inset 0 2px 0 #ffffff66;margin-bottom:8px;transition:transform .08s,box-shadow .08s}
.rightbtn svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.rightbtn:active:not(:disabled){transform:translateY(6px);box-shadow:0 2px 0 #0b5c31,0 8px 20px #18a85b66}
.rightbtn:disabled{filter:grayscale(.8) brightness(.65);font-size:15px}
.rightbtn:disabled svg{display:none}
@keyframes ready{50%{filter:brightness(1.15);transform:scale(1.025)}}
.card.answer .face{padding:14px 24px 22px}
.card.answer .word{font-size:clamp(18px,6vw,28px);line-height:1.15}
.card.answer .word.l,.card.answer .word.xl{font-size:clamp(14px,4.3vw,19px);line-height:1.25}
.card.answer .word.m{font-size:clamp(16px,5.2vw,24px)}
.card.answer .idx{font-size:15px;top:14px;left:14px}.card.answer .idx small{font-size:13px}
.card.answer .idx.br{top:auto;left:auto;bottom:14px;right:14px}
.card.answer .ciph{font-size:11px;letter-spacing:0;margin-bottom:8px;padding:0 8px;line-height:1.3}
.stamp{position:absolute;left:50%;bottom:calc(50cqh - min(70vw,290px,70cqh) * .7 - 6px);z-index:2;padding:6px 20px;border:5px solid #0f9d52;border-radius:14px;color:#0f9d52;background:#eafff3f2;font:800 clamp(30px,11vw,46px) var(--sans);letter-spacing:3px;text-transform:uppercase;white-space:nowrap;box-shadow:0 12px 30px #0008;transform:translateX(-50%) rotate(-8deg);animation:stamp .45s cubic-bezier(.2,1.6,.4,1)}
@keyframes stamp{from{transform:translateX(-50%) rotate(-30deg) scale(3);opacity:0}}
.owash{position:fixed;inset:0;z-index:6;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 55%,#3ee08a66,#18a85b33 45%,transparent 75%)}
.owash.go{animation:wash 1.5s ease-out}
@keyframes wash{10%{opacity:1}100%{opacity:0}}
.obanner.good{background:#0f3d27;border-color:#3ee08a;color:#d9ffe9}
.ocount{position:fixed;inset:0;z-index:16;display:none;place-items:center;background:#07080cd9;pointer-events:none}
.ocount.show{display:grid}
.ocount b{font:800 160px var(--serif);color:#f3dca0;text-shadow:0 0 60px #d4af6a88;animation:count .95s cubic-bezier(.2,1.5,.4,1) both}
@keyframes count{0%{transform:scale(2.2);opacity:0}30%{transform:scale(1);opacity:1}100%{transform:scale(.85);opacity:.4}}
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
document.body.insertAdjacentHTML('beforeend', '<div class="obanner" id="oban"></div><div class="owash" id="owash"></div><div class="ocount" id="ocount"></div>');
applyLang();

/* ---------- firebase ---------- */
let db, ref, code, room = null, offset = 0, feedStart = 0;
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
}
function leave() {
  if (ref) { ref.off(); ref.child('feed').off(); if (room) ref.child(`players/${me}/online`).set(false); }
  ref = null; room = null; code = null; lastKey = ''; delete localStorage.dRoom;
  cancelAnimationFrame(raf); $('ocount').className = 'ocount'; $('vig').classList.remove('on'); hist = []; go('home', false);
}
$('olLeave').onclick = $('ogLeave').onclick = () => { if (confirm(t('quit'))) leave(); };

/* ---------- state transitions ---------- */
function setTurn(turn, round) {
  const pl = order().filter(p => p.online !== false);
  if (turn >= pl.length) { turn = 0; round++; }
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
function finishTurn() {
  const v = room.state.ver; if (finishing === v) return; finishing = v;
  ref.child('state').transaction(st => (st && st.phase === 'play' && st.ver === v) ? { ...st, phase: 'sum' } : undefined)
    .then(r => { if (!r.committed) finishing = 0; });
}

/* ---------- reader: draws cards. The reader's screen never shows an unsolved answer. ---------- */
let drawing = false;
/* The room remembers every card it has shown ("used"), so a card cannot come back. */
function drawOnline(level) {
  const lang = room.settings.lang;
  const deckOf = l => shuffle(W[l][lang].map((_, k) => k), mulberry(room.seed + LVKEYS.indexOf(l) * 7919));
  let pick;
  return ref.child('used').transaction(v => {
    let used = v || {};
    pick = pickCard(deckOf, level, used);
    if (!pick) { used = {}; pick = pickCard(deckOf, level, used); }
    return { ...used, [pick.key]: true };
  }, undefined, false).then(() => W[pick.level][lang][pick.index]);
}
function pushFeed(ev) { ref.child('feed').push().set({ by: me, ...ev, tk: room.state.ver, ts: SV }); }
async function readerNext() {
  if (drawing) return;
  drawing = true;
  const ver = room.state.ver;
  try {
    const w = await drawOnline(room.state.level);
    const st = room && room.state;
    if (st && st.phase === 'play' && st.ver === ver && now() < st.endsAt)
      await ref.child('state/card').set({ id: Math.random().toString(36).slice(2, 10), ciph: w[0], ans: w[1] });
  } finally { drawing = false; }
}
/* One button for the reader: "Skip" until the group says it's right, then "Next". */
function readerButton() {
  const st = room.state, c = st.card;
  if (st.phase !== 'play' || !c || drawing || now() >= st.endsAt) return;
  if (!c.ok) { pushFeed({ type: 'skip', ans: c.ans, ciph: c.ciph }); }
  const el = $('ocard') && $('ocard').firstElementChild;
  if (el) el.classList.add(c.ok ? 'flyR' : 'flyL');
  if (!c.ok) SFX.skip();
  $('oact').disabled = true;
  setTimeout(readerNext, 220);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && room && room.state.phase === 'play' && room.state.reader === me) pushFeed({ type: 'left' });
});

/* ---------- the others see the answer and decide when it is right ---------- */
function judgeRight(id) {
  const reader = room.state.reader, p = LV[room.state.level].p;
  let solved;
  ref.child('state').transaction(s => {
    if (!s || s.phase !== 'play' || !s.card || s.card.id !== id || s.card.ok || now() > s.endsAt + 1000) return undefined;
    solved = s.card;
    return { ...s, pts: (s.pts || 0) + p, card: { ...s.card, ok: { by: me } } };
  }, undefined, false).then(r => {
    if (!r.committed) return; // someone else was faster: the card only counts once
    ref.child(`players/${reader}/score`).transaction(x => (x || 0) + p);
    pushFeed({ type: 'correct', ans: solved.ans, ciph: solved.ciph, pts: p });
  });
}

/* ---------- card sync + celebration ---------- */
let ui = {};
function answerCard(c, extra) {
  const k = room.state.level, L = LV[k];
  return `<div class="card answer ${k === 'insane' ? 'insane' : ''} ${extra}" style="--c:${L.c}"><div class="idx tl">${L.r}<small>${L.s}</small></div><div class="idx br">${L.r}<small>${L.s}</small></div><div class="face"><div class="ciph">“${esc(c.ciph)}”</div><div class="word ${sizeOf(c.ans)}">${esc(c.ans)}</div></div></div>`;
}
function celebrate(box, c, reader) {
  const k = room.state.level, p = LV[k].p;
  box.innerHTML = answerCard(c, 'resolved good') + `<div class="stamp">${t('right')}</div>`;
  SFX.fan(); buzz(reader ? [60, 40, 60, 40, 140] : [40, 40, 80]); flash(); plus('+' + p);
  const w = $('owash'); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go');
  const n = reader ? 60 : 35;
  for (let i = 0; i < 3; i++) setTimeout(() => burst(innerWidth * (.22 + i * .28), innerHeight * .45, ['#3ee08a', '#d4af6a', '#f6f0e3', LV[k].hex], n, reader ? 12 : 9), i * 130);
}
function syncCard() {
  const st = room && room.state;
  if (!st || st.phase !== 'play') return;
  const reader = st.reader === me, c = st.card, box = $(reader ? 'ocard' : 'ospec');
  if (!box || !c) return;
  if (ui.id !== c.id) {
    ui = { id: c.id };
    if (reader) {
      box.innerHTML = cardHTML(st.level, [c.ciph, ''], { cls: 'flip' });
      box.querySelector('.ans').remove();
      const b = $('oact'); b.className = 'act skip wide'; b.textContent = t('skip'); b.disabled = false;
      $('ohint').textContent = t('readerHint');
    } else {
      box.innerHTML = answerCard(c, 'flip');
      $('oright').disabled = false; $('orightTxt').textContent = t('right');
    }
    SFX.flip();
  }
  if (c.ok && !ui.ok) {
    ui.ok = true;
    celebrate(box, c, reader);
    const who = c.ok.by === me ? t('youSaidRight') : tn('saidRight', nameOf(c.ok.by));
    if (reader) {
      const b = $('oact'); b.className = 'act ok wide next'; b.textContent = t('next') + '  →'; b.disabled = false;
      $('ohint').textContent = who;
    } else {
      $('oright').disabled = true; $('orightTxt').textContent = t('waitNext');
      banner(who, 'good');
    }
  }
}
SFX.pop = () => { tone(520, .09, 'triangle', .18); tone(780, .12, 'triangle', .16, .07); };

/* ---------- effects ---------- */
let banT;
function banner(txt, cls) { const b = $('oban'); b.className = 'obanner ' + (cls || ''); b.textContent = txt; void b.offsetWidth; b.classList.add('show'); clearTimeout(banT); banT = setTimeout(() => b.classList.remove('show'), 2600); }
function plus(txt) { const pl = document.createElement('div'); pl.className = 'plus'; pl.textContent = txt; pl.style.left = '50%'; pl.style.top = '45%'; document.body.appendChild(pl); setTimeout(() => pl.remove(), 900); }
let feedLog = {};
function onFeed(id, ev) {
  (feedLog[ev.tk] = feedLog[ev.tk] || []).push({ id, ...ev });
  if (room && room.state.phase === 'sum' && ev.tk === room.state.ver && $('osc')) fillSum(); // late entries
  if (!room || ev.ts < feedStart || ev.tk !== room.state.ver) return;
  if (ev.type === 'left') { banner(tn('leftApp', nameOf(ev.by)), 'warn'); SFX.end(); buzz([100, 50, 100]); }
  if (ev.type === 'skip' && ev.by !== me) { banner(`${t('skipped')}: ${ev.ans}`, 'eye'); SFX.skip(); }
}

/* ---------- render ---------- */
let lastKey = '', prevScores = {}, lobbyCount = 0;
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
  if (key !== lastKey) {
    lastKey = key;
    ({ pick: rPick, reveal: rReveal, play: rPlay, sum: rSum, final: rFinal, next: () => { } })[st.phase]();
  }
  if (st.phase === 'play') { if ($('opts')) $('opts').textContent = st.pts || 0; syncCard(); }
}
function renderLobby() {
  if (!$('s-olobby').classList.contains('on')) { hist = []; go('olobby', false); lastKey = ''; lobbyCount = 0; $('olPlayers').dataset.sig = ''; }
  $('olCode').textContent = code;
  const pl = order();
  if (lobbyCount && pl.length > lobbyCount) { SFX.pop(); buzz(30); banner(tn('joined', pl[pl.length - 1].name), 'eye'); }
  $('olCount').textContent = `${pl.length} ${t('inRoom')}`;
  const sig = JSON.stringify(pl);
  if ($('olPlayers').dataset.sig !== sig) {
    $('olPlayers').dataset.sig = sig;
    $('olPlayers').innerHTML = pl.map((p, i) => `<div class="lobby-p" style="${p.online === false ? 'opacity:.4' : ''}${i < lobbyCount ? ';animation:none' : ''}"><div class="pip">${i + 1}</div><b>${esc(p.name)}</b>${p.id === room.host ? `<span class="hb">${t('host').toUpperCase()}</span>` : ''}</div>`).join('');
  }
  lobbyCount = pl.length;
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
  og(`<p class="tag">${esc(nameOf(st.reader))}</p><div id="orv">${cardHTML(k, '', { back: true })}</div><p class="sub" id="orvi"></p><div id="orvb" style="width:100%;visibility:hidden">${mine ? `<button class="btn" id="ostart">${t('startTime')}</button>` : `<p class="sub">${esc(tn('getReady', nameOf(st.reader)))}</p>`}</div>`);
  SFX.drum();
  setTimeout(() => {
    if (!$('orv')) return;
    $('orv').innerHTML = cardHTML(k, '', { cls: 'flip' }); SFX.flip();
    if (k === 'insane') { flash(); buzz([60, 40, 120]); SFX.end(); } else SFX.ok();
    const r = $('orv').getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, k === 'insane' ? ['#d4af6a', '#fff', '#111'] : [LV[k].hex, '#f6f0e3', '#d4af6a'], k === 'insane' ? 90 : 40);
    $('orvi').textContent = `${LV[k].p} ${t('perWord')}`; $('orvb').style.visibility = 'visible';
    const b = $('ostart'); if (b) b.onclick = () => {
      b.disabled = true; const startsAt = now() + 3300;
      ref.child('state').update({ phase: 'play', startsAt, endsAt: startsAt + room.settings.time * 1000, pts: 0, card: null });
    };
  }, 1000);
}
const timerHTML = () => `<div class="timer" id="otimer" style="--tc:${LV[room.state.level].hex}"><svg viewBox="0 0 100 100"><circle class="track" cx="50" cy="50" r="44"/><circle class="bar" id="obar" cx="50" cy="50" r="44" stroke-dasharray="276.46"/></svg><div class="num" id="otnum"></div></div>`;
const waves = () => `<div class="waves">${Array.from({ length: 13 }, (_, i) => `<i style="animation-delay:-${(i * .37) % 1.1}s"></i>`).join('')}</div>`;
function rPlay() {
  const st = room.state, name = nameOf(st.reader);
  ui = {};
  if (st.reader === me) {
    og(`${timerHTML()}<span class="score-pill">★ <span id="opts">0</span></span><div id="ocard" class="cardzone"></div><p class="sub" id="ohint">${t('readerHint')}</p><button class="act skip wide" id="oact" disabled>${t('skip')}</button>`);
    $('oact').onclick = readerButton;
  } else {
    og(`${timerHTML()}${waves()}<p class="sub">${esc(tn('reading', name))}</p><p class="secret">${esc(tn('hideFrom', name))}</p><div class="cardzone" id="ospec"></div><button class="rightbtn" id="oright" disabled><svg viewBox="0 0 24 24"><path d="M4 12.5l5.2 5.2L20 7"/></svg><span id="orightTxt">${t('right')}</span></button>`);
    $('oright').onclick = () => { if (ui.id) { buzz(30); judgeRight(ui.id); } };
  }
  startClock();
}
let raf, lastSec, endFx, lastCount, started;
function startClock() {
  cancelAnimationFrame(raf); lastSec = -1; endFx = false; lastCount = null; started = false;
  const total = room.settings.time * 1000;
  const step = () => {
    const st = room && room.state;
    if (!st || st.phase !== 'play') { $('vig').classList.remove('on'); $('ocount').className = 'ocount'; return; }
    const wait = st.startsAt - now(), counting = wait > 0;
    if (counting) {
      const n = Math.max(1, Math.ceil((wait - 300) / 1000));
      if (n !== lastCount) { lastCount = n; $('ocount').innerHTML = `<b>${n}</b>`; $('ocount').className = 'ocount show'; SFX.tock(false); buzz(30); }
    } else if (!started) {
      started = true; $('ocount').className = 'ocount';
      if (wait > -1500) { SFX.go(); flash(); buzz(60); }
      if (st.reader === me && !st.card) readerNext(); // after a reload the current card is kept
    }
    const ms = Math.min(total, Math.max(0, st.endsAt - now())), sec = Math.ceil(ms / 1000);
    if ($('obar')) {
      $('obar').style.strokeDashoffset = 276.46 * (1 - ms / total); $('otnum').textContent = sec;
      const tm = $('otimer'); tm.classList.toggle('warn', sec <= 10); tm.classList.toggle('crit', sec <= 5);
      tm.style.setProperty('--tc', sec <= 10 ? '#e5312f' : LV[st.level].hex);
    }
    $('vig').classList.toggle('on', sec <= 5 && ms > 0);
    if (!counting && sec !== lastSec) { lastSec = sec; if (sec <= 10 && sec > 0) { SFX.tock(sec <= 3); buzz(sec <= 3 ? 50 : 20); } else if (sec > 0 && sec % 2 === 0) SFX.tick(); }
    if (ms <= 0) {
      if (!endFx) { endFx = true; $('vig').classList.remove('on'); SFX.end(); buzz([200, 80, 200]); flash(); }
      // one second of grace for a last-moment "Right"
      if (now() > st.endsAt + (st.reader === me ? 1100 : 5000)) finishTurn();
    }
    raf = requestAnimationFrame(step);
  };
  step();
}
function rSum() {
  const st = room.state;
  og(`<p class="tag">${t('timeUp')}</p><p class="sub">${esc(nameOf(st.reader))}</p><h2 style="font-size:64px;color:var(--gold)">+${st.pts || 0}</h2><p class="sub" id="osn"></p><div class="chips" id="osc" style="overflow-y:auto;min-height:0"></div><div style="width:100%;margin-top:auto" id="osb"></div>`);
  fillSum();
  $('osb').innerHTML = st.reader === me || room.host === me ? `<button class="btn" id="onext">${t('next')}</button>` : `<p class="sub">${t('waiting')}</p>`;
  if (st.pts > 0) setTimeout(() => burst(innerWidth / 2, innerHeight * .35, ['#d4af6a', '#f6f0e3', LV[st.level].hex], 60, 10), 300);
  const b = $('onext'); if (b) b.onclick = () => { b.disabled = true; advance(); };
}
function fillSum() {
  const st = room.state, evs = (feedLog[st.ver] || []).filter(e => e.type === 'correct' || e.type === 'skip');
  $('osn').textContent = `${evs.filter(e => e.type === 'correct').length} ${t('cracked')} · ${lvName(st.level)}`;
  // the card on the table when time ran out is revealed too
  const open = st.card && !st.card.ok ? [{ type: 'open', ans: st.card.ans }] : [];
  $('osc').innerHTML = evs.concat(open).map(e => `<span class="chip" style="opacity:${e.type === 'correct' ? 1 : .45}">${e.type === 'correct' ? '✓' : '✗'} ${esc(e.ans)}</span>`).join('');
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
    up.state = { phase: 'lobby', round: 1, turn: 0, ver: Date.now() }; up.feed = null; ref.update(up);
  };
}

/* ---------- rejoin after reload ---------- */
if (localStorage.dRoom && CFG && CFG.databaseURL && window.firebase && init()) {
  db.ref('rooms/' + localStorage.dRoom + '/players/' + me).get().then(s => s.exists() ? enter(localStorage.dRoom) : delete localStorage.dRoom);
}
})();
