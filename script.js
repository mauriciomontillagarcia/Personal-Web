/* ============================================================
   MAURICIO MONTILLA — Personal Website
   script.js

   SECTIONS:
   1. i18n (translations & language toggle)
   2. Data Projects
   3. Apps & Tools
   4. Blog Posts
   5. Navbar (scroll behavior, hamburger)
   6. Init (per-page renderers)
   ============================================================ */

'use strict';

/* ============================================================
   SECTION 1 — i18n: Translations & Language Toggle
   ============================================================ */

const TRANSLATIONS = {
  en: {
    'resources.guides': 'Guides',
    'resources.guide': 'View guide on Gumroad',
    'resources.templates': 'Notion templates',
    'resources.tools': 'Tools',
    'resources.marketplace': 'My Notion marketplace',
    'resources.template': 'View template',
    'resources.open': 'Open GPT',
    'resources.free': 'Free',
    'resources.paid': 'Paid',
    // Navbar
    'nav.about':    'Home',
    'nav.projects': 'Data Projects',
    'nav.apps':     'Apps',
    'nav.blog':     'Resources',

    'app.open': 'Open app',
    'nav.main': 'Main navigation',
    'nav.mobile': 'Mobile navigation',
    'nav.menu': 'Open menu',
    // Home page
    'home.hello': "hi, I'm Mauricio.",
    'home.lead': "I like to understand a problem, find the data and build something that solves it. Sometimes it's an analysis; other times, an app.",
    'home.mail': 'Email me',
    'home.pause': 'Pause animation',
    'home.play': 'Play animation',
    'puntos.aria': 'A cloud of dots that settles into a chart or an app icon',
    'puntos.datos': 'Raw data', 'puntos.analisis': 'An analysis', 'puntos.app': 'An app: ',
    'juego.abrir': 'Can you spot the trend? Play', 'juego.salir': 'Leave the game',
    'juego.ronda': 'Round {n} of 3', 'juego.pista': 'Move both ends and place the line where you see the trend.',
    'juego.comprobar': 'Check', 'juego.siguiente': 'Next', 'juego.final': 'See result', 'juego.otra': 'Play again',
    'juego.acierto': '{p}% match. The model’s line is in orange.',
    'juego.alto': 'Average: {p}%. You have an analyst’s eye.', 'juego.medio': 'Average: {p}%. Good eye.', 'juego.bajo': 'Average: {p}%. That’s what models are for.',
    'juego.izq': 'Height of the left end', 'juego.der': 'Height of the right end',

    // Portfolio section
    'portfolio.label':    'Work',
    'portfolio.title':    'Data projects',
    'portfolio.subtitle': 'A collection of data analytics and engineering work.',

    // Apps section
    'apps.label':    'Tools',
    'apps.title':    'Apps',
    'apps.subtitle': 'Apps I have built, ready to use.',

    // Blog section
    'blog.label':    'Writing',
    'blog.title':    'Resources',
    'blog.subtitle': 'Study guides, Notion templates and practical tools created by me.',


    // Card links
    'card.read': 'Read project',
    'card.back': 'Back to projects',
    'card.github': 'GitHub',
    'card.appStore': 'View on the App Store',

    // Blog
    'blog.readTime': 'min read',

    // Footer
    'footer.madeBy': 'Made by',
  },

  es: {
    'resources.guides': 'Guías',
    'resources.guide': 'Ver guía en Gumroad',
    'resources.templates': 'Plantillas de Notion',
    'resources.tools': 'Herramientas',
    'resources.marketplace': 'Mi marketplace de Notion',
    'resources.template': 'Ver plantilla',
    'resources.open': 'Abrir GPT',
    'resources.free': 'Gratis',
    'resources.paid': 'De pago',
    // Navbar
    'nav.about':    'Inicio',
    'nav.projects': 'Proyectos de datos',
    'nav.apps':     'Apps',
    'nav.blog':     'Recursos',

    'app.open': 'Abrir aplicación',
    'nav.main': 'Navegación principal',
    'nav.mobile': 'Navegación móvil',
    'nav.menu': 'Abrir menú',
    // Home page
    'home.hello': 'hola, soy Mauricio.',
    'home.lead': 'Me gusta entender un problema, buscar los datos y construir algo que lo resuelva. A veces es un análisis; otras, una app.',
    'home.mail': 'Escríbeme',
    'home.pause': 'Pausar animación',
    'home.play': 'Reanudar animación',
    'puntos.aria': 'Una nube de puntos que se ordena hasta formar un gráfico o el icono de una app',
    'puntos.datos': 'Datos sueltos', 'puntos.analisis': 'Un análisis', 'puntos.app': 'Una app: ',
    'juego.abrir': '¿Ves la tendencia? Juega', 'juego.salir': 'Salir del juego',
    'juego.ronda': 'Ronda {n} de 3', 'juego.pista': 'Mueve los dos extremos y coloca la línea donde veas la tendencia.',
    'juego.comprobar': 'Comprobar', 'juego.siguiente': 'Siguiente', 'juego.final': 'Ver resultado', 'juego.otra': 'Jugar otra vez',
    'juego.acierto': '{p} % de acierto. En naranja, la línea del modelo.',
    'juego.alto': 'Media: {p} %. Tienes ojo de analista.', 'juego.medio': 'Media: {p} %. Buen ojo.', 'juego.bajo': 'Media: {p} %. Para eso están los modelos.',
    'juego.izq': 'Altura del extremo izquierdo', 'juego.der': 'Altura del extremo derecho',

    // Portfolio section
    'portfolio.label':    'Trabajo',
    'portfolio.title':    'Proyectos de datos',
    'portfolio.subtitle': 'Una selección de proyectos de análisis, ciencia e ingeniería de datos.',

    // Apps section
    'apps.label':    'Herramientas',
    'apps.title':    'Apps',
    'apps.subtitle': 'Apps que he creado y ya puedes usar.',

    // Blog section
    'blog.label':    'Escritura',
    'blog.title':    'Recursos',
    'blog.subtitle': 'Guías de estudio, plantillas de Notion y herramientas prácticas creadas por mí.',


    // Card links
    'card.read': 'Leer proyecto',
    'card.back': 'Volver a proyectos',
    'card.github': 'GitHub',
    'card.appStore': 'Ver en la App Store',

    // Blog
    'blog.readTime': 'min de lectura',

    // Footer
    'footer.madeBy': 'Creado por',
  },
};

