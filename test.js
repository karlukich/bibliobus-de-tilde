// node test.js: listas de palabras, todas las sopas muestreadas (3 modos, jefes, sin fin, diarios), reglas de cada mundo y tiempos.
const E = require('./engine.js'), W = require('./worlds.js');
let fails = 0; const bad = (c, m) => { if (!c) { fails++; console.log('FALLO', m) } };

// ---------- listas ----------
bad(E.strip('piña') === 'PIÑA' && E.strip('cigüeña') === 'CIGUEÑA' && E.strip('Camión') === 'CAMION', 'quitar tildes conserva la Ñ');
const counts = [];
for (const t of E.THEMES) {
  const ss = t.words.map(E.strip);
  bad(t.words.length >= 25, `${t.name}: solo ${t.words.length} palabras`);
  bad(new Set(ss).size === ss.length, `${t.name}: repetidas`);
  for (const s of ss) { bad(/^[A-ZÑ]{3,10}$/.test(s), `${t.name}: «${s}» no vale`); bad(s !== E.rev(s), `${t.name}: «${s}» es capicúa`) }
  counts.push(`${t.name} ${t.words.length} (≤7 letras: ${ss.filter(s => s.length <= 7).length})`);
}
console.log('palabras por tema:', counts.join(' · '));

// ---------- búsqueda independiente del motor: todas las lecturas en las 8 direcciones ----------
function readings(g) {
  const R = g.length, C = g[0].length, out = [];
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue; let s = '';
    for (let y = r, x = c; y >= 0 && y < R && x >= 0 && x < C; y += dr, x += dc) { s += g[y][x]; out.push(s) } }
  return out;
}
const isDiag = d => d === 2 || d === 3 || d === 6 || d === 7, isBack = d => d >= 4;
let worst = 0, worstAt = '', n = 0;
const crossings = st => { const seen = new Map(); let x = 0; for (const o of st.words) for (const [r, c] of E.cellsOf(o)) { const k = r * 99 + c; if (seen.has(k)) x++; seen.set(k, 1) } return x };
const cross = { 7: [], 8: [] };
function verify(st, tag) {
  n++; const p = st.spec, all = st.bonus ? [...st.words, st.bonus] : st.words;
  bad(st.grid.length === st.R && st.grid.every(row => row.length === st.C && row.every(ch => /^[A-ZÑ]$/.test(ch))), tag + ' letras de la sopa');
  bad(st.words.length === p.n, `${tag} ${st.words.length} de ${p.n} palabras`);
  for (const o of all) {
    bad(E.strip(o.w) === o.s && o.s.length <= Math.min(st.C, 10), `${tag} ${o.w} no cabe`);
    // se puede encontrar en su dirección
    bad(E.cellsOf(o).map(([r, c]) => st.grid[r][c]).join('') === o.s, `${tag} ${o.w} no está donde dice`);
    const k = E.check(st, [o.r, o.c], E.cellsOf(o).pop());
    bad(o === st.bonus ? k.k === 'bonus' : k.k === 'word' && st.words[k.i] === o, `${tag} check ${o.w}`);
    bad(E.check(st, E.cellsOf(o).pop(), [o.r, o.c]).k !== 'miss', `${tag} check al revés ${o.w}`);
    bad(o.d <= 1 || p.diag && isDiag(o.d) || p.back && isBack(o.d), `${tag} ${o.w} en una dirección no permitida (${o.d})`);
  }
  // ninguna palabra de la lista aparece dos veces; ninguna otra palabra del tema aparece por accidente
  const R = readings(st.grid), cnt = new Map(); for (const s of R) cnt.set(s, (cnt.get(s) || 0) + 1);
  for (const o of all) bad(cnt.get(o.s) === 1, `${tag} ${o.s} aparece ${cnt.get(o.s) || 0} veces`);
  for (const s of E.RUDE) bad(!cnt.get(s), `${tag} sale ${s}`);
  for (const w of p.pool) { const s = E.strip(w); if (!all.some(o => E.related(o.s, s))) bad(!cnt.get(s), `${tag} ${s} aparece por accidente`) }
  // reglas de cada mundo, vistas en la sopa generada
  const w = p.world;
  if (w < 10) {
    bad(st.words.some(o => isDiag(o.d)) === (w >= 1), `${tag} diagonales`);
    bad(st.words.some(o => isBack(o.d)) === (w >= 2), `${tag} palabras al revés`);
    bad(!!st.bonus === (w >= 4), `${tag} palabra secreta`);
    if (w === 5 || w === 9) bad(p.veil, `${tag} lista velada en su mundo`);
    const o = st.words[0], lab = E.listLabel(o, p.veil, false);
    bad(p.veil ? lab === o.s[0] + '_'.repeat(o.s.length - 1) : lab === o.w.toLocaleUpperCase('es'), `${tag} etiqueta de la lista`);
    bad(E.listLabel(o, true, true) === o.w.toLocaleUpperCase('es'), `${tag} encontrada se ve entera`);
    if (w < 5) bad(!p.veil, `${tag} lista velada antes de tiempo`);
    bad(w === 6 || w === 9 ? st.seconds > 0 : w < 6 ? !st.seconds : true, `${tag} reloj`);
    bad(w === 7 || w === 9 ? st.lives > 0 : w < 7 ? !st.lives : true, `${tag} vidas`);
    bad(p.cross === (w >= 8), `${tag} cruzadas`);
    if (w === 7 || w === 8) cross[w].push(crossings(st) / st.words.length);
  }
}
for (const mode of ['facil', 'medio', 'dificil'])
  for (const l of [...Array.from({ length: 330 }, (_, i) => i + 1), 450, 600, 999]) {
    const t = Date.now(), st = E.makeLevel(l, mode, l * 7919), ms = Date.now() - t;
    if (ms > worst) { worst = ms; worstAt = `${mode} nivel ${l}` }
    verify(st, `${mode} ${l}`);
    if (st.spec.boss && l <= 300) { const b = E.makeLevel(l - 1, mode, (l - 1) * 7919); bad(st.R * st.C > b.R * b.C || st.words.length > b.words.length, `${mode} jefe ${l} más grande`) }
  }
