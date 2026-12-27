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
- Portada: elegida la centrada (saludo, iconos de las apps, redes y dibujo en píxeles). Falta elegir el dibujo: mascotas, datos, escritorio, playa o calle. Se comparan en `dibujos.html`, que es temporal.
- Proyecto de muestra traído de Notion, en español e inglés: `proyecto-churn-telecom.html`. La traducción está en `herramientas/traducciones/`.
- Arreglos: correo directo, botón visible en City Match e Hipotecamente, vista previa al compartir (`assets/compartir.png`), imágenes ligeras y sin animaciones de entrada. Borrada `contact.html`, a la que no llevaba ningún enlace.

## Pendiente
- Mauricio: elegir dibujo, validar el formato de proyecto y decir si quiere añadir algo de su experiencia. Al elegir: poner `data-escena` en `index.html`, borrar `dibujos.html` y las escenas que sobren, actualizar el texto `home.scene` y rehacer `assets/compartir.png`.
- Pasar los otros cinco proyectos de Notion, revisar el panel y el vídeo del de transporte y, al final, quitarlos de Notion.
- Decidir si los artículos `blog-5-libros.html` y `blog-ea-fc-gpt.html`, sin enlaces desde la web, se recuperan o se borran.
- Crear el `CLAUDE.md` del proyecto.

## Siguiente paso
Corregir lo que diga Mauricio y pasar los cinco proyectos restantes. Al cambiar estilos o scripts, subir la versión `?v=` en los HTML.

## Riesgos o bloqueos
- El repo es público: nunca subir nada privado.
