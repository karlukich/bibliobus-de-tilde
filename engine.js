// Motor de El Bibliobús de Tilde (sopa de letras): listas de palabras, generador, selección y curva de dificultad, sin DOM (node test.js).
// Nivel: { R, C, grid: [[letra]], words: [{ w (con tildes), s (sin tildes), r, c, d }], bonus: igual o null, spec, seconds, lives }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a;
  t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296 } }

// 20 temas, dos por mundo (el mundo w usa THEMES[2w] y THEMES[2w+1]); el jefe de cada mundo mezcla los dos.
const THEMES = [
  ['Frutas', 'manzana pera plátano naranja limón fresa cereza uva melón sandía piña kiwi mango ciruela melocotón higo granada mandarina pomelo papaya coco mora frambuesa arándano dátil nectarina castaña nuez almendra aguacate membrillo lima níspero caqui avellana grosella lichi maracuyá guayaba pitaya chirimoya carambola tamarindo orejón endrina madroño guinda zarzamora piñón pistacho anacardo breva fresón banana pasa'],
  ['Huerta', 'tomate lechuga cebolla ajo zanahoria patata pimiento pepino calabaza berenjena puerro apio col coliflor brócoli espinaca acelga judía guisante haba maíz rábano nabo alcachofa espárrago calabacín perejil albahaca lenteja garbanzo seta remolacha romero tomillo orégano boniato chirivía endibia escarola rúcula berro cardo hinojo cebollino pepinillo alubia menta laurel azafrán guindilla jengibre lombarda repollo semilla azada regadera surco'],
  ['Cocina', 'sartén olla cazo cuchara tenedor cuchillo plato vaso taza jarra horno nevera fogón mantel servilleta batidora colador rallador bandeja tapa cazuela embudo rodillo delantal fregadero grifo tostadora cucharón molde mortero balanza cesta botella tarro salero microondas espátula sopera tetera cafetera exprimidor abrelatas trapo estropajo cubierto vajilla copa cuenco termo freidora tabla pinza receta despensa alacena fiambrera'],
  ['Comida', 'pan queso jamón huevo tortilla paella sopa arroz pasta pizza ensalada croqueta empanada cocido gazpacho filete pollo pescado chorizo galleta magdalena bizcocho flan natillas churros yogur miel mermelada aceite vinagre azúcar harina turrón chocolate helado tarta fabada pisto salmorejo migas torrija buñuelo rosquilla ensaimada polvorón mazapán bocadillo salchicha lomo albóndiga canelones lasaña macarrones puré caldo bollo morcilla fideos salsa mayonesa'],
  ['Granja', 'vaca cerdo oveja cabra caballo burro gallina gallo pollito pato conejo perro gato ratón toro ternero cordero oca pavo mula establo granero tractor corral heno paja leche lana pastor cencerro abeja colmena arado yegua potro gallinero pocilga cuadra abrevadero pienso cabrito lechón carnero becerro pollino ganso veleta espiga trigo cebada molino carreta horca rastrillo pajar'],
  ['Bosque', 'lobo zorro ciervo jabalí ardilla búho lechuza águila halcón erizo tejón lince castor nutria rana sapo serpiente lagarto mariposa hormiga caracol gusano araña mochuelo gorrión cuervo urraca jilguero topo liebre cigüeña bellota roble helecho musgo corzo gamo comadreja garduña murciélago petirrojo grillo luciérnaga escarabajo mariquita libélula avispa salamandra tritón víbora culebra encina castaño fresno abedul hongo tronco'],
  ['Mar', 'ola playa arena concha cangrejo medusa gaviota faro isla marea espuma roca alga delfín ballena tiburón pulpo foca tortuga coral perla ancla barco vela remo bote puerto muelle red boya costa bahía acantilado toalla sombrilla cubo pala caracola bañista socorrista flotador aleta gafas orca morsa pingüino náufrago buceo buzo duna horizonte salitre oleaje corriente arrecife hamaca chancla'],
  ['Puerto', 'sardina atún merluza bacalao salmón trucha anchoa boquerón calamar gamba langosta mejillón almeja ostra sepia lubina dorada rape lenguado besugo pescador anzuelo caña cebo velero barca timón mástil capitán marinero brújula lonja nudo cuerda redes grúa jurel caballa rodaballo langostino cigala centollo percebe berberecho navaja chipirón pesquero remolcador carguero contenedor amarre proa popa cubierta bodega nasa'],
  ['Música', 'piano guitarra violín flauta tambor trompeta arpa acordeón saxofón batería bajo maracas pandereta triángulo clarinete oboe tuba gaita ukelele nota canción ritmo melodía coro orquesta concierto partitura compás solfeo cantante voz eco sonido silencio banda chelo contrabajo fagot trombón bandurria laúd órgano xilófono timbal platillo zambomba lira armónica corneta batuta director tenor soprano estribillo tecla atril micrófono nana himno bolero tango vals copla zarzuela ópera flamenco rumba sardana muñeira pandero bombo silbato campana cascabel trío cuarteto acorde clave'],
  ['Fiesta', 'globo tarta vela regalo confeti guirnalda payaso disfraz máscara farolillo baile verbena feria noria carrusel algodón piñata petardo cohete bengala desfile carroza sombrero invitado sorpresa alegría risa brindis pastel caramelo gigante cabezudo cumpleaños charanga pasacalles romería procesión tómbola barraca caseta serpentina antifaz invitación matasuegas ponche banderín palmas bailarina fandango jota sevillanas pasodoble guateque comparsa chirigota carnaval pregón traca aperitivo merienda banquete zancos malabares títere marioneta atracción tiovivo rifa concurso premio trofeo'],
  ['Viajes', 'maleta mochila mapa brújula billete pasaporte hotel viaje turista guía foto cámara postal recuerdo frontera aduana equipaje excursión camino ruta destino tienda saco linterna plano museo castillo catedral puente mirador aventura paisaje albergue camping caravana itinerario reserva visita monumento crucero parador pensión taquilla horario consigna embarque escala vuelo idioma peregrino aeropuerto maletín neceser riñonera acampada hostal visado moneda ruinas templo pirámide safari selva oasis trayecto llegada salida regreso'],
  ['Transportes', 'tren coche autobús avión barco bicicleta moto camión taxi metro tranvía globo patinete furgoneta carro velero ferry submarino cohete andén estación vía vagón rueda motor volante piloto parada semáforo gasolina maquinista avioneta tractor dirigible monopatín remolque ambulancia carruaje diligencia teleférico funicular trineo canoa lancha yate hidroavión claxon matrícula autopista carretera peaje rotonda túnel pasajero revisor camioneta limusina triciclo tándem planeador barcaza piragua balsa góndola autocar furgón neumático pedal manillar sillín casco'],
  ['Hogar', 'casa puerta ventana tejado pared suelo techo escalera salón cocina baño dormitorio pasillo balcón jardín garaje sofá sillón mesa silla cama armario estantería lámpara espejo alfombra cortina cojín almohada manta sábana chimenea reloj cuadro llave timbre buzón azotea desván sótano trastero recibidor terraza persiana radiador enchufe bombilla aspiradora lavadora escoba fregona perchero mecedora cómoda mesilla florero maceta felpudo edredón ducha bañera lavabo cajón vitrina aparador biombo tapiz jarrón candil cerrojo picaporte bisagra baldosa azulejo'],
  ['Ropa', 'camisa camiseta pantalón falda vestido abrigo chaqueta jersey bufanda guante gorro sombrero zapato bota sandalia calcetín media pijama bata cinturón corbata chaleco blusa chándal bañador botón bolsillo cremallera pañuelo gorra paraguas bolso anillo collar pulsera pendiente babucha alpargata mocasín gabardina cazadora sudadera mallas leotardo camisón boina capucha mitones manga cuello dobladillo costura percha broche tirantes peto chal capa túnica poncho visera pajarita tacón suela cordón hebilla lazo encaje seda lino pana manopla orejera rebeca'],
  ['Tiempo', 'sol lluvia nube viento nieve granizo niebla tormenta rayo trueno relámpago arcoíris escarcha hielo calor frío brisa huracán tornado rocío charco chubasco nublado otoño invierno verano primavera clima helada sequía temporal ventisca aguacero llovizna chaparrón nevada remolino vendaval ciclón bochorno cierzo tramontana poniente levante termómetro aurora ocaso amanecer atardecer luna cielo humedad calima deshielo sombra soleado despejado borrasca tempestad diluvio monzón neblina bruma relente nubarrón tifón estrella'],
  ['Montaña', 'montaña valle río lago bosque cumbre colina cueva cascada piedra árbol flor hierba prado sendero pino abeto glaciar volcán arroyo fuente cabaña refugio cima ladera pradera barranco orilla desierto roca camino picacho cordillera sierra macizo collado risco peña cañón meseta loma cerro alud avalancha bastón crampón piolet escalador rebeco marmota buitre manantial torrente nevero grieta sima gruta cresta laguna pastizal ermita aldea huella pinar hayedo brezo'],
  ['Oficios', 'médico enfermera maestro bombero policía cartero panadero cocinero pintor músico piloto carpintero fontanero jardinero granjero pescador abogado juez dentista actor actriz cantante escritor peluquero arquitecto periodista conductor sastre zapatero mecánico librero camarero alcalde científico barrendero cajero albañil pastelero carnicero frutero pescadero florista costurera modista relojero herrero alfarero minero bailarín fotógrafo astronauta ingeniero profesor taxista vendedor repartidor cirujano pediatra notario banquero tendero joyero lechero ganadero leñador cerrajero escultor guardia azafata vigilante camionero'],
  ['Ciudad', 'calle plaza avenida parque fuente banco farola semáforo acera edificio tienda mercado iglesia hospital colegio museo teatro cine biblioteca estación quiosco puente torre barrio esquina portal ascensor buzón papelera panadería farmacia estadio zoo piscina oficina glorieta bulevar callejón bordillo mercadillo comisaría correos tráfico atasco vecino peatón fachada pasaje galería cafetería frutería librería zapatería juguetería ferretería peluquería guardería gimnasio andamio estatua cabina cartel anuncio escaparate pasarela'],
  ['Cuentos', 'dragón princesa príncipe castillo bruja hada mago gigante duende enano sirena unicornio caballero espada escudo corona tesoro mapa cofre varita hechizo pócima torre lobo ogro rey reina palacio trono pirata fantasma zapatilla espejo madrastra caperucita gnomo elfo cíclope centauro pegaso grifo monstruo habichuela laberinto mazmorra torreón trovador bufón doncella escudero hechicera amuleto conjuro maldición genio sultán camello jinete corcel armadura batalla cenicienta pulgarcito duquesa marqués vasallo'],
  ['Libros', 'libro página cuento poema novela autor letra palabra frase lápiz goma papel cuaderno pizarra tiza mochila regla tijeras pegamento estuche biblioteca lector portada capítulo título tinta pluma carta historia verso rima leyenda fábula revista periódico atlas índice prólogo epílogo editorial imprenta lectura biografía cómic tebeo diario ensayo relato párrafo renglón margen tilde sílaba vocal alfabeto abecedario poeta narrador personaje misterio trama tomo volumen edición ejemplar folio préstamo lupa sello apunte dictado redacción ortografía'],
].map(([name, list]) => ({ name, words: list.split(' ') }));

