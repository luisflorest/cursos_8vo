#!/usr/bin/env python3
"""Genera el rediseño editorial de Lenguaje desde los cuadernillos v2.
Uso: python3 tools/build_lenguaje.py <carpeta '3 Lenguaje' con U3.../U4...> [salida=preview]
Fuente de contenido: los HTML v2 (const units = [...]). Extras propios: tools/lenguaje_extras.py"""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import lenguaje_extras as X

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1]
OUT = os.path.join(REPO, sys.argv[2] if len(sys.argv) > 2 else "preview")
LIVE = os.path.abspath(OUT) == REPO
DL = "../../descargas/" if LIVE else "../../../descargas/"
UNITS = [("l3", "u3", "U3 Relatos de misterio", "Cuadernillo_Lenguaje_U3_v2.html"),
         ("l4", "u4", "U4 Teatro la comedia", "Cuadernillo_Lenguaje_U4_v2.html")]
E = lambda s: html.escape(str(s), quote=True)

def jdump(o):
    return json.dumps(o, ensure_ascii=False).replace("</", "<\\/").replace("<!--", "<\\!--").replace(" ", "\\u2028")

def extract(path):
    t = open(path, encoding="utf-8").read()
    return json.loads(re.search(r"const units = (\[.*?\n\]);", t, re.S).group(1))[0]

HEAD_SCRIPT = "try{var u=JSON.parse(localStorage.getItem('emilio-ui')||'{}');if(u.theme)document.documentElement.dataset.theme=u.theme;if(u.scale)document.documentElement.style.setProperty('--scale',u.scale)}catch(e){}"

def topbar(brand_href, with_search, with_nav):
    return f'''<header class="topbar">
{'<button class="btn only-mobile" popovertarget="nav-pop" aria-label="Abrir índice de temas"><span class="lbl">☰ Temas</span></button>' if with_nav else ''}
<a class="brand" href="{brand_href}"><strong>Lenguaje y Literatura</strong><span>Cuadernillo de Emilio · Síntesis 2S 2026</span></a>
{'<button class="btn" data-open-search aria-label="Buscar en el cuadernillo"><span class="lbl">Buscar</span> <kbd>Ctrl K</kbd></button>' if with_search else ''}
<button class="btn" id="theme-toggle" aria-pressed="false"><span class="lbl">Oscuro</span></button>
</header>'''

def page(title, body, scripts, extra_head=""):
    return f'''<!doctype html>
<html lang="es-CL">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="robots" content="noindex, nofollow">
<title>{E(title)}</title>
<script>{HEAD_SCRIPT}</script>
<link rel="stylesheet" href="{{ASSETS}}editorial.css">
{extra_head}
</head>
<body>
<a class="skip" href="#main">Saltar al contenido</a>
{body}
<div id="live" class="sr-only" aria-live="polite"></div>
{''.join(f'<script src="{{ASSETS}}{s}" defer></script>' for s in scripts)}
</body>
</html>
'''

