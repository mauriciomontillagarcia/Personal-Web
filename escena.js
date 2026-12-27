/* Escena en píxeles de la portada: el skyline de Jerez de la Frontera, con un corredor y su perro,
   y un cielo que cambia con la hora de quien visita la web. Para verlo a cualquier hora:
   index.html?cielo=amanecer, dia, atardecer o noche.
   Todo se dibuja aquí (sin imágenes). Cada letra es un color de COLORES. */
'use strict';
(() => {
  const lienzo = document.getElementById('escena');
  if (!lienzo) return;
  const boton = document.getElementById('escenaPausa');
  const portada = lienzo.closest('.home');
  const fondo = document.getElementById('cielo'), f = fondo.getContext('2d');
  const ciudad = document.createElement('canvas'); // los edificios se dibujan una sola vez
  let c = lienzo.getContext('2d');
  const delante = c;
  const PIXEL = 3, ALTO = 68, SUELO = 62;
  const COLORES = {
    k: '#1f2b34', w: '#ffffff', t: '#24867d', v: '#3f8f5f', o: '#ee6a41', s: '#dba583', b: '#9a6a3c',
    y: '#efdcb4', d: '#d5b57f', n: '#8d6b43', a: '#2f78b7', l: '#a9d0e6', e: '#c9805a', // piedra, sombra, huecos, azulejo y cúpula
    p: '#14181b', g: '#59656d', // perro
    h: '#8d6b43', u: '#24867d', c: '#a9d0e6', // ventanas que se encienden de noche (h y u) y azulejo claro
  };

  // Momentos del día: colores del cielo de arriba abajo, suelo y tinte de los edificios.
  const CIELOS = {
    amanecer: { cielo: ['#f7f7f5', '#f9ece6', '#f8d3c8', '#f9dcae'], suelo: '#f7f7f5', tinte: ['#ef9f95', 0.12], sol: '#f8b56a' },
    dia: { cielo: ['#f7f7f5', '#eaf3f6', '#cfe6f1', '#b4d9eb'], suelo: '#f7f7f5', tinte: ['#ffffff', 0], sol: '#f6c451' },
    atardecer: { cielo: ['#f7f7f5', '#fbe9d8', '#f8c79c', '#f09a6c'], suelo: '#f7f7f5', tinte: ['#d9603a', 0.16], sol: '#f4743f' },
    noche: { cielo: ['#121c33', '#18254a', '#25386a', '#3f568c'], suelo: '#121c33', tinte: ['#1c2a50', 0.5], luz: '#ffd27a' },
  };
  // Salida y puesta de sol en Jerez, por meses (hora local).
  const SOL = [[8.6, 18.4], [8.2, 19], [7.5, 19.6], [7.8, 20.9], [7.2, 21.4], [7, 21.8], [7.2, 21.7], [7.6, 21.2], [8, 20.4], [8.4, 19.6], [8, 18.3], [8.5, 18.2]];
  function momento() {
    const pedido = new URLSearchParams(location.search).get('cielo');
    if (Object.hasOwn(CIELOS, pedido)) return pedido;
    const d = new Date(), h = d.getHours() + d.getMinutes() / 60, [sale, pone] = SOL[d.getMonth()];
    if (h >= sale - 0.5 && h < sale + 1) return 'amanecer';
    if (h >= sale + 1 && h < pone - 1) return 'dia';
    return h >= pone - 1 && h < pone + 0.5 ? 'atardecer' : 'noche';
  }
  const rgb = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
  const mezcla = (a, b, n) => { const B = rgb(b); return '#' + rgb(a).map((v, i) => Math.round(v + (B[i] - v) * n).toString(16).padStart(2, '0')).join(''); };

  const CORREDOR = [[
    '....kkkk....', '...kkkkkk...', '...kkssss...', '...ksskss...', '....ssss....', '.....ss.....',
    '...tttttt...', '.sttttttts..', 's..tttt..ss.', 's..tttt.....', '...tttt.....', '...kkkkk....',
    '..kkk.kkk...', '.sss...sss..', 'ss.......s..', 's........ss.', 'oo........oo',
  ], [
    '....kkkk....', '...kkkkkk...', '...kkssss...', '...ksskss...', '....ssss....', '.....ss.....',
    '...ttttt....', '..sttttts...', '..sttttss...', '..ssttts....', '...tttt.....', '...kkkk.....',
    '...kkkk.....', '....sss.....', '...ss.s.....', '..oo..ss....', '......oo....',
  ]];
  const PERRO = [[
    'p...........ggp...', 'pp.........pggpp..', '.pp........pgpwpp.', '..p........pppppp.', '..pppppppppoop....',
    '..pppppppppppp....', '..ppppppppppp.....', '..ppp....pppp.....', '.pp.p....p..pp....', '.p...p..p....p....', 'p.....p.p.....p...',
  ], [
    '............ggp...', '.pp........pggpp..', 'pp.........pgpwpp.', '..p........pppppp.', '..pppppppppoop....',
    '..pppppppppppp....', '..ppppppppppp.....', '...ppp...ppp......', '...pp.....pp......', '...p.p...p.p......', '...p..p.p..p......',
  ]];

  let ancho = 0, alto = 0, hora = 'dia', paleta = COLORES, estrellas = [], texto = [40, 140], t = 0, reloj = null, visible = true;
  let parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // r: rectángulo. Las alturas (h) de los edificios se cuentan desde el suelo.
  const r = (col, x, y, an, al) => { c.fillStyle = paleta[col]; c.fillRect(Math.round(x), Math.round(y), an, al); };
  const alza = (col, x, h, an, al) => r(col, x, SUELO - h, an, al === undefined ? h : al);
  const dibujo = (filas, x, y) => filas.forEach((f, j) => [...f].forEach((q, i) => { if (q !== '.') r(q, x + i, y + j, 1, 1); }));
  // Dos piezas iguales a los lados de un eje (el eje mide 1 píxel).
  const par = (col, cx, sep, h, an, al) => { alza(col, cx + sep, h, an, al); alza(col, cx - sep - an + 1, h, an, al); };
  const almenas = (col, x, h, an) => { for (let i = 0; i < an; i += 4) alza(col, x + i, h + 3, 2, 3); };
  const arco = (col, x, h, an, al) => { alza(col, x, h, an, al); alza(col, x + 1, h + 1, an - 2, 1); };

  function catedral(cx) {
    // cúpula sobre tambor, con linterna y cruz
    alza('d', cx - 9, 44, 19, 10); for (let i = -7; i <= 7; i += 3) alza('n', cx + i, 43, 1, 4);
    for (let i = -9; i <= 9; i++) { const h = Math.round(Math.sqrt(92 - i * i)); alza(i % 4 === 0 ? 'd' : 'e', cx + i, 44 + h, 1, h); }
    alza('y', cx - 1, 57, 3, 4); alza('e', cx, 59, 1, 2); alza('k', cx, 61, 1, 2);
    // naves laterales y contrafuertes en arco
    par('y', cx, 13, 20, 23); par('d', cx, 13, 20, 23, 1);
    for (let i = 0; i < 13; i++) { const h = 35 - Math.round((i * i) / 20); par('d', cx, 14 + i, h, 1, 3); }
    par('y', cx, 25, 29, 4); par('d', cx, 25, 31, 4, 1); par('y', cx, 26, 34, 2, 3);
    par('y', cx, 33, 24, 3); par('y', cx, 34, 27, 1, 3);
    par('n', cx, 18, 10, 6, 10); par('n', cx, 19, 11, 4, 1); par('h', cx, 20, 17, 2, 3);
    // fachada central
    alza('y', cx - 12, 36, 25); for (let i = 0; i < 5; i++) alza('y', cx - 10 + i * 2, 37 + i, 21 - i * 4, 1);
    alza('d', cx - 12, 36, 25, 1); alza('d', cx - 12, 21, 25, 1);
    par('y', cx, 11, 43, 4); par('d', cx, 11, 43, 1); par('d', cx, 10, 44, 6, 1); par('y', cx, 12, 48, 2, 4);
    alza('n', cx - 2, 33, 5, 7); alza('n', cx - 3, 32, 7, 5); alza('l', cx - 1, 31, 3, 3);
    alza('d', cx - 6, 18, 13); arco('n', cx - 4, 14, 9, 14); alza('b', cx - 3, 11, 7); alza('n', cx, 11, 1);
  }
  function campanario(x) {
    const cx = x + 6;
    alza('y', x, 40, 13); alza('d', x + 11, 40, 2); alza('d', x - 1, 41, 15, 1); alza('d', x, 26, 13, 1); alza('d', x, 14, 13, 1);
    arco('l', x + 2, 37, 3, 7); arco('l', x + 8, 37, 3, 7); alza('h', cx - 1, 22, 3, 4);
    alza('y', x + 2, 48, 9, 7); alza('d', x + 1, 49, 11, 1); arco('l', cx - 1, 46, 3, 4);
    [4, 4, 3, 2, 1].forEach((m, i) => alza('a', cx - m, 50 + i, m * 2 + 1, 1));
    alza('y', cx, 56, 1, 2); alza('k', cx, 59, 1, 3);
  }
  function alcazar(x) {
    alza('y', x + 14, 20, 46); almenas('y', x + 16, 20, 44); alza('d', x + 14, 20, 46, 1);
    for (let i = 0; i < 9; i++) alza('d', x + 20 + (i * 17) % 38, 16 - (i * 5) % 11, 2, 1);
    arco('n', x + 40, 9, 6, 9); alza('d', x + 38, 11, 1, 11); alza('d', x + 47, 11, 1, 11);
    // torre octogonal: tres caras con distinta luz
    alza('d', x, 37, 5); alza('y', x + 5, 37, 9); alza('d', x + 14, 37, 4);
    almenas('d', x, 37, 4); almenas('y', x + 4, 37, 12); alza('d', x + 16, 40, 2, 3);
    alza('n', x, 32, 18, 1); arco('h', x + 8, 25, 3, 5);
  }
  function gallo(cx) {
    // rotonda del Gallo Azul: dos plantas curvas, ático y remate de azulejo
    alza('y', cx - 15, 33, 31); par('d', cx, 13, 33, 3); par('d', cx, 7, 11, 1); par('n', cx, 12, 9, 3, 9);
    alza('e', cx - 16, 34, 33, 2); alza('d', cx - 16, 23, 33, 1); alza('d', cx - 16, 12, 33, 2);
    arco('n', cx - 3, 9, 7, 9); par('n', cx, 6, 9, 4, 9);
    [30, 20].forEach((h) => [-13, -7, -1, 5, 11].forEach((i) => { arco((i + h) % 4 ? 'h' : 'n', cx + i, h, 3, 5); alza('k', cx + i - 1, h - 5, 5, 1); }));
    alza('y', cx - 10, 43, 21, 9); par('d', cx, 9, 43, 2, 9); alza('e', cx - 11, 44, 23, 1);
    [-7, -1, 5].forEach((i) => arco('h', cx + i, 40, 3, 5));
    for (let i = 0; i < 4; i++) alza('e', cx - 8 + i * 2, 45 + i, 17 - i * 4, 1);
    alza('a', cx - 2, 52, 5, 6); alza('w', cx - 1, 51, 3, 3); alza('a', cx, 54, 1, 2);
  }
  function sanMiguel(cx) {
    alza('y', cx - 18, 21, 37); alza('d', cx - 18, 21, 37, 1); par('y', cx, 16, 27, 3); par('d', cx, 16, 28, 3, 1);
    par('h', cx, 11, 15, 3, 6);
    alza('y', cx - 8, 30, 17); par('d', cx, 7, 30, 2); alza('d', cx - 9, 31, 19, 1); alza('d', cx - 9, 19, 19, 1);
    alza('h', cx - 2, 27, 5, 5); arco('n', cx - 3, 11, 7, 11);
    alza('y', cx - 7, 39, 15, 8); par('d', cx, 6, 39, 2, 8); alza('d', cx - 8, 40, 17, 1); arco('l', cx - 4, 37, 3, 6); arco('l', cx + 2, 37, 3, 6);
    alza('y', cx - 5, 46, 11, 6); alza('d', cx - 6, 47, 13, 1); arco('l', cx - 1, 44, 3, 4);
    for (let i = 0; i < 11; i++) { const m = Math.round((10 - i) * 0.45); alza(i % 3 === 1 ? 'c' : 'a', cx - m, 48 + i, m * 2 + 1, 1); }
    alza('k', cx, 61, 1, 3);
  }
  function casa(x, an, h) {
    alza('w', x, h, an); alza('d', x, h, an, 1); alza('d', x, 3, an); alza('d', x + an - 1, h, 1);
    for (let i = x + 3; i < x + an - 4; i += 7) for (let j = h - 4; j > 13; j -= 9) { alza((i - x + j) % 3 ? 'u' : 't', i, j, 3, 5); alza('k', i - 1, j - 5, 5, 1); }
    const p = x + (an >> 1) - 2; arco('b', p, 8, 5, 8);
  }
  function bodega(x) {
    for (let n = 0; n < 2; n++) {
      const a = x + n * 21; alza('w', a, 15, 21); for (let i = 0; i < 6; i++) alza('w', a + i * 2, 16 + i, 21 - i * 4, 1);
      for (let i = 0; i < 11; i++) { alza('e', a + i, 16 + (i >> 1), 1, 1); alza('e', a + 20 - i, 16 + (i >> 1), 1, 1); }
      arco('t', a + 7, 10, 7, 10); alza('n', a + 9, 16, 3, 2); alza('d', a, 3, 7); alza('d', a + 14, 3, 7);
    }
    // botas de vino apiladas
    [[44, 0], [51, 0], [47, 7]].forEach(([i, h]) => { alza('k', x + i + 1, h + 7, 5, 7); alza('k', x + i, h + 6, 7, 5); alza('b', x + i + 1, h + 5, 5, 3); alza('b', x + i + 2, h + 6, 3, 5); alza('k', x + i + 3, h + 4, 1, 1); });
  }
  function palmera(x, h) {
    for (let i = 0; i < h; i++) r(i % 3 ? 'b' : 'n', x + (i > h * 0.6 ? 1 : 0), SUELO - 1 - i, 2, 1);
    [[1, 0], [3, -1], [5, -1], [7, 0], [8, 2], [9, 4], [2, 2], [4, 4], [5, 6]].forEach(([dx, dy]) => { r('v', x + 1 + dx, SUELO - h + dy, 2, 2); r('v', x + 1 - dx, SUELO - h + dy, 2, 2); });
    r('v', x, SUELO - h - 2, 3, 3);
  }
  function naranjo(x) {
    alza('b', x + 4, 6, 2); alza('v', x + 1, 15, 8, 10); alza('v', x, 13, 10, 6);
    [[2, 12], [6, 13], [4, 9], [7, 9], [1, 9]].forEach(([i, h]) => alza('o', x + i, h, 1, 1));
  }

  const MONUMENTOS = 366, RELLENO = 102;
  function relleno(x) { casa(x, 24, 24); naranjo(x + 27); casa(x + 40, 19, 30); casa(x + 59, 26, 20); palmera(x + 92, 27); }

  const origen = () => Math.max(0, Math.round((ancho - MONUMENTOS) / 2));
  function construye() {
    // Los monumentos salen una vez, centrados; en pantallas anchas se completa con casas.
    // En el móvil se ve el principio: la catedral y su campanario.
    const { tinte, luz } = CIELOS[hora], x = origen();
    ciudad.width = ancho; ciudad.height = ALTO; c = ciudad.getContext('2d');
    paleta = {};
    for (const q in COLORES) paleta[q] = luz && 'hul'.includes(q) ? luz : mezcla(COLORES[q], tinte[0], tinte[1]);
    for (let i = x - RELLENO; i > -RELLENO; i -= RELLENO) relleno(i);
    for (let i = x + MONUMENTOS; i < ancho; i += RELLENO) relleno(i);
    naranjo(x + 2); catedral(x + 50); campanario(x + 90); naranjo(x + 106);
    palmera(x + 122, 31); alcazar(x + 132); palmera(x + 184, 25);
    naranjo(x + 197); gallo(x + 225); casa(x + 243, 24, 25);
    sanMiguel(x + 288); bodega(x + 308);
    r('k', 0, SUELO, ancho, 1);
    for (let i = 3; i < ancho; i += 14) r('d', i, SUELO + 3, 6, 1);
    paleta = COLORES; c = delante;
  }

  const punto = (col, x, y, an, al) => { f.fillStyle = col; f.fillRect(Math.round(x), Math.round(y), an, al); };
  function disco(col, cx, cy, radio, hueco) {
    for (let y = -radio; y <= radio; y++) for (let x = -radio; x <= radio; x++) {
      if (x * x + y * y > radio * radio + radio * 0.6) continue;
      if (hueco && (x - hueco) ** 2 + (y + hueco / 2) ** 2 < radio * radio) continue;
      punto(col, cx + x, cy + y, 1, 1);
    }
  }
  function nube(x, y, n) {
    [[0, 4, 26], [3, 2, 19], [7, 0, 9], [2, 6, 21]].slice(0, n).forEach(([dx, dy, an]) => punto('rgba(255,255,255,0.8)', x + dx, y + dy, an, 2));
  }
  function pintaCielo() {
    const { cielo, suelo, sol } = CIELOS[hora], horizonte = Math.round((lienzo.getBoundingClientRect().top - portada.getBoundingClientRect().top) / PIXEL) + SUELO;
    for (let y = 0; y < horizonte; y += 4) {
      const n = (y / horizonte) * (cielo.length - 1), i = Math.min(Math.floor(n), cielo.length - 2);
      punto(mezcla(cielo[i], cielo[i + 1], n - i), 0, y, ancho, 4);
    }
    const movil = ancho < 230, ax = ancho * (movil ? 0.87 : 0.85), ay = movil ? 34 : horizonte * 0.36;
    if (hora === 'dia') { disco('rgba(246,196,81,0.22)', ax, ay, movil ? 10 : 14); disco(sol, ax, ay, movil ? 7 : 10); }
    if (hora === 'noche') {
      estrellas.forEach(([x, y, k]) => { if ((t + k * 7) % 90 > 8) punto(k % 4 ? '#8fa2cf' : '#f3efd8', x, y, 1, 1); });
      disco('#f3efd8', ax, ay, movil ? 6 : 9, movil ? 4 : 6);
    }
    if (hora === 'amanecer' || hora === 'atardecer') {
      const x = origen() + (movil ? 78 : 163), y = horizonte - (movil ? 44 : 29), g = hora === 'atardecer' ? 15 : 12;
      disco('rgba(255,236,200,0.4)', x, y, g + 5); disco(sol, x, y, g);
    }
    if (hora !== 'noche') {
      // Las nubes pasan por encima del saludo o por debajo de los enlaces, nunca detrás del texto.
      const [arriba, abajo] = texto, bajo = horizonte - abajo;
      [[0.08, 23 + (arriba - 31) * 0.3, 4], [0.45, abajo + bajo * 0.12, 3], [0.68, 23 + (arriba - 31) * 0.8, 4], [0.9, abajo + bajo * 0.3, 4]].forEach(([nx, y, n], i) => {
        if (movil && i > 1) return;
        nube((nx * (ancho + 40) + t * (0.03 + i * 0.008)) % (ancho + 40) - 30, y, n);
      });
    }
    punto(suelo, 0, horizonte, ancho, alto - horizonte);
  }
  function siembra() {
    // Estrellas siempre en el mismo sitio y nunca detrás de un texto.
    const base = portada.getBoundingClientRect(), zonas = [...portada.querySelectorAll('.home__hello, .home__lead, .home__apps, .home__links')].map((e) => {
      const q = document.createRange(); q.selectNodeContents(e); const z = q.getBoundingClientRect();
      return [z.left - base.left - 12, z.top - base.top - 12, z.right - base.left + 12, z.bottom - base.top + 12].map((v) => v / PIXEL);
    });
    texto = [zonas[0][1], zonas[zonas.length - 1][3]];
    let k = 7; const azar = () => (k = (k * 16807) % 2147483647) / 2147483647;
    estrellas = [];
    for (let i = 0; i < (ancho * alto) / 900; i++) {
      const x = Math.floor(azar() * ancho), y = Math.floor(azar() * (alto - 55));
      if (!zonas.some(([a, b, d, e]) => x > a && x < d && y > b && y < e)) estrellas.push([x, y, i]);
    }
  }

  function pinta() {
    if (t % 3 === 0 || parado) pintaCielo();
    c.clearRect(0, 0, ancho, ALTO);
    c.drawImage(ciudad, 0, 0);
    const p = (t + Math.min(100, ancho * 0.55)) % (ancho + 60) - 36;
    dibujo(PERRO[(t >> 1) % 2], p, SUELO - 11);
    dibujo(CORREDOR[(t >> 1) % 2], p + 22, SUELO - 17);
  }

  function ajusta() {
    hora = momento(); document.body.dataset.cielo = hora;
    ancho = Math.ceil(lienzo.parentElement.clientWidth / PIXEL);
    lienzo.width = ancho; lienzo.height = ALTO;
    lienzo.style.width = ancho * PIXEL + 'px'; lienzo.style.height = ALTO * PIXEL + 'px';
    alto = Math.ceil(portada.clientHeight / PIXEL);
    fondo.width = ancho; fondo.height = alto;
    fondo.style.width = ancho * PIXEL + 'px'; fondo.style.height = alto * PIXEL + 'px';
    construye(); siembra(); pintaCielo(); pinta();
  }
  function marcha() {
    clearInterval(reloj); reloj = null;
    if (!parado && visible && !document.hidden) reloj = setInterval(() => { t++; pinta(); }, 90);
    boton.dataset.i18n = parado ? 'home.play' : 'home.pause';
    if (typeof window.t === 'function') boton.textContent = window.t(boton.dataset.i18n);
  }
  boton.addEventListener('click', () => { parado = !parado; marcha(); });
  document.addEventListener('visibilitychange', marcha);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; marcha(); }).observe(lienzo);
  // Al cambiar el ancho, el idioma o la fuente se recoloca todo; y cada minuto se mira la hora.
  new ResizeObserver(ajusta).observe(portada);
  new MutationObserver(ajusta).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  setInterval(() => { if (momento() !== hora) ajusta(); }, 60000);
  ajusta(); marcha();
})();