/** Detect initial language from browser preference, default to English */
function detectLanguage() {
  try {
    const saved = localStorage.getItem('portfolio-language');
    if (saved === 'es' || saved === 'en') return saved;
  } catch { /* Browser storage may be unavailable. */ }
  const browserLang = (navigator.language || navigator.userLanguage || 'en').slice(0, 2).toLowerCase();
  return browserLang === 'es' ? 'es' : 'en';
}

/** Active language state */
let currentLang = detectLanguage();

/** Convenience: get a translation string */
function t(key) {
  return TRANSLATIONS[currentLang][key] || TRANSLATIONS['en'][key] || key;
}

/**
 * Apply all [data-i18n] and [data-i18n-placeholder] attributes on the page.
 * Call this whenever the language changes.
 */
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = t(key);
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const value = t(key);
    if (value !== undefined) el.setAttribute('placeholder', value);
  });

  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-language]').forEach(el => { el.hidden = el.dataset.language !== currentLang; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));

  // Lang toggle button label
  const labels = document.querySelectorAll('#langLabel, #langLabelMobile');
  const toggleText = currentLang === 'en' ? 'Cambiar a español' : 'Change to English';
  labels.forEach((label) => {
    label.textContent = toggleText;
    label.parentElement.setAttribute('aria-label', toggleText);
  });
}

/** Toggle between EN and ES, then re-render dynamic content for current page */
function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'es' : 'en';
  try { localStorage.setItem('portfolio-language', currentLang); } catch { /* Keep the toggle usable. */ }
  applyTranslations();
  renderPageContent();
}