def render_lesson(u, li, l, extras):
    uid = u["id"]
    ex = l.get("exercises", [])
    o = [f'<section class="lesson" id="lesson-{li}" aria-labelledby="h-lesson-{li}">',
         f'<h2 id="h-lesson-{li}">{E(l["title"])}</h2>']
    if l.get("goal"): o.append(f'<p class="goal">{E(l["goal"])}</p>')
    o.append(f'<div class="sec-meta" data-tts-skip="true" data-nosnippet><span>Contenido: tema {li + 1} de {{N}}</span><span data-lesson-count="{li}">0 de {len(ex)} actividades</span><progress data-lesson-prog="{li}" max="{max(len(ex),1)}" value="0" aria-label="Avance del tema {li+1}"></progress></div>')
    for s in l.get("steps", []):
        o.append(f'<div class="step"><h3>{E(s["title"])}</h3>')
        o += [f'<p>{E(p)}</p>' for p in s.get("text", [])]
        if s.get("flow"):
            o.append('<div class="flow-wrap" data-tts-skip="true" data-nosnippet><ul class="flow">' + "".join(f"<li>{E(f)}</li>" for f in s["flow"]) + "</ul></div>")
        o.append("</div>")
    w = l.get("worked")
    if w:
        o.append(f'<div class="worked"><h3>Ejemplo resuelto</h3><p>{E(w["prompt"])}</p><ol>' + "".join(f"<li>{E(s)}</li>" for s in w.get("steps", [])) + f'</ol><p><strong>Resultado.</strong> {E(w.get("result",""))}</p></div>')
    v = l.get("visual")
    if v and v.get("kind") == "scenes":
        o.append(f'<h3>Compara las ideas</h3><p>{E(l.get("intro",""))}</p><div class="scenes">')
        for ch in v["choices"]:
            label, flow, cap = ch[0], ch[1], ch[2]
            o.append(f'<div class="scene"><b>{E(label)}</b><em>{E(" ".join(flow))}</em><small>{E(cap)}</small></div>')
        o.append("</div>")
    for f in extras["figures"]:
        if f["lesson"] == li:
            o.append(f'<figure><div data-tts-skip="true" data-nosnippet>{f["svg"]}</div><figcaption>{E(f["caption"])}</figcaption></figure>')
    for vd in extras["videos"]:
        if vd["lesson"] == li:
            o.append(f'<div data-tts-skip="true" data-nosnippet><div class="video-facade" style="background-image:url(https://i.ytimg.com/vi/{vd["id"]}/hqdefault.jpg)"><button type="button" data-video="{vd["id"]}" data-title="{E(vd["title"])}" aria-label="Reproducir video: {E(vd["title"])}"><span class="play" aria-hidden="true">▶</span></button></div></div><p class="meter">{E(vd["caption"])}</p>')
    if ex:
        o.append("<h3>Practica</h3>")
        for e in ex:
            o.append(f'<div class="exercise" id="ex-{E(e["id"])}" data-ex="{E(e["id"])}"><h4>{E(e["title"])}</h4><p>{E(e["prompt"])}</p>')
            if e.get("excerpt"): o.append(f'<blockquote class="passage">{E(e["excerpt"])}</blockquote>')
            if e.get("reference"): o.append(f'<p class="meter">{E(e["reference"])}</p>')
            o.append('<div class="ex-body" data-tts-skip="true" data-nosnippet><noscript>Activa JavaScript para responder esta actividad.</noscript></div></div>')
    o.append(f'<div class="sec-foot" data-tts-skip="true" data-nosnippet><button type="button" class="btn" data-read-toggle="{li}" aria-pressed="false">Marcar sección leída</button><button type="button" class="btn" data-tts data-tts-section="{li}">Escuchar sección</button></div>')
    o.append("</section>")
    return "\n".join(o)

def render_refs(uid):
    r = {k: v for k, v in X.REFS[uid].items()}
    r["minima"] = [(a, b.replace("../../../descargas/", DL) if b else b) for a, b in r["minima"]]; seen = set(); o = ['<section id="referencias" aria-labelledby="h-refs" class="refs"><h2 id="h-refs">Referencias</h2><h3>Ruta mínima</h3><ul>']
    for t, url in r["minima"]:
        if url in seen: continue
        seen.add(url); o.append(f'<li><a href="{E(url)}"{"" if url.startswith("..") else " rel=\"noopener\" target=\"_blank\""}>{E(t)}</a></li>')
    o.append('</ul><h3>Profundización</h3><div data-tts-skip="true" data-nosnippet><button type="button" class="btn" data-toggle-all=".ref-group" aria-expanded="false">Abrir todas</button></div>')
    for cat, items in r["profundizacion"]:
        o.append(f'<details class="ref-group"><summary>{E(cat)}</summary><ul>')
        for t, url in items:
            if url and url in seen: continue
            if url: seen.add(url); o.append(f'<li><a href="{E(url)}" rel="noopener" target="_blank">{E(t)}</a></li>')
            else: o.append(f"<li>{E(t)}</li>")
        o.append("</ul></details>")
    o.append("</section>")
    return "".join(o)

