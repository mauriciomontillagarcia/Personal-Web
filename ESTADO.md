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

## En curso
Rama local `mejoras-web`, **sin publicar**, a la espera de que Mauricio la valide (ver `docs/decisiones/2026-12-27-web-personal-no-cv.md`):
- Portada: saludo, iconos de las apps, redes y, abajo, un dibujo animado en píxeles (`escena.js`) con el skyline de Jerez de la Frontera (catedral, Alcázar, Gallo Azul, San Miguel y una bodega) y un corredor con su perro negro.
- Los seis proyectos de datos traídos de Notion, en español e inglés, con sus imágenes, código, citas y enlaces (`proyecto-*.html`). Los genera `herramientas/notion_a_html.py` con las traducciones de `herramientas/traducciones/`. Las tarjetas de la web ya no enlazan a Notion.
- Arreglos: correo directo, botón visible en City Match e Hipotecamente, vista previa al compartir (`assets/compartir.png`), imágenes ligeras y sin animaciones de entrada. Borrada `contact.html`, a la que no llevaba ningún enlace.

## Pendiente
- Mauricio: revisar los proyectos y dar el visto bueno para publicar; decir si quiere añadir algo de su experiencia.
- Mauricio: decidir qué se corrige en los textos originales, que se han traído tal cual (solo se han arreglado erratas de ortografía en inglés):
  - Hotel: el texto dice que las agencias en línea son «más del 63 %» de las reservas y el gráfico, 51,18 %. La tarjeta habla de Python y modelado predictivo, y el proyecto es de SQL y Power BI.
  - Hospital: varias consultas usan columnas (`apellido`, `num_cama`) que el script no crea.
- Con la web publicada y comprobada, y con permiso de Mauricio, quitar los proyectos de Notion.
- Decidir si los artículos `blog-5-libros.html` y `blog-ea-fc-gpt.html`, sin enlaces desde la web, se recuperan o se borran.
- Crear el `CLAUDE.md` del proyecto.

## Siguiente paso
Corregir lo que diga Mauricio y publicar (unir `mejoras-web` a `master`). Al cambiar estilos o scripts, subir la versión `?v=` en los HTML.

## Riesgos o bloqueos
- El repo es público: nunca subir nada privado.
