#!/usr/bin/env python3
"""Pasa un proyecto público de Notion a una página de la web, con el mismo contenido y orden.

Uso: python3 herramientas/notion_a_html.py
Los proyectos están en PROYECTOS. Si Notion trae un tipo de bloque que aún no se sabe
convertir, se para y lo dice: así no se pierde nada sin avisar.

El español sale de herramientas/traducciones/<archivo>.txt: una línea por cada texto de
Notion, en el mismo orden (la primera es el título). Si no cuadran, también se para.
"""
import json, re, struct, urllib.parse, urllib.request
from html import escape
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SITIO = 'https://pumped-yttrium-b80.notion.site'
WEB = 'https://mauriciomontillagarcia.github.io/Personal-Web/'
PROYECTOS = [
    {'id': '6482b696-bbe0-4a7a-a738-39226a32dbe6', 'archivo': 'proyecto-churn-telecom.html',
     'portada': 'assets/projects/churn-telecom.jpg',
     'resumen': 'Modelo analítico para predecir qué clientes tienen más probabilidad de dejar una operadora.'},
    {'id': 'bdda2b67-236e-4586-a27b-143ac89e2104', 'archivo': 'proyecto-transporte.html',
     'portada': 'assets/projects/transport-ml.jpg',
     'resumen': 'Comparación de modelos de machine learning para predecir qué medio de transporte elige cada persona.'},
    {'id': '6a13977b-4653-407f-ae8c-d52b0127abca', 'archivo': 'proyecto-bombas-agua.html',
     'portada': 'assets/projects/water-pump.jpg',
     'resumen': 'Modelo para predecir el estado de las bombas de agua en zonas rurales de Tanzania y priorizar su mantenimiento.'},
    {'id': '124b2334-db64-4758-99a0-2e3b45d80929', 'archivo': 'proyecto-reservas-hotel.html',
     'portada': 'assets/projects/hotel-bookings.jpg',
     'resumen': 'Modelo de datos, consultas SQL y panel de Power BI para entender las reservas de una cadena hotelera.',
     'imagenes': [('Modelo relacional con las tablas de reservas', 'Relational model with the booking tables'),
                  ('Página general del panel', 'Dashboard overview page'),
                  ('Evolución de reservas y cancelaciones', 'Reservations and cancellations over time'),
                  ('Página del panel dedicada a la tarifa media diaria (ADR)', 'Dashboard page for the average daily rate (ADR)')]},
    {'id': 'ef92f0ca-3120-451b-af99-9657d4261370', 'archivo': 'proyecto-hospital.html',
     'portada': 'assets/projects/hospital-database.jpg',
     'resumen': 'Diseño e implementación en MySQL de una base de datos para gestionar los recursos de una red de hospitales.',
     'imagenes': [('Diagrama entidad-relación inicial', 'Initial entity-relationship diagram'),
                  ('Modelo lógico adaptado a MySQL', 'Logical model adapted to MySQL')],
     # El script no coincidía con el diagrama ni con las consultas (apellido, num_cama).
     'codigo': [('n_camas int', 'num_cama int'),
                ('id_doctor int (2) not null,\nnombre', 'id_doctor int (2) not null,\napellido'),
                ('id_inscripcion int(5) not null,\nnombre', 'id_inscripcion int(5) not null,\napellido'),
                ('(id_inscripcion,nombre,', '(id_inscripcion,apellido,'),
                ('id_empleado int(2) not null,\nnombre', 'id_empleado int(2) not null,\napellido'),
                ('references doctor (id_hospital)', 'references hospital (id_hospital)'),
                ('GROUP BY h.nombre, s.nombre;', 'GROUP BY h.nombre, s.nombre, h.num_cama;')]},
    {'id': '1474f663-79a9-45b7-994f-4779604b0cc7', 'archivo': 'proyecto-mayorista.html',
     'portada': 'assets/projects/wholesale-database.jpg',
     'resumen': 'Base de datos relacional para un mayorista de moda: pedidos, tiendas, descuentos y proveedores.',
     'imagenes': [('Esquema de planificación', 'Planning schema'), ('Esquema de MySQL', 'MySQL schema')],
     # Copias de seguridad: el segundo disparador repetía el nombre y la tabla del primero,
     # faltaba volver a «;» como delimitador y las tablas originales están en otra base de datos.
     'codigo': [('create trigger triggerbackup_pedidos after insert on pedido\nfor each row\nbegin\n\tinsert into backup_pedido (id_articulo,',
                 'create trigger mayorista_tiendas.triggerbackup_lineas after insert on mayorista_tiendas.linea_produccion\nfor each row\nbegin\n\tinsert into backup_mayorista_tiendas.backup_linea_produccion (id_articulo,'),
                ('create trigger triggerbackup_pedidos after insert on pedido\nfor each row\nbegin\n\tinsert into backup_pedido (id_pedido,',
                 'create trigger mayorista_tiendas.triggerbackup_pedidos after insert on mayorista_tiendas.pedido\nfor each row\nbegin\n\tinsert into backup_mayorista_tiendas.backup_pedido (id_pedido,'),
                ('end //\n\ncreate table backup_linea_produccion', 'end //\n\ndelimiter ;\n\ncreate table backup_linea_produccion'),
                ('new.n_articulos, new.importe);\nend //', 'new.n_articulos, new.importe);\nend //\n\ndelimiter ;'),
                # Pedidos del último año: una fila por pedido, con la tienda de esa dirección.
                ("p.id_tienda = t.id_tienda and fecha_pedido >= '2022-01-01'\ngroup by t.nombre_tienda;",
                 "p.id_tienda = t.id_tienda and p.id_direccion_entrega = t.id_direccion_entrega and p.fecha_pedido >= '2022-01-01'\ngroup by p.id_pedido;")],
     'codigo_copias': [('references tienda (', 'references mayorista_tiendas.tienda ('),
                       ('references pedido (', 'references mayorista_tiendas.pedido (')]},
    {'id': '20a92f0f-ea9c-80b2-a551-c6154438d92f', 'archivo': 'proyecto-apps-datos.html',
     'portada': 'assets/projects/data-apps.jpg',
     'resumen': 'Dos herramientas propias: City Match, para comparar el tamaño de dos ciudades, y un GPT para buscar fichajes en EA FC.',
     # City Size Comparison es hoy City Match: la dirección antigua ya no existe y su repositorio es privado.
     'omitir': '📁 Complete repository',
     'tarjetas': {'https://mauriciomontillagarcia.github.io/City-Size-Comparsion/': ('https://city-match-six.vercel.app/', 'City Match')}},
]