/* ============================================================
   SECTION 2 — Data Projects
   ============================================================ */

const PROJECTS = [
  {
    id: 'churn-telecom',
    icon: '📡',
    cover: 'assets/projects/churn-telecom.jpg',
    title: {
      en: 'Churn prediction in a telecommunications company',
      es: 'Predicción de churn en una empresa de telecomunicaciones',
    },
    description: {
      en: 'Analytical model to predict which customers are likely to leave a telecom operator, enabling the business to act proactively with targeted retention strategies.',
      es: 'Modelo analítico para predecir qué clientes tienen mayor probabilidad de darse de baja en una operadora, permitiendo accionar estrategias de retención de forma proactiva.',
    },
    tags: ['Python', 'scikit-learn', 'pandas'],
    page: 'proyecto-churn-telecom.html',
    links: {
      demo:   null,
      github: 'https://github.com/mauriciomontillagarcia/Churn-Prediction-Telecom-Company',
    },
  },
  {
    id: 'transport-ml',
    icon: '🚌',
    cover: 'assets/projects/transport-ml.jpg',
    title: {
      en: 'Predicting transport mode choice to support mobility policy and planning',
      es: 'Predicción del modo de transporte para apoyar políticas de movilidad',
    },
    description: {
      en: 'Comparison of multiple ML models for predicting transportation methods, with a focus on sustainability and efficiency for smarter urban mobility decisions.',
      es: 'Comparación de múltiples modelos de ML para predecir métodos de transporte, con foco en sostenibilidad y eficiencia para decisiones de movilidad urbana más inteligentes.',
    },
    tags: ['Python', 'scikit-learn'],
    page: 'proyecto-transporte.html',
    links: {
      demo:   null,
      github: 'https://github.com/mauriciomontillagarcia/ML-Model-Comparison-Transport-Method',
    },
  },
  {
    id: 'water-pump',
    icon: '💧',
    cover: 'assets/projects/water-pump.jpg',
    title: {
      en: 'Predicting water pump functionality to optimize rural maintenance efforts',
      es: 'Predicción del funcionamiento de bombas de agua para optimizar el mantenimiento rural',
    },
    description: {
      en: 'Infrastructure ML model to accurately predict the operational status of water pumps, supporting resource optimization and proactive maintenance to reduce costs.',
      es: 'Modelo de ML para predecir con precisión el estado operativo de bombas de agua, apoyando la optimización de recursos y el mantenimiento proactivo para reducir costes.',
    },
    tags: ['Python', 'scikit-learn', 'pandas'],
    page: 'proyecto-bombas-agua.html',
    links: {
      demo:   null,
      github: 'https://github.com/mauriciomontillagarcia/Water-Pump-Functionality-Prediction',
    },
  },
  {
    id: 'hotel-bookings',
    icon: '🏨',
    cover: 'assets/projects/hotel-bookings.jpg',
    title: {
      en: 'Optimizing hotel bookings through data analytics',
      es: 'Optimización de reservas hoteleras con analítica de datos',
    },
    description: {
      en: 'Relational data model, SQL queries and a Power BI dashboard to understand hotel bookings, cancellations and average daily rate.',
      es: 'Modelo de datos relacional, consultas SQL y panel de Power BI para entender las reservas, las cancelaciones y la tarifa media diaria de un hotel.',
    },
    tags: ['SQL', 'Power BI'],
    page: 'proyecto-reservas-hotel.html',
    links: {
      demo:   null,
      github: null,
    },
  },
  {
    id: 'hospital-db',
    icon: '🏥',
    cover: 'assets/projects/hospital-database.jpg',
    title: {
      en: 'Hospital resource management database design',
      es: 'Diseño de base de datos para gestión hospitalaria',
    },
    description: {
      en: 'Relational database design for managing hospital resources, covering patient records, staff scheduling, and medical equipment tracking.',
      es: 'Diseño de base de datos relacional para la gestión de recursos hospitalarios, incluyendo pacientes, planificación de personal y equipamiento médico.',
    },
    tags: ['SQL'],
    page: 'proyecto-hospital.html',
    links: {
      demo:   null,
      github: null,
    },
  },
  {
    id: 'wholesale-db',
    icon: '🏪',
    cover: 'assets/projects/wholesale-database.jpg',
    title: {
      en: 'Database system for a wholesale business model',
      es: 'Sistema de base de datos para modelo de negocio mayorista',
    },
    description: {
      en: 'Design and implementation of a complete relational database for a wholesale business, covering inventory, orders, suppliers and clients.',
      es: 'Diseño e implementación de un sistema de base de datos relacional para un negocio mayorista, cubriendo inventario, pedidos, proveedores y clientes.',
    },
    tags: ['SQL'],
    page: 'proyecto-mayorista.html',
    links: {
      demo:   null,
      github: null,
    },
  },
];

