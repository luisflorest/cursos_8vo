/* core.js · utilidades comunes, tema, confort de lectura, buscador. Solo DOM APIs. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  function el(tag, props, ...kids) {
    const n = document.createElement(tag);
    if (props) for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "dataset") Object.assign(n.dataset, v);
      else if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2), v);
      else if (v === true) n.setAttribute(k, "");
      else n.setAttribute(k, v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) n.append(c.nodeType ? c : document.createTextNode(c));
    return n;
  }

  function store(key) {
    const read = () => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } };
    const write = (o) => { try { localStorage.setItem(key, JSON.stringify(o)); } catch { /* modo privado */ } };
    return Object.freeze({
      read, write,
      update(fn) { const o = read(); fn(o); write(o); return o; },
    });
  }

  const ui = store("emilio-ui");
  const root = document.documentElement;
  const live = () => $("#live");
  function announce(msg) { const r = live(); if (!r) return; r.textContent = ""; setTimeout(() => { r.textContent = msg; }, 30); }

  /* Tema */
  const resolvedDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  function initTheme() {
    const b = $("#theme-toggle"); if (!b) return;
    const sync = () => { const d = resolvedDark(); b.setAttribute("aria-pressed", String(d)); b.querySelector(".lbl").textContent = d ? "Claro" : "Oscuro"; };
    b.addEventListener("click", () => { const next = resolvedDark() ? "light" : "dark"; root.dataset.theme = next; ui.update((o) => { o.theme = next; }); sync(); });
    sync();
  }

  /* Escala tipográfica y modo foco */
  const SCALES = [0.9, 1, 1.15, 1.3];
  function setScale(v) { root.style.setProperty("--scale", String(v)); ui.update((o) => { o.scale = v; }); }
  function initComfort() {
    const cur = () => Number(getComputedStyle(root).getPropertyValue("--scale")) || 1;
    const step = (d) => { const i = SCALES.reduce((b, s, k) => Math.abs(s - cur()) < Math.abs(SCALES[b] - cur()) ? k : b, 0); setScale(SCALES[Math.max(0, Math.min(SCALES.length - 1, i + d))]); };
    $("#a-minus")?.addEventListener("click", () => step(-1));
    $("#a-reset")?.addEventListener("click", () => setScale(1));
    $("#a-plus")?.addEventListener("click", () => step(1));
    const f = $("#focus-toggle");
    if (f) {
      const apply = (on) => { document.body.classList.toggle("focus-mode", on); f.setAttribute("aria-pressed", String(on)); };
      apply(!!ui.read().focus);
      f.addEventListener("click", () => { const on = !document.body.classList.contains("focus-mode"); apply(on); ui.update((o) => { o.focus = on; }); announce(on ? "Modo foco activado" : "Modo foco desactivado"); });
    }
  }

  /* Progreso de lectura */
  function initReadProgress() {
    const p = $("#read-progress"); if (!p) return;
    const upd = () => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; p.value = max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0; };
    addEventListener("scroll", upd, { passive: true }); upd();
  }

  /* Buscador (Ctrl K) */
  function initSearch() {
    const dlg = $("#search-dialog"); if (!dlg || typeof dlg.showModal !== "function") return;
    let items = [];
    try { items = JSON.parse($("#search-index")?.textContent || "[]"); } catch { items = []; }
    const input = $("input", dlg), list = $("ul", dlg), info = $(".search-info", dlg);
    let sel = -1;
    const render = (q) => {
      list.replaceChildren(); sel = -1;
      const nq = norm(q.trim());
      const hits = (nq ? items.filter((i) => norm(i.t + " " + (i.k || "")).includes(nq)) : items.slice(0, 12)).slice(0, 30);
      info.textContent = hits.length ? hits.length + " resultado" + (hits.length === 1 ? "" : "s") : "Sin resultados";
      for (const h of hits) list.append(el("li", null, el("a", { href: h.a }, el("span", { text: h.t }), el("small", { text: h.k }))));
    };
    const rows = () => $$("a", list);
    const mark = (i) => { const r = rows(); if (!r.length) return; sel = (i + r.length) % r.length; r.forEach((a, k) => a.setAttribute("aria-selected", String(k === sel))); r[sel].scrollIntoView({ block: "nearest" }); };
    const open = () => { if (!dlg.open) { dlg.showModal(); input.value = ""; render(""); input.focus(); } };
    $$("[data-open-search]").forEach((b) => b.addEventListener("click", open));
    addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); dlg.open ? dlg.close() : open(); } });
    input.addEventListener("input", () => render(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); mark(sel + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); mark(sel - 1); }
      else if (e.key === "Enter") { const r = rows(); const a = r[sel >= 0 ? sel : 0]; if (a) { e.preventDefault(); a.click(); } }
    });
    list.addEventListener("click", (e) => { if (e.target.closest("a")) dlg.close(); });
    if (!("closedBy" in HTMLDialogElement.prototype)) dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  /* Navegación móvil (popover nativo) y acordeones sincronizados */
  function initMisc() {
    const pop = $("#nav-pop");
    pop?.addEventListener("click", (e) => { if (e.target.closest("a")) pop.hidePopover?.(); });
    $$("[data-toggle-all]").forEach((b) => {
      const group = $$(b.dataset.toggleAll);
      const sync = () => { const all = group.length && group.every((d) => d.open); b.textContent = all ? "Cerrar todas" : "Abrir todas"; b.setAttribute("aria-expanded", String(all)); };
      b.addEventListener("click", () => { const all = group.every((d) => d.open); group.forEach((d) => { d.open = !all; }); sync(); });
      group.forEach((d) => d.addEventListener("toggle", sync)); sync();
    });
  }

  /* Respaldo y almacenamiento persistente: se carga junto al núcleo en todas las páginas */
  try {
    const me = document.currentScript;
    if (me && me.src) { const ps = document.createElement("script"); ps.src = me.src.replace(/core\.js(\?.*)?$/, "persist.js"); ps.defer = true; document.head.append(ps); }
  } catch { /* sin respaldo */ }

  window.Core = Object.freeze({ $, $$, el, norm, store, announce, initOnce: true });
  const boot = () => { initTheme(); initComfort(); initReadProgress(); initSearch(); initMisc(); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", boot) : boot();
})();
