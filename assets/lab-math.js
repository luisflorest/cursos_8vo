/* lab-math.js · modelos visuales de Matemática: cajón y bigotes, isometrías, Pitágoras y cilindro. Solo DOM APIs. */
(() => {
  "use strict";
  const { $$, el } = window.Core;
  let data;
  try { data = JSON.parse(document.getElementById("unit-data").textContent); } catch { data = null; }
  const painters = [];

  let probe;
  function palette() {
    if (!probe) {
      probe = document.createElement("span");
      probe.style.cssText = "position:absolute;left:-9999px;top:-9999px;width:0;height:0;overflow:hidden;border-top-style:solid;border-top-width:1px";
      document.body.append(probe);
    }
    const get = (varName, prop) => { probe.style[prop] = "var(" + varName + ")"; return getComputedStyle(probe)[prop]; };
    return {
      bg: get("--surface", "backgroundColor"),
      soft: get("--accent-soft", "backgroundColor"),
      ink: get("--ink", "color"),
      muted: get("--muted", "color"),
      accent: get("--accent", "color"),
      ok: get("--ok", "color"),
      line: get("--line", "borderTopColor"),
    };
  }

  function sketch(target, description, draw) {
    const canvas = document.createElement("canvas");
    canvas.width = 1140;
    canvas.height = 390;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", description);
    target.replaceChildren(canvas);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(2, 2);
    ctx.clearRect(0, 0, 570, 195);
    ctx.fillStyle = palette().bg;
    ctx.fillRect(0, 0, 570, 195);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    draw(ctx, palette());
  }

  function line(ctx, points, color, width = 3) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    points.forEach(([x, y], index) => (index ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }

  function dot(ctx, x, y, radius, fill, stroke, width = 2) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function tag(ctx, text, x, y, color) {
    ctx.fillStyle = color;
    ctx.font = "650 16px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
  }

  const titles = ["Mínimo", "C₁", "C₂", "C₃", "Máximo"];

  function boxPlot(target, values, selected = -1) {
    const range = Math.max(1, values[4] - values[0]);
    const x = (value) => 80 + ((value - values[0]) / range) * 410;
    const [min, l, m, r, max] = values.map(x);
    const description = "Diagrama de cajón y bigotes con " + titles.map((t, i) => t + " " + values[i]).join(", ") + ".";
    sketch(target, description, (ctx, P) => {
      line(ctx, [[65, 146], [505, 146]], P.muted, 1.5);
      line(ctx, [[min, 94], [max, 94]], P.accent, 3);
      ctx.fillStyle = P.soft;
      ctx.fillRect(l, 70, r - l, 48);
      ctx.strokeStyle = P.accent;
      ctx.lineWidth = 2;
      ctx.strokeRect(l, 70, r - l, 48);
      for (const [at, top, bottom] of [[min, 84, 104], [m, 70, 118], [max, 84, 104]]) line(ctx, [[at, top], [at, bottom]], P.accent, 3);
      const used = new Set();
      values.forEach((value, index) => {
        const at = x(value);
        if (!used.has(value)) {
          tag(ctx, String(value), at, 171, P.ink);
          dot(ctx, at, 146, value === values[selected] ? 5 : 3, P.accent);
          used.add(value);
        }
        if (index === selected) tag(ctx, titles[index], at, 48, P.accent);
      });
    });
  }

  function pointGrid(target, base, image = [], description = "Plano cartesiano") {
    const xMax = Math.max(5, ...[...base, ...image].map(([x]) => Math.abs(x)));
    const yMax = Math.max(5, ...[...base, ...image].map(([, y]) => Math.abs(y)));
    const size = Math.min(16, 78 / yMax, 208 / xMax);
    const screen = ([x, y]) => [285 + x * size, 97 - y * size];
    const left = Math.floor(Math.min(225 / size, 16));
    const top = Math.floor(79 / size);
    sketch(target, description, (ctx, P) => {
      for (let i = -left; i <= left; i++) line(ctx, [screen([i, -top]), screen([i, top])], P.line, 1);
      for (let i = -top; i <= top; i++) line(ctx, [screen([-left, i]), screen([left, i])], P.line, 1);
      line(ctx, [screen([-left, 0]), screen([left, 0])], P.muted, 1.5);
      line(ctx, [screen([0, -top]), screen([0, top])], P.muted, 1.5);
      const arrow = screen([left, 0]);
      tag(ctx, "x", Math.min(552, arrow[0] + 13), arrow[1], P.muted);
      tag(ctx, "y", 285, 8, P.muted);
      const orig = base.map(screen);
      const moved = image.map(screen);
      if (moved.length) ctx.setLineDash([4, 5]);
      line(ctx, [...orig, orig[0]], moved.length ? P.muted : P.accent, 2.8);
      ctx.setLineDash([]);
      orig.forEach(([x, y], index) => {
        dot(ctx, x, y, 3.5, P.muted, P.muted);
        tag(ctx, "ABC"[index], x + (index === 1 ? 12 : -11), Math.max(9, y - 9), P.muted);
      });
      if (moved.length) {
        line(ctx, moved.length === 3 ? [...moved, moved[0]] : moved, P.accent, 3);
        moved.forEach(([x, y], index) => {
          dot(ctx, x, y, 4, P.accent, P.accent);
          tag(ctx, "ABC"[index] + "′", x + (index === 1 ? 12 : -11), Math.max(9, y - 9), P.accent);
        });
      }
    });
  }

  function switcher(controls, labels, draw) {
    let current = 0;
    const buttons = labels.map((label, index) => {
      const b = el("button", { type: "button", class: "btn", text: label });
      b.addEventListener("click", () => { current = index; update(); });
      controls.append(b);
      return b;
    });
    function update() {
      buttons.forEach((b, index) => b.setAttribute("aria-pressed", String(index === current)));
      draw(current);
    }
    update();
    painters.push(update);
  }

  const renderers = {
    mathBox(controls, board, legend) {
      const values = [2, 4, 7, 9, 13];
      const notes = ["Mínimo: 2.", "Primer cuartil: 4.", "Mediana: 7.", "Tercer cuartil: 9.", "Máximo: 13."];
      switcher(controls, titles, (index) => {
        legend.textContent = notes[index];
        boxPlot(board, values, index);
      });
    },

    isometry(controls, board, legend) {
      const base = [[1, 1], [4, 1], [1, 4]];
      const labels = ["Original", "Traslación", "Reflexión en Y", "Rotación de 90°"];
      const transforms = [null, ([x, y]) => [x - 3, y - 3], ([x, y]) => [-x, y], ([x, y]) => [-y, x]];
      const notes = ["Figura original: A(1,1), B(4,1), C(1,4).", "Tres unidades a la izquierda y tres hacia abajo.", "Se conserva y, cambia el signo de x.", "90° antihorarios alrededor del origen: (x,y) → (−y,x)."];
      switcher(controls, labels, (index) => {
        const moved = transforms[index] ? base.map(transforms[index]) : [];
        legend.textContent = notes[index];
        pointGrid(board, base, moved, notes[index]);
      });
    },

    pythagoras(controls, board, legend) {
      const sides = [[[204, 138], [364, 138]], [[204, 18], [204, 138]], [[204, 18], [364, 138]]];
      const names = ["Cateto 4", "Cateto 3", "Hipotenusa 5"];
      const explanations = ["4² = 16.", "3² = 9.", "5² = 25. Se cumple que 16 + 9 = 25."];
      switcher(controls, names, (index) => {
        legend.textContent = explanations[index];
        sketch(board, names[index] + ". " + explanations[index], (ctx, P) => {
          sides.forEach((side, i) => line(ctx, side, i === index ? P.accent : P.muted, i === index ? 6 : 3));
          line(ctx, [[204, 123], [219, 123], [219, 138]], P.muted, 2);
          tag(ctx, "4", 284, 160, P.ink);
          tag(ctx, "3", 188, 80, P.ink);
          tag(ctx, "5", 299, 65, P.ink);
        });
      });
    },

    cylinder(controls, board, legend) {
      switcher(controls, ["Cilindro", "Desarrollo plano"], (mode) => {
        legend.textContent = mode ? "El largo del rectángulo coincide con 2πr. El ancho es h." : "Hay dos bases circulares iguales. r es el radio y h, la altura.";
        sketch(board, mode ? "Desarrollo plano: dos círculos y un rectángulo" : "Cilindro de radio r y altura h", (ctx, P) => {
          const ellipse = (x, y, rx, ry) => {
            ctx.beginPath();
            ctx.strokeStyle = P.muted;
            ctx.lineWidth = 2;
            ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
            ctx.fillStyle = P.soft;
            ctx.fill();
            ctx.stroke();
          };
          if (mode) {
            ellipse(165, 63, 37, 37);
            ellipse(165, 145, 37, 37);
            ctx.fillStyle = P.soft;
            ctx.fillRect(222, 53, 193, 91);
            ctx.strokeStyle = P.muted;
            ctx.strokeRect(222, 53, 193, 91);
            tag(ctx, "2πr", 318, 163, P.ink);
            tag(ctx, "h", 438, 99, P.ink);
          } else {
            ellipse(280, 143, 65, 23);
            ctx.fillStyle = P.soft;
            ctx.fillRect(215, 53, 130, 90);
            line(ctx, [[215, 53], [215, 143]], P.muted, 2);
            line(ctx, [[345, 53], [345, 143]], P.muted, 2);
            ellipse(280, 53, 65, 23);
            line(ctx, [[280, 53], [345, 53]], P.muted, 2);
            tag(ctx, "r", 314, 42, P.ink);
            tag(ctx, "h", 367, 100, P.ink);
          }
        });
      });
    },
  };

  function build(host) {
    const lesson = data && data.unit.lessons[Number(host.dataset.lesson)];
    const cfg = lesson && lesson.visual;
    const render = renderers[host.dataset.lab];
    if (!cfg || cfg.kind !== host.dataset.lab || !render) return;
    const controls = el("div", { class: "seg lab-math-controls", role: "group", "aria-label": "Opciones del modelo visual" });
    const board = el("div", { class: "lab-math-board", "data-tts-skip": "true" });
    const legend = el("p", { class: "lab-math-legend", "aria-live": "polite" });
    if (cfg.intro) host.append(el("p", { class: "meter", text: cfg.intro }));
    host.append(controls, board, legend);
    render(controls, board, legend);
  }

  window.LabMath = Object.freeze({
    boxPlot,
    register(fn) { if (typeof fn === "function") painters.push(fn); },
  });

  const observe = () => {
    if (typeof MutationObserver !== "function") return;
    new MutationObserver(() => painters.forEach((fn) => fn())).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  };

  if (data) {
    $$('.lab[data-lab="mathBox"], .lab[data-lab="pythagoras"], .lab[data-lab="isometry"], .lab[data-lab="cylinder"]').forEach(build);
    observe();
  }
})();
