/* persist.js · refuerza el guardado de avance: almacenamiento persistente + respaldo en archivo. Solo DOM APIs. */
(() => {
  "use strict";
  const PREFIX = "emilio-";
  const FILE = "respaldo-estudio-emilio.json";
  try { navigator.storage?.persist?.(); } catch { /* sin soporte */ }

  const keys = () => { const o = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(PREFIX)) o.push(k); } } catch { /* bloqueado */ } return o; };
  const css = document.createElement("style");
  css.textContent = `
  .bk-btn{position:fixed;left:.75rem;bottom:.75rem;z-index:90;font:600 .85rem system-ui,sans-serif;padding:.5rem .8rem;border-radius:999px;border:1px solid #8a8070;background:#fffdf8;color:#231e17;cursor:pointer;box-shadow:0 2px 8px rgb(0 0 0/.2)}
  .bk-btn:focus-visible,.bk-dlg button:focus-visible{outline:3px solid #1b5fd0;outline-offset:2px}
  .bk-dlg{border:1px solid #8a8070;border-radius:14px;padding:1.1rem 1.25rem;max-width:min(30rem,calc(100vw - 1.5rem));background:#fffdf8;color:#231e17;font:1rem/1.5 system-ui,sans-serif}
  .bk-dlg::backdrop{background:rgb(0 0 0/.45)} .bk-dlg h2{margin:0 0 .5rem;font-size:1.2rem} .bk-dlg p{margin:.4rem 0}
  .bk-dlg .row{display:flex;flex-wrap:wrap;gap:.5rem;margin:.8rem 0}
  .bk-dlg button{font:600 .9rem system-ui,sans-serif;padding:.55rem .9rem;border-radius:10px;border:1px solid #8a8070;background:#fffdf8;color:#231e17;cursor:pointer;min-height:2.5rem}
  .bk-dlg button.main{background:#8c3a1b;border-color:#8c3a1b;color:#fffdf8} .bk-dlg .msg{font-weight:600;min-height:1.4rem}
  @media (prefers-color-scheme:dark){.bk-btn,.bk-dlg,.bk-dlg button{background:#1e1a15;color:#efe8da;border-color:#6b6253}.bk-dlg button.main{background:#f0a47e;color:#1b1109;border-color:#f0a47e}}
  @media print{.bk-btn,.bk-dlg{display:none!important}}`;
  document.head.append(css);

  const btn = document.createElement("button"); btn.type = "button"; btn.className = "bk-btn"; btn.textContent = "Respaldo"; btn.setAttribute("aria-haspopup", "dialog");
  const dlg = document.createElement("dialog"); dlg.className = "bk-dlg"; dlg.setAttribute("aria-labelledby", "bk-t"); dlg.setAttribute("closedby", "any");
  const h = document.createElement("h2"); h.id = "bk-t"; h.textContent = "Respaldo de tu estudio";
  const p1 = document.createElement("p"); p1.textContent = "Tus respuestas y tu avance se guardan solos en este navegador, aunque cierres la pestaña. Si cambias de computador o de celular, o borras el historial, descarga una copia y restáurala después.";
  const msg = document.createElement("p"); msg.className = "msg"; msg.setAttribute("role", "status");
  const row = document.createElement("div"); row.className = "row";
  const dl = document.createElement("button"); dl.type = "button"; dl.className = "main"; dl.textContent = "Descargar copia";
  const rs = document.createElement("button"); rs.type = "button"; rs.textContent = "Restaurar copia";
  const cl = document.createElement("button"); cl.type = "button"; cl.textContent = "Cerrar";
  const file = document.createElement("input"); file.type = "file"; file.accept = "application/json,.json"; file.hidden = true;
  row.append(dl, rs, cl); dlg.append(h, p1, row, msg, file);
  document.body.append(btn, dlg);

  const say = (t) => { msg.textContent = t; };
  btn.addEventListener("click", () => { say(keys().length ? "Hay avance guardado en este navegador." : "Todavía no hay avance guardado."); dlg.showModal(); });
  cl.addEventListener("click", () => dlg.close());
  dl.addEventListener("click", () => {
    const data = {};
    for (const k of keys()) data[k] = localStorage.getItem(k);
    const blob = new Blob([JSON.stringify({ app: "estudio-emilio", version: 1, fecha: new Date().toISOString(), data })], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = FILE; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    say(`Copia descargada (${Object.keys(data).length} registros).`);
  });
  rs.addEventListener("click", () => file.click());
  file.addEventListener("change", async () => {
    const f = file.files?.[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text());
      if (j.app !== "estudio-emilio" || !j.data || typeof j.data !== "object") throw new Error("formato");
      let n = 0;
      for (const [k, v] of Object.entries(j.data)) if (k.startsWith(PREFIX) && typeof v === "string") { localStorage.setItem(k, v); n++; }
      say(`Copia restaurada (${n} registros). Recargando…`); setTimeout(() => location.reload(), 700);
    } catch { say("Ese archivo no es una copia válida."); }
    file.value = "";
  });
})();
