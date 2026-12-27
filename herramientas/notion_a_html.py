#!/usr/bin/env python3
"""Pasa un proyecto público de Notion a una página de la web, con el mismo contenido y orden.

Uso: python3 herramientas/notion_a_html.py
Los proyectos están en PROYECTOS. Si Notion trae un tipo de bloque que aún no se sabe
convertir, se para y lo dice: así no se pierde nada sin avisar.

El español sale de herramientas/traducciones/<archivo>.txt: una línea por cada texto de
Notion, en el mismo orden (la primera es el título). Si no cuadran, también se para.
"""
import json, re, urllib.request
from html import escape
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SITIO = 'https://pumped-yttrium-b80.notion.site'
WEB = 'https://mauriciomontillagarcia.github.io/Personal-Web/'
PROYECTOS = [
    {'id': '6482b696-bbe0-4a7a-a738-39226a32dbe6', 'archivo': 'proyecto-churn-telecom.html',
     'portada': 'assets/projects/churn-telecom.jpg',
     'resumen': 'Modelo analítico para predecir qué clientes tienen más probabilidad de dejar una operadora.'},
]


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


def bloque(b, B, trad):
    t, contenido = b['type'], traducir(texto(b.get('properties', {}).get('title')), trad)
    dentro = cuerpo(b, B, trad) if b.get('content') else ''
    etiqueta = {'header': 'h2', 'sub_header': 'h3', 'sub_sub_header': 'h4', 'text': 'p'}.get(t)
    if etiqueta:
        return (f'<{etiqueta}>{contenido}</{etiqueta}>\n' if contenido else '') + dentro
    if t == 'bulleted_list':
        return f'<li>{contenido}{dentro}</li>\n'
    if t == 'external_object_instance':
        uri = b['format']['uri']
        if not uri.startswith('https://github.com/'):
            raise SystemExit(f'Enlace sin convertir: {uri}')
        autor, repo = uri.split('/')[3:5]
        return (f'<a class="project__repo" href="{escape(uri)}" target="_blank" rel="noopener noreferrer">'
                f'<strong>{escape(repo)}</strong><span>{escape(autor)} · GitHub</span></a>\n')
    raise SystemExit(f'Tipo de bloque sin convertir: {t}')


def cuerpo(padre, B, trad=None):
    out, lista = '', False
    for i in padre.get('content', []):
        es = B[i]['type'] == 'bulleted_list'
        if es != lista:
            out += '<ul>\n' if es else '</ul>\n'
            lista = es
        out += bloque(B[i], B, trad)
    return out + ('</ul>\n' if lista else '')


def pagina(p):
    B = descargar(p['id'])
    raiz = B[p['id']]
    titulo = texto(raiz['properties']['title'])
    # Las etiquetas son la única propiedad de la página además del título.
    tags = [x for k, v in raiz['properties'].items() if k != 'title' for x in v[0][0].split(',')]
    trad = (RAIZ / 'herramientas/traducciones' / p['archivo']).with_suffix('.txt').read_text(encoding='utf-8').splitlines()
    titulo_es = trad.pop(0)
    cuerpos = {'es': (titulo_es, cuerpo(raiz, B, trad)), 'en': (titulo, cuerpo(raiz, B))}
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
