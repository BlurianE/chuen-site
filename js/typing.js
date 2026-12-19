/* CHUEN · Pirámide con animación de escritura en bucle
   - Las palabras azules (kw / vb) existen desde el inicio.
   - El texto negro se escribe letra por letra a su alrededor.
   - Todas las letras ocupan su lugar desde el principio (opacity 0),
     así la pirámide nunca salta ni cambia de forma.
   - Al terminar, el texto completo se queda HOLD_MS y luego se repite.
   - Clic, toque o tecla Esc/Enter: completa el texto (luego espera y repite).
   - prefers-reduced-motion: muestra el texto completo, sin bucle. */
(function () {
  "use strict";

  var HOLD_MS  = 12000;  // tiempo con el texto completo antes de repetir
  var START_MS = 700;    // pausa inicial antes de escribir
  var FADE_MS  = 1600;   // duración del desvanecido de las letras negras al reiniciar
  var RESTART_MS = 900;  // pausa tras desvanecer, antes de volver a escribir

  // [texto, tipo] — tipo: undefined = se escribe, "kw" = serif azul, "vb" = verbo azul
  // Cada línea: { cls: clases extra, s: segmentos }
  var DESK_LINES = [
    { cls: "l--wide", s: [["Había una vez un"]] },
    { cls: "l--s",    s: [["mono llamado "], ["CHUEN", "kw"]] },
    { cls: "",        s: [["que no podía mirar algo"]] },
    { cls: "",        s: [["sin imaginar en qué más"]] },
    { cls: "l--s",    s: [["podría convertirse. Primero creó"]] },

    { cls: "l--gap",  s: [["ESPACIOS,", "kw"], [" lugares donde sucedían cosas"]] },
    { cls: "l--m",    s: [["inesperadas, después dio forma a "], ["OBJETOS,", "kw"]] },
    { cls: "",        s: [["útiles, hermosos y algunos que no servían"]] },

    { cls: "l--gap",  s: [["para nada, más tarde descubrió el "], ["ARTE,", "kw kw--arte"], [" y comprendió"]] },
    { cls: "l--wide", s: [["que una forma también podía contener lo que no se ve,"]] },
    { cls: "",        s: [["y así nacieron las "], ["HISTORIAS,", "kw"], [" de animales que se parecían"]] },

    { cls: "l--gap",  s: [["sospechosamente a las personas, de héroes con defectos y mundos"]] },
    { cls: "",        s: [["imposibles que, mirados de cerca, no eran tan distintos del nuestro,"]] },
    { cls: "l--m",    s: [["pasaron quince años, y Chuen descubrió que no tenía que ser una sola cosa,"]] },

    { cls: "l--gap",  s: [["podía "], ["imaginar,", "vb"], [" "], ["construir,", "vb"], [" "], ["crear", "vb"], [" y "], ["contar,", "vb"], [" una y otra vez, porque crear no es"]] },
    { cls: "",        s: [["llegar a una forma definitiva, sino conservar la libertad de seguir preguntando:"]] },

    { cls: "l--gap",  s: [["¿y después?"]] }
  ];

  // La página móvil puede definir window.CHUEN_PYRAMID_LINES con otros saltos de línea.
  var LINES = window.CHUEN_PYRAMID_LINES || DESK_LINES;

  var root = document.getElementById("pyramid");
  if (!root) return;

  var chars = [];
  var frag = document.createDocumentFragment();

  // Anchos de escritorio, medidos de la referencia de alineación (1 = línea más ancha).
  // Cada grupo de líneas comparte ancho: 1–2 · 3–5 · 6–8 · 9–11 · 12–14 · 15–16 · 17.
  var DESK_WIDTHS = [
    0.22, 0.22, 0.305, 0.305, 0.31,
    0.548, 0.548, 0.548,
    0.753, 0.753, 0.753,
    0.887, 0.887, 0.887,
    1, 1,
    0.162
  ];
  var WIDTHS = window.CHUEN_PYRAMID_LINES ? (window.CHUEN_PYRAMID_WIDTHS || []) : DESK_WIDTHS;

  LINES.forEach(function (line, li) {
    var el = document.createElement("span");
    el.className = ("l " + line.cls).trim();
    if (WIDTHS[li] !== undefined) el.dataset.w = String(WIDTHS[li]);
    line.s.forEach(function (seg) {
      var text = seg[0], type = seg[1];
      if (type) {
        var k = document.createElement("span");
        k.className = type;
        k.textContent = text;
        el.appendChild(k);
        return;
      }
      for (var i = 0; i < text.length; i++) {
        var c = document.createElement("span");
        c.className = "c";
        c.textContent = text[i];
        c.dataset.end = (i === text.length - 1 && seg === line.s[line.s.length - 1]) ? "1" : "";
        el.appendChild(c);
        chars.push(c);
      }
    });
    frag.appendChild(el);
  });
  root.appendChild(frag);

  var body = document.body;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var idx = 0, timer = null, caretEl = null, complete = false;

  function setCaret(el) {
    if (caretEl) caretEl.classList.remove("caret");
    caretEl = el;
    if (el) el.classList.add("caret");
  }

  // Muestra el texto completo y, si no hay reduced-motion, espera y repite.
  function finish() {
    if (complete) return;
    complete = true;
    clearTimeout(timer);
    body.classList.remove("is-resetting");
    for (; idx < chars.length; idx++) chars[idx].classList.add("on");
    setCaret(chars[chars.length - 1]);
    body.classList.add("is-done");
    if (!reduce) timer = setTimeout(restart, HOLD_MS);
  }

  // Desvanece las letras negras (opacity 1 → 0 en FADE_MS), espera y vuelve a escribir.
  function restart() {
    clearTimeout(timer);
    setCaret(null);
    body.classList.remove("is-done");
    body.classList.add("is-resetting");
    chars.forEach(function (c) { c.classList.remove("on"); });
    idx = 0;
    complete = false;
    timer = setTimeout(function () {
      body.classList.remove("is-resetting");
      step();
    }, FADE_MS + RESTART_MS);
  }

  function delayFor(ch, isEnd) {
    var d = 26 + Math.random() * 22;      // ritmo de tecleo
    if (ch === "," || ch === ".") d += 180;
    if (ch === ":" || ch === "?") d += 320;
    if (isEnd) d += 260;                  // salto de línea
    return d;
  }

  function step() {
    if (idx >= chars.length) { finish(); return; }
    var c = chars[idx++];
    c.classList.add("on");
    setCaret(c);
    timer = setTimeout(step, delayFor(c.textContent, c.dataset.end === "1"));
  }

  if (reduce) {
    finish();
    fitLines();
    return;
  }

  // Ajuste de ancho: cada línea con data-w se estira o se abre (espacio entre letras)
  // hasta medir data-w × FIT_MAX × ancho de la pirámide. Se recalcula al cambiar la pantalla.
  function fitLines() {
    var FIT_MAX = 0.92;
    var range = document.createRange();
    var W = root.clientWidth;
    if (!W) return;
    var lines = root.querySelectorAll(".l[data-w]");
    // 1. volver al espaciado base
    lines.forEach(function (el) {
      el.querySelectorAll(".c, .kw, .vb").forEach(function (n) { n.style.letterSpacing = ""; });
    });
    // 2. medir y repartir la diferencia entre los caracteres de la línea
    lines.forEach(function (el) {
      var target = parseFloat(el.dataset.w) * FIT_MAX * W;
      range.selectNodeContents(el);
      var natural = range.getBoundingClientRect().width;
      var n = el.textContent.length;
      var extra = n ? (target - natural) / n : 0;
      // Solo "llamado CHUEN" (.l--xs) no baja de 0: un espacio negativo ahí empalma las letras.
      if (el.classList.contains("l--xs")) extra = Math.max(0, extra);
      el.querySelectorAll(".c, .kw, .vb").forEach(function (node) {
        var base = parseFloat(getComputedStyle(node).letterSpacing) || 0;
        node.style.letterSpacing = (base + extra) + "px";
      });
    });
  }

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(fitLines, 150);
  });

  // Completar al interactuar
  root.parentNode.addEventListener("click", finish);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" || e.key === "Enter") finish();
  });

  // Pausa breve antes de empezar, como en el video
  var start = function () { timer = setTimeout(step, START_MS); };
  fitLines();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { fitLines(); start(); });
  } else {
    start();
  }
})();