const ACC = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ü': 'U' };
// mayúsculas sin tildes; la Ñ se queda
const strip = w => w.toLocaleUpperCase('es').replace(/[ÁÉÍÓÚÜ]/g, ch => ACC[ch]);
const rev = s => [...s].reverse().join('');
// relleno con la frecuencia aproximada de las letras en español
const FREQ = 'EEEEEEEEEEEEEAAAAAAAAAAAAOOOOOOOOOSSSSSSSSRRRRRRRNNNNNNNIIIIIIDDDDDDLLLLLCCCCCTTTTTUUUUMMMPPPBBGVYQHFZJÑ';
// 0-1 horizontal y vertical; 2-3 diagonales hacia delante; 4-7 al revés (4-5 rectas, 6-7 diagonales)
const DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
const cellsOf = (o, n = o.s.length) => Array.from({ length: n }, (_, k) => [o.r + DIRS[o.d][0] * k, o.c + DIRS[o.d][1] * k]);
// palabras feas que el relleno al azar no debe formar nunca (se quitan como cualquier aparición accidental)
const RUDE = ['PUTA', 'PUTO', 'CULO', 'PEDO', 'CACA', 'MIERDA', 'COÑO', 'POLLA', 'JODER', 'CABRON', 'MAMON', 'NAZI', 'TETA'];
// lista velada (mundo 6): solo la primera letra y una raya por cada letra que falta
const listLabel = (o, veil, found) => found || !veil ? o.w.toLocaleUpperCase('es') : o.s[0] + '_'.repeat(o.s.length - 1);
const related = (a, b) => a.includes(b) || b.includes(a) || rev(a).includes(b) || b.includes(rev(a));

