/* lab-clasificador.js · clasificador de escenarios con explicación por opción */
(() => {
  "use strict";
  const { $$, el, store } = window.Core;
  const data = JSON.parse(document.getElementById("unit-data").textContent);
  function build(host) {
    const cfg = data.labs[host.dataset.labId]; if (!cfg) return;
    const label = (id) => cfg.options.find((o) => o.id === id);
    const state = new Map();
    const score = el("p", { class: "meter", role: "status" });
    const upd = () => { const ok = [...state.values()].filter(Boolean).length; score.textContent = `Aciertos: ${ok} de ${cfg.items.length} · Respondidas: ${state.size}`; };
    const items = cfg.items.map((it, i) => {
      const name = `${cfg.id}-${i}`;
      const out = el("p", { class: "feedback", role: "status" });
      const opts = cfg.options.map((o) => {
        const r = el("input", { type: "radio", name, value: o.id });
        const lab = el("label", { class: "opt" }, r, el("span", { text: o.label }));
        r.addEventListener("change", () => {
          const good = o.id === it.answer;
          state.set(i, good);
          opts.forEach((x) => { x.lab.classList.toggle("is-ok", x.id === it.answer && x.r.checked); x.lab.classList.toggle("is-bad", x.r.checked && x.id !== it.answer); });
          out.className = "feedback " + (good ? "ok" : "bad");
          out.textContent = good ? `Correcto: es ${o.label.toLowerCase()}. ${it.why}` : `No es ${o.label.toLowerCase()}: ${o.def} En este caso, ${it.why.charAt(0).toLowerCase() + it.why.slice(1)}`;
          upd();
        });
        return { id: o.id, r, lab };
      });
      return el("div", { class: "qitem" }, el("fieldset", null, el("legend", { text: it.text }), opts.map((o) => o.lab)), out);
    });
    const reset = el("button", { type: "button", class: "btn", text: "Reiniciar" });
    reset.addEventListener("click", () => { host.replaceChildren(); build(host); });
    host.append(el("p", { text: cfg.intro }), ...items, el("div", { class: "actions" }, reset), score);
    upd();
  }
  $$('[data-lab="clasificador"]').forEach(build);
})();