def build_unit(uid, slug, folder, fname):
    u = extract(os.path.join(SRC, folder, fname))
    lessons = u["lessons"]; N = len(lessons)
    labs = X.LABS[uid]
    glossary = [{"t": t, "d": d, "e": e} for t, d, e in X.GLOSSARY[uid]]
    data = {"unit": u, "glossary": glossary, "labs": labs}
    os.makedirs(os.path.join(REPO, "data"), exist_ok=True)
    json.dump(data, open(os.path.join(REPO, "data", f"lenguaje-{slug}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    extras = {"figures": X.FIGURES.get(uid, []), "videos": X.VIDEOS.get(uid, [])}
    total_ex = sum(len(l.get("exercises", [])) for l in lessons)
    other = [x for x in UNITS if x[0] != uid][0]
    prev_next = []
    # Índice de búsqueda
    idx = []
    for li, l in enumerate(lessons):
        idx.append({"t": l["title"], "a": f"#lesson-{li}", "k": "Tema"})
        for e in l.get("exercises", []): idx.append({"t": e["title"], "a": f"#ex-{e['id']}", "k": "Actividad"})
    for lab in labs.values(): idx.append({"t": lab["title"], "a": "#labs", "k": "Laboratorio"})
    for g in glossary: idx.append({"t": g["t"], "a": "#glosario", "k": "Glosario"})
    idx.append({"t": "Referencias", "a": "#referencias", "k": "Sección"})
    idx.append({"t": f"{other[2][3:]} (otra unidad)", "a": f"../{other[1]}/", "k": "Unidad"})
    nav_items = "".join(f'<li><a href="#lesson-{i}"><span class="num">{i+1}</span><span>{E(l["title"])}<span class="sr-only" data-nav-sr="{i}"></span></span><span><span class="mark" aria-hidden="true" data-nav-mark="{i}"></span> <span class="count" data-nav-count="{i}"></span></span></a></li>' for i, l in enumerate(lessons))
    nav_items += '<li><a href="#labs"><span class="num">+</span><span>Laboratorios</span><span></span></a></li><li><a href="#glosario"><span class="num">+</span><span>Glosario</span><span></span></a></li><li><a href="#referencias"><span class="num">+</span><span>Referencias</span><span></span></a></li>'
    nav = f'<h2>Temas de la unidad</h2><ol class="nav-list" style="list-style:none">{nav_items}</ol>'
    lab_html = []
    for lab in labs.values():
        lab_html.append(f'<div class="lab" data-lab="{lab["type"]}" data-lab-id="{lab["id"]}" data-tts-skip="true" data-nosnippet><h3>{E(lab["title"])}</h3></div>')
    glos = '<section id="glosario" aria-labelledby="h-glos"><h2 id="h-glos">Glosario</h2><p class="goal">Cambia entre tabla y flashcards, y marca los términos que ya dominas.</p><div class="lab" data-lab="glosario" data-tts-skip="true" data-nosnippet></div></section>'
    pager = f'<nav class="pager" aria-label="Navegación entre unidades"><a class="btn" href="../">← Lenguaje: inicio</a><a class="btn btn-primary" href="../{other[1]}/">{"Siguiente" if uid=="l3" else "Anterior"}: {E(other[2][3:])} {"→" if uid=="l3" else ""}</a></nav>'
    scripts = ["core.js", "unit.js", "tts.js", "lab-clasificador.js"]
    if any(l["type"] == "constructor" for l in labs.values()): scripts.append("lab-constructor.js")
    scripts.append("lab-glosario.js")
    body = f'''{topbar("../", True, True)}
<progress id="read-progress" class="read-progress" max="100" value="0" aria-label="Avance de lectura de la página"></progress>
<div class="nav-pop" id="nav-pop" popover>{nav}</div>
<div class="shell">
<aside class="sidebar" aria-label="Índice">{nav}</aside>
<div class="column" id="main" tabindex="-1">
<div data-tts-skip="true" data-nosnippet><ul class="chips">
<li class="chip"><span>Contenido:</span> <b>versión V2</b></li>
<li class="chip"><span>Tu avance:</span> <progress data-total-prog max="{total_ex}" value="0" aria-label="Actividades logradas"></progress> <b><span data-total-done>0</span> de {total_ex}</b> actividades</li>
</ul></div>
<div class="comfort-bar" role="region" aria-label="Barra de lectura">
<div class="comfort-group" role="group" aria-label="Tamaño de letra"><button type="button" class="btn" id="a-minus" aria-label="Letra más pequeña">A−</button><button type="button" class="btn" id="a-reset" aria-label="Tamaño de letra normal">A</button><button type="button" class="btn" id="a-plus" aria-label="Letra más grande">A+</button></div>
<div class="comfort-group"><button type="button" class="btn" id="focus-toggle" aria-pressed="false">Modo foco</button></div>
<div class="comfort-group"><span class="comfort-count">Secciones leídas: <b data-read-count>0</b> de {N}</span></div>
<div class="comfort-group" data-tts><button type="button" class="btn btn-primary" id="tts-main">Escuchar</button><button type="button" class="btn" id="tts-stop" hidden>Detener</button><label class="sr-only" for="tts-rate">Velocidad de lectura</label><select id="tts-rate"><option value="0.85">0,85×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></div>
<div class="tts-status" id="tts-status" data-tts hidden><span id="tts-sec"></span><span id="tts-pos"></span><progress id="tts-prog" value="0" max="1" aria-label="Avance de la lectura en voz alta"></progress><button type="button" class="btn" id="tts-prev">Anterior</button><button type="button" class="btn" id="tts-next">Siguiente</button><span id="tts-voice"></span></div>
</div>
<article lang="es-CL">
<header><p class="eyebrow">Lenguaje y Literatura · {E(u["unit"])}</p><h1>{E(u["title"])}</h1><p class="lead">{E(u.get("description",""))}</p></header>
{"".join(render_lesson(u, i, l, extras).replace("{N}", str(N)) for i, l in enumerate(lessons))}
<section id="labs" aria-labelledby="h-labs" data-tts-skip="true" data-nosnippet><h2 id="h-labs">Laboratorios de práctica</h2><p class="goal">Practica de forma activa y recibe retroalimentación al tiro.</p>{"".join(lab_html)}</section>
{glos}
{render_refs(uid)}
</article>
{pager}
</div>
</div>
<footer class="site-foot">Contenido generado desde los cuadernillos V2 · Tus avances se guardan solo en este navegador.</footer>
<dialog class="search" id="search-dialog" closedby="any" aria-label="Buscar"><label class="sr-only" for="search-input">Buscar en el cuadernillo</label><input id="search-input" type="search" placeholder="Buscar un tema, actividad o término…" autocomplete="off"><p class="meter search-info" role="status"></p><ul></ul></dialog>
<script type="application/json" id="search-index">{jdump(idx)}</script>
<script type="application/json" id="unit-data">{jdump(data)}</script>'''
    out = page(f"Lenguaje · {u['unit']} · {u['title']}", body, scripts).replace("{ASSETS}", "../../assets/")
    d = os.path.join(OUT, "lenguaje", slug); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(out)
    return {"id": uid, "slug": slug, "unit": u["unit"], "title": u["title"], "desc": u.get("description", ""), "total": total_ex, "lessons": N}

def build_portal(infos):
    cards = ""
    for i in infos:
        cards += f'''<article class="unit-card" data-unit-card="{i["id"]}" data-total="{i["total"]}" data-href="{i["slug"]}/"><p class="eyebrow">{E(i["unit"])}</p><h2>{E(i["title"])} <small data-active-tag hidden class="chip">Unidad activa</small></h2><p>{E(i["desc"])}</p>
<progress max="{i["total"]}" value="0" aria-label="Actividades logradas"></progress>
<p class="meter"><span data-card-done>0</span> de {i["total"]} actividades · <span data-card-read>0</span> de {i["lessons"]} secciones leídas</p>
<a class="btn btn-primary" href="{i["slug"]}/">Abrir cuadernillo</a></article>'''
    body = f'''{topbar("./", False, False)}
<main class="portal" id="main"><p class="eyebrow">Síntesis 2S 2026</p><h1>Lenguaje y Literatura</h1>
<p class="lead">Prueba de síntesis del miércoles 9 de diciembre. Elige una unidad para estudiar; tu avance se guarda en este navegador.</p>
<ul class="chips"><li class="chip"><span>Contenido:</span> <b>versión V2</b></li><li class="chip"><a href="../">← Todos los ramos</a></li></ul>
<div class="unit-cards">{cards}</div>
<p class="meter">Versión anterior de los cuadernillos: <a href="u3/clasico/">Unidad 3</a> y <a href="u4/clasico/">Unidad 4</a>.</p></main>
<footer class="site-foot">Tus avances se guardan solo en este navegador.</footer>'''
    out = page("Lenguaje y Literatura · Síntesis 2S 2026", body, ["core.js", "portal.js"]).replace("{ASSETS}", "../assets/")
    open(os.path.join(OUT, "lenguaje", "index.html"), "w", encoding="utf-8").write(out)

if __name__ == "__main__":
    infos = [build_unit(*u) for u in UNITS]
    build_portal(infos)
    print("ok", [(i["id"], i["total"], i["lessons"]) for i in infos])