# Erratas del texto original en inglés, y dos datos del hotel corregidos según los gráficos del panel.
ERRATAS = {'Introducction': 'Introduction', 'princial': 'principal', 'Special atention': 'Special attention',
           'cancelations': 'cancellations', 'Finally we ad an': 'Finally we add an', '5. Anexos': '5. Appendices',
           '63% of total reservations': '51% of total reservations', '107.40 €': '107.03 €',
           'City Size Comparison': 'City Match', '(in spanish)': '(in Spanish)'}


def descargar(pagina):
    bloques, cursor, n = {}, {'stack': []}, 0
    while True:
        cuerpo = {'pageId': pagina, 'limit': 100, 'cursor': cursor, 'chunkNumber': n, 'verticalColumns': False}
        r = urllib.request.Request(SITIO + '/api/v3/loadPageChunk', json.dumps(cuerpo).encode(),
                                   {'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0'})
        d = json.load(urllib.request.urlopen(r, timeout=20))
        bloques.update(d['recordMap'].get('block', {}))
        cursor, n = d['cursor'], n + 1
        if not cursor['stack']:
            break
    return {k: v['value'].get('value', v['value']) for k, v in bloques.items()}


def texto(trozos):
    out = ''
    for t in trozos or []:
        s = escape(t[0], quote=False).replace('\n', '<br>')
        for m in (t[1] if len(t) > 1 else []):
            if not t[0].strip():
                continue
            if m[0] in ('b', 'i', 'c'):
                e = {'b': 'strong', 'i': 'em', 'c': 'code'}[m[0]]
                s = f'<{e}>{s}</{e}>'
            elif m[0] == 'a':
                s = f'<a href="{escape(m[1])}">{s}</a>'
            else:
                raise SystemExit(f'Formato de texto sin convertir: {m}')
        out += s
    for mal, bien in ERRATAS.items():
        out = out.replace(mal, bien)
    return out.strip()


