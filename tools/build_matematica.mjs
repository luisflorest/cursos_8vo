#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GLOSSARY, LABS, FIGURES, VIDEOS, REFS } from './matematica_extras.mjs';
import { PREP } from './matematica_prep.mjs';
import { GUIDE } from './matematica_guia.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = resolve(process.cwd(), process.argv[2] || 'proyecto/4 Matematica');
const OUT = resolve(REPO, process.argv[3] || 'preview');
const LIVE = OUT === REPO;
const MATH_KINDS = new Set(['mathBox', 'pythagoras', 'isometry', 'cylinder']);
const UNITS = [
  { id: 'm3', slug: 'u3', folder: 'U3 Medidas de posicion', fname: 'Cuadernillo_Matematica_U3_v2.html', label: 'U3 Medidas de posición' },
  { id: 'm4', slug: 'u4', folder: 'U4 Pitagoras isometrias y volumen', fname: 'Cuadernillo_Matematica_U4_v2.html', label: 'U4 Pitágoras, isometrías y volumen' },
];
const E = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const href = (from, to) => relative(from, to).replaceAll('\\', '/') + '/';

function jdump(o) {
  return JSON.stringify(o).replaceAll('</', '<\\/').replaceAll('<!--', '<\\!--').replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029');
}

function extract(path) {
  const t = readFileSync(path, 'utf8');
  const m = t.match(/const units = (\[.*?\n\]);/s);
  if (!m) throw new Error(`No se encontró const units en ${path}`);
  return JSON.parse(m[1])[0];
}

function withPrep(unit, id) {
  const lessons = unit.lessons.slice();
  const prep = [...(PREP[id] || []), ...(GUIDE[id] || [])];
  const auto = lessons.findIndex((l) => l.recap || /^autoevaluaci[oó]n$/i.test(l.title || ''));
  const at = auto >= 0 ? auto : lessons.length;
  lessons.splice(at, 0, ...prep);
  const map = (i) => (i < at ? i : i + prep.length);
  return { lessons, map };
}

const HEAD_SCRIPT = "try{var u=JSON.parse(localStorage.getItem('emilio-ui')||'{}');if(u.theme)document.documentElement.dataset.theme=u.theme;if(u.scale)document.documentElement.style.setProperty('--scale',u.scale)}catch(e){}";

function topbar(brandHref, withSearch, withNav) {
  return `<header class="topbar">
${withNav ? '<button class="btn only-mobile" popovertarget="nav-pop" aria-label="Abrir índice de temas"><span class="lbl">☰ Temas</span></button>' : ''}
<a class="brand" href="${brandHref}"><strong>Matemática</strong><span>Cuadernillo de Emilio · Síntesis 2S 2026</span></a>
${withSearch ? '<button class="btn" data-open-search aria-label="Buscar en el cuadernillo"><span class="lbl">Buscar</span> <kbd>Ctrl K</kbd></button>' : ''}
<button class="btn" id="theme-toggle" aria-pressed="false"><span class="lbl">Oscuro</span></button>
</header>`;
}

function page(title, body, scripts, assets, extraHead = '') {
  return `<!doctype html>
<html lang="es-CL">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="robots" content="noindex, nofollow">
<title>${E(title)}</title>
<script>${HEAD_SCRIPT}</script>
<link rel="stylesheet" href="${assets}editorial.css">
${extraHead}
</head>
<body>
<a class="skip" href="#main">Saltar al contenido</a>
${body}
<div id="live" class="sr-only" aria-live="polite"></div>
${scripts.map((s) => `<script src="${assets}${s}" defer></script>`).join('\n')}
</body>
</html>
`;
}

