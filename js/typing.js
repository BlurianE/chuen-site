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
  var LINES = [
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

  var root = document.getElementById("pyramid");
  if (!root) return;

  var chars = [];
  var frag = document.createDocumentFragment();

  LINES.forEach(function (line) {
    var el = document.createElement("span");
    el.className = ("l " + line.cls).trim();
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
    return;
  }

  // Completar al interactuar
  root.parentNode.addEventListener("click", finish);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" || e.key === "Enter") finish();
  });

  // Pausa breve antes de empezar, como en el video
  var start = function () { timer = setTimeout(step, START_MS); };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(start);
  } else {
    start();
  }
})();