def traducir(original, trad):
    if trad is None or not original:
        return original
    if not trad:
        raise SystemExit(f'Falta traducción a partir de: {original}')
    es = trad.pop(0)
    codigo = lambda s: sorted(re.findall('<code>.*?</code>', s))
    if codigo(es) != codigo(original):
        raise SystemExit(f'La traducción no corresponde:\n  {original}\n  {es}')
    return es


def tarjeta(uri, titulo, detalle):
    return (f'<a class="project__repo" href="{escape(uri)}" target="_blank" rel="noopener noreferrer">'
            f'<strong>{escape(titulo)}</strong><span>{escape(detalle)}</span></a>\n')


def imagen(b, p, idioma):
    """Guarda la imagen en assets/projects/<proyecto>/ la primera vez y devuelve su HTML."""
    n = p['_n'][idioma] = p['_n'].get(idioma, 0) + 1
    ruta = f"assets/projects/{Path(p['archivo']).stem.removeprefix('proyecto-')}/{n}.png"
    destino = RAIZ / ruta
    if not destino.exists():
        destino.parent.mkdir(parents=True, exist_ok=True)
        origen = b['properties']['source'][0][0]
        url = f"{SITIO}/image/{urllib.parse.quote(origen, safe='')}?table=block&id={b['id']}&cache=v2"
        datos = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read()
        if not datos.startswith(b'\x89PNG'):
            raise SystemExit(f'No es una imagen PNG: {origen}')
        destino.write_bytes(datos)
    an, al = struct.unpack('>II', destino.read_bytes()[16:24])
    alt = escape(p['imagenes'][n - 1][0 if idioma == 'es' else 1])
    ancho = round(b['format'].get('block_width', 720))
    return (f'<a class="project__image" href="{ruta}" target="_blank" style="max-width:{ancho}px">'
            f'<img src="{ruta}" alt="{alt}" width="{an}" height="{al}" loading="lazy"></a>\n')


def bloque(b, B, trad, p):
    t, prop = b['type'], b.get('properties', {})
    idioma = 'en' if trad is None else 'es'
    if t == 'image':
        return imagen(b, p, idioma)
    if t == 'code':
        codigo = ''.join(x[0] for x in prop['title'])
        copias = p.get('codigo_copias', []) if 'create database backup_' in codigo else []
        for mal, bien in p.get('codigo', []) + copias:
            if mal in codigo:
                codigo = codigo.replace(mal, bien)
                p['_usados'].add(mal)
        return f'<pre tabindex="0"><code>{escape(codigo, quote=False)}</code></pre>\n'
    if t == 'bookmark':
        uri = prop['link'][0][0]
        titulo = prop['title'][0][0] if prop.get('title') else 'Tableau Public' if 'tableau' in uri else uri
        uri, titulo = p.get('tarjetas', {}).get(uri, (uri, titulo))
        return tarjeta(uri, titulo, uri.split('/')[2].removeprefix('www.'))
    if t == 'external_object_instance':
        uri = b['format']['uri']
        if not uri.startswith('https://github.com/'):
            raise SystemExit(f'Enlace sin convertir: {uri}')
        autor, repo = uri.split('/')[3:5]
        return tarjeta(uri, repo, f'{autor} · GitHub')
    trozos, enlace = prop.get('title') or [], ''
    if p.get('omitir') and trozos and trozos[0][0].startswith(p['omitir']):
        return ''
    if trozos and trozos[-1][0] == '‣' and trozos[-1][1][0][0] == 'lm':  # enlace con vista previa
        m = trozos[-1][1][0][1]
        enlace = tarjeta(m['href'].split('?')[0], m['title'].split('#')[0].strip(), m['link_provider'])
        trozos = trozos[:-1]
    contenido = traducir(texto(trozos), trad)
    dentro = enlace + (cuerpo(b, B, trad, p) if b.get('content') else '')
    etiqueta = {'header': 'h2', 'sub_header': 'h3', 'sub_sub_header': 'h4', 'text': 'p', 'quote': 'blockquote'}.get(t)
    if etiqueta:
        if etiqueta[1:].isdigit():  # los títulos ya van en negrita
            contenido = re.sub(r'</?strong>', '', contenido)
        return (f'<{etiqueta}>{contenido}</{etiqueta}>\n' if contenido else '') + dentro
    if t == 'bulleted_list':
        return f'<li>{contenido}{dentro}</li>\n'
    raise SystemExit(f'Tipo de bloque sin convertir: {t}')