function renderTable(rows, title) {
  if (!Array.isArray(rows) || !rows.length || !Array.isArray(rows[0])) return '';
  const [head, ...body] = rows;
  return `<div class="data-table"><table><caption class="sr-only">${E(title)}: tabla de datos</caption><thead><tr>${head.map((v) => `<th scope="col">${E(v)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((v) => `<td>${E(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function renderLesson(u, li, l, extras, N) {
  const ex = l.exercises || [];
  const o = [`<section class="lesson" id="lesson-${li}" aria-labelledby="h-lesson-${li}">`,
    `<h2 id="h-lesson-${li}">${E(l.title)}</h2>`];
  if (l.goal) o.push(`<p class="goal">${E(l.goal)}</p>`);
  o.push(`<div class="sec-meta" data-tts-skip="true" data-nosnippet><span>Contenido: tema ${li + 1} de ${N}</span><span data-lesson-count="${li}">0 de ${ex.length} actividades</span><progress data-lesson-prog="${li}" max="${Math.max(ex.length, 1)}" value="0" aria-label="Avance del tema ${li + 1}"></progress></div>`);
  for (const s of l.steps || []) {
    o.push(`<div class="step"><h3>${E(s.title)}</h3>`);
    o.push(...(s.text || []).map((p) => `<p>${E(p)}</p>`));
    if (s.flow) o.push(`<div class="flow-wrap" data-tts-skip="true" data-nosnippet><ul class="flow">${s.flow.map((f) => `<li>${E(f)}</li>`).join('')}</ul></div>`);
    o.push('</div>');
  }
  const w = l.worked;
  if (w) o.push(`<div class="worked"><h3>Ejemplo resuelto</h3><p>${E(w.prompt)}</p><ol>${(w.steps || []).map((s) => `<li>${E(s)}</li>`).join('')}</ol><p><strong>Resultado.</strong> ${E(w.result || '')}</p></div>`);
  const v = l.visual;
  if (v && v.kind === 'scenes') {
    o.push(`<h3>Compara las ideas</h3><p>${E(l.intro || '')}</p><div class="scenes">`);
    for (const ch of v.choices) {
      const [label, flow, cap] = ch;
      o.push(`<div class="scene"><b>${E(label)}</b><em>${E((flow || []).join(' '))}</em><small>${E(cap)}</small></div>`);
    }
    o.push('</div>');
  } else if (v && MATH_KINDS.has(v.kind)) {
    o.push(`<div class="lab" data-lab="${E(v.kind)}" data-lesson="${li}" data-tts-skip="true" data-nosnippet></div>`);
  }
  for (const f of extras.figures) {
    if (f.lesson === li) o.push(`<figure><div data-tts-skip="true" data-nosnippet>${f.svg}</div><figcaption>${E(f.caption)}</figcaption></figure>`);
  }
  for (const vd of extras.videos) {
    if (vd.lesson === li) o.push(`<div data-tts-skip="true" data-nosnippet><div class="video-facade" style="background-image:url(https://i.ytimg.com/vi/${vd.id}/hqdefault.jpg)"><button type="button" data-video="${vd.id}" data-title="${E(vd.title)}" aria-label="Reproducir video: ${E(vd.title)}"><span class="play" aria-hidden="true">▶</span></button></div></div><p class="meter">${E(vd.caption)}</p>`);
  }
  if (ex.length) {
    o.push('<h3>Practica</h3>');
    for (const e of ex) {
      o.push(`<div class="exercise" id="ex-${E(e.id)}" data-ex="${E(e.id)}"><h4>${E(e.title)}</h4><p>${E(e.prompt)}</p>`);
      if (e.excerpt) o.push(`<blockquote class="passage">${E(e.excerpt)}</blockquote>`);
      if (e.reference) o.push(`<p class="meter">${E(e.reference)}</p>`);
      o.push(renderTable(e.table, e.title));
      o.push('<div class="ex-body" data-tts-skip="true" data-nosnippet><noscript>Activa JavaScript para responder esta actividad.</noscript></div></div>');
    }
  }
  o.push(`<div class="sec-foot" data-tts-skip="true" data-nosnippet><button type="button" class="btn" data-read-toggle="${li}" aria-pressed="false">Marcar sección leída</button><button type="button" class="btn" data-tts data-tts-section="${li}">Escuchar sección</button></div>`);
  o.push('</section>');
  return o.join('\n');
}

function renderRefs(uid, dl) {
  const src = REFS[uid] || { minima: [], profundizacion: [] };
  const minima = (src.minima || []).map(([t, url]) => [t, url ? url.replaceAll('../../../descargas/', dl) : url]);
  const seen = new Set();
  const o = ['<section id="referencias" aria-labelledby="h-refs" class="refs"><h2 id="h-refs">Referencias</h2><h3>Ruta mínima</h3><ul>'];
  for (const [t, url] of minima) {
    if (!url) { o.push(`<li>${E(t)}</li>`); continue; }
    if (seen.has(url)) continue;
    seen.add(url);
    o.push(`<li><a href="${E(url)}"${url.startsWith('..') ? '' : ' rel="noopener" target="_blank"'}>${E(t)}</a></li>`);
  }
  o.push('</ul><h3>Profundización</h3><div data-tts-skip="true" data-nosnippet><button type="button" class="btn" data-toggle-all=".ref-group" aria-expanded="false">Abrir todas</button></div>');
  for (const [cat, items] of src.profundizacion || []) {
    o.push(`<details class="ref-group"><summary>${E(cat)}</summary><ul>`);
    for (const [t, url] of items) {
      if (url && seen.has(url)) continue;
      if (url) { seen.add(url); o.push(`<li><a href="${E(url)}" rel="noopener" target="_blank">${E(t)}</a></li>`); }
      else o.push(`<li>${E(t)}</li>`);
    }
    o.push('</ul></details>');
  }
  o.push('</section>');
  return o.join('');
}

function buildUnit(def) {
  const u = extract(join(SRC, def.folder, def.fname));
  const { lessons, map } = withPrep(u, def.id);
  u.lessons = lessons;
  const N = lessons.length;
  const labs = LABS[def.id] || {};
  const glossary = (GLOSSARY[def.id] || []).map(([t, d, e]) => ({ t, d, e }));
  const data = { unit: u, glossary, labs };
  mkdirSync(join(REPO, 'data'), { recursive: true });
  writeFileSync(join(REPO, 'data', `matematica-${def.slug}.json`), JSON.stringify(data, null, 1), 'utf8');
  const extras = {
    figures: (FIGURES[def.id] || []).map((f) => ({ ...f, lesson: map(f.lesson) })),
    videos: (VIDEOS[def.id] || []).map((vd) => ({ ...vd, lesson: map(vd.lesson) })),
  };
  const totalEx = lessons.reduce((n, l) => n + (l.exercises || []).length, 0);
  const other = UNITS.find((x) => x.id !== def.id);
  const idx = [];
  lessons.forEach((l, li) => {
    idx.push({ t: l.title, a: `#lesson-${li}`, k: 'Tema' });
    for (const e of l.exercises || []) idx.push({ t: e.title, a: `#ex-${e.id}`, k: 'Actividad' });
  });
  for (const lab of Object.values(labs)) idx.push({ t: lab.title, a: '#labs', k: 'Laboratorio' });
  for (const g of glossary) idx.push({ t: g.t, a: '#glosario', k: 'Glosario' });
  idx.push({ t: 'Referencias', a: '#referencias', k: 'Sección' });
  idx.push({ t: `${other.label.slice(3)} (otra unidad)`, a: `../${other.slug}/`, k: 'Unidad' });

  const navItems = lessons.map((l, i) => `<li><a href="#lesson-${i}"><span class="num">${i + 1}</span><span>${E(l.title)}<span class="sr-only" data-nav-sr="${i}"></span></span><span><span class="mark" aria-hidden="true" data-nav-mark="${i}"></span> <span class="count" data-nav-count="${i}"></span></span></a></li>`).join('')
    + '<li><a href="#labs"><span class="num">+</span><span>Laboratorios</span><span></span></a></li><li><a href="#glosario"><span class="num">+</span><span>Glosario</span><span></span></a></li><li><a href="#referencias"><span class="num">+</span><span>Referencias</span><span></span></a></li>';
  const nav = `<h2>Temas de la unidad</h2><ol class="nav-list" style="list-style:none">${navItems}</ol>`;

  const labHtml = Object.values(labs).map((lab) => `<div class="lab" data-lab="${E(lab.type)}" data-lab-id="${E(lab.id)}" data-tts-skip="true" data-nosnippet><h3>${E(lab.title)}</h3></div>`).join('');
  const glos = '<section id="glosario" aria-labelledby="h-glos"><h2 id="h-glos">Glosario</h2><p class="goal">Cambia entre tabla y flashcards, y marca los términos que ya dominas.</p><div class="lab" data-lab="glosario" data-tts-skip="true" data-nosnippet></div></section>';
  const pager = `<nav class="pager" aria-label="Navegación entre unidades"><a class="btn" href="../">← Matemática: inicio</a><a class="btn btn-primary" href="../${other.slug}/">${def.id === 'm3' ? 'Siguiente' : 'Anterior'}: ${E(other.label.slice(3))} ${def.id === 'm3' ? '→' : ''}</a></nav>`;

  const pageDir = join(OUT, 'matematica', def.slug);
  const assets = href(pageDir, join(REPO, 'assets'));
  const dl = href(pageDir, join(REPO, 'descargas'));
  const hasMath = lessons.some((l) => l.visual && MATH_KINDS.has(l.visual.kind));
  const scripts = ['core.js', 'unit.js'];
  if (hasMath) scripts.push('lab-math.js');
  scripts.push('tts.js', 'lab-clasificador.js');
  if (Object.values(labs).some((l) => l.type === 'constructor')) scripts.push('lab-constructor.js');
  scripts.push('lab-glosario.js');

  const body = `${topbar('../', true, true)}
<progress id="read-progress" class="read-progress" max="100" value="0" aria-label="Avance de lectura de la página"></progress>
<div class="nav-pop" id="nav-pop" popover>${nav}</div>
<div class="shell">
<aside class="sidebar" aria-label="Índice">${nav}</aside>
<div class="column" id="main" tabindex="-1">
<div data-tts-skip="true" data-nosnippet><ul class="chips">
<li class="chip"><span>Contenido:</span> <b>versión V2</b></li>
<li class="chip"><span>Tu avance:</span> <progress data-total-prog max="${totalEx}" value="0" aria-label="Actividades logradas"></progress> <b><span data-total-done>0</span> de ${totalEx}</b> actividades</li>
</ul></div>
<div class="comfort-bar" role="region" aria-label="Barra de lectura">
<div class="comfort-group" role="group" aria-label="Tamaño de letra"><button type="button" class="btn" id="a-minus" aria-label="Letra más pequeña">A−</button><button type="button" class="btn" id="a-reset" aria-label="Tamaño de letra normal">A</button><button type="button" class="btn" id="a-plus" aria-label="Letra más grande">A+</button></div>
<div class="comfort-group"><button type="button" class="btn" id="focus-toggle" aria-pressed="false">Modo foco</button></div>
<div class="comfort-group"><span class="comfort-count">Secciones leídas: <b data-read-count>0</b> de ${N}</span></div>
<div class="comfort-group" data-tts><button type="button" class="btn btn-primary" id="tts-main">Escuchar</button><button type="button" class="btn" id="tts-stop" hidden>Detener</button><label class="sr-only" for="tts-rate">Velocidad de lectura</label><select id="tts-rate"><option value="0.85">0,85×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></div>
<div class="tts-status" id="tts-status" data-tts hidden><span id="tts-sec"></span><span id="tts-pos"></span><progress id="tts-prog" value="0" max="1" aria-label="Avance de la lectura en voz alta"></progress><button type="button" class="btn" id="tts-prev">Anterior</button><button type="button" class="btn" id="tts-next">Siguiente</button><span id="tts-voice"></span></div>
</div>
<article lang="es-CL">
<header><p class="eyebrow">Matemática · ${E(u.unit)}</p><h1>${E(u.title)}</h1><p class="lead">${E(u.description || '')}</p></header>
${lessons.map((l, i) => renderLesson(u, i, l, extras, N)).join('')}
<section id="labs" aria-labelledby="h-labs" data-tts-skip="true" data-nosnippet><h2 id="h-labs">Laboratorios de práctica</h2><p class="goal">Practica de forma activa y recibe retroalimentación al tiro.</p>${labHtml}</section>
${glos}
${renderRefs(def.id, dl)}
</article>
${pager}
</div>
</div>
<footer class="site-foot">Contenido generado desde los cuadernillos V2 · Tus avances se guardan solo en este navegador.</footer>
<dialog class="search" id="search-dialog" closedby="any" aria-label="Buscar"><label class="sr-only" for="search-input">Buscar en el cuadernillo</label><input id="search-input" type="search" placeholder="Buscar un tema, actividad o término…" autocomplete="off"><p class="meter search-info" role="status"></p><ul></ul></dialog>
<script type="application/json" id="search-index">${jdump(idx)}</script>
<script type="application/json" id="unit-data">${jdump(data)}</script>`;
  const out = page(`Matemática · ${u.unit} · ${u.title}`, body, scripts, assets);
  mkdirSync(pageDir, { recursive: true });
  writeFileSync(join(pageDir, 'index.html'), out, 'utf8');
  return { id: def.id, slug: def.slug, unit: u.unit, title: u.title, desc: u.description || '', total: totalEx, lessons: N };
}

