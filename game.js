// El Bibliobús de Tilde: tablero, arrastre y lista de palabras. Las reglas están en engine.js; el armazón (shell.js) pone el resto.
const GAME = (() => {
const NS = 'http://www.w3.org/2000/svg';
let st, svgEl, listEl, capsEl, curEl, found = [], bonusFound = false, hints = 0, hintsUsed = 0, misses = 0, lives = 0, hinted = [], colors = [], drag = null, rect = null;
const up = w => w.toLocaleUpperCase('es');
const mid = ([r, c]) => [c + .5, r + .5];
const capsule = (a, b, cls, color = '') => { const [x1, y1] = mid(a), [x2, y2] = mid(b); return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${color ? ` style="stroke:${color}"` : ''}/>` };
const ends = o => [[o.r, o.c], cellsOf(o).pop()];
const colorOf = i => colors[i % colors.length];

function drawList() {
  const veil = st.spec.veil;
  listEl.innerHTML = `<b class="theme">${st.spec.theme}</b>` + st.words.map((o, i) => {
    return `<span class="w${found[i] ? ' ok' : veil ? ' veil' : ''}${hinted.includes(i) && !found[i] ? ' hint' : ''}" style="--c:${colorOf(i)}" aria-label="${found[i] || !veil ? o.w : `empieza por ${o.s[0]}, ${o.s.length} letras`}${found[i] ? ', encontrada' : ''}">${listLabel(o, veil, found[i])}</span>` }).join('') +
    (st.bonus ? `<span class="w bonus${bonusFound ? ' ok' : ''}">★ ${bonusFound ? up(st.bonus.w) : `secreta · ${st.bonus.s.length} letras`}</span>` : '');
}
function draw() {
  capsEl.innerHTML = st.words.map((o, i) => found[i] ? capsule(...ends(o), 'cap', colorOf(i)) : '').join('') +
    (bonusFound ? capsule(...ends(st.bonus), 'cap gold') : '') +
    hinted.filter(i => !found[i]).map(i => { const [x, y] = mid([st.words[i].r, st.words[i].c]); return `<circle class="hint" cx="${x}" cy="${y}" r=".44"/>` }).join('');
  drawList();
}
function showCur() {
  if (!drag) return curEl.setAttribute('visibility', 'hidden');
  const [x1, y1] = mid(drag.a), [x2, y2] = mid(drag.b);
  curEl.setAttribute('x1', x1); curEl.setAttribute('y1', y1); curEl.setAttribute('x2', x2); curEl.setAttribute('y2', y2); curEl.setAttribute('visibility', 'visible');
}
const nextHint = () => st.words.findIndex((o, j) => !found[j] && !hinted.includes(j));
function hud(lost) {
  const n = found.filter(Boolean).length;
  S.hud({ progress: n / st.words.length, count: `${n}/${st.words.length}`, badge: hints, actionOff: !hints || nextHint() < 0,
    ...(st.lives ? { lives, maxLives: st.lives, lost } : {}) });
}
// lo que pasa al soltar el dedo (también lo llaman las pruebas): devuelve el tipo de resultado de check()
function commit(a, b) {
  if (S.done) return 'done';
  const res = check(st, a, b, found, bonusFound);
  if (res.k === 'word') {
    found[res.i] = true; S.stat('words'); S.sfx('clear'); S.buzz(12); S.tip(''); draw(); hud();
    if (found.every(Boolean)) { const stars = starsFor(hintsUsed, misses);
      S.end(true, { stars, sub: `${st.words.length} palabras encontradas${hintsUsed ? ` con ${hintsUsed} ${hintsUsed === 1 ? 'pista' : 'pistas'}` : ''}${misses ? ` y ${misses} ${misses === 1 ? 'fallo' : 'fallos'}` : ''}.` }) }
  } else if (res.k === 'bonus') {
    bonusFound = true; hints++; S.stat('secrets'); S.sfx('pop'); S.buzz([10, 40, 10]); S.tip('¡Palabra secreta! Ganas una pista más.'); draw(); hud();
  } else if (res.k === 'found') { S.sfx('soft'); S.tip('Esa palabra ya la tienes.') }
  else if (res.k === 'near') { S.sfx('soft'); S.tip('¡Casi! Arrastra hasta la última letra.') }
  else if (res.k === 'over') { S.sfx('soft'); S.tip('¡Casi! Te has pasado: suelta justo en la última letra.') }
  else if (res.k === 'miss') {
    misses++; S.sfx('bump'); S.buzz([20, 30, 20]); S.shake();
    if (st.lives) { lives--; hud(true); if (lives <= 0) return S.end(false, { why: 'lives', sub: 'Antes de soltar el dedo, comprueba que la palabra esté entera.' }), res.k; S.tip(`Esa no es. Te ${lives === 1 ? 'queda 1 corazón' : `quedan ${lives} corazones`}.`) }
    else S.tip('Esas letras no forman ninguna palabra de la lista.');
  }
  return res.k;
}
function hint() {
  const i = nextHint(); if (!hints || i < 0 || S.done) return;
  hinted.push(i); hints--; hintsUsed++; S.sfx('pop'); S.tip('La letra con círculo es el comienzo de una palabra.'); draw(); hud();
}
// después de su mundo, la lista a medias, el reloj y los corazones salen solo en algunos niveles: avisa cuando tocan
function extraTip(l) {
  const p = st.spec, k = (l - 1) % WORLD_LEN, w = p.world, M = MECH_AT;
  const on = [p.veil && w !== M.veil && 'lista a medias', p.timer && w !== M.timer && 'reloj', p.lives && w !== M.lives && 'corazones'].filter(Boolean);
  if (!on.length) return '';
  const list = on.length > 1 ? on.slice(0, -1).join(', ') + ' y ' + on[on.length - 1] : on[0];
  if (p.boss) return `¡Nivel final del mundo! Más grande de lo normal y con ${list}.`;
  if (k < 3 && w < 10) return w === M.all ? '' : `${WORLD_DATA[w].tip} Además: ${list}.`;
  return `En esta sopa: ${list}.`;
}
const cellAt = e => toCell(st, rect, e.clientX, e.clientY);
function listen(el) {
  el.addEventListener('pointerdown', e => {
    if (S.done || drag) return; e.preventDefault(); rect = el.getBoundingClientRect();
    const a = cellAt(e).map(Math.round); if (a[0] < 0 || a[0] >= st.R || a[1] < 0 || a[1] >= st.C) return;
    drag = { id: e.pointerId, a, b: a }; try { el.setPointerCapture(e.pointerId) } catch {} S.sfx('tap'); showCur();
  });
  el.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return; const [rf, cf] = cellAt(e), b = snap(st, drag.a, rf, cf);
    if (b[0] !== drag.b[0] || b[1] !== drag.b[1]) { drag.b = b; showCur() }
  });
  el.addEventListener('pointerup', e => { if (!drag || e.pointerId !== drag.id) return; const { a, b } = drag; drag = null; showCur(); commit(a, b) });
  el.addEventListener('pointercancel', () => { drag = null; showCur() });
}

return {
  key: 'sopa', title: 'El Bibliobús de Tilde', logo: 'El Bibliobús<br>de Tilde', tagline: 'Sopas de letras para recuperar las palabras perdidas',
  worldLen: WORLD_LEN, dailyLevel: 140, firstTip: 'Arrastra el dedo desde la primera letra hasta la última de cada palabra.',
  modeInfo: { facil: '3 pistas', medio: '2 pistas', dificil: '1 pista' },
  actionLabel: 'Pista',
  stats: [{ key: 'words', label: 'palabras encontradas' }, { key: 'secrets', label: 'palabras secretas' }],
  medals: [
    { id: 'p100', name: 'Lectora', desc: 'Encuentra 100 palabras', ok: s => s.words >= 100 },
    { id: 'p1k', name: 'Ratón de biblioteca', desc: 'Encuentra 1.000 palabras', ok: s => s.words >= 1000 },
    { id: 'x10', name: 'Detective', desc: 'Descubre 10 palabras secretas', ok: s => s.secrets >= 10 },
    { id: 'x100', name: 'Guardiana de secretos', desc: 'Descubre 100 palabras secretas', ok: s => s.secrets >= 100 },
  ],
  skins: [
    { id: 'tinta', name: 'Tinta', colors: ['#FF8787', '#FFA94D', '#FFD43B', '#69DB7C', '#38D9A9', '#4DABF7', '#9775FA', '#F783AC'], need: null },
    { id: 'petalos', name: 'Pétalos', colors: ['#F4A6B7', '#F7C59F', '#EFD98B', '#A8D8A0', '#9FD4E0', '#A9C1F0', '#C6A9E8', '#EBA4CF'], need: { stars: 30 } },
    { id: 'marea', name: 'Marea', colors: ['#0CA678', '#15AABF', '#228BE6', '#4C6EF5', '#7048E8', '#20C997', '#3BC9DB', '#74C0FC'], need: { stars: 100 } },
    { id: 'otono', name: 'Otoño', colors: ['#C0583B', '#D98E32', '#C9A227', '#6B8E3D', '#A64B6E', '#7A4E2D', '#E8590C', '#B5762F'], need: { medal: 'd7' } },
    { id: 'verbena', name: 'Verbena', colors: ['#FF2E63', '#FF7A00', '#F5D000', '#00D68F', '#00C2E0', '#3D7BFF', '#B026FF', '#FF4FD8'], need: { medal: 'w5' } },
    { id: 'lucero', name: 'Lucero', colors: ['#FFD43B', '#FCC419', '#FAB005', '#F59F00', '#FFA94D', '#FFC078', '#FFE066', '#F08C00'], need: { medal: 'w10' } },
  ],
  introSprite: c => `<svg viewBox="0 0 40 40"><path d="M4 12 Q12 6 20 12 Q28 6 36 12 V32 Q28 26 20 32 Q12 26 4 32z" fill="#fff" stroke="${c}" stroke-width="3"/><path d="M20 12 V32" stroke="${c}" stroke-width="2.5"/><path d="M8 17 h8 M8 22 h8 M24 17 h8 M24 22 h6" stroke="${c}" stroke-width="2" opacity=".6"/></svg>`,
  build(ctx) {
    st = makeLevel(ctx.level, ctx.mode, ctx.seed, ctx.daily ? ctx.seed : 0);
    found = st.words.map(() => false); bonusFound = false; hintsUsed = 0; misses = 0; hinted = []; drag = null;
    hints = ctx.daily ? 3 : st.spec.hints; lives = st.lives;
    colors = S.skin().colors;
    ctx.el.innerHTML = '';
    const wrap = document.createElement('div'); wrap.className = 'sopa';
    listEl = document.createElement('div'); listEl.className = 'words';
    svgEl = document.createElementNS(NS, 'svg'); svgEl.setAttribute('class', 'grid'); svgEl.setAttribute('viewBox', `0 0 ${st.C} ${st.R}`);
    svgEl.setAttribute('role', 'img'); svgEl.setAttribute('aria-label', `Sopa de letras de ${st.R} filas y ${st.C} columnas`);
    capsEl = document.createElementNS(NS, 'g'); curEl = document.createElementNS(NS, 'line'); curEl.setAttribute('class', 'cur'); curEl.setAttribute('visibility', 'hidden');
    const letters = document.createElementNS(NS, 'g');
    letters.innerHTML = st.grid.map((row, r) => row.map((ch, c) => `<text class="l" x="${c + .5}" y="${r + .5}">${ch}</text>`).join('')).join('');
    svgEl.appendChild(capsEl); svgEl.appendChild(curEl); svgEl.appendChild(letters);
    wrap.appendChild(listEl); wrap.appendChild(svgEl); ctx.el.appendChild(wrap);
    listen(svgEl); draw(); hud();
    return { seconds: st.seconds, tip: ctx.daily ? '' : extraTip(ctx.level) };
  },
  action: hint,
  skin(k) { colors = k.colors; if (st && capsEl) draw() },
  leave() { drag = null },
  // SOLO para uitest.js
  dbg: () => ({ st, found, hints, hintsUsed, misses, lives, hinted, bonusFound }), commit, svg: () => svgEl,
};
})();