/** Render project cards into #projectsGrid */
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((project) => {
    // Con `page` se abre dentro de la web; si no, en Notion o GitHub en otra pestaña.
    const url = project.page || project.links.github;
    const target = project.page ? '' : ' target="_blank" rel="noopener noreferrer"';
    const label = project.page ? t('card.read') : t('card.github');
    return `
    <article class="card">
      <a href="${url}"${target} class="card__cover" aria-hidden="true" tabindex="-1">
        <img src="${project.cover}" alt="" class="card__cover-img" loading="lazy">
      </a>
      <h3 class="card__title"><a href="${url}"${target}>${project.title[currentLang]}</a></h3>
      <p class="card__description">${project.description[currentLang]}</p>
      <div class="card__links">
        <a class="card__link" href="${url}"${target}>${label} ${project.page ? '→' : '↗'}</a>
      </div>
    </article>
  `;
  }).join('');

}


/* ============================================================
   SECTION 3 — Apps & Tools
   ============================================================ */

const APPS = [
  {
    id: 'keepvow',
    icon: '🔒',
    title: {
      en: 'Keepvow',
      es: 'Keepvow',
    },
    description: {
      en: 'iPhone app for yearly goals with no way back: you write your goal, sign it, and from then on it can no longer be edited or deleted. With milestones, reminders and a history of what you achieved. In Spanish, on the App Store.',
      es: 'App de iPhone para objetivos anuales sin vuelta atrás: escribes tu objetivo, lo firmas y desde ese momento no se puede editar ni borrar. Con hitos, avisos e historial de lo que has alcanzado. Disponible en la App Store.',
    },
    tags: ['SwiftUI', 'SwiftData', 'iOS'],
    previewImg: 'assets/apps/keepvow-preview.jpg',
    links: {
      demo:     'https://apps.apple.com/es/app/keepvow-promete-y-cumple/id6847758245',
      appStore: 'https://apps.apple.com/es/app/keepvow-promete-y-cumple/id6847758245',
      github:   null,
    },
  },
  {
    id: 'biblia-scroll',
    icon: '📖',
    title: {
      en: 'Biblia Scroll',
      es: 'Biblia Scroll',
    },
    description: {
      en: 'iPhone app to read the Bible one verse at a time, in large, clear type. Verse of the day, daily devotional and an in-depth study of each verse. Available on the App Store.',
      es: 'App de iPhone para leer la Biblia un versículo a la vez, con letra grande y clara. Versículo del día, devocional diario y estudio completo de cada versículo. Disponible en la App Store.',
    },
    tags: ['React Native', 'Expo', 'iOS'],
    previewImg: 'assets/apps/bibliascroll-preview.jpg',
    links: {
      demo:     'https://apps.apple.com/es/app/biblia-scroll/id6843505743',
      appStore: 'https://apps.apple.com/es/app/biblia-scroll/id6843505743',
      github:   null,
    },
  },
  {
    id: 'city-match',
    icon: '🗺️',
    title: {
      en: 'City Match',
      es: 'City Match',
    },
    description: {
      en: 'Interactive map tool to overlay and compare the geographical size of different cities side by side. Built with React and Leaflet for smooth, intuitive exploration.',
      es: 'Herramienta de mapas interactiva para superponer y comparar el tamaño geográfico de diferentes ciudades. Desarrollada con React y Leaflet para una exploración fluida e intuitiva.',
    },
    tags: ['React', 'Leaflet', 'JavaScript', 'CSS'],
    previewImg: 'assets/apps/citymatch-preview.jpg',
    links: {
      demo:   'https://city-match-six.vercel.app/',
      github: null,
    },
  },
  {
    id: 'hipotecamente',
    icon: '🏠',
    title: {
      en: 'Hipotecamente',
      es: 'Hipotecamente',
    },
    description: {
      en: 'Mortgage calculator that helps you understand how much you need to buy a home, what your mortgage would look like, and how far your savings can take you. No registration, no fine print.',
      es: 'Calculadora hipotecaria que te ayuda a entender cuánto necesitas para comprar una vivienda, cómo sería tu hipoteca y hasta dónde puedes llegar con tus ahorros. Sin registro, sin letra pequeña.',
    },
    tags: ['Next.js', 'TypeScript', 'CSS'],
    previewImg: 'assets/apps/hipotecamente-preview.jpg',
    links: {
      demo:   'https://hipotecamente.vercel.app/',
      github: null,
    },
  },
];

