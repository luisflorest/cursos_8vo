/* lab-constructor.js · constructor de texto argumentativo con salida copiable (Markdown) */
(() => {
  "use strict";
  const { $, $$, el, store, announce } = window.Core;
  const data = JSON.parse(document.getElementById("unit-data").textContent);
  const st = store("emilio-lenguaje-v3:" + data.unit.id);
  const words = (s) => (s.trim().match(/\S+/g) || []).length;
  function build(host) {
    const cfg = data.labs[host.dataset.labId]; if (!cfg) return;
    const saved = st.read().labs?.[cfg.id] || {};
    const inputs = {};
    const rows = cfg.fields.map((f) => {
      const id = `${cfg.id}-${f.id}`;
      const ctl = f.kind === "select"
        ? el("select", { id }, el("option", { value: "", text: "Elige un conector…" }), f.options.map((o) => el("option", { value: o, text: o })))
        : f.kind === "area" ? el("textarea", { id, rows: 3 }) : el("input", { id, type: "text" });
      ctl.value = saved[f.id] || "";
      inputs[f.id] = ctl;
      return el("div", { class: "field-row" }, el("label", { for: id, text: f.label }), f.hint ? el("small", { class: "meter", text: f.hint }) : null, ctl);
    });
    const checks = [
      ["El título es una afirmación (sin signos de pregunta)", (v) => words(v.titulo) >= 3 && !/[?¿]/.test(v.titulo)],
      ["La introducción presenta el tema y explica por qué es polémico", (v) => words(v.intro) >= 15],
      ["La tesis está formulada como afirmación", (v) => words(v.tesis) >= 4 && !/[?¿]/.test(v.tesis)],
      ["Hay dos argumentos distintos", (v) => words(v.arg1) >= 5 && words(v.arg2) >= 5 && v.arg1.trim().toLowerCase() !== v.arg2.trim().toLowerCase()],
      ["La conclusión parte con un conector conclusivo", (v) => !!v.conector],
      ["La conclusión reafirma la tesis con otras palabras y resume", (v) => words(v.conclusion) >= 8],
    ];
    const list = el("ul", { class: "check-list" }, checks.map(([t]) => el("li", { text: t })));
    const out = el("pre", { class: "output", id: cfg.id + "-out", tabindex: "0", "aria-label": "Texto armado en formato Markdown" });
    const status = el("p", { class: "feedback", role: "status" });
    const vals = () => Object.fromEntries(Object.entries(inputs).map(([k, n]) => [k, n.value]));
    const cap = (s) => s.trim().replace(/^./, (c) => c.toUpperCase());
    const render = () => {
      const v = vals();
      checks.forEach(([, fn], i) => list.children[i].classList.toggle("on", fn(v)));
      const end = (s) => { const t = s.trim(); return /[.!?]$/.test(t) ? t : t + "."; };
      out.textContent = [
        `# ${cap(v.titulo) || "Título (tu tesis)"}`, "",
        `**Introducción.** ${end(cap(v.intro)) || "…"}`, "",
        `**Desarrollo.** Tesis: ${end(cap(v.tesis)) || "…"} Primer argumento: ${end(cap(v.arg1)) || "…"} Segundo argumento: ${end(cap(v.arg2)) || "…"}`, "",
        `**Conclusión.** ${v.conector ? v.conector + ", " : ""}${end(v.conclusion) || "…"}`,
      ].join("\n");
      st.update((o) => { (o.labs ||= {})[cfg.id] = v; });
    };
    Object.values(inputs).forEach((n) => n.addEventListener("input", render));
    Object.values(inputs).forEach((n) => n.addEventListener("change", render));
    const copy = el("button", { type: "button", class: "btn btn-primary", text: "Copiar texto" });
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(out.textContent); status.className = "feedback ok"; status.textContent = "Texto copiado."; }
      catch { const r = document.createRange(); r.selectNodeContents(out); const s = getSelection(); s.removeAllRanges(); s.addRange(r); status.className = "feedback"; status.textContent = "Selecciónalo y cópialo con Ctrl C."; }
    });
    host.append(el("p", { text: cfg.intro }), ...rows,
      el("h4", { text: "Chequeo rápido (orientativo)" }), list,
      el("h4", { text: "Tu texto" }), out, el("div", { class: "actions" }, copy), status);
    render();
  }
  $$('[data-lab="constructor"]').forEach(build);
})();
