/* lab-glosario.js · glosario con conmutador Tabla / Flashcards (ítems dominados persistidos) */
(() => {
  "use strict";
  const { $$, el, store } = window.Core;
  const data = JSON.parse(document.getElementById("unit-data").textContent);
  const st = store("emilio-lenguaje-v3:" + data.unit.id);
  function build(host) {
    const g = data.glossary; if (!g) return;
    const saved = st.read().glosario || {};
    let mode = saved.mode || "tabla", hideDone = !!saved.hideDone;
    const mastered = new Set(saved.mastered || []);
    const persist = () => st.update((o) => { o.glosario = { mode, hideDone, mastered: [...mastered] }; });
    const bT = el("button", { type: "button", class: "btn", text: "Tabla" });
    const bF = el("button", { type: "button", class: "btn", text: "Flashcards" });
    const count = el("span", { class: "meter", role: "status" });
    const hide = el("input", { type: "checkbox", id: "gl-hide" });
    hide.checked = hideDone;
    const table = el("div", { class: "table-wrap" }, el("table", { class: "glossary" },
      el("caption", { class: "sr-only", text: "Glosario de la unidad" }),
      el("thead", null, el("tr", null, ["Término", "Definición", "Ejemplo"].map((t) => el("th", { scope: "col", text: t })))),
      el("tbody", null, g.map((x) => el("tr", null, el("th", { scope: "row", text: x.t }), el("td", { text: x.d }), el("td", { text: x.e || "" }))))));
    const cards = el("div", { class: "cards" });
    const drawCards = () => {
      cards.replaceChildren();
      g.forEach((x, i) => {
        const done = mastered.has(x.t);
        if (hideDone && done) return;
        const def = el("p", { hidden: true }, el("span", { text: x.d }), x.e ? el("small", { class: "meter", text: " Ejemplo: " + x.e }) : null);
        const show = el("button", { type: "button", class: "btn", "aria-expanded": "false", text: "Mostrar definición" });
        show.addEventListener("click", () => { def.hidden = !def.hidden; show.setAttribute("aria-expanded", String(!def.hidden)); show.textContent = def.hidden ? "Mostrar definición" : "Ocultar definición"; });
        const cb = el("input", { type: "checkbox", id: "gl-m-" + i }); cb.checked = done;
        cb.addEventListener("change", () => { cb.checked ? mastered.add(x.t) : mastered.delete(x.t); persist(); paint(); });
        cards.append(el("div", { class: "flash" + (done ? " mastered" : "") }, el("span", { class: "term", text: x.t }), el("div", null, show), def, el("label", { for: "gl-m-" + i }, cb, " Lo domino")));
      });
    };
    const paint = () => {
      bT.setAttribute("aria-pressed", String(mode === "tabla")); bF.setAttribute("aria-pressed", String(mode === "flash"));
      table.hidden = mode !== "tabla"; cards.hidden = mode !== "flash"; flashBar.hidden = mode !== "flash";
      count.textContent = `Dominados: ${mastered.size} de ${g.length}`;
      if (mode === "flash") drawCards();
    };
    bT.addEventListener("click", () => { mode = "tabla"; persist(); paint(); });
    bF.addEventListener("click", () => { mode = "flash"; persist(); paint(); });
    hide.addEventListener("change", () => { hideDone = hide.checked; persist(); paint(); });
    const flashBar = el("div", { class: "actions" }, el("label", { for: "gl-hide" }, hide, " Ocultar los que ya domino"));
    host.append(el("div", { class: "actions seg", role: "group", "aria-label": "Vista del glosario" }, bT, bF, count), flashBar, table, cards);
    paint();
  }
  $$('[data-lab="glosario"]').forEach(build);
})();
