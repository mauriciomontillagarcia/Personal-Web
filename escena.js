/* Escena en píxeles de la portada. Se elige con data-escena en el <canvas>: ver ESCENAS.
   Todo se dibuja aquí (sin imágenes). Cada letra de los dibujos es un color de COLORES. */
'use strict';
(() => {
  const lienzo = document.getElementById('escena');
  if (!lienzo) return;
  const boton = document.getElementById('escenaPausa');
  const c = lienzo.getContext('2d');
  const PIXEL = 3, ALTO = 60, SUELO = 54;
  const COLORES = { k: '#1f2b34', t: '#24867d', m: '#8fc7bd', f: '#dcebe7', s: '#dba583', b: '#b0763f', w: '#ffffff',
    a: '#12405f', z: '#3a8ee6', o: '#ee6a41', r: '#b5482f', y: '#eddcb9', q: '#f0b64a' };

  const CORREDOR = [[
    '....kkkk....', '...kkkkkk...', '...kkssss...', '...ksskss...', '....ssss....', '.....ss.....',
    '...tttttt...', '.sttttttts..', 's..tttt..ss.', 's..tttt.....', '...tttt.....', '...kkkkk....',
    '..kkk.kkk...', '.sss...sss..', 'ss.......s..', 's........ss.', 'kk........kk',
  ], [
    '....kkkk....', '...kkkkkk...', '...kkssss...', '...ksskss...', '....ssss....', '.....ss.....',
    '...ttttt....', '..sttttts...', '..sttttss...', '..ssttts....', '...tttt.....', '...kkkk.....',
    '...kkkk.....', '....sss.....', '...ss.s.....', '..kk..ss....', '......kk....',
  ]];
  const PERRO = [[
    'b...........kkk...', 'bb.........bbbbb..', '.bb........bbkbbk.', '..b........kbbbbb.', '..bbbbbbbbbttb....',
    '..bbbbbbbbbbbb....', '..bbbbbbbbbbb.....', '..bbb....bbbb.....', '.bb.b....b..bb....', '.b...b..b....b....', 'b.....b.b.....b...',
  ], [
    '............kkk...', '.bb........bbbbb..', 'bb.........bbkbbk.', '..b........kbbbbb.', '..bbbbbbbbbttb....',
    '..bbbbbbbbbbbb....', '..bbbbbbbbbbb.....', '...bbb...bbb......', '...bb.....bb......', '...b.b...b.b......', '...b..b.b..b......',
  ]];

  const r = (col, x, y, an, al) => { c.fillStyle = COLORES[col]; c.fillRect(Math.round(x), Math.round(y), an, al); };
  const dibujo = (filas, x, y) => filas.forEach((f, j) => [...f].forEach((l, i) => { if (l !== '.') r(l, x + i, y + j, 1, 1); }));

  function casa(x, an, al, tejado) {
    r('w', x, SUELO - al, an, al);
    r('m', x, SUELO - al, 1, al); r('m', x + an - 1, SUELO - al, 1, al);
    if (tejado) for (let i = 0; i < 4; i++) r('t', x - 1 + i, SUELO - al - i, an + 2 - i * 2, 1);
    else r('m', x, SUELO - al, an, 1);
    for (let i = x + 4; i < x + an - 5; i += 7) for (let j = SUELO - al + 5; j < SUELO - 11; j += 9) {
      r('t', i, j, 3, 5); r('k', i - 1, j + 5, 5, 1);
    }
    const p = x + Math.floor(an / 2) - 2;
    r('k', p, SUELO - 8, 5, 8); r('m', p + 3, SUELO - 4, 1, 1);
  }
  function palmera(x, al) {
    for (let i = 0; i < al; i++) r(i % 3 ? 'b' : 'k', x + (i > al * 0.6 ? 1 : 0), SUELO - 1 - i, 2, 1);
    const y = SUELO - al;
    [[1, 0], [3, -1], [5, -1], [7, 0], [8, 2], [9, 4]].forEach(([dx, dy]) => { r('t', x + 1 + dx, y + dy, 2, 2); r('t', x + 1 - dx, y + dy, 2, 2); });
    [[2, 2], [4, 4], [5, 6]].forEach(([dx, dy]) => { r('t', x + 1 + dx, y + dy, 2, 2); r('t', x + 1 - dx, y + dy, 2, 2); });
    r('t', x, y - 2, 3, 3);
  }
  function catedral(x) {
    r('f', x, SUELO - 24, 44, 24);
    for (let i = 0; i < 44; i += 6) r('m', x + i, SUELO - 27, 2, 3);
    r('m', x, SUELO - 24, 44, 1);
    for (let i = -8; i <= 8; i++) { const h = Math.round(Math.sqrt(64 - i * i)); r('m', x + 26 + i, SUELO - 27 - h, 1, h + 3); }
    r('t', x + 25, SUELO - 40, 3, 5); r('k', x + 26, SUELO - 43, 1, 3);
    r('t', x + 19, SUELO - 12, 7, 12); r('t', x + 20, SUELO - 14, 5, 2);
    r('m', x + 6, SUELO - 17, 4, 7); r('m', x + 34, SUELO - 17, 4, 7);
    r('f', x - 13, SUELO - 38, 10, 38); r('m', x - 13, SUELO - 38, 1, 38); r('m', x - 4, SUELO - 38, 1, 38);
    r('t', x - 10, SUELO - 34, 4, 6); r('m', x - 14, SUELO - 39, 12, 1); r('m', x - 14, SUELO - 24, 12, 1);
    for (let i = 0; i < 5; i++) r('t', x - 13 + i, SUELO - 40 - i, 10 - i * 2, 1);
    r('k', x - 8, SUELO - 48, 1, 4);
  }
  function torre(x) {
    r('f', x, SUELO - 30, 18, 30); r('f', x + 18, SUELO - 17, 26, 17);
    for (let i = 0; i < 18; i += 4) r('f', x + i, SUELO - 33, 2, 3);
    for (let i = 20; i < 44; i += 4) r('f', x + i, SUELO - 20, 2, 3);
    r('m', x + 17, SUELO - 30, 1, 30); r('m', x + 8, SUELO - 24, 2, 6);
    r('m', x + 28, SUELO - 9, 6, 9); r('m', x + 29, SUELO - 11, 4, 2);
  }
  function cafe(x, t) {
    r('k', x, SUELO - 14, 26, 2); r('k', x + 12, SUELO - 12, 2, 11); r('k', x + 7, SUELO - 1, 12, 1);
    r('m', x + 4, SUELO - 15, 16, 1);
    r('k', x + 6, SUELO - 24, 12, 9); r('w', x + 7, SUELO - 23, 10, 7); r('b', x + 7, SUELO - 23, 10, 2);
    r('k', x + 18, SUELO - 22, 3, 1); r('k', x + 20, SUELO - 21, 1, 3); r('k', x + 18, SUELO - 18, 3, 1);
    for (let i = 0; i < 6; i++) { const o = Math.floor((t / 3 + i) / 2) % 2; r('m', x + 9 + o, SUELO - 27 - i, 1, 1); r('m', x + 14 - o, SUELO - 28 - i, 1, 1); }
  }

  // Personajes de las apps: cada uno mide unos 22 x 22 y camina con dos patas.
  function mascota(tipo, x, i) {
    const paso = ((t >> 2) + i) % 2, y = SUELO - 27 + paso;
    r('k', x + 5, y + 21, 2, paso ? 5 : 4); r('k', x + 14, y + 21, 2, paso ? 3 : 6);
    r('k', x + 5, y + (paso ? 25 : 24), 4, 1); r('k', x + 14, y + (paso ? 23 : 26), 4, 1);
    if (tipo === 'candado') {
      r('k', x + 6, y - 1, 10, 2); r('k', x + 5, y, 2, 8); r('k', x + 15, y, 2, 8);
      r('t', x + 1, y + 7, 20, 14); r('t', x + 2, y + 6, 18, 16); r('m', x + 2, y + 7, 18, 1);
    } else if (tipo === 'libro') {
      r('r', x - 1, y + 5, 24, 16); r('w', x + 1, y + 3, 9, 16); r('w', x + 12, y + 3, 9, 16);
      r('m', x + 10, y + 5, 2, 15); r('q', x + 16, y + 3, 3, 4);
      r('m', x + 2, y + 6, 6, 1); r('m', x + 2, y + 16, 6, 1); r('m', x + 14, y + 16, 6, 1);
    } else if (tipo === 'casa') {
      r('m', x + 2, y + 9, 18, 13); r('w', x + 3, y + 9, 16, 12); r('a', x + 15, y, 3, 6);
      for (let n = 0; n < 10; n++) r('a', x + 10 - n, y + n, 2 + n * 2, 1);
      r('a', x - 1, y + 9, 24, 2);
    } else {
      r('z', x + 1, y + 5, 10, 16); r('o', x + 11, y + 5, 10, 16);
      r('z', x + 11, y + 15, 3, 4); r('z', x + 4, y + 2, 4, 3); r('o', x + 14, y + 2, 4, 3); r('o', x + 21, y + 11, 3, 4);
    }
    const guino = (t + i * 17) % 50 < 3, ojo = tipo === 'candado' || tipo === 'ciudad' ? 'w' : 'k';
    r(ojo, x + 6, y + 11 + (guino ? 1 : 0), 2, guino ? 1 : 3); r(ojo, x + 14, y + 11 + (guino ? 1 : 0), 2, guino ? 1 : 3);
    r(ojo, x + 9, y + 15, 1, 1); r(ojo, x + 10, y + 16, 2, 1); r(ojo, x + 12, y + 15, 1, 1);
  }
  function mascotas() {
    r('k', 0, SUELO, ancho, 1);
    for (let x = 3; x < ancho; x += 14) r('m', x, SUELO + 3, 6, 1);
    // Desfilan en grupos: el perro delante y las cuatro apps detrás.
    const grupo = 168, avance = (t >> 1) % grupo;
    for (let x = avance - grupo; x < ancho; x += grupo) {
      ['ciudad', 'casa', 'libro', 'candado'].forEach((m, i) => mascota(m, x + i * 34, i));
      dibujo(PERRO[(t >> 2) % 2], x + 136, SUELO - 11);
    }
  }

  function playa() {
    const mar = 24, arena = 40, sol = Math.round(ancho * 0.72);
    for (let i = -11; i <= 11; i++) { const h = Math.round(Math.sqrt(121 - i * i)); r('q', sol + i, mar - h, 1, h); }
    r('m', 0, mar, ancho, arena - mar); r('t', 0, mar, ancho, 1);
    for (let f = 0; f < 4; f++) for (let x = -20 + ((t >> 2) * (f % 2 ? 1 : -1) + f * 9) % 20; x < ancho; x += 20) r(f % 2 ? 'w' : 't', x, mar + 3 + f * 3, 7, 1);
    for (let i = 0; i < 6; i++) r('q', sol - 5 + (i % 3), mar + 2 + i * 2, 10 - i, 1);
    const b = (t >> 3) % (ancho + 40) - 20;
    r('k', b, mar + 2, 15, 2); r('k', b + 2, mar + 4, 11, 1); r('k', b + 7, mar - 11, 1, 13);
    for (let i = 0; i < 10; i++) r('o', b + 8, mar - 10 + i, 1 + Math.floor(i * 0.7), 1);
    r('y', 0, arena, ancho, ALTO - arena);
    for (let x = 0; x < ancho; x++) if (Math.sin(x * 0.35 + t * 0.06) > 0.1) r('w', x, arena, 1, 1);
    for (let x = 5; x < ancho; x += 23) r('b', x, arena + 7 + (x * 7) % 11, 1, 1);
    for (let x = 10; x < ancho; x += 190) {
      r('k', x + 14, arena - 17, 1, 24);
      for (let i = 0; i < 7; i++) for (let k = -4 - i * 2; k <= 4 + i * 2; k++) r(Math.floor((k + 40) / 5) % 2 ? 'o' : 'q', x + 14 + k, arena - 19 + i, 1, 1);
      r('t', x + 21, arena + 5, 18, 3); r('w', x + 24, arena + 5, 2, 3); r('w', x + 34, arena + 5, 2, 3);
    }
    const pista = ancho + 60, x = (t + Math.min(75, ancho * 0.5)) % pista - 36;
    dibujo(PERRO[(t >> 1) % 2], x, ALTO - 14); dibujo(CORREDOR[(t >> 1) % 2], x + 22, ALTO - 20);
  }

  function escritorio() {
    const x = Math.round(ancho / 2) - 55, mesa = 36;
    r('k', 0, SUELO, ancho, 1);
    // ventana con la torre al fondo
    r('m', x + 74, 0, 34, 21); r('f', x + 76, 2, 30, 17); r('q', x + 98, 4, 4, 4);
    r('t', x + 80, 8, 6, 11); r('t', x + 79, 8, 8, 1); r('t', x + 81, 6, 4, 2); r('k', x + 82, 3, 1, 3); r('f', x + 82, 11, 2, 3);
    r('m', x + 86, 14, 20, 5); r('t', x + 93, 12, 7, 2); r('m', x + 90, 1, 1, 19);
    // mesa
    r('b', x, mesa, 110, 3); r('k', x + 5, mesa + 3, 2, 15); r('k', x + 103, mesa + 3, 2, 15);
    // portátil: escribe líneas de código y después sale una gráfica
    r('k', x + 32, mesa - 25, 38, 23); r('w', x + 34, mesa - 23, 34, 19); r('k', x + 28, mesa - 2, 46, 2);
    const v = t % 160;
    if (v < 90) [14, 22, 10, 26, 17].forEach((l, i) => { const n = Math.max(0, Math.min(l, v - i * 17)); r(i % 2 ? 't' : 'k', x + 36 + (i % 3) * 2, mesa - 21 + i * 3, n, 1); });
    else [6, 9, 7, 12, 15].forEach((h, i) => { const n = Math.min(h, Math.max(0, (v - 90) - i * 4)); r(i === 4 ? 'o' : 't', x + 37 + i * 6, mesa - 5 - n, 4, n); });
    // café con humo
    r('k', x + 13, mesa - 9, 11, 9); r('w', x + 14, mesa - 8, 9, 7); r('b', x + 14, mesa - 8, 9, 2); r('k', x + 10, mesa - 7, 3, 1); r('k', x + 10, mesa - 6, 1, 3); r('k', x + 10, mesa - 3, 3, 1);
    for (let i = 0; i < 5; i++) { const o = Math.floor((t / 4 + i) / 2) % 2; r('m', x + 16 + o, mesa - 12 - i, 1, 1); r('m', x + 20 - o, mesa - 13 - i, 1, 1); }
    // móvil y planta
    r('k', x + 80, mesa - 11, 7, 11); r('t', x + 81, mesa - 10, 5, 8);
    r('o', x + 94, mesa - 6, 9, 6); [[0, 0], [-3, -3], [3, -3], [-5, -6], [5, -6], [0, -7]].forEach(([a, b]) => r('t', x + 97 + a, mesa - 9 + b, 3, 4));
    // perro tumbado bajo la mesa
    const rabo = (t >> 2) % 2;
    r('b', x + 40, SUELO - 6, 20, 6); r('b', x + 57, SUELO - 10, 9, 7); r('k', x + 57, SUELO - 10, 3, 4); r('k', x + 65, SUELO - 7, 2, 2);
    r('k', x + 62, SUELO - 8, 1, t % 50 < 40 ? 2 : 1); r('t', x + 56, SUELO - 5, 2, 4); r('b', x + 37 - rabo, SUELO - 5 - rabo * 2, 4, 2);
    // zapatillas de correr
    [84, 91].forEach((z) => { r('o', x + z, SUELO - 4, 3, 4); r('o', x + z, SUELO - 3, 6, 2); r('w', x + z, SUELO - 1, 6, 1); });
  }

  function datos() {
    const paso = 16, alto = (i) => Math.round(17 + 7 * Math.sin(i * 0.8) + 5 * Math.sin(i * 2.1));
    const s = t;
    for (let i = Math.floor(s / paso); i * paso - s < ancho; i++) {
      const h = alto(i), x = i * paso - s, col = i % 5 === 0 ? 'o' : i % 2 ? 't' : 'm';
      r(col, x, SUELO - h, paso - 2, h);
      r('w', x + 3, SUELO - h + 3, paso - 8, 1);
    }
    r('k', 0, SUELO, ancho, 1);
    // corren de barra en barra: al llegar al borde saltan a la siguiente
    const pisa = (x) => {
      const p = (x + s) / paso, i = Math.floor(p), f = Math.max(0, (p - i - 0.5) / 0.5);
      return SUELO - (alto(i) + (alto(i + 1) - alto(i)) * f) - Math.sin(f * Math.PI) * 5;
    };
    const x = Math.round(ancho * 0.45);
    dibujo(PERRO[(t >> 1) % 2], x - 24, Math.round(pisa(x - 15)) - 11);
    dibujo(CORREDOR[(t >> 1) % 2], x, Math.round(pisa(x + 6)) - 17);
  }

  let ancho = 0, t = 0, reloj = null, visible = true;
  let parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function calle() {
    // El fondo se repite en pantallas anchas; en el móvil se ve la primera parte.
    for (let x = 0; x < ancho; x += 262) {
      if (x) { casa(x + 2, 22, 27, false); palmera(x + 30, 24); }
      casa(x + 40, 25, 22, true); casa(x + 65, 19, 28, false);
      catedral(x + 104);
      casa(x + 152, 26, 20, true); torre(x + 186); casa(x + 234, 20, 25, false);
      palmera(x + 86, 26); palmera(x + 181, 30);
    }
    r('k', 0, SUELO, ancho, 1);
    for (let x = 3; x < ancho; x += 14) r('m', x, SUELO + 3, 6, 1);
    cafe(8, t);
    const pista = ancho + 60, x = (t + Math.min(70, ancho * 0.5)) % pista - 36;
    dibujo(PERRO[(t >> 1) % 2], x, SUELO - 11);
    dibujo(CORREDOR[(t >> 1) % 2], x + 22, SUELO - 17);
  }
  const ESCENAS = { calle, mascotas, playa, escritorio, datos };
  function pinta() {
    c.clearRect(0, 0, ancho, ALTO);
    ESCENAS[lienzo.dataset.escena || 'calle']();
  }
  lienzo.addEventListener('cambia', pinta);

  function ajusta() {
    ancho = Math.ceil(lienzo.parentElement.clientWidth / PIXEL);
    lienzo.width = ancho; lienzo.height = ALTO;
    lienzo.style.width = ancho * PIXEL + 'px'; lienzo.style.height = ALTO * PIXEL + 'px';
    pinta();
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
  window.addEventListener('resize', ajusta);
  ajusta(); marcha();
})();
