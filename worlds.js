// Historia de El Bibliobús de Tilde: 10 mundos y un final sin fin. Una sola lista para que nada se desalinee.
// news = la regla nueva del mundo (debe existir en engine.js: MECH_AT), tip = cómo se juega esa regla.
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const BOOK = c => `<path d="M-14 -8 Q-7 -12 0 -8 Q7 -12 14 -8 V10 Q7 6 0 10 Q-7 6 -14 10z" fill="#fff" stroke="${c}" stroke-width="2.5"/><path d="M0 -8 V10" stroke="${c}" stroke-width="2"/>`;
const LETTER = (ch, c) => `<circle r="10" fill="${c}"/><text y="5" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="sans-serif">${ch}</text>`;
const TREE = c => `<rect x="-2" y="2" width="4" height="12" fill="#8B5A2B"/><circle cy="-4" r="11" fill="${c}"/>`;
const FLOWER = c => `<path d="M0 14 V2" stroke="#2F9E44" stroke-width="2.5"/>${range(5, i => `<circle cx="${(Math.cos(i * 1.26) * 5).toFixed(1)}" cy="${(Math.sin(i * 1.26) * 5 - 2).toFixed(1)}" r="4" fill="${c}"/>`)}<circle cy="-2" r="3" fill="#FFE066"/>`;
const HOUSE = (c, roof) => `<rect x="-12" y="-6" width="24" height="20" fill="${c}"/><path d="M-16 -4 L0 -20 L16 -4z" fill="${roof}"/><rect x="-3" y="4" width="6" height="10" fill="#7A4E2D"/><rect x="-9" y="-2" width="5" height="5" fill="#FFF3BF"/>`;
const BUS = `<rect x="-26" y="-14" width="52" height="24" rx="6" fill="#F59F00"/><rect x="-22" y="-10" width="12" height="9" rx="2" fill="#D0EBFF"/><rect x="-6" y="-10" width="12" height="9" rx="2" fill="#D0EBFF"/><rect x="10" y="-10" width="12" height="9" rx="2" fill="#D0EBFF"/>` +
  `<rect x="-22" y="2" width="44" height="4" fill="#E8590C"/><circle cx="-14" cy="11" r="5" fill="#333"/><circle cx="14" cy="11" r="5" fill="#333"/><circle cx="-14" cy="11" r="2" fill="#ddd"/><circle cx="14" cy="11" r="2" fill="#ddd"/>`;
const hills = (a, b) => `<path d="M0 118 Q100 84 200 110 T400 100 V160 H0Z" fill="${a}"/><path d="M0 138 Q120 114 260 134 T400 128 V160 H0Z" fill="${b}"/>`;
const ground = c => `<path d="M0 132 Q200 120 400 132 V160 H0Z" fill="${c}"/>`;

