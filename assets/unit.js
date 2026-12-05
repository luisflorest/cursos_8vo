/* unit.js · ejercicios, avance, secciones leídas. Solo DOM APIs. */
(() => {
  "use strict";
  const { $, $$, el, store } = window.Core;
  const data = JSON.parse($("#unit-data").textContent);
  const unit = data.unit;
  const st = store("emilio-lenguaje-v3:" + unit.id);
  const exMap = new Map();
  unit.lessons.forEach((l, li) => (l.exercises || []).forEach((e) => exMap.set(e.id, { e, li })));
  const isDone = (id) => !!st.read().done?.[id];
  let drafts = st.read().drafts || {};
  let draftTimer;

  const hintBox = (c) => el("details", { class: "hint-box" }, el("summary", { text: "Pista" }), el("p", { text: c.hint || "" }));
  const solution = (c) => el("details", null, el("summary", { text: "Ver solución paso a paso" }),
    el("p", { text: c.why || "" }), c.pasosSolucion?.length ? el("ol", null, c.pasosSolucion.map((p) => el("li", { text: p }))) : null);
  const fb = () => el("p", { class: "feedback", role: "status" });
  const setFb = (n, ok, msg) => { n.className = "feedback " + (ok ? "ok" : "bad"); n.textContent = msg; };

  function matchesNumber(value, expected, tolerance = 1e-7) {
    const input = String(value).trim().replace(/\u2212/g, "-");
    const candidates = [];
    if (/^[+-]?\d+(?:[.,]\d+)?$/.test(input)) candidates.push(Number(input.replace(",", ".")));
    if (/^[+-]?\d{1,3}(?:[.\u00a0 ]\d{3})+(?:,\d+)?$/.test(input)) candidates.push(Number(input.replace(/[.\u00a0 ]/g, "").replace(",", ".")));
    return candidates.some((candidate) => Math.abs(candidate - Number(expected)) < tolerance);
  }

  function buildFieldRows(e, c, ci) {
    const wrap = el("div");
    const rows = [];
    c.fields.forEach((f, fi) => {
      const name = `${e.id}-${ci}-${fi}`;
      if (f.kind === "number") {
        const input = el("input", { type: "text", id: name, inputmode: "decimal", autocomplete: "off", spellcheck: "false" });
        wrap.append(el("div", { class: "field-row" }, el("label", { for: name, text: f.label }), input));
        rows.push({ control: input, ok: () => input.value.trim() !== "" && matchesNumber(input.value, f.answer, f.tolerance), has: () => input.value.trim() !== "", mark: (g) => { input.setAttribute("aria-invalid", String(!g)); } });
      } else {
        const opts = f.options.map((o, oi) => {
          const r = el("input", { type: "radio", name, value: String(oi) });
          return { lab: el("label", { class: "opt" }, r, el("span", { text: o })), r, oi };
        });
        wrap.append(el("fieldset", null, el("legend", { text: f.label }), opts.map((o) => o.lab)));
        rows.push({
          ok: () => opts.some((o) => o.r.checked && o.oi === f.answer),
          has: () => opts.some((o) => o.r.checked),
          mark: () => opts.forEach((o) => { o.lab.classList.toggle("is-ok", o.r.checked && o.oi === f.answer); o.lab.classList.toggle("is-bad", o.r.checked && o.oi !== f.answer); }),
        });
      }
    });
    return { wrap, rows };
  }

  function gradeCase(wrap, rows, c, finish) {
    const out = fb();
    const check = el("button", { type: "button", class: "btn btn-primary", text: "Comprobar" });
    check.addEventListener("click", () => {
      if (!rows.every((r) => r.has())) { setFb(out, false, "Responde todas las preguntas antes de comprobar."); return; }
      const res = rows.map((r) => r.ok());
      rows.forEach((r, i) => r.mark(res[i]));
      const all = res.every(Boolean);
      setFb(out, all, all ? "Correcto. " + (c.why || "") : `Tienes ${res.filter(Boolean).length} de ${res.length} bien. Revisa las marcadas en rojo y prueba otra vez.`);
      if (!all) wrap.querySelector(".hint-box")?.setAttribute("open", "");
      finish(all);
    });
    wrap.append(el("div", { class: "actions" }, check), out, hintBox(c), solution(c));
    return wrap;
  }

  function caseFields(e, c, ci, finish) {
    const { wrap, rows } = buildFieldRows(e, c, ci);
    return gradeCase(wrap, rows, c, finish);
  }

  function boxValues(rows) {
    return rows.slice(0, 5).map((r) => {
      if (!r.control) return null;
      const value = r.control.value.trim().replace(/\u2212/g, "-").replace(",", ".");
      return /^[+-]?\d+(?:\.\d+)?$/.test(value) ? Number(value) : null;
    });
  }

  function caseBoxBuild(e, c, ci, finish) {
    const { wrap, rows } = buildFieldRows(e, c, ci);
    const panel = el("div", { class: "lab-math-builder" });
    wrap.prepend(panel);
    const canDraw = () => window.LabMath && typeof window.LabMath.boxPlot === "function";
    const draw = () => {
      if (!canDraw()) return;
      const values = boxValues(rows);
      if (values.every((item, i) => item !== null && (i === 0 || item >= values[i - 1]))) window.LabMath.boxPlot(panel, values);
      else panel.textContent = "Completa los cinco valores ordenados de menor a mayor para dibujar el cajón.";
    };
    rows.slice(0, 5).forEach((r) => r.control?.addEventListener("input", draw));
    draw();
    setTimeout(() => { draw(); if (canDraw()) window.LabMath.register(draw); }, 0);
    return gradeCase(wrap, rows, c, finish);
  }

  function caseOrder(e, c, ci, finish) {
    const chosen = [];
    const wrap = el("div");
    const itemsBox = el("div", { class: "order-items" });
    const list = el("ol", { class: "order-chosen", "aria-label": "Tu orden" });
    const out = fb();
    const btns = c.items.map((t, i) => {
      const b = el("button", { type: "button", class: "btn", text: t });
      b.addEventListener("click", () => { if (chosen.length >= c.items.length) return; chosen.push(i); redraw(); });
      return b;
    });
    const undo = el("button", { type: "button", class: "btn", text: "Quitar el último" });
    const reset = el("button", { type: "button", class: "btn", text: "Reiniciar" });
    const redraw = () => {
      btns.forEach((b, i) => { b.disabled = chosen.includes(i); });
      list.replaceChildren(...chosen.map((i) => el("li", { text: c.items[i] })));
      out.textContent = ""; out.className = "feedback";
      if (chosen.length === c.items.length) {
        const ok = chosen.every((v, k) => v === c.answer[k]);
        setFb(out, ok, ok ? "Correcto. " + (c.why || "") : "Ese orden no es el correcto. Quita el último o reinicia e inténtalo de nuevo.");
        finish(ok);
      }
    };
    undo.addEventListener("click", () => { chosen.pop(); redraw(); });
    reset.addEventListener("click", () => { chosen.length = 0; redraw(); });
    itemsBox.append(...btns);
    wrap.append(itemsBox, list, el("div", { class: "actions" }, undo, reset), out, hintBox(c), solution(c));
    redraw();
    return wrap;
  }

  function caseWritten(e, c, ci, finish) {
    const key = `${e.id}-${ci}`;
    const ta = el("textarea", { id: key + "-ta", "aria-label": "Tu respuesta", placeholder: "Escribe aquí tu respuesta" });
    ta.value = drafts[key] || "";
    const flush = () => { clearTimeout(draftTimer); st.update((o) => { o.drafts = drafts; }); };
    ta.addEventListener("input", () => { drafts[key] = ta.value; clearTimeout(draftTimer); draftTimer = setTimeout(flush, 400); });
    ta.addEventListener("blur", flush);
    addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
    const crit = (c.rubric || "").split(/;\s*/).map((s) => s.trim()).filter(Boolean);
    const checks = crit.map((t, i) => { const cb = el("input", { type: "checkbox", id: `${key}-r${i}` }); cb.addEventListener("change", () => finish(checks.every((x) => x.checked))); return cb; });
    const panel = el("div", { hidden: true },
      el("p", { text: "Marca cada criterio que tu respuesta cumple:" }),
      el("div", null, crit.map((t, i) => el("label", { class: "opt", for: `${key}-r${i}` }, checks[i], el("span", { text: t })))),
      el("details", null, el("summary", { text: "Ver respuesta modelo" }), el("p", { text: c.why || "" }), c.pasosSolucion?.length ? el("ol", null, c.pasosSolucion.map((p) => el("li", { text: p }))) : null));
    const show = el("button", { type: "button", class: "btn btn-primary", text: "Revisar con la rúbrica", "aria-expanded": "false" });
    show.addEventListener("click", () => { panel.hidden = !panel.hidden; show.setAttribute("aria-expanded", String(!panel.hidden)); });
    return el("div", { class: "field-row" }, el("label", { for: key + "-ta", text: "Tu respuesta" }), ta, el("div", { class: "actions" }, show), panel, hintBox(c));
  }

  function buildExercise(host) {
    const { e } = exMap.get(host.dataset.ex);
    const body = $(".ex-body", host);
    const flags = e.cases.map(() => false);
    const mark = () => {
      const all = flags.every(Boolean);
      if (all && !isDone(e.id)) st.update((o) => { (o.done ||= {})[e.id] = true; });
      host.dataset.state = all || isDone(e.id) ? "done" : "open";
      const t = $("h4", host);
      let b = $(".badge", t);
      if (host.dataset.state === "done" && !b) t.append(el("span", { class: "badge", text: "✓ Lograda" }));
      if (host.dataset.state !== "done" && b) b.remove();
      updateAll();
    };
    e.cases.forEach((c, ci) => {
      const finish = (ok) => { flags[ci] = ok; mark(); };
      const node = c.kind === "order" ? caseOrder(e, c, ci, finish) : c.kind === "written" ? caseWritten(e, c, ci, finish) : c.kind === "boxBuild" ? caseBoxBuild(e, c, ci, finish) : caseFields(e, c, ci, finish);
      if (c.label) body.append(el("p", { class: "meter", text: c.label }));
      body.append(node);
    });
    if (isDone(e.id)) { host.dataset.state = "done"; $("h4", host).append(el("span", { class: "badge", text: "✓ Lograda" })); }
  }

  function updateAll() {
    const done = st.read().done || {};
    const read = st.read().read || {};
    let td = 0, tt = 0;
    unit.lessons.forEach((l, li) => {
      const ex = l.exercises || [];
      const d = ex.filter((e) => done[e.id]).length;
      td += d; tt += ex.length;
      $$(`[data-lesson-count="${li}"]`).forEach((n) => { n.textContent = `${d} de ${ex.length} actividades`; });
      $$(`[data-lesson-prog="${li}"]`).forEach((p) => { p.max = ex.length || 1; p.value = d; });
      $$(`[data-nav-count="${li}"]`).forEach((n) => { n.textContent = `${d}/${ex.length}`; });
      $$(`[data-nav-mark="${li}"]`).forEach((n) => { n.textContent = read[li] ? "✓" : ""; });
      $$(`[data-nav-sr="${li}"]`).forEach((n) => { n.textContent = read[li] ? " (leída)" : ""; });
      $$(`[data-read-toggle="${li}"]`).forEach((b) => { b.setAttribute("aria-pressed", String(!!read[li])); b.textContent = read[li] ? "✓ Sección leída" : "Marcar sección leída"; });
    });
    $$("[data-total-done]").forEach((n) => { n.textContent = String(td); });
    $$("[data-total-prog]").forEach((p) => { p.max = tt || 1; p.value = td; });
    const rn = Object.values(read).filter(Boolean).length;
    $$("[data-read-count]").forEach((n) => { n.textContent = String(rn); });
  }

  function init() {
    $$("[data-ex]").forEach(buildExercise);
    $$("[data-read-toggle]").forEach((b) => b.addEventListener("click", () => {
      const li = b.dataset.readToggle;
      st.update((o) => { o.read ||= {}; o.read[li] = !o.read[li]; });
      updateAll();
    }));
    $$("[data-video]").forEach((b) => b.addEventListener("click", () => {
      const box = b.closest(".video-facade");
      const f = el("iframe", { src: `https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0`, title: b.dataset.title || "Video", allow: "autoplay; encrypted-media; picture-in-picture", allowfullscreen: true, loading: "lazy" });
      box.replaceChildren(f); f.focus();
    }));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        for (const en of entries) if (en.isIntersecting) {
          const id = en.target.id;
          $$(".nav-list a").forEach((a) => { if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "location"); else if (a.getAttribute("href")?.startsWith("#lesson-")) a.removeAttribute("aria-current"); });
          st.update((o) => { o.last = id; });
        }
      }, { rootMargin: "-25% 0px -65% 0px" });
      $$("article > section.lesson").forEach((s) => io.observe(s));
    }
    updateAll();
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
