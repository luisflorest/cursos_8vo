/* tts.js · lector en voz alta (Web Speech API). Fragmentos ≤155 caracteres, sessionId, pausa por cancelación. */
(() => {
  "use strict";
  const { $, $$, store, announce } = window.Core;
  const MAX = 155;
  const synth = window.speechSynthesis;
  const ok = !!synth && typeof window.SpeechSynthesisUtterance === "function";
  if (!ok) { $$("[data-tts]").forEach((n) => { n.hidden = true; }); return; }

  function hard(p) { const o = []; for (let i = 0; i < p.length; i += MAX) o.push(p.slice(i, i + MAX)); return o; }
  function splitLong(s) {
    const res = []; let cur = "";
    for (const part of s.split(/(?<=,)\s+/)) {
      if (part.length > MAX) {
        if (cur.trim()) { res.push(cur.trim()); cur = ""; }
        let w = "";
        for (const word of part.split(" ")) { if ((w + " " + word).trim().length > MAX) { if (w) res.push(w.trim()); w = word; } else w = (w + " " + word).trim(); }
        if (w) res.push(w);
      } else if ((cur + " " + part).trim().length > MAX) { res.push(cur.trim()); cur = part; } else cur = (cur + " " + part).trim();
    }
    if (cur.trim()) res.push(cur.trim());
    return res.flatMap((x) => (x.length > MAX ? hard(x) : [x]));
  }
  function chunk(text) {
    const clean = String(text).replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    const sentences = clean.match(/[^.!?…;:]+[.!?…;:]*\s*/g) || [clean];
    const out = []; let cur = "";
    const push = () => { if (cur.trim()) out.push(cur.trim()); cur = ""; };
    for (const s of sentences) {
      if (s.length > MAX) { push(); out.push(...splitLong(s.trim())); continue; }
      if ((cur + s).trim().length > MAX) push();
      cur += s;
    }
    push();
    return out;
  }

  const BLOCK = "h2,h3,h4,p,li,blockquote,figcaption,.scene";
  const insideClosed = (n) => { for (let d = n.closest("details"); d; d = d.parentElement?.closest("details")) if (!d.open) return true; return false; };
  const blocksIn = (scope) => $$(BLOCK, scope).filter((n) => !n.closest('[data-tts-skip="true"]') && !n.closest("[hidden]") && !insideClosed(n) && !n.querySelector(BLOCK) && n.textContent.trim());
  const textOf = (n) => { let t = (n.innerText || n.textContent).replace(/\s+/g, " ").trim(); if (!/[.!?…:;]$/.test(t)) t += "."; return t; };

  const ui = store("emilio-ui");
  const article = $("article");
  const el = { main: $("#tts-main"), stop: $("#tts-stop"), rate: $("#tts-rate"), status: $("#tts-status"), sec: $("#tts-sec"), pos: $("#tts-pos"), prog: $("#tts-prog"), prev: $("#tts-prev"), next: $("#tts-next"), voice: $("#tts-voice") };
  let state = "idle", blocks = [], texts = [], cache = [], pos = { b: 0, c: 0 }, session = 0, current = null, voice = null, hl = null;
  let rate = Number(ui.read().rate) || 1;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pickVoice() {
    const vs = synth.getVoices().filter((v) => /^es/i.test(v.lang));
    const score = (v) => (/natural|neural|online/i.test(v.name) ? 100 : 0) + (/^es[-_]CL/i.test(v.lang) ? 30 : /^es[-_]419/i.test(v.lang) ? 20 : /^es[-_](ES|MX|US|AR)/i.test(v.lang) ? 15 : 10) + (v.localService ? 1 : 0);
    voice = vs.sort((a, b) => score(b) - score(a))[0] || null;
    if (el.voice) el.voice.textContent = voice ? "Voz: " + voice.name : "Voz: la del sistema";
  }
  pickVoice();
  synth.addEventListener?.("voiceschanged", pickVoice);

  function paint() {
    const active = state !== "idle";
    el.main.textContent = state === "playing" ? "Pausar" : state === "paused" ? "Continuar" : "Escuchar";
    el.main.setAttribute("aria-label", state === "playing" ? "Pausar lectura" : state === "paused" ? "Continuar lectura" : "Escuchar el contenido");
    el.stop.hidden = !active;
    el.status.hidden = !active;
    if (active && blocks[pos.b]) {
      const sec = blocks[pos.b].closest("section")?.querySelector("h2")?.textContent || "";
      el.sec.textContent = sec;
      el.pos.textContent = `Párrafo ${Math.min(pos.b + 1, blocks.length)} de ${blocks.length}`;
      el.prog.max = blocks.length; el.prog.value = pos.b + 1;
    }
  }
  function mark(i) {
    hl?.classList.remove("is-tts-reading");
    hl = blocks[i] || null;
    if (!hl) return;
    hl.classList.add("is-tts-reading");
    const r = hl.getBoundingClientRect();
    if (r.top < 150 || r.bottom > innerHeight - 40) hl.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  }
  function speak() {
    if (state !== "playing") return;
    if (pos.b >= blocks.length) return finish();
    const ch = (cache[pos.b] ||= chunk(texts[pos.b]));
    if (pos.c >= ch.length) { pos.b++; pos.c = 0; return speak(); }
    mark(pos.b); paint();
    const sid = session;
    const u = new SpeechSynthesisUtterance(ch[pos.c]);
    u.lang = voice?.lang || "es-CL"; if (voice) u.voice = voice; u.rate = rate;
    u.onend = () => { if (sid !== session) return; pos.c++; speak(); };
    u.onerror = (ev) => { if (sid !== session) return; if (ev.error === "canceled" || ev.error === "interrupted") return; announce("No se pudo reproducir el audio."); stop(); };
    current = u; /* referencia viva: evita recolección prematura */
    synth.speak(u);
  }
  const later = () => setTimeout(speak, 60);
  function firstVisible(list) { const i = list.findIndex((n) => n.getBoundingClientRect().bottom > 150); return i < 0 ? 0 : i; }
  function start(scope, atVisible) {
    session++; synth.cancel();
    blocks = blocksIn(scope); texts = blocks.map(textOf); cache = [];
    if (!blocks.length) { announce("No hay texto para leer."); return; }
    pos = { b: atVisible ? firstVisible(blocks) : 0, c: 0 };
    state = "playing"; paint(); announce("Lectura iniciada"); later();
  }
  function pause() { if (state !== "playing") return; session++; synth.cancel(); state = "paused"; paint(); announce("Lectura en pausa"); }
  function resume() { if (state !== "paused") return; session++; state = "playing"; paint(); announce("Lectura reanudada"); later(); }
  function stop() { session++; synth.cancel(); state = "idle"; hl?.classList.remove("is-tts-reading"); hl = null; current = null; paint(); announce("Lectura detenida"); el.main.focus(); }
  function finish() { session++; state = "idle"; hl?.classList.remove("is-tts-reading"); hl = null; current = null; paint(); announce("Lectura terminada"); }
  function jump(d) {
    if (state === "idle") return;
    session++; synth.cancel();
    pos = { b: Math.max(0, Math.min(blocks.length - 1, pos.b + d)), c: 0 };
    mark(pos.b); paint();
    if (state === "playing") later();
  }

  el.main.addEventListener("click", () => { if (state === "idle") start(article, true); else if (state === "playing") pause(); else resume(); });
  el.stop.addEventListener("click", stop);
  el.prev.addEventListener("click", () => jump(-1));
  el.next.addEventListener("click", () => jump(1));
  el.rate.value = String(rate);
  el.rate.addEventListener("change", () => { rate = Number(el.rate.value) || 1; ui.update((o) => { o.rate = rate; }); if (state === "playing") { session++; synth.cancel(); later(); } });
  $$("[data-tts-section]").forEach((b) => b.addEventListener("click", () => { const s = $("#lesson-" + b.dataset.ttsSection); if (s) start(s, false); }));
  addEventListener("pagehide", () => { session++; synth.cancel(); });
  paint();
  window.TTS = Object.freeze({ chunk, MAX });
})();
