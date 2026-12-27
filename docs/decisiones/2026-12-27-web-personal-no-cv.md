# 2026-12-27 · Una web personal, no un CV

**Decidido por:** Mauricio

## Decisión
- La web presenta a Mauricio y lo que crea; no es un currículum. Lleva algo de experiencia, contada en pocas líneas.
- La portada es breve y personal, sin parecer un anuncio de una app. Se descartaron la de Keepvow en grande y la de foto. El dibujo es el skyline de Jerez con un corredor y un perro negro; se descartaron mascotas, datos, escritorio y playa.
- Los proyectos de datos dejan Notion y pasan a páginas de la web, con el mismo contenido y formato, **en español y en inglés**, como el resto de la web. Mauricio valida primero uno de muestra.
- Se quitan de Notion solo cuando los seis estén en la web, publicados y comprobados.

## Consecuencias
- Los enlaces de Notion compartidos en otros sitios dejarán de funcionar al borrar las páginas.
- `herramientas/notion_a_html.py` convierte cada proyecto y se para si encuentra algo que no sabe convertir. Lee de Notion: cuando se borren las páginas de allí, los proyectos se editarán directamente en los HTML.
