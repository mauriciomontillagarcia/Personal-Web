/* Escena en píxeles de la portada: Jerez, un café, un corredor y su perro.
   Todo se dibuja aquí (sin imágenes). Cada letra de los dibujos es un color de COLORES. */
'use strict';
(() => {
  const lienzo = document.getElementById('escena');
  if (!lienzo) return;
  const boton = document.getElementById('escenaPausa');
  const c = lienzo.getContext('2d');
  const PIXEL = 3, ALTO = 60, SUELO = 54;
  const COLORES = { k: '#1f2b34', t: '#24867d', m: '#8fc7bd', f: '#dcebe7', s: '#dba583', b: '#b0763f', w: '#ffffff' };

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

  let ancho = 0, t = 0, reloj = null, visible = true;
  let parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pinta() {
    c.clearRect(0, 0, ancho, ALTO);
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