def cuerpo(padre, B, trad, p):
    out, lista = '', False
    for i in padre.get('content', []):
        es = B[i]['type'] == 'bulleted_list'
        if es != lista:
            out += '<ul>\n' if es else '</ul>\n'
            lista = es
        out += bloque(B[i], B, trad, p)
    return out + ('</ul>\n' if lista else '')


def pagina(p):
    B = descargar(p['id'])
    p['_n'] = {}  # contador de imágenes por idioma
    p['_usados'] = set()
    raiz = B[p['id']]
    titulo = texto(raiz['properties']['title'])
    # Las etiquetas son la única propiedad de la página además del título.
    tags = [x for k, v in raiz['properties'].items() if k != 'title' for x in v[0][0].split(',')]
    trad = (RAIZ / 'herramientas/traducciones' / p['archivo']).with_suffix('.txt').read_text(encoding='utf-8').splitlines()
    titulo_es = trad.pop(0)
    cuerpos = {'es': (titulo_es, cuerpo(raiz, B, trad, p)), 'en': (titulo, cuerpo(raiz, B, None, p))}
    if len(p['_usados']) != len(p.get('codigo', []) + p.get('codigo_copias', [])):
        raise SystemExit('Alguna corrección de código ya no encaja')
    if trad:
        raise SystemExit(f'Sobran {len(trad)} líneas de traducción')
    icono = raiz['format'].get('page_icon', '')
    etiquetas = ''.join(f'<li>{escape(t)}</li>' for t in tags)
    articulos = ''.join(f'''    <article class="project__inner" data-language="{l}" lang="{l}"{'' if l == 'es' else ' hidden'}>
      <span class="project__icon" aria-hidden="true">{icono}</span>
      <h1 class="project__title">{tit}</h1>
      <ul class="project__tags">{etiquetas}</ul>
      <div class="project__body">
{html}      </div>
    </article>
''' for l, (tit, html) in cuerpos.items())
    base = (RAIZ / 'projects.html').read_text(encoding='utf-8')
    base = re.sub(r'<title>.*?</title>', lambda _: f'<title>{titulo_es} — Mauricio Montilla</title>', base)
    for a, v in (('name="description"', p['resumen']), ('property="og:title"', titulo_es), ('property="og:description"', p['resumen']),
                 ('property="og:url"', WEB + p['archivo'])):
        base = re.sub(rf'(<meta {a} content=")[^"]*', lambda m: m[1] + escape(v), base)
    ini = base.index('</header>') + len('</header>\n')
    fin = base.index('  <!-- ============================================================\n       FOOTER')
    main = f'''
  <!-- Generado con herramientas/notion_a_html.py a partir de la página de Notion -->
  <main class="project">
    <img class="project__cover" src="{p['portada']}" alt="" />
{articulos}    <div class="project__inner"><a class="project__back" href="projects.html">← <span data-i18n="card.back">Volver a proyectos</span></a></div>
  </main>


'''
    (RAIZ / p['archivo']).write_text(base[:ini] + main + base[fin:], encoding='utf-8')
    print(p['archivo'], 'hecho')


if __name__ == '__main__':
    for p in PROYECTOS:
        pagina(p)
