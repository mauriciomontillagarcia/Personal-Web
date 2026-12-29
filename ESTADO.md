# Estado de Personal Web

**Tipo:** personal (web pública, repo público por decisión de Mauricio del 2026-11-29)
**Fase:** en marcha, con mantenimiento
**Última actualización:** 2026-12-27

## Hecho
- Web estática (HTML, CSS y `script.js`) en español e inglés, con secciones Sobre mí, Data Projects, Apps y Recursos.
- 2026-12-11: Biblia Scroll añadida la primera en Apps, con vista previa hecha con las capturas de la ficha y enlace a la App Store.
- 2026-12-11: arreglados los iconos de toda la web (la huella de seguridad de Font Awesome no coincidía y el navegador bloqueaba el archivo).
- 2026-12-18: Keepvow añadida la primera en Apps, por delante de Biblia Scroll, con vista previa y enlace a la App Store.
- 2026-12-18: en la portada, «Ver mis apps» pasa a ser el botón destacado (primero y en negro) y «Ver mis proyectos» queda después, con borde.
- 2026-12-19: vistas previas de Keepvow y Biblia Scroll rehechas con las tres primeras láminas de sus pantallazos nuevos (Keepvow 1.0.1 y Biblia Scroll 1.0.2). En el móvil la vista previa se ve entera, sin cortarse por los lados.
- 2026-12-22: guía del examen PL-300 de Power BI añadida en Recursos, en una sección «Guías» nueva arriba del todo, con su portada y enlace a Gumroad. Las guías están en el array `GUIDES` de `script.js`.
- 2026-12-27: la web pasa a ser personal y no un currículum (ver `docs/decisiones/2026-12-27-web-personal-no-cv.md`). Publicado con el visto bueno de Mauricio:
  - Portada: saludo, iconos de las apps, enlaces y, abajo, un dibujo animado en píxeles (`escena.js`) con el skyline de Jerez de la Frontera (catedral, Alcázar, Gallo Azul, San Miguel y una bodega) y un corredor con su perro negro.
  - Los seis proyectos de datos traídos de Notion, en español e inglés, con sus imágenes, código, citas y enlaces (`proyecto-*.html`). Los genera `herramientas/notion_a_html.py` con las traducciones de `herramientas/traducciones/`. Las tarjetas de la web ya no enlazan a Notion.
  - Arreglos: correo directo, botón visible en City Match e Hipotecamente, vista previa al compartir (`assets/compartir.png`), imágenes ligeras y sin animaciones de entrada. Borrada `contact.html`, a la que no llevaba ningún enlace.
  - Corregidos dos datos del hotel (según los gráficos del panel) y el script del hospital, que no coincidía con su diagrama ni con las consultas.
  - Corregidas las copias de seguridad del mayorista: ahora se copian los pedidos y también sus líneas. La consulta de pedidos del último año muestra cada pedido por separado. Los importes guardan los céntimos (`decimal(10,2)`). La imagen del esquema de MySQL muestra ya ese tipo.
- 2026-12-27: biografía nueva en la portada, elegida por Mauricio: cuenta cómo trabaja en lugar de su cargo.
- 2026-12-27: la portada enlaza solo a LinkedIn, GitHub y el correo. Por decisión de Mauricio, de momento no se incluyen sus demás redes en ningún sitio de la web.
- 2026-12-27: Apps pasa delante de Proyectos de datos en el menú. Portada: cielo que cambia con la hora local de quien visita (amanecer, día, atardecer y noche, con las horas de sol de Jerez por meses), biografía en dos líneas y campanario retocado. Para ver cada momento: `index.html?cielo=amanecer`, `dia`, `atardecer` o `noche`.
- 2026-12-27: guía del examen DP-600 de Microsoft Fabric añadida en Recursos, con su portada y enlace a Gumroad. Las dos guías se ven una al lado de la otra; en el móvil, una debajo de la otra.
- 2026-12-27: borrados los artículos antiguos sin enlazar (`blog-5-libros.html` y `blog-ea-fc-gpt.html`; siguen en el historial de git) y quitado el vídeo de YouTube del proyecto de transporte.

## En curso
- Rama local `mejoras-web`, **sin publicar**: portada nueva de prueba en `prueba.html` y `puntos.js`. A Mauricio no le convence el dibujo de Jerez ni los bocetos con personajes; pidió algo más profesional e interactivo, con un minijuego. Una nube de puntos pasa de datos sueltos a gráfico y a los iconos de las apps; el minijuego consiste en colocar la línea de tendencia y compararla con la de mínimos cuadrados (datos inventados).
  - Si la aprueba: pasarla a `index.html` y `style.css`, los textos a `script.js`, retirar `escena.js` y el cielo, y rehacer `assets/compartir.png`. Si no: borrar los dos archivos.

## Pendiente
- Mauricio: decir si quiere añadir algo de su experiencia.
- Con permiso de Mauricio, quitar los proyectos de Notion. Cuelgan de la página pública «Mauricio Montilla Portfolio». La lista tiene ocho páginas: los seis proyectos, una vacía llamada «C» y «Data-powered apps» (City Match y el GPT de EA FC). Esta última no se pasa a Proyectos de datos por decisión de Mauricio (2026-12-27): las dos herramientas ya están en Apps y Recursos. Se puede retirar la página entera. Ni la web ni los repos públicos enlazan a Notion; faltan por mirar LinkedIn, CV y redes.
  - Al quitarlos, `herramientas/notion_a_html.py` deja de servir: los proyectos se editan en sus HTML.
- Crear el `CLAUDE.md` del proyecto.

## Siguiente paso
Quitar los proyectos de Notion cuando Mauricio lo autorice. Al cambiar estilos o scripts, subir la versión `?v=` en los HTML.

## Riesgos o bloqueos
- El repo es público: nunca subir nada privado.