/** Render app cards into #appsGrid */
function renderApps() {
  const grid = document.getElementById('appsGrid');
  if (!grid) return;

  grid.innerHTML = APPS.map((app, index) => `
    <article class="card${(app.iframeUrl || app.previewImg) ? ' card--has-preview' : ''}">
      ${app.iframeUrl ? `
      <div class="card__preview">
        <iframe
          src="${app.iframeUrl}"
          class="card__preview-iframe"
          loading="lazy"
          scrolling="no"
          tabindex="-1"
          aria-hidden="true"
          title="${app.title[currentLang]} preview"
        ></iframe>
        <a class="card__preview-overlay" href="${app.links.demo}" target="_blank" rel="noopener noreferrer" aria-label="${t('app.open')}: ${app.title[currentLang]}">
          <span class="card__preview-label"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${t('app.open')}</span>
        </a>
      </div>
      ` : app.previewImg ? `
      <div class="card__preview">
        <img src="${app.previewImg}" alt="${app.title[currentLang]} preview" class="card__preview-img" loading="lazy" />
        <a class="card__preview-overlay" href="${app.links.demo}" target="_blank" rel="noopener noreferrer" aria-label="${t('app.open')}: ${app.title[currentLang]}">
          <span class="card__preview-label"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${t('app.open')}</span>
        </a>
      </div>
      ` : `<div class="card__icon" aria-hidden="true">${app.icon}</div>`}
      <h3 class="card__title">${app.title[currentLang]}</h3>
      <p class="card__description">${app.description[currentLang]}</p>
      <div class="card__links">
        ${app.links.appStore ? `
          <a class="card__link" href="${app.links.appStore}" target="_blank" rel="noopener noreferrer">
            <i class="fa-brands fa-app-store-ios" aria-hidden="true"></i>
            ${t('card.appStore')}
          </a>
        ` : `
          <a class="card__link" href="${app.links.demo}" target="_blank" rel="noopener noreferrer">
            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            ${t('app.open')}
          </a>
        `}
        ${app.links.github ? `
          <a class="card__link" href="${app.links.github}" target="_blank" rel="noopener noreferrer">
            <i class="fa-brands fa-github" aria-hidden="true"></i>
            ${t('card.github')}
          </a>
        ` : ''}
      </div>
    </article>
  `).join('');

}


/* ============================================================
   SECTION 4 — Blog Posts
   ============================================================ */