// cuenta las apariciones en las 8 direcciones de cada palabra del conjunto (Map palabra → [[r,c,d]…])
function scan(grid, set, maxLen) {
  const R = grid.length, C = grid[0].length, hits = new Map();
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (let d = 0; d < 8; d++) {
    let s = '', rr = r, cc = c;
    for (let k = 0; k < maxLen && rr >= 0 && rr < R && cc >= 0 && cc < C; k++, rr += DIRS[d][0], cc += DIRS[d][1]) {
      s += grid[rr][cc]; if (k >= 2 && set.has(s)) (hits.get(s) || hits.set(s, []).get(s)).push([r, c, d]) } }
  return hits;
}
function shuffle(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
// palabras del nivel: sin repetidas ni contenidas unas en otras (ni al revés)
// sin r, toma la lista en su orden (niveles de la historia: ver levelSpec)
function pickWords(pool, n, maxLen, r, avoid = []) {
  const out = [];
  for (const w of r ? shuffle(pool.slice(), r) : pool) { const s = strip(w);
    if (s.length < 3 || s.length > maxLen || [...avoid, ...out].some(o => related(o.s, s))) continue;
    out.push({ w, s }); if (out.length === n) break }
  return out;
}
// coloca una palabra: todas las posiciones válidas; en «cruzadas» se queda con las que más letras comparten
function placeOne(g, o, dirs, cross, r) {
  const R = g.length, C = g[0].length, n = o.s.length; let best = [], top = -1;
  for (const d of dirs) for (let r0 = 0; r0 < R; r0++) for (let c0 = 0; c0 < C; c0++) {
    const r1 = r0 + DIRS[d][0] * (n - 1), c1 = c0 + DIRS[d][1] * (n - 1); if (r1 < 0 || r1 >= R || c1 < 0 || c1 >= C) continue;
    let ov = 0, ok = true;
    for (let k = 0; k < n && ok; k++) { const x = g[r0 + DIRS[d][0] * k][c0 + DIRS[d][1] * k]; if (x) x === o.s[k] ? ov++ : ok = false }
    if (!ok || ov === n) continue;
    const score = cross ? ov : 0;
    if (score > top) { top = score; best = [] }
    if (score === top) best.push([r0, c0, d]);
  }
  if (!best.length) return false;
  const [r0, c0, d] = best[Math.floor(r() * best.length)]; Object.assign(o, { r: r0, c: c0, d });
  cellsOf(o).forEach(([y, x], k) => g[y][x] = o.s[k]);
  return true;
}
// un intento: colocar, rellenar y quitar apariciones accidentales cambiando letras de relleno
function attempt(p, R, C, words, bonus, pool, r) {
  const g = Array.from({ length: R }, () => Array(C).fill(''));
  const basic = [0, 1], diag = p.diag ? [2, 3] : [], back = p.back ? (p.diag ? [4, 5, 6, 7] : [4, 5]) : [];
  const all = [...basic, ...diag, ...back];
  const list = words.map(o => ({ ...o })).sort((a, b) => b.s.length - a.s.length);
  for (let i = 0; i < list.length; i++) {
    // la regla nueva se ve siempre: la primera palabra va al revés y la segunda en diagonal
    const dirs = i === 0 && back.length ? back : i <= 1 && diag.length ? [2, 3, ...(p.back ? [6, 7] : [])] : all;
    if (!placeOne(g, list[i], dirs, p.cross, r)) return null;
  }
  const b = bonus && { ...bonus }; if (b && !placeOne(g, b, all, false, r)) return null;
  const fixed = g.map(row => row.map(Boolean));
  const fill = (y, x) => g[y][x] = FREQ[Math.floor(r() * FREQ.length)];
  g.forEach((row, y) => row.forEach((ch, x) => ch || fill(y, x)));
  const placed = [...list, ...(b ? [b] : [])], targets = new Set(placed.map(o => o.s));
  const others = [...pool.map(strip).filter(s => s.length >= 3 && !placed.some(o => related(o.s, s))), ...RUDE];
  const set = new Set([...targets, ...others]), maxLen = Math.max(R, C);
  for (let round = 0; round < 60; round++) {
    let bad = null;
    for (const [s, at] of scan(g, set, maxLen)) if (!targets.has(s) || at.length > 1) {
      const o = placed.find(x => x.s === s), [y, x, d] = at.find(h => !o || h[0] !== o.r || h[1] !== o.c || h[2] !== o.d);
      bad = cellsOf({ r: y, c: x, d, s }).filter(([yy, xx]) => !fixed[yy][xx]); if (!bad.length) return null; break }
    if (!bad) return { grid: g, words: words.map(o => list.find(x => x.s === o.s)), bonus: b || null };
    bad.forEach(([y, x]) => fill(y, x));
  }
  return null;
}
// siempre devuelve un nivel: reintenta con otra semilla y, si no sale, agranda la sopa
function generate(p, seed) {
  for (let grow = 0; ; grow++) {
    const C = p.cols + grow, R = p.rows + grow;
    // historia: las palabras siguen el orden fijo del tema y los reintentos solo cambian dónde van
    const fixed = p.order && pickWords(p.order, p.n + (p.bonus ? 1 : 0), Math.min(C, 10));
    for (let t = 0; t < (fixed ? 40 : 12); t++) { // con palabras fijas solo cambia la colocación: más intentos antes de agrandar
      const r = rng(seed * 31 + t * 7919 + grow * 104729);
      const words = fixed ? fixed.slice(0, p.n) : pickWords(p.pool, p.n, Math.min(C, 10), r);
      const bonus = !p.bonus ? null : fixed ? fixed[p.n] : pickWords(p.pool, 1, Math.min(C, 8), r, words)[0];
      const st = attempt(p, R, C, words, bonus, p.pool, r);
      if (st) return { ...st, R, C };
    }
  }
}

// Curva de dificultad: el mundo decide qué reglas hay; el modo desplaza la dificultad y fija ayudas y márgenes.
const WORLD_LEN = 30;
// orden fijo de cada tema; los niveles de un mundo lo recorren por tramos para que una palabra no vuelva hasta agotar el tema
const ORDER = THEMES.map((t, i) => shuffle(t.words.slice(), rng(i * 977 + 13)));
const rot = (a, k) => a.slice(k % a.length).concat(a.slice(0, k % a.length));
const MECH_AT = { diag: 1, back: 2, big: 3, bonus: 4, veil: 5, timer: 6, lives: 7, cross: 8, all: 9 };
const MODE_TUNE = { facil: { off: 0, hints: 3, lives: 5, sec: 4 }, medio: { off: 20, hints: 2, lives: 4, sec: 3 }, dificil: { off: 45, hints: 1, lives: 3, sec: 2.3 } };
function levelSpec(l, mode = 'facil', anyTheme = 0, bare = false) {
  const M = MODE_TUNE[mode] || MODE_TUNE.facil, w = Math.floor((l - 1) / WORLD_LEN), boss = (l - 1) % WORLD_LEN === WORLD_LEN - 1, d = l + M.off;
  const has = m => w >= MECH_AT[m], all = w === MECH_AT.all || boss;
  // las reglas de reloj, lista velada y vidas ocupan su mundo entero; después salen en parte de los niveles
  const part = (m, k, at = 0) => has(m) && (w === MECH_AT[m] || all || l % k === at);
  const cols = Math.min(boss ? 10 : 9, 7 + Math.floor(d / 70) + (has('big') ? 1 : 0) + (boss ? 1 : 0)), rows = cols + 2;
  const n = Math.min(Math.floor(cols * rows / 8), 4 + Math.floor(d / 22) + (has('big') ? 1 : 0) + (boss ? 2 : 0));
  const th = anyTheme ? [anyTheme % THEMES.length] : w >= 10 ? [(l * 7) % THEMES.length] : boss ? [2 * w, 2 * w + 1] : [2 * w + l % 2];
  const pool = [...new Set(th.flatMap(i => THEMES[i].words))];
  let order = null;
  if (!anyTheme && w < 10 && !bare) {
    // cada tema avanza por su orden fijo desde donde lo dejó el nivel anterior del mismo tema (pares uno, impares el otro);
    // el jefe sigue los dos. Así una palabra no vuelve hasta que se ha recorrido el tema entero.
    const from = (i, par) => { let pos = 0;
      for (let j = w * WORLD_LEN + 1; j < l; j++) if (j % 2 === par && (j - 1) % WORLD_LEN < WORLD_LEN - 1) {
        const q = levelSpec(j, mode, 0, true), list = rot(ORDER[i], pos), got = pickWords(list, q.n + (q.bonus ? 1 : 0), Math.min(q.cols, 10));
        pos += list.indexOf(got[got.length - 1].w) + 1 }
      return rot(ORDER[i], pos) };
    if (!boss) order = from(th[0], l % 2);
    else { const a = from(th[0], 0), b = from(th[1], 1); order = a.flatMap((x, j) => [x, b[j]]).concat(b.slice(a.length)).filter(Boolean) }
  }
  return { cols, rows, n, pool, order, theme: th.map(i => THEMES[i].name).join(' y '), diag: has('diag'), back: has('back'), big: has('big'),
    bonus: has('bonus'), veil: part('veil', 2), timer: part('timer', 3), lives: part('lives', 2, 1) ? M.lives : 0, cross: has('cross'),
    hints: M.hints, sec: M.sec, world: w, boss };
}
function makeLevel(l, mode, seed, anyTheme = 0) {
  const p = levelSpec(l, mode, anyTheme), st = generate(p, seed), letters = st.words.reduce((a, o) => a + o.s.length, 0);
  st.spec = p; st.lives = p.lives; st.seconds = p.timer ? Math.ceil((letters * p.sec + st.words.length * 4 + 20) / 5) * 5 : 0;
  return st;
}

// ---------- selección (pura: la usan la interfaz y las pruebas) ----------
// encaje del dedo: de la celda inicial a la posición (fraccionaria, en celdas) del puntero, en una de las 8 direcciones
function snap(st, a, rf, cf) {
  const dr = rf - a[0], dc = cf - a[1]; if (Math.hypot(dr, dc) < .5) return a.slice();
  const k = (Math.round(Math.atan2(dr, dc) / (Math.PI / 4)) + 8) % 8, u = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]][k];
  let n = Math.round(u[0] && u[1] ? (Math.abs(dr) + Math.abs(dc)) / 2 : Math.abs(u[0] ? dr : dc));
  while (n > 0 && !(a[0] + u[0] * n >= 0 && a[0] + u[0] * n < st.R && a[1] + u[1] * n >= 0 && a[1] + u[1] * n < st.C)) n--;
  return [a[0] + u[0] * n, a[1] + u[1] * n];
}
// celdas en línea recta de a a b (null si no es una de las 8 direcciones)
function lineCells(a, b) {
  const dr = b[0] - a[0], dc = b[1] - a[1]; if (dr && dc && Math.abs(dr) !== Math.abs(dc)) return null;
  const n = Math.max(Math.abs(dr), Math.abs(dc)), sr = Math.sign(dr), sc = Math.sign(dc);
  return Array.from({ length: n + 1 }, (_, k) => [a[0] + sr * k, a[1] + sc * k]);
}
// de pantalla a celda: la sopa se dibuja centrada y encajada (viewBox C×R) dentro del rectángulo del svg
function toCell(st, rect, x, y) {
  const s = Math.min(rect.width / st.C, rect.height / st.R), ox = (rect.width - st.C * s) / 2, oy = (rect.height - st.R * s) / 2;
  return [(y - rect.top - oy) / s - .5, (x - rect.left - ox) / s - .5];
}
// ¿qué ha marcado el jugador? { k: 'word'|'bonus'|'found'|'near'|'over'|'miss'|'none', i }
function check(st, a, b, found = [], bonusFound = false) {
  const cells = lineCells(a, b);
  if (!cells || cells.length < 2 || cells.some(([r, c]) => r < 0 || r >= st.R || c < 0 || c >= st.C)) return { k: 'none' };
  const s = cells.map(([r, c]) => st.grid[r][c]).join('');
  const i = st.words.findIndex(o => o.s === s || o.s === rev(s));
  if (i >= 0) return { k: found[i] ? 'found' : 'word', i };
  if (st.bonus && (st.bonus.s === s || st.bonus.s === rev(s))) return { k: bonusFound ? 'found' : 'bonus' };
  // dentro de una palabra que falta: «casi», no cuenta como fallo
  const near = st.words.findIndex((o, j) => !found[j] && cells.every(([r, c]) => cellsOf(o).some(([y, x]) => y === r && x === c)));
  if (near >= 0) return { k: 'near', i: near };
  // se ha pasado de largo: lleva dentro una palabra entera que falta
  const over = st.words.findIndex((o, j) => !found[j] && cellsOf(o).every(([y, x]) => cells.some(([r, c]) => y === r && x === c)));
  if (over >= 0) return { k: 'over', i: over };
  // un resbalón de dos letras no cuenta como fallo
  return cells.length < 3 ? { k: 'none' } : { k: 'miss' };
}
// estrellas: 3 sin pistas ni fallos; 2 con un par; 1 con más
const starsFor = (hints, misses) => hints + misses === 0 ? 3 : hints + misses <= 2 ? 2 : 1;

if (typeof module !== 'undefined') module.exports = { rng, THEMES, strip, rev, FREQ, DIRS, cellsOf, related, scan, pickWords, generate, levelSpec, makeLevel,
  snap, lineCells, listLabel, RUDE, toCell, check, starsFor, WORLD_LEN, MECH_AT, MODE_TUNE };