const WORLD_DATA = [
  { name: 'La Huerta de la Abuela Rosa', c: '#51CF66', theme: ['#69DB7C', '#FF8787', '#FFD43B'], news: 'lo básico',
    intro: 'Una noche de tormenta, un viento travieso abrió las puertas del Bibliobús y las palabras de los libros salieron volando. Tilde, la lechucita bibliotecaria, te pide ayuda para recogerlas. Las palabras se han escondido entre letras sueltas: arrastra el dedo desde la primera letra hasta la última para atrapar cada una.',
    mid: 'La abuela Rosa te da un cesto de ciruelas: «Esta mañana encontré la palabra SANDÍA entre mis tomates. ¡Menudo susto!». Tilde lo apunta todo en su libreta.',
    outro: 'La huerta vuelve a estar en orden. En el camino, alguien ha dejado huellas de letras que van hacia el mercado del pueblo…',
    tip: 'Las palabras van de izquierda a derecha o de arriba abajo.',
    scene: () => hills('var(--t1)', 'color-mix(in srgb, var(--t1) 70%, #1b4d1b)') + range(6, i => `<g transform="translate(${30 + i * 66} ${118 + (i % 2) * 8})">${FLOWER(['#FF8787', '#FFD43B', '#B197FC'][i % 3])}</g>`) + `<g transform="translate(300 88) scale(1.5)">${HOUSE('#FFF3E0', 'var(--t2)')}</g>`,
    decos: [FLOWER('#FF8787'), TREE('var(--t1)'), LETTER('A', 'var(--t2)'), `<circle r="8" fill="#E03131"/><path d="M0 -8 q3 -6 7 -6" stroke="#2F9E44" stroke-width="2.5" fill="none"/>`],
    landmark: ['La casa de Rosa', HOUSE('#FFF3E0', 'var(--t2)')] },
  { name: 'El Mercado de los Martes', c: '#FF922B', theme: ['#FFA94D', '#F06595', '#FFF3BF'], news: 'diagonales',
    intro: 'En el mercado hay puestos de todo: ollas, quesos, panes recién hechos… y palabras escondidas en diagonal. Ahora también pueden ir inclinadas, como una escalera.',
    mid: 'El quesero se rasca la cabeza: «Anoche pasó un remolino por aquí y se llevó todas las etiquetas. Decía no sé qué de buscar un cuento».',
    outro: 'Con las palabras del mercado en el Bibliobús, Tilde oye mugidos a lo lejos. El remolino ha ido hacia la granja.',
    tip: 'Ahora las palabras también pueden ir en diagonal.',
    scene: () => ground('color-mix(in srgb, var(--t1) 60%, #8B5A2B)') + range(4, i => `<g transform="translate(${60 + i * 95} 98)"><rect x="-34" y="-6" width="68" height="34" fill="#FFF3E0"/><path d="M-38 -6 h76 l-6 -16 h-64z" fill="${i % 2 ? 'var(--t2)' : 'var(--t1)'}"/>${range(3, k => `<circle cx="${-20 + k * 20}" cy="6" r="6" fill="${['#E03131', '#FFD43B', '#51CF66'][k]}"/>`)}</g>`),
    decos: [`<path d="M-10 -4 h20 l-3 14 h-14z" fill="#8B5A2B"/><circle cx="-4" cy="-6" r="5" fill="#E03131"/><circle cx="4" cy="-6" r="5" fill="#FFD43B"/>`, `<ellipse rx="12" ry="7" fill="#E8B96A"/><path d="M-6 -3 l4 4 M0 -4 l4 4" stroke="#B5762F" stroke-width="2"/>`, LETTER('Ñ', 'var(--t2)'), `<path d="M-10 6 L0 -10 L10 6z" fill="#FFD43B"/><circle cx="-2" cy="1" r="1.6" fill="#E8B96A"/>`],
    landmark: ['El puesto de quesos', `<rect x="-20" y="-4" width="40" height="22" fill="#FFF3E0"/><path d="M-24 -4 h48 l-6 -14 h-36z" fill="var(--t2)"/><path d="M-10 12 L0 0 L10 12z" fill="#FFD43B"/>`] },
  { name: 'La Granja del Bosque', c: '#2F9E44', theme: ['#40C057', '#B5762F', '#FFF3BF'], news: 'palabras al revés',
    intro: 'En la granja, junto al bosque, las palabras se han puesto del revés para esconderse mejor. Algunas se leen de derecha a izquierda, de abajo arriba o en diagonal hacia atrás. Puedes marcarlas desde cualquiera de sus dos puntas.',
    mid: 'Un erizo muy educado te saluda: «El remolino se llama Ventolera. Es un viento jovencito y está triste: dice que nadie le cuenta cuentos».',
    outro: 'Las gallinas cacarean contentas. Ventolera ha soplado hacia el mar: se oyen gaviotas y huele a sal.',
    tip: 'Algunas palabras van al revés: búscalas también de derecha a izquierda y de abajo arriba.',
    scene: () => hills('var(--t1)', 'color-mix(in srgb, var(--t1) 70%, #1b3d10)') + range(5, i => `<g transform="translate(${20 + i * 40} ${96 - (i % 2) * 8}) scale(1.4)">${TREE('color-mix(in srgb, var(--t1) 75%, #0b2a14)')}</g>`) +
      `<g transform="translate(300 92)"><rect x="-30" y="-10" width="60" height="36" fill="#C92A2A"/><path d="M-36 -8 L0 -34 L36 -8z" fill="#862E2E"/><rect x="-10" y="6" width="20" height="20" fill="#fff"/><path d="M-10 6 l20 20 M10 6 l-20 20" stroke="#C92A2A" stroke-width="2"/></g>`,
    decos: [TREE('var(--t1)'), `<ellipse rx="9" ry="8" fill="#fff"/><circle cx="7" cy="-6" r="5" fill="#fff"/><path d="M7 -12 l2 -3 l2 3z" fill="#E03131"/><path d="M11 -6 l4 1 l-4 1z" fill="#FFA94D"/>`, LETTER('Z', 'var(--t2)'), `<ellipse rx="10" ry="7" fill="#8B5A2B"/><path d="M-8 -4 l-3 -5 M-4 -6 l-1 -6 M0 -7 l1 -6 M4 -6 l3 -5" stroke="#5C3A1E" stroke-width="2"/><circle cx="8" cy="0" r="1.5" fill="#000"/>`],
    landmark: ['El granero', `<rect x="-18" y="-4" width="36" height="22" fill="#C92A2A"/><path d="M-22 -4 L0 -20 L22 -4z" fill="#862E2E"/><rect x="-6" y="6" width="12" height="12" fill="#fff"/>`] },
  { name: 'El Puerto de las Gaviotas', c: '#228BE6', theme: ['#4DABF7', '#FFD43B', '#FFFFFF'], news: 'sopas más grandes',
    intro: 'El puerto es enorme, y sus sopas de letras también: más filas, más columnas y alguna palabra más. Ve con calma, fila a fila.',
    mid: 'Una gaviota con gorra de capitana te cuenta: «Ventolera estuvo aquí. Hinchó las velas de todos los barcos para oír las historias de los marineros».',
    outro: 'Los marineros saludan desde los muelles. Tierra adentro suena música: hay feria en el pueblo de al lado.',
    tip: 'Las sopas son más grandes: repasa fila a fila.',
    scene: () => `<rect x="0" y="112" width="400" height="48" fill="var(--t1)"/>` + range(5, i => `<path d="M${i * 90} 124 q20 -8 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`) +
      `<g transform="translate(120 104)"><path d="M-30 0 h60 l-10 14 h-40z" fill="#fff"/><path d="M0 0 V-46 L26 -6z" fill="var(--t2)"/></g><g transform="translate(320 70)"><rect x="-8" y="-30" width="16" height="72" fill="#fff"/><rect x="-8" y="-10" width="16" height="10" fill="#E03131"/><rect x="-8" y="14" width="16" height="10" fill="#E03131"/><path d="M-11 -30 h22 l-11 -12z" fill="#E03131"/></g>`,
    decos: [`<path d="M-12 0 q6 -8 12 0 q6 -8 12 0" stroke="#fff" stroke-width="3" fill="none"/>`, `<path d="M-14 4 h28 l-5 8 h-18z" fill="#fff"/><path d="M0 4 V-14 L12 0z" fill="var(--t2)"/>`, LETTER('M', '#1971C2'), `<path d="M0 -12 l3 8 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1z" fill="#FF922B"/>`],
    landmark: ['El faro pequeño', `<rect x="-6" y="-22" width="12" height="40" fill="#fff"/><rect x="-6" y="-8" width="12" height="7" fill="#E03131"/><path d="M-9 -22 h18 l-9 -10z" fill="#E03131"/>`] },
  { name: 'La Feria de la Música', c: '#AE3EC9', theme: ['#DA77F2', '#FFD43B', '#FF8787'], news: 'palabra secreta',
    intro: 'En la feria todo suena. Además de las palabras de la lista, en cada sopa se esconde una palabra secreta del mismo tema. No hace falta encontrarla, pero si la descubres ganas una pista extra.',
    mid: 'El señor de la noria te guiña un ojo: «Ventolera se pasó la tarde dando vueltas en la noria. ¡Decía que desde arriba se ven los cuentos!».',
    outro: 'Se apagan las luces de la feria. Ventolera se ha colado en un tren nocturno y Tilde arranca el Bibliobús hacia la estación.',
    tip: 'Busca también la palabra secreta: te regala una pista.',
    scene: () => ground('color-mix(in srgb, var(--t1) 50%, #4a1b5c)') + `<g transform="translate(110 70)"><circle r="44" fill="none" stroke="#fff" stroke-width="3"/>${range(8, i => `<path d="M0 0 L${(Math.cos(i * .785) * 44).toFixed(1)} ${(Math.sin(i * .785) * 44).toFixed(1)}" stroke="#fff" stroke-width="2"/><circle cx="${(Math.cos(i * .785) * 44).toFixed(1)}" cy="${(Math.sin(i * .785) * 44).toFixed(1)}" r="6" fill="${['#FF8787', '#FFD43B', '#69DB7C', '#4DABF7'][i % 4]}"/>`)}<path d="M-20 62 L0 0 L20 62" stroke="#fff" stroke-width="3" fill="none"/></g>` +
      `<g transform="translate(300 96)"><path d="M-40 0 L0 -36 L40 0z" fill="var(--t2)"/><rect x="-36" y="0" width="72" height="32" fill="#fff"/>${range(4, i => `<rect x="${-30 + i * 17}" y="6" width="4" height="26" fill="var(--t1)"/>`)}</g>`,
    decos: [`<path d="M-4 8 V-10 l12 -3 V5" stroke="var(--t2)" stroke-width="3" fill="none"/><circle cx="-7" cy="8" r="4" fill="var(--t2)"/><circle cx="5" cy="5" r="4" fill="var(--t2)"/>`, `<circle r="9" fill="#FF8787"/><path d="M0 9 v10" stroke="#333"/>`, LETTER('?', '#AE3EC9'), `<path d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4z" fill="#FFD43B"/>`],
    landmark: ['La noria', `<circle cy="-6" r="18" fill="none" stroke="var(--t1)" stroke-width="3"/>${range(6, i => `<circle cx="${(Math.cos(i * 1.05) * 18).toFixed(1)}" cy="${(Math.sin(i * 1.05) * 18 - 6).toFixed(1)}" r="4" fill="var(--t2)"/>`)}<path d="M-10 18 L0 -6 L10 18" stroke="var(--t1)" stroke-width="3" fill="none"/>`] },
  { name: 'La Estación de los Trenes', c: '#E8590C', theme: ['#FF922B', '#495057', '#FFE8CC'], news: 'lista a medias',
    intro: 'En la estación hay tanto ajetreo que las palabras de la lista se han borrado a medias. Solo ves la primera letra y cuántas letras tiene cada una. Al encontrarla, aparece entera.',
    mid: 'El jefe de estación consulta su reloj: «Ventolera subió al tren de las ocho sin billete. Iba leyendo los carteles en voz alta, letra a letra».',
    outro: 'El tren ha parado en un barrio de casitas con balcones. Tilde aparca el Bibliobús en la plaza.',
    tip: 'En la lista solo ves la primera letra y el número de letras.',
    scene: () => ground('color-mix(in srgb, var(--t1) 40%, #3b3b3b)') + `<path d="M0 128 H400" stroke="#868E96" stroke-width="4"/>${range(20, i => `<rect x="${i * 20}" y="126" width="8" height="6" fill="#8B5A2B"/>`)}` +
      `<g transform="translate(150 104)">${range(3, i => `<rect x="${i * 64 - 90}" y="-24" width="58" height="34" rx="6" fill="${i ? 'var(--t1)' : '#C92A2A'}"/><rect x="${i * 64 - 82}" y="-18" width="16" height="12" fill="#D0EBFF"/><rect x="${i * 64 - 58}" y="-18" width="16" height="12" fill="#D0EBFF"/><circle cx="${i * 64 - 76}" cy="14" r="6" fill="#333"/><circle cx="${i * 64 - 44}" cy="14" r="6" fill="#333"/>`)}</g>` +
      `<g transform="translate(330 60)"><rect x="-2" y="0" width="4" height="60" fill="#495057"/><circle r="16" fill="#fff" stroke="#495057" stroke-width="3"/><path d="M0 0 V-10 M0 0 H7" stroke="#333" stroke-width="2.5"/></g>`,
    decos: [`<circle r="11" fill="#fff" stroke="#495057" stroke-width="2.5"/><path d="M0 0 V-7 M0 0 H5" stroke="#333" stroke-width="2"/>`, `<rect x="-12" y="-8" width="24" height="16" rx="2" fill="#FFE8CC" stroke="var(--t2)" stroke-width="2"/><path d="M-6 0 h12" stroke="var(--t2)" stroke-width="2"/>`, LETTER('T', 'var(--t1)'), `<rect x="-10" y="-8" width="20" height="18" rx="3" fill="#7A4E2D"/><path d="M-4 -8 v-4 h8 v4" stroke="#7A4E2D" stroke-width="2" fill="none"/>`],
    landmark: ['El andén', `<rect x="-22" y="6" width="44" height="10" fill="#868E96"/><rect x="-18" y="-16" width="4" height="22" fill="#495057"/><rect x="14" y="-16" width="4" height="22" fill="#495057"/><path d="M-24 -18 H24 L18 -26 H-18z" fill="var(--t1)"/>`] },
  { name: 'El Barrio de las Cortinas', c: '#F06595', theme: ['#F783AC', '#74C0FC', '#FFF0F6'], news: 'reloj',
    intro: 'En el barrio cierran las persianas al atardecer. Hay que recoger las palabras antes de que se haga de noche: cada sopa tiene una cuenta atrás.',
    mid: 'Una vecina tiende la ropa y te dice: «Ventolera me ha volado tres calcetines y una bufanda. Pero luego me ha devuelto la bufanda. ¡Qué viento tan raro!».',
    outro: 'Se encienden las farolas del barrio. A lo lejos, en lo alto de una montaña, una nube tiene forma de libro abierto.',
    tip: 'Hay cuenta atrás: encuentra todas las palabras antes de que llegue a cero.',
    scene: () => ground('color-mix(in srgb, var(--t1) 40%, #7a4e2d)') + range(5, i => `<g transform="translate(${40 + i * 80} ${96 - (i % 2) * 10}) scale(1.7)">${HOUSE(['#FFF0F6', '#FFF3BF', '#E7F5FF', '#EBFBEE', '#F3F0FF'][i], i % 2 ? 'var(--t2)' : 'var(--t1)')}</g>`) +
      `<path d="M10 40 Q200 70 390 40" stroke="#868E96" stroke-width="1.5" fill="none"/>${range(6, i => `<rect x="${40 + i * 58}" y="${48 + Math.sin(i) * 4}" width="16" height="18" rx="2" fill="${['#FF8787', '#74C0FC', '#FFD43B'][i % 3]}"/>`)}`,
    decos: [`<path d="M-10 -10 h20 v8 l-4 0 v14 h-12 v-14 h-4z" fill="var(--t2)"/>`, `<circle r="10" fill="#fff" stroke="#495057" stroke-width="2.5"/><path d="M0 0 V-6 M0 0 H5" stroke="#E03131" stroke-width="2"/>`, LETTER('R', 'var(--t1)'), `<rect x="-2" y="-14" width="4" height="28" fill="#495057"/><circle cy="-14" r="5" fill="#FFE066"/>`],
    landmark: ['La plaza', `<rect x="-20" y="6" width="40" height="10" rx="3" fill="#ADB5BD"/><circle cy="-2" r="10" fill="var(--t2)"/><path d="M0 -12 q-6 -8 0 -12 q6 4 0 12" fill="#74C0FC"/>`] },
  { name: 'La Montaña de las Nubes', c: '#5C7CFA', theme: ['#91A7FF', '#FFFFFF', '#40C057'], news: 'fallos contados',
    intro: 'El sendero de la montaña es estrecho y hay que pisar con cuidado. Cada vez que marques letras que no son una palabra, pierdes un corazón. Si te quedas sin corazones, hay que volver a empezar.',
    mid: 'En el refugio, una cabra montesa te ofrece chocolate caliente: «Ventolera vive en la nube de arriba. Por las noches llora porque no sabe leer los libros que se llevó».',
    outro: 'En la cumbre encuentras a Ventolera, avergonzado, abrazado a un montón de páginas. Tilde le sonríe: «Ven con nosotros a la ciudad. Allí te enseñaremos a leer».',
    tip: 'Cada fallo te quita un corazón: asegúrate antes de soltar el dedo.',
    scene: () => `<path d="M-20 140 L90 40 L170 120 L250 30 L360 130 L440 90 V160 H-20Z" fill="var(--t1)"/><path d="M90 40 L110 58 L95 62 L80 52z M250 30 L272 52 L255 56 L236 46z" fill="#fff"/>` + ground('var(--t3)') +
      range(3, i => `<g fill="#fff" opacity=".9"><circle cx="${60 + i * 130}" cy="${30 + i % 2 * 14}" r="14"/><circle cx="${78 + i * 130}" cy="${26 + i % 2 * 14}" r="18"/><circle cx="${98 + i * 130}" cy="${32 + i % 2 * 14}" r="12"/></g>`),
    decos: [`<g fill="#fff"><circle cx="-8" r="8"/><circle cx="4" cy="-4" r="10"/><circle cx="12" cy="2" r="7"/></g>`, `<path d="M-14 12 L0 -12 L14 12z" fill="var(--t1)"/><path d="M0 -12 L5 -4 L-5 -4z" fill="#fff"/>`, LETTER('N', 'var(--t1)'), `<path d="M0 -8 V8 M-7 -4 L7 4 M-7 4 L7 -4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`],
    landmark: ['El refugio', `<rect x="-16" y="0" width="32" height="18" fill="#8B5A2B"/><path d="M-21 2 L0 -16 L21 2z" fill="#fff"/><rect x="-4" y="8" width="8" height="10" fill="#5C3A1E"/>`] },
  { name: 'La Ciudad de los Oficios', c: '#1098AD', theme: ['#3BC9DB', '#FFA94D', '#E9ECEF'], news: 'palabras cruzadas',
    intro: 'En la ciudad, las palabras viven muy apretadas: se cruzan unas con otras y comparten letras. Una misma letra puede formar parte de dos palabras distintas.',
    mid: 'La librera de la plaza le presta a Ventolera un abecedario: «Empieza por la A de árbol». Ventolera sopla de alegría y todas las hojas del parque bailan.',
    outro: 'Ventolera ya lee palabras cortas. Para la última lección, Tilde conduce el Bibliobús hasta el viejo faro, donde se guardan las historias más antiguas.',
    tip: 'Las palabras se cruzan: una letra puede servir para dos.',
    scene: () => range(7, i => `<rect x="${10 + i * 56}" y="${40 + (i * 37) % 50}" width="44" height="${120 - (i * 37) % 50}" fill="${i % 2 ? 'var(--t1)' : 'color-mix(in srgb, var(--t1) 60%, #1b3a4b)'}"/>${range(4, k => `<rect x="${18 + i * 56 + (k % 2) * 18}" y="${50 + (i * 37) % 50 + Math.floor(k / 2) * 18}" width="10" height="10" fill="#FFF3BF"/>`)}`) + ground('color-mix(in srgb, var(--t3) 60%, #495057)'),
    decos: [`<rect x="-8" y="-16" width="16" height="30" fill="var(--t1)"/><rect x="-4" y="-12" width="3" height="4" fill="#FFF3BF"/><rect x="2" y="-12" width="3" height="4" fill="#FFF3BF"/>`, BOOK('var(--t2)'), LETTER('C', 'var(--t2)'), `<rect x="-2" y="-14" width="4" height="28" fill="#495057"/><rect x="-6" y="-16" width="12" height="20" rx="3" fill="#333"/><circle cy="-11" r="2.5" fill="#E03131"/><circle cy="-5" r="2.5" fill="#FFD43B"/><circle cy="1" r="2.5" fill="#51CF66"/>`],
    landmark: ['La librería', `<rect x="-20" y="-6" width="40" height="24" fill="#fff"/><rect x="-22" y="-12" width="44" height="8" fill="var(--t2)"/><g transform="translate(0 6) scale(.6)">${BOOK('var(--t1)')}</g>`] },
  { name: 'El Faro de las Historias', c: '#7048E8', theme: ['#9775FA', '#FFD43B', '#FFFFFF'], news: 'todo junto',
    intro: 'Dentro del faro, las palabras de los cuentos dan vueltas como luciérnagas. Aquí se junta todo: palabras al revés y cruzadas, palabra secreta, lista a medias, reloj y corazones. ¡Las últimas sopas son las más difíciles!',
    mid: 'Ventolera lee su primera frase entera: «Érase una vez…». Tilde se quita las gafas para secarse una lágrima de emoción.',
    outro: 'Todas las palabras han vuelto a sus libros. Ventolera promete soplar despacito y pasar las páginas a quien lea en el parque. El faro se convierte en biblioteca y Tilde te nombra bibliotecaria de honor. ¡Fin de la historia!',
    tip: 'Todo junto: lista a medias, reloj y corazones. Ve con calma y mira bien antes de soltar.',
    scene: () => `<rect x="0" y="120" width="400" height="40" fill="color-mix(in srgb, var(--t1) 50%, #1c1340)"/>` + range(14, i => `<circle cx="${(i * 67) % 400}" cy="${(i * 29) % 80 + 8}" r="${1.5 + i % 3}" fill="#FFE066"/>`) +
      `<g transform="translate(200 120)"><path d="M-22 0 L-14 -86 H14 L22 0z" fill="#fff"/><rect x="-14" y="-62" width="28" height="12" fill="var(--t1)"/><rect x="-16" y="-30" width="32" height="12" fill="var(--t1)"/><rect x="-12" y="-104" width="24" height="18" fill="#FFE066"/><path d="M-16 -104 h32 l-16 -14z" fill="var(--t1)"/>` +
      `<path d="M12 -96 L120 -120 L120 -76z M-12 -96 L-120 -120 L-120 -76z" fill="#FFE066" opacity=".35"/></g>`,
    decos: [BOOK('var(--t1)'), `<circle r="5" fill="#FFE066"/><circle r="10" fill="#FFE066" opacity=".3"/>`, LETTER('É', 'var(--t1)'), `<path d="M-10 10 L0 -12 L10 10 M-6 2 h12" stroke="var(--t2)" stroke-width="3" fill="none"/>`],
    landmark: ['El faro', `<path d="M-10 18 L-6 -20 H6 L10 18z" fill="#fff"/><rect x="-6" y="-8" width="12" height="6" fill="var(--t1)"/><rect x="-5" y="-28" width="10" height="8" fill="#FFE066"/><path d="M-7 -28 h14 l-7 -7z" fill="var(--t1)"/>`] },
  { name: 'Palabras sin Fin', c: '#F59F00', theme: ['#FAB005', '#7048E8', '#FFF9DB'],
    intro: 'El Bibliobús sigue su ruta y en cada pueblo hay palabras nuevas que recoger. Sopas sin fin, con todas las reglas mezcladas.',
    scene: () => hills('var(--t1)', 'color-mix(in srgb, var(--t1) 70%, #7a4e00)') + `<g transform="translate(200 108) scale(1.6)">${BUS}</g>` + range(8, i => `<g transform="translate(${30 + i * 48} ${30 + (i % 3) * 16}) scale(.6)">${LETTER('ABCDEÑFG'[i], ['#FF8787', '#4DABF7', '#69DB7C', '#B197FC'][i % 4])}</g>`),
    decos: [BOOK('#7048E8'), LETTER('S', '#FF8787'), LETTER('O', '#4DABF7'), LETTER('P', '#69DB7C')], landmark: ['', ''] },
];
const sceneSVG = (w, extra = '') => `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice">${WORLD_DATA[w].scene()}${extra}</svg>`;
// Tilde: lechucita bibliotecaria con gafas redondas (misma estructura que usan las animaciones del armazón: <g class="gust"><g>…</g></g>)
const MASCOT = away => `<g class="gust${away ? ' away' : ''}"><g>` +
  `<path d="M-15 -14 L-12 -26 L-5 -18z M15 -14 L12 -26 L5 -18z" fill="#8B5A2B"/><ellipse rx="17" ry="21" fill="#A9744F" stroke="#fff" stroke-width="2.5"/><ellipse cy="7" rx="10" ry="11" fill="#F3D9B1"/>` +
  `<circle cx="-7" cy="-7" r="7" fill="#fff"/><circle cx="7" cy="-7" r="7" fill="#fff"/><circle cx="-6" cy="-7" r="3" fill="#1B1F3B"/><circle cx="6" cy="-7" r="3" fill="#1B1F3B"/>` +
  `<circle cx="-7" cy="-7" r="8.5" fill="none" stroke="#1B1F3B" stroke-width="1.6"/><circle cx="7" cy="-7" r="8.5" fill="none" stroke="#1B1F3B" stroke-width="1.6"/><path d="M-1.5 -8 h3" stroke="#1B1F3B" stroke-width="1.6"/>` +
  `<path d="M-3 0 l3 4 l3 -4z" fill="#FFA94D"/><path d="M-17 2 q-6 8 -2 16 M17 2 q6 8 2 16" stroke="#8B5A2B" stroke-width="4" fill="none" stroke-linecap="round"/>` +
  `<g transform="translate(0 14) scale(.5)">${BOOK('#E03131')}</g></g></g>`;
if (typeof module !== 'undefined') module.exports = { WORLD_DATA, sceneSVG, MASCOT };