const GUIDES = [
  {
    url: 'https://montillagarcia.gumroad.com/l/guia-examen-microsoft-pl300-power-bi',
    image: 'assets/resources/guia-pl300.png',
    title: {
      en: 'Study guide for the Power BI PL-300 exam',
      es: 'Guía para el examen PL-300 de Power BI',
    },
    description: {
      en: 'Structured notes to prepare for the Microsoft Power BI Data Analyst Associate certification: theory organised by the exam’s official sections, DAX and a step-by-step practical case. Written in Spanish.',
      es: 'Apuntes estructurados para preparar la certificación Microsoft Power BI Data Analyst Associate: teoría organizada según los bloques oficiales del examen, DAX y un caso práctico paso a paso.',
    },
  },
  {
    url: 'https://montillagarcia.gumroad.com/l/guia-examen-microsoft-dp600-fabric',
    image: 'assets/resources/guia-dp600.png',
    title: {
      en: 'Study guide for the Microsoft Fabric DP-600 exam',
      es: 'Guía para el examen DP-600 de Microsoft Fabric',
    },
    description: {
      en: 'Structured notes to prepare for the Microsoft Fabric Analytics Engineer Associate certification: data preparation, semantic models and maintenance, with SQL, KQL, DAX and PySpark examples and a practical case. Written in Spanish.',
      es: 'Apuntes estructurados para preparar la certificación Microsoft Fabric Analytics Engineer Associate: preparación de datos, modelos semánticos y mantenimiento, con ejemplos de SQL, KQL, DAX y PySpark y un caso práctico.',
    },
  },
];

const NOTION_TEMPLATES = [
  {
    "name": "MyBudget",
    "slug": "mybudget",
    "image": "5483d20e-3c8f-4686-8548-9fd464b679d3/1771832376681",
    "paid": false,
    "description": {
      "es": "Organiza tus ingresos y gastos, define tu objetivo de ahorro y consulta tu presupuesto de un vistazo.",
      "en": "Organise your income and expenses, set a savings goal and check your budget at a glance."
    }
  },
  {
    "name": "MyContent",
    "slug": "mycontent",
    "image": "4d133e4b-7862-4e6d-a5d2-323769451dba/1773130457104",
    "paid": false,
    "description": {
      "es": "Reúne ideas, guiones, tareas y calendario de publicaciones en un único espacio de trabajo.",
      "en": "Bring ideas, scripts, tasks and your publishing calendar together in one workspace."
    }
  },
  {
    "name": "MyTrain",
    "slug": "mytrain",
    "image": "c0cc6cc4-a8e6-4bd8-a59c-1a4613a0b00c/1773067190139",
    "paid": true,
    "description": {
      "es": "Planifica tus entrenamientos semanales y registra la evolución de las cargas con una estructura sencilla.",
      "en": "Plan your weekly workouts and track your lifting progress with a simple structure."
    }
  }
];