// reto diario: 60 días seguidos
for (let i = 0; i < 60; i++) { const d = new Date(2026, 11, 6 + i), key = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const t = Date.now(), st = E.makeLevel(140, 'medio', key, key), ms = Date.now() - t; if (ms > worst) { worst = ms; worstAt = 'diario ' + key } verify(st, 'diario ' + key) }
// mundo 4: sopas más grandes que las del mundo 3 en los tres modos (sopa generada)
for (const m of ['facil', 'medio', 'dificil']) { const a = E.makeLevel(91, m, 91 * 7919), b = E.makeLevel(89, m, 89 * 7919); bad(a.R * a.C > b.R * b.C, `${m}: mundo 4 agranda la sopa`) }
// cruzadas: el mundo 9 comparte más letras entre palabras que el 8
const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
bad(avg(cross[8]) > avg(cross[7]) * 1.5, `cruzadas: ${avg(cross[8]).toFixed(2)} frente a ${avg(cross[7]).toFixed(2)}`);
console.log(`letras compartidas por palabra: mundo 8 ${avg(cross[7]).toFixed(2)}, mundo 9 ${avg(cross[8]).toFixed(2)}`);

// ---------- selección ----------
const st = E.makeLevel(100, 'facil', 3), o = st.words[0], cells = E.cellsOf(o), end = cells[cells.length - 1];
bad(E.check(st, [o.r, o.c], end, [true]).k === 'found', 'palabra ya encontrada');
bad(E.check(st, cells[0], cells[1]).k === 'near' && E.check(st, cells[0], cells[1]).i === 0, 'casi (dentro de una palabra)');
bad(E.check(st, [0, 0], [1, 2]).k === 'none' && E.check(st, [2, 2], [2, 2]).k === 'none', 'línea no recta o una sola letra');
{ let miss = false; for (let r = 0; r < st.R && !miss; r++) for (let c = 0; c + 2 < st.C && !miss; c++) miss = E.check(st, [r, c], [r, c + 2]).k === 'miss'; bad(miss, 'hay fallos posibles') }
{ let slip = true; for (let r = 0; r < st.R; r++) for (let c = 0; c + 1 < st.C; c++) if (E.check(st, [r, c], [r, c + 1]).k === 'miss') slip = false; bad(slip, 'dos letras sueltas no cuentan como fallo') }
// pasarse de largo: «casi», no fallo
{ const ext = [end[0] + E.DIRS[o.d][0], end[1] + E.DIRS[o.d][1]];
  if (ext[0] >= 0 && ext[0] < st.R && ext[1] >= 0 && ext[1] < st.C) bad(E.check(st, [o.r, o.c], ext).k === 'over', 'pasarse de largo') }
bad(JSON.stringify(E.snap(st, [2, 2], 2.3, 6.4)) === '[2,6]', 'encaje horizontal');
bad(JSON.stringify(E.snap(st, [2, 2], 4.8, 5.2)) === '[5,5]', 'encaje diagonal');
bad(JSON.stringify(E.snap(st, [2, 2], -9, 2.3)) === '[0,2]', 'encaje recortado al borde');
bad(JSON.stringify(E.snap(st, [5, 5], 5.2, 4.9)) === '[5,5]', 'sin moverse');
const rect = { left: 0, top: 0, width: 360, height: 520 }, s = Math.min(360 / st.C, 520 / st.R), oy = (520 - st.R * s) / 2;
bad(JSON.stringify(E.toCell(st, rect, s * 3.5, oy + s * 4.5).map(Math.round)) === '[4,3]', 'de pantalla a celda');
bad(E.starsFor(0, 0) === 3 && E.starsFor(1, 1) === 2 && E.starsFor(2, 1) === 1, 'estrellas');

// ---------- mundos ----------
bad(W.WORLD_DATA.length === 11, '11 mundos');
W.WORLD_DATA.forEach((D, i) => { bad(D.name && D.theme.length === 3 && D.decos.length === 4 && D.landmark.length === 2 && D.scene().length > 50 && D.intro, 'mundo ' + i);
  if (i < 10) bad(D.news && D.mid && D.outro && D.landmark[0], 'historia mundo ' + i) });
bad(W.sceneSVG(3, W.MASCOT(true)).includes('gust away'), 'mascota');

for (let w = 0; w < 10; w++) { const p = E.levelSpec(w * 30 + 1); console.log(`mundo ${w + 1} (${W.WORLD_DATA[w].news}): ${p.rows}×${p.cols}, ${p.n} palabras`,
  [p.diag && 'diagonales', p.back && 'al revés', p.bonus && 'secreta', p.veil && 'velada', p.timer && 'reloj', p.lives && 'vidas', p.cross && 'cruzadas'].filter(Boolean).join(', ')) }
bad(worst < 300, `generación lenta: ${worst}ms`);
console.log(`sopas comprobadas: ${n} · fallos: ${fails} · generación más lenta: ${worst}ms (${worstAt})`);
process.exit(fails ? 1 : 0);
