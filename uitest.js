// node uitest.js: el juego completo (armazón + juego) en el simulador: ganar por mundos, arrastre real, pista, secreta, perder por fallos y por tiempo, diario, medallas.
const load = require('../_base/harness.js');
let fails = 0; const chk = (c, m) => { if (!c) { fails++; console.log('FALLO', m) } };
const H = load(__dirname, load.preset('sopa'));
const G = H.GAME, D = () => G.dbg(), cellsOf = H.eval('cellsOf'), check = H.eval('check');
const ends = o => [[o.r, o.c], cellsOf(o).pop()];
function solveAll() { for (const o of D().st.words) G.commit(...ends(o)) }
function win(level) { H.play(level); solveAll(); return H.ended() && H.endTitle() }

// ganar en todos los mundos, jefes y sin fin, marcando cada palabra con la función de selección
for (const l of [1, 31, 61, 91, 121, 151, 181, 211, 241, 271, 300, 301, 350]) { const t = win(l); chk(t && !/Casi|Sin|Ups|acabó/.test(t), `ganar nivel ${l}: ${t}`) }
chk(JSON.parse(H.store['sopa.p.Ana.max']) === 351, 'max avanza');
chk(JSON.parse(H.store['sopa.p.Ana.stars'])['31'] === 3, 'tres estrellas sin pistas ni fallos');

// un nivel entero con el dedo: pointerdown / pointermove / pointerup sobre el svg (rectángulo del simulador: 360×520)
H.play(100); {
  const st = D().st, svg = G.svg(), s = Math.min(360 / st.C, 520 / st.R), ox = (360 - st.C * s) / 2, oy = (520 - st.R * s) / 2;
  const at = ([r, c], jit = 0) => ({ clientX: ox + (c + .5) * s + jit, clientY: oy + (r + .5) * s - jit, pointerId: 1 });
  for (const o of st.words) { const [a, b] = ends(o); svg.dispatch('pointerdown', at(a)); svg.dispatch('pointermove', at([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])); svg.dispatch('pointermove', at(b, s * .2)); svg.dispatch('pointerup', at(b)) }
  chk(st.words.some(o => o.d >= 4), 'hay palabras al revés'); chk(H.ended() && /Perfecto|Impecable|De diez|Bordado|Fantástico/.test(H.endTitle()), 'ganar arrastrando: ' + H.endTitle());
}

// «casi» y repetir una encontrada no cuentan como fallo
H.play(70); { const o = D().st.words[0], [a, b] = ends(o), c1 = cellsOf(o)[1];
  chk(G.commit(a, c1) === 'near' && G.commit(a, b) === 'word' && G.commit(b, a) === 'found' && D().misses === 0, 'casi y repetida sin fallo') }

// pista: gasta una, marca la primera letra de una palabra que falta y baja a 2 estrellas
H.play(5); { const before = +H.$('hints').textContent; H.click('bAction');
  chk(+H.$('hints').textContent === before - 1 && D().hinted[0] === 0 && D().hintsUsed === 1, 'pista gasta una');
  solveAll(); chk(/Muy bien|Qué bien|Bien hecho|Genial/.test(H.endTitle()), 'con pista, dos estrellas: ' + H.endTitle()) }

// palabra secreta (mundo 5): regala una pista
H.play(125); { const h = D().hints, b = D().st.bonus; chk(b, 'hay secreta');
  chk(G.commit(...ends(b)) === 'bonus' && D().hints === h + 1 && D().bonusFound, 'secreta da pista'); solveAll(); chk(H.ended(), 'ganar con secreta') }

// lista con pistas (mundo 6): solo la primera letra y el número de letras
H.play(155); { const html = H.$('board').children[0].children[0].innerHTML, o = D().st.words[0];
  chk(html.includes('>' + o.s[0] + '_'.repeat(o.s.length - 1) + '<') && !html.includes('>' + o.w.toLocaleUpperCase('es') + '<'), 'lista velada');
  G.commit(...ends(o)); chk(H.$('board').children[0].children[0].innerHTML.includes(o.w.toLocaleUpperCase('es')), 'al encontrarla se ve entera') }

// perder por fallos (mundo 8: corazones)
H.play(215); { const st = D().st; let a = null;
  for (let r = 0; r < st.R && !a; r++) for (let c = 0; c + 2 < st.C && !a; c++) if (check(st, [r, c], [r, c + 2]).k === 'miss') a = [[r, c], [r, c + 2]];
  chk(st.lives > 0, 'hay vidas'); for (let k = 0; k < 20 && !H.ended(); k++) G.commit(...a);
  chk(H.endTitle() === '¡Ups! Sin vidas' && D().misses === st.lives, 'perder por fallos: ' + H.endTitle()) }

// perder por tiempo (mundo 7: reloj)
H.play(185); chk(D().st.seconds > 0, 'hay reloj'); H.tick(2000); chk(H.endTitle() === '¡Se acabó el tiempo!', 'perder por tiempo: ' + H.endTitle());

// reto diario y medallas
H.play(10, true); chk(H.$('lvl').textContent === 'Diario', 'diario'); solveAll();
chk(JSON.parse(H.store['sopa.p.Ana.days']).length === 1, 'racha diaria');
const medals = JSON.parse(H.store['sopa.p.Ana.medals']);
chk(medals.includes('first') && medals.includes('w10') && medals.includes('p100'), 'medallas: ' + medals);
chk(JSON.parse(H.store['sopa.p.Ana.stats']).words >= 100 && JSON.parse(H.store['sopa.p.Ana.stats']).secrets >= 1, 'estadísticas');
// extras (aspectos con medalla) y el mapa de todos los mundos se pintan sin errores
H.click('iExtras'); chk(H.$('mExtras').classList.contains('open'), 'extras');
H.store['sopa.p.Ana.max'] = '351'; H.click('bLevels'); for (let w = 0; w < 12; w++) H.click('mNext'); chk(H.$('mapTitle').textContent.includes('Sin final'), 'mapa sin fin: ' + H.$('mapTitle').textContent);
chk(Object.keys(H.store).every(k => (k.startsWith('sopa.') || k === 'juegos.current')), 'solo claves sopa.*: ' + Object.keys(H.store).filter(k => !(k.startsWith('sopa.') || k === 'juegos.current')));
console.log(`fallos: ${fails}`); process.exit(fails ? 1 : 0);