/** Render guides, Notion templates and tools into the resources page. */
function renderBlog() {
  const list = document.getElementById('blogList');
  if (!list) return;
  list.innerHTML = `
    <section aria-labelledby="guides-title">
      <h2 class="section__title" id="guides-title">${t('resources.guides')}</h2>
      <div class="resource-guides">
      ${GUIDES.map(guide => `
        <article class="card resource-guide">
          <a class="resource-guide__cover" href="${guide.url}" target="_blank" rel="noopener noreferrer" aria-label="${t('resources.guide')}: ${guide.title[currentLang]}">
            <img class="card__cover-img" src="${guide.image}" alt="${guide.title[currentLang]}" width="851" height="315">
          </a>
          <div class="resource-guide__body">
            <h3 class="card__title">${guide.title[currentLang]}</h3>
            <p class="card__description">${guide.description[currentLang]}</p>
            <a class="card__link" href="${guide.url}" target="_blank" rel="noopener noreferrer">${t('resources.guide')} ↗</a>
          </div>
        </article>`).join('')}
      </div>
    </section>
    <section class="resources__templates" aria-labelledby="templates-title">
      <div class="resources__header">
        <h2 class="section__title" id="templates-title">${t('resources.templates')}</h2>
        <a class="card__link" href="https://www.notion.com/@mauriciomontilla" target="_blank" rel="noopener noreferrer">${t('resources.marketplace')} ↗</a>
      </div>
      <div class="card-grid">
        ${NOTION_TEMPLATES.map(item => `
          <article class="card resource-card">
            <a class="card__cover" href="https://www.notion.com/templates/${item.slug}" target="_blank" rel="noopener noreferrer" aria-label="${t('resources.template')}: ${item.name}">
              <img class="card__cover-img" src="https://s3-us-west-2.amazonaws.com/public.notion-static.com/template/${item.image}/desktop.jpg" alt="${item.name}" loading="lazy" width="640" height="360">
            </a>
            <h3 class="card__title">${item.name}</h3>
            <p class="card__description">${item.description[currentLang]}</p>
            <a class="card__link" href="https://www.notion.com/templates/${item.slug}" target="_blank" rel="noopener noreferrer">${t('resources.template')} ↗</a>
          </article>`).join('')}
      </div>
    </section>
    <section class="resources__tools" aria-labelledby="tools-title">
      <h2 class="section__title" id="tools-title">${t('resources.tools')}</h2>
      <div class="card-grid">
      <article class="card resource-card resource-tool">
        <a class="card__cover" href="https://chatgpt.com/g/g-684dafe3e04881919e2135c9782d2d38-ea-fc-modo-manager-gpt" target="_blank" rel="noopener noreferrer" aria-label="${t('resources.open')}: EA FC Manager GPT">
          <img class="card__cover-img" src="assets/ea-fc-manager.svg" alt="EA FC Manager GPT" loading="lazy" width="640" height="360">
        </a>
        <h3 class="card__title">EA FC Manager GPT</h3>
        <p class="card__description">${currentLang === 'es' ? 'Un asistente de scouting para el modo carrera de EA FC. Busca jugadores por edad, posición, media, potencial o valor de mercado.' : 'A scouting assistant for EA FC career mode. Find players by age, position, rating, potential or market value.'}</p>
        <a class="card__link" href="https://chatgpt.com/g/g-684dafe3e04881919e2135c9782d2d38-ea-fc-modo-manager-gpt" target="_blank" rel="noopener noreferrer">${t('resources.open')} ↗</a>
      </article>
      </div>
    </section>`;
}


/* ============================================================
   SECTION 5 — Navbar
   ============================================================ */

function initNavbar() {
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');

  // Scroll: add .scrolled class
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger toggle
  const openMenu = () => {
    hamburger.classList.add('is-active');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
  };

  const closeMenu = () => {
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  };

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.contains('is-open') ? closeMenu() : openMenu();
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // Language toggles
  const langToggleDesktop = document.getElementById('langToggle');
  const langToggleMobile  = document.getElementById('langToggleMobile');

  if (langToggleDesktop) langToggleDesktop.addEventListener('click', toggleLanguage);
  if (langToggleMobile)  langToggleMobile.addEventListener('click', toggleLanguage);
}


/* ============================================================
   SECTION 6 — Init: page detection, renderers
   ============================================================ */

/** Detect which page we are on from the URL pathname */
function detectPage() {
  const path = window.location.pathname.toLowerCase();
  if (path.includes('projects')) return 'projects';
  if (path.includes('apps'))     return 'apps';
  if (path.includes('blog'))     return 'blog';
  return 'home'; // index.html or root
}

/**
 * Render only the dynamic content relevant to the current page.
 * Called on initial load and on every language toggle.
 */
function renderPageContent() {
  const page = detectPage();

  if (page === 'projects') {
    renderProjects();
  } else if (page === 'apps') {
    renderApps();
  } else if (page === 'blog') {
    renderBlog();
  }
  // home page has no JS-rendered dynamic sections (cards are static HTML)
}

/** Main entry point — runs after DOM is ready */
function init() {
  // Apply translations first
  applyTranslations();

  // Render dynamic content for current page only
  renderPageContent();

  // Shared interactive features (present on every page)
  initNavbar();

}

// Run init when the DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