function buildPortal(infos) {
  const cards = infos.map((i) => `<article class="unit-card" data-unit-card="${i.id}" data-total="${i.total}" data-href="${i.slug}/"><p class="eyebrow">${E(i.unit)}</p><h2>${E(i.title)} <small data-active-tag hidden class="chip">Unidad activa</small></h2><p>${E(i.desc)}</p>
<progress max="${i.total}" value="0" aria-label="Actividades logradas"></progress>
<p class="meter"><span data-card-done>0</span> de ${i.total} actividades · <span data-card-read>0</span> de ${i.lessons} secciones leídas</p>
<a class="btn btn-primary" href="${i.slug}/">Abrir cuadernillo</a></article>`).join('');
  const old = LIVE ? '<p class="meter">Versión anterior de los cuadernillos: <a href="u3/clasico/">Unidad 3</a> y <a href="u4/clasico/">Unidad 4</a>.</p>' : '';
  const body = `${topbar('./', false, false)}
<main class="portal" id="main"><p class="eyebrow">Síntesis 2S 2026</p><h1>Matemática</h1>
<p class="lead">Prueba de síntesis del jueves 10 de diciembre. Elige una unidad para estudiar; tu avance se guarda en este navegador.</p>
<ul class="chips"><li class="chip"><span>Contenido:</span> <b>versión V2</b></li><li class="chip"><a href="../">← Todos los ramos</a></li></ul>
<div class="unit-cards">${cards}</div>
${old}</main>
<footer class="site-foot">Tus avances se guardan solo en este navegador.</footer>`;
  const portalDir = join(OUT, 'matematica');
  const assets = href(portalDir, join(REPO, 'assets'));
  const out = page('Matemática · Síntesis 2S 2026', body, ['core.js', 'portal.js'], assets);
  mkdirSync(portalDir, { recursive: true });
  writeFileSync(join(portalDir, 'index.html'), out, 'utf8');
}

const infos = UNITS.map(buildUnit);
buildPortal(infos);
console.log('ok', infos.map((i) => [i.id, i.total, i.lessons]));
