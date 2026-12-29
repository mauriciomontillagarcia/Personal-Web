/* Portada interactiva: una nube de datos que se ordena en un análisis o en el icono de una app,
   y un minijuego (colocar la línea de tendencia y compararla con la de mínimos cuadrados). */
(() => {
  Object.assign(TRANSLATIONS.es, {
    'puntos.aria': 'Una nube de puntos que se ordena hasta formar un gráfico o el icono de una app',
    'puntos.datos': 'Datos sueltos', 'puntos.analisis': 'Un análisis', 'puntos.app': 'Una app: ',
    'juego.abrir': '¿Ves la tendencia? Juega', 'juego.salir': 'Salir del juego',
    'juego.ronda': 'Ronda {n} de 3', 'juego.pista': 'Mueve los dos extremos y coloca la línea donde veas la tendencia.',
    'juego.comprobar': 'Comprobar', 'juego.siguiente': 'Siguiente', 'juego.final': 'Ver resultado', 'juego.otra': 'Jugar otra vez',
    'juego.acierto': '{p} % de acierto. En naranja, la línea del modelo.',
    'juego.alto': 'Media: {p} %. Tienes ojo de analista.', 'juego.medio': 'Media: {p} %. Buen ojo.', 'juego.bajo': 'Media: {p} %. Para eso están los modelos.',
    'juego.izq': 'Altura del extremo izquierdo', 'juego.der': 'Altura del extremo derecho',
  });
  Object.assign(TRANSLATIONS.en, {
    'puntos.aria': 'A cloud of dots that settles into a chart or an app icon',
    'puntos.datos': 'Raw data', 'puntos.analisis': 'An analysis', 'puntos.app': 'An app: ',
    'juego.abrir': 'Can you spot the trend? Play', 'juego.salir': 'Leave the game',
    'juego.ronda': 'Round {n} of 3', 'juego.pista': 'Move both ends and place the line where you see the trend.',
    'juego.comprobar': 'Check', 'juego.siguiente': 'Next', 'juego.final': 'See result', 'juego.otra': 'Play again',
    'juego.acierto': '{p}% match. The model’s line is in orange.',
    'juego.alto': 'Average: {p}%. You have an analyst’s eye.', 'juego.medio': 'Average: {p}%. Good eye.', 'juego.bajo': 'Average: {p}%. That’s what models are for.',
    'juego.izq': 'Height of the left end', 'juego.der': 'Height of the right end',
  });

  const $ = id => document.getElementById(id);
  const lienzo = $('puntos'), g = lienzo.getContext('2d'), caja = lienzo.parentElement;
  const pie = $('puntosPie'), pausa = $('puntosPausa'), abrir = $('juegoAbrir'), panel = $('juego');
  const ronda = $('juegoRonda'), aviso = $('juegoAviso'), boton = $('juegoBoton'), asas = [$('asaIzq'), $('asaDer')];
  const apps = [...document.querySelectorAll('.home__apps a')];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LADO = 36, N = LADO * LADO, VERDE = [47, 129, 120], TINTA = [40, 48, 56], NARANJA = '#e2643f';
  const P = Array.from({ length: N }, () => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, r: 2, tr: 2, c: [...TINTA], tc: TINTA, s: Math.random() }));
  const normal = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  let W = 0, H = 0, estado = 'nube', paso = 0, parado = quieto, visible = true, reloj, raton = null;
  let datos = [], extremos = [0.5, 0.5], modelo = null, nRonda = 1, notas = [], jugando = false, fin = false;

  /* ---------- Formas ---------- */
  const formas = {
    nube() {
      P.forEach(p => {
        do { p.tx = W / 2 + normal() * W * 0.21; p.ty = H / 2 + normal() * H * 0.2; }
        while (p.tx < 6 || p.tx > W - 6 || p.ty < 6 || p.ty > H - 6);
        p.tr = 1.2 + p.s * 1.8; p.tc = p.s > 0.7 ? VERDE : TINTA;
      });
    },
    barras() {
      const alturas = [5, 8, 7, 11, 10, 15, 14, 19, 24], d = Math.min(W / 50, H / 32), total = alturas.reduce((a, b) => a + b) * 4;
      const sitios = [];
      alturas.forEach((h, i) => { for (let y = 0; y < h; y++) for (let x = 0; x < 4; x++) sitios.push([i * 5 + x, y, i]); });
      P.forEach((p, k) => {
        const [x, y, i] = sitios[k % total];
        p.tx = W / 2 + (x - 21.5) * d; p.ty = H / 2 + (12 - y) * d;
        p.tr = d * 0.36; p.tc = i === 8 ? [226, 100, 63] : VERDE;
      });
    },
  };
  apps.forEach((a, i) => {
    const img = a.querySelector('img'), color = [];
    const leer = () => {
      const c = document.createElement('canvas'); c.width = c.height = LADO;
      const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, LADO, LADO);
      const d = x.getImageData(0, 0, LADO, LADO).data;
      for (let k = 0; k < N; k++) {
        const a = d[k * 4 + 3] / 255, v = [0, 1, 2].map(j => d[k * 4 + j] * a + 247 * (1 - a));
        color.push(Math.min(...v) > 232 ? [222, 223, 218] : v); // el blanco no se vería sobre el fondo
      }
    };
    img.complete && img.naturalWidth ? leer() : img.addEventListener('load', leer);
    formas['app' + i] = () => {
      const d = Math.min(W, H) * 0.8 / LADO, m = (LADO - 1) / 2;
      P.forEach((p, k) => {
        const x = k % LADO - m, y = Math.floor(k / LADO) - m;
        const fuera = (Math.abs(x) / 18.2) ** 5 + (Math.abs(y) / 18.2) ** 5 > 1; // esquinas redondeadas
        p.tx = W / 2 + x * d; p.ty = H / 2 + y * d; p.tr = fuera ? 0 : d * 0.4; p.tc = color[k] || VERDE;
      });
    };
  });

  const secuencia = ['nube', 'barras', 'app0', 'nube', 'barras', 'app1', 'nube', 'barras', 'app2', 'nube', 'barras', 'app3'];
  const leyenda = () => {
    const app = estado.startsWith('app') && apps[+estado[3]].textContent.trim();
    pie.textContent = app ? t('puntos.app') + app : t(estado === 'nube' ? 'puntos.datos' : 'puntos.analisis');
  };
  function forma(e) {
    estado = e; formas[e](); leyenda();
    if (quieto) P.forEach(p => { p.x = p.tx; p.y = p.ty; p.r = p.tr; p.c = [...p.tc]; });
    pedir();
  }
  function seguir(ms) {
    clearTimeout(reloj);
    if (parado || jugando) return;
    reloj = setTimeout(() => { paso = (paso + 1) % secuencia.length; forma(secuencia[paso]); seguir(estado === 'nube' ? 2200 : 3800); }, ms);
  }

  /* ---------- Juego ---------- */
  const margen = () => ({ x0: 26, x1: W - 26, y0: H - 22, y1: 22 });
  const aX = v => { const m = margen(); return m.x0 + v * (m.x1 - m.x0); };
  const aY = v => { const m = margen(); return m.y0 + v * (m.y1 - m.y0); };
  function colocar() {
    P.forEach((p, k) => { const d = datos[k % datos.length]; p.tx = aX(d[0]); p.ty = aY(d[1]); p.tr = 4.5; p.tc = VERDE; });
    if (quieto) P.forEach(p => { p.x = p.tx; p.y = p.ty; p.r = p.tr; p.c = [...p.tc]; });
    asas.forEach((a, i) => {
      a.style.left = aX(i) + 'px'; a.style.top = aY(extremos[i]) + 'px';
      a.setAttribute('aria-valuenow', Math.round(extremos[i] * 100)); a.disabled = !!modelo;
    });
    pedir();
  }
  function nuevaRonda() {
    const ruido = [0.06, 0.11, 0.16][nRonda - 1], pend = (0.4 + Math.random() * 0.35) * (Math.random() < 0.5 ? -1 : 1), centro = 0.42 + Math.random() * 0.16;
    datos = [];
    while (datos.length < 36) {
      const x = 0.05 + Math.random() * 0.9, y = centro + pend * (x - 0.5) + normal() * ruido;
      if (y > 0.03 && y < 0.97) datos.push([x, y]);
    }
    extremos = [0.5, 0.5]; modelo = null; fin = false; textos(); colocar();
  }
  function comprobar() {
    const n = datos.length, mx = datos.reduce((s, d) => s + d[0], 0) / n, my = datos.reduce((s, d) => s + d[1], 0) / n;
    const b = datos.reduce((s, d) => s + (d[0] - mx) * (d[1] - my), 0) / datos.reduce((s, d) => s + (d[0] - mx) ** 2, 0);
    modelo = [my - b * mx, my + b * (1 - mx)];
    // Distancia media entre dos rectas. Dejar la línea plana, como sale, vale 0 %; clavar la del modelo, 100 %.
    const lejos = ([a, z]) => { const p = a - modelo[0], q = z - modelo[1]; return Math.sqrt((p * p + p * q + q * q) / 3); };
    notas.push(Math.round(100 * Math.max(0, 1 - (lejos(extremos) / lejos([0.5, 0.5])) ** 1.5)));
    textos(); colocar();
  }
  function textos() {
    leyendaOculta();
    if (!jugando) return leyenda();
    const media = Math.round(notas.reduce((a, b) => a + b, 0) / (notas.length || 1));
    ronda.textContent = t('juego.ronda').replace('{n}', nRonda);
    aviso.textContent = fin ? t(media >= 90 ? 'juego.alto' : media >= 70 ? 'juego.medio' : 'juego.bajo').replace('{p}', media)
      : modelo ? t('juego.acierto').replace('{p}', notas[notas.length - 1]) : t('juego.pista');
    boton.textContent = t(fin ? 'juego.otra' : !modelo ? 'juego.comprobar' : nRonda < 3 ? 'juego.siguiente' : 'juego.final');
  }
  function leyendaOculta() {
    caja.parentElement.classList.toggle('is-playing', jugando); panel.hidden = !jugando; pie.hidden = pausa.hidden = jugando;
    asas.forEach(a => { a.hidden = !jugando; });
    abrir.textContent = t(jugando ? 'juego.salir' : 'juego.abrir');
    pausa.textContent = t(parado ? 'home.play' : 'home.pause');
  }
  boton.addEventListener('click', () => {
    if (fin) { nRonda = 1; notas = []; nuevaRonda(); }
    else if (!modelo) comprobar();
    else if (nRonda < 3) { nRonda++; nuevaRonda(); }
    else { fin = true; textos(); }
  });
  abrir.addEventListener('click', () => {
    jugando = !jugando; clearTimeout(reloj); raton = null;
    if (jugando) {
      nRonda = 1; notas = []; nuevaRonda();
      if (caja.getBoundingClientRect().bottom > innerHeight) caja.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' });
    } else { modelo = null; textos(); paso = 0; forma('nube'); seguir(2200); }
  });
  const mover = (i, v) => { extremos[i] = Math.min(1, Math.max(0, v)); colocar(); };
  let cogida = -1;
  caja.addEventListener('pointerdown', e => {
    if (!jugando || modelo) return;
    const r = caja.getBoundingClientRect(); cogida = e.clientX - r.left < W / 2 ? 0 : 1;
    caja.setPointerCapture(e.pointerId); asas[cogida].focus({ preventScroll: true }); arrastrar(e); e.preventDefault();
  });
  const arrastrar = e => { const m = margen(); mover(cogida, (e.clientY - caja.getBoundingClientRect().top - m.y0) / (m.y1 - m.y0)); };
  caja.addEventListener('pointermove', e => {
    if (jugando) { if (cogida >= 0) arrastrar(e); return; }
    const r = caja.getBoundingClientRect(); raton = [e.clientX - r.left, e.clientY - r.top]; pedir();
  });
  ['pointerup', 'pointercancel'].forEach(n => caja.addEventListener(n, () => { cogida = -1; }));
  caja.addEventListener('pointerleave', () => { raton = null; pedir(); });
  asas.forEach((a, i) => a.addEventListener('keydown', e => {
    const d = { ArrowUp: 0.02, ArrowRight: 0.02, ArrowDown: -0.02, ArrowLeft: -0.02, PageUp: 0.1, PageDown: -0.1 }[e.key];
    if (d && !modelo) { e.preventDefault(); mover(i, extremos[i] + d); }
  }));

  /* ---------- Iconos y pausa ---------- */
  apps.forEach((a, i) => {
    const ver = () => { if (!jugando) { clearTimeout(reloj); forma('app' + i); } };
    const dejar = () => seguir(1500);
    a.addEventListener('pointerenter', ver); a.addEventListener('focus', ver);
    a.addEventListener('pointerleave', dejar); a.addEventListener('blur', dejar);
  });
  pausa.addEventListener('click', () => { parado = !parado; textos(); seguir(300); });

  /* ---------- Dibujo ---------- */
  let pedido = 0, antes = 0;
  function pedir() { if (!pedido && visible) { if (performance.now() - antes > 400) antes = performance.now() - 16; pedido = requestAnimationFrame(pinta); } }
  function recta([a, b], color, ancho) {
    g.beginPath(); g.moveTo(aX(0), aY(a)); g.lineTo(aX(1), aY(b)); g.strokeStyle = color; g.lineWidth = ancho; g.stroke();
  }
  /* Avanza un sexagésimo de segundo. Devuelve si algo se sigue moviendo. */
  function avanza() {
    let vivo = false;
    for (const p of P) {
      const k = 0.03 + p.s * 0.03;
      let ax = (p.tx - p.x) * k, ay = (p.ty - p.y) * k;
      if (raton && !jugando) {
        const dx = p.x - raton[0], dy = p.y - raton[1], q = dx * dx + dy * dy;
        if (q < 6400 && q > 0.01) { const f = (1 - Math.sqrt(q) / 80) * 3.4 / Math.sqrt(q); ax += dx * f; ay += dy * f; }
      }
      p.vx = (p.vx + ax) * 0.76; p.vy = (p.vy + ay) * 0.76; p.x += p.vx; p.y += p.vy; p.r += (p.tr - p.r) * 0.1;
      for (let j = 0; j < 3; j++) p.c[j] += (p.tc[j] - p.c[j]) * 0.1;
      if (Math.abs(p.vx) + Math.abs(p.vy) > 0.02 || Math.abs(p.tr - p.r) > 0.02 || Math.abs(p.tc[0] - p.c[0]) + Math.abs(p.tc[1] - p.c[1]) + Math.abs(p.tc[2] - p.c[2]) > 1) vivo = true;
    }
    return vivo;
  }
  function pinta(ahora) {
    // Los pasos van con el reloj, no con los fotogramas: en pantallas lentas tarda lo mismo.
    const pasos = Math.min(20, Math.max(1, Math.round((ahora - antes) / 16.7)));
    pedido = 0; g.clearRect(0, 0, W, H);
    if (jugando) {
      const m = margen(); g.strokeStyle = '#d9dad5'; g.lineWidth = 1; g.beginPath();
      for (let i = 0; i <= 4; i++) { const y = Math.round(aY(i / 4)) + 0.5; g.moveTo(m.x0, y); g.lineTo(m.x1, y); }
      g.stroke();
    }
    let vivo = false;
    if (!quieto) for (let i = 0; i < pasos; i++) vivo = avanza();
    antes = ahora;
    for (const p of P) {
      if (p.r < 0.15) continue;
      g.fillStyle = `rgb(${p.c[0] | 0},${p.c[1] | 0},${p.c[2] | 0})`;
      g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.2832); g.fill();
    }
    if (jugando) { if (modelo) recta(modelo, NARANJA, 4); recta(extremos, '#111', 3); }
    if (vivo) pedir();
  }
  function medir() {
    const r = caja.getBoundingClientRect(), e = Math.min(2, devicePixelRatio || 1), nuevo = !W;
    if (!r.width || (r.width === W && r.height === H)) return;
    W = r.width; H = r.height; lienzo.width = W * e; lienzo.height = H * e; g.setTransform(e, 0, 0, e, 0, 0);
    if (nuevo) P.forEach(p => { p.x = Math.random() * W; p.y = Math.random() * H; });
    if (jugando) colocar(); else forma(estado);
  }
  new ResizeObserver(medir).observe(caja);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) pedir(); }).observe(caja);
  new MutationObserver(textos).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  medir(); textos(); seguir(1800);
})();
