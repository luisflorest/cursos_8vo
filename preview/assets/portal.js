/* portal.js · escritorio de entrada: destaca la unidad activa según el avance guardado */
(() => {
  "use strict";
  const { $$, store } = window.Core;
  let best = null, bestScore = -1;
  $$("[data-unit-card]").forEach((card) => {
    const id = card.dataset.unitCard, total = Number(card.dataset.total);
    const s = store("emilio-lenguaje-v3:" + id).read();
    const done = Object.keys(s.done || {}).length, read = Object.values(s.read || {}).filter(Boolean).length;
    card.querySelector("[data-card-done]").textContent = String(done);
    const p = card.querySelector("progress"); p.max = total; p.value = done;
    card.querySelector("[data-card-read]").textContent = String(read);
    const link = card.querySelector("a.btn-primary");
    if (s.last) { link.href = card.dataset.href + "#" + s.last; link.textContent = done ? "Continuar donde quedé" : "Abrir cuadernillo"; }
    const score = done + read;
    if (done < total && score > bestScore) { bestScore = score; best = card; }
  });
  if (best && bestScore > 0) { best.classList.add("is-active"); const tag = best.querySelector("[data-active-tag]"); if (tag) tag.hidden = false; }
})();
