/* CHUEN · Detección de dispositivo y ruteo a la versión correcta
   ------------------------------------------------------------
   - Escritorio y tableta  → versión de escritorio (p. ej. index.html)
   - Celular (iPhone, Android o ancho < 768 px) → versión móvil (carpeta movil/)
   - Se decide al cargar la página. Cambiar el tamaño de la ventana no redirige.
   - Para ver una versión a la fuerza: ?vista=movil  o  ?vista=desk
   Cada página de escritorio tiene su par en movil/ con el mismo nombre de archivo.

   Se carga en el <head>, síncrono y antes que cualquier otro script,
   para que el usuario no vea la versión equivocada. */
(function () {
  "use strict";

  var PHONE_UA = /iPhone|iPod|Android.+Mobile|Windows Phone|BlackBerry/i;
  var NARROW = window.matchMedia("(max-width: 767px)");

  var forced = new URLSearchParams(location.search).get("vista");
  var wantMobile = forced ? forced === "movil"
                          : (PHONE_UA.test(navigator.userAgent) || NARROW.matches);

  var path = location.pathname;
  var cut = path.lastIndexOf("/") + 1;
  var dir = path.slice(0, cut);                 // p. ej. "/Chuen_v1/" o "/Chuen_v1/movil/"
  var file = path.slice(cut) || "index.html";   // nombre de la página
  var inMovil = /\/movil\/$/.test(dir);

  // Ya está en la versión correcta: no hacer nada.
  if (wantMobile === inMovil) return;

  var target = inMovil
    ? dir.replace(/movil\/$/, "")               // movil/x.html → x.html
    : dir + "movil/";                           // x.html → movil/x.html

  // replace (no push): el botón "atrás" no vuelve a la versión equivocada.
  location.replace(target + file + location.search + location.hash);
})();
