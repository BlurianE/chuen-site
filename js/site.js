/* CHUEN · Encabezado, menú y redes compartidos
   ------------------------------------------------------------
   Único punto de verdad para el menú de TODAS las páginas.
   Para usarlo en una página nueva:
     1. <link rel="stylesheet" href="css/styles.css"> y css/site.css
     2. <div data-site-header></div>  justo después de <body>
     3. <div data-site-social></div>  en el footer (opcional)
     4. <script src="js/site.js" defer></script>
   Para cambiar secciones, redes o el logotipo, edita solo SITE. */
(function () {
  "use strict";

  var SITE = {
    brand: { text: "CHUEN", since: "Since 2011", href: "./" },
    sections: [
      { label: "Holasoychuen", href: "#holasoychuen" },
      { label: "Espacios",     href: "#espacios" },
      { label: "Objetos",      href: "#objetos" },
      { label: "Historias",    href: "#historias" },
      { label: "Arte",         href: "#arte" },
      { label: "Tienda",       href: "#tienda" }
    ],
    social: [
      { label: "Facebook",  href: "https://www.facebook.com/",  icon: "facebook" },
      { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" }
    ]
  };

  var ICONS = {
    facebook:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21z"/>' +
      '</svg>',
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="currentColor" stroke-width="1.6">' +
      '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/>' +
      '</g><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/>' +
      '</svg>'
  };

  function socialLinks(cls) {
    return SITE.social.map(function (s) {
      return '<a class="' + cls + '" href="' + s.href + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.label + '">' +
        ICONS[s.icon] + '</a>';
    }).join("");
  }

  var sectionLinks = SITE.sections.map(function (s) {
    return '<li><a href="' + s.href + '">' + s.label + '</a></li>';
  }).join("");

  var header =
    '<header class="site-header">' +
      '<a class="brand" href="' + SITE.brand.href + '" aria-label="' + SITE.brand.text + ', inicio">' +
        '<span class="brand__word">' + SITE.brand.text + '<span class="brand__reg" aria-hidden="true">®</span></span>' +
        '<span class="brand__since">' + SITE.brand.since + '</span>' +
      '</a>' +
      '<div class="site-header__actions">' +
        '<div class="header-social">' + socialLinks("header-social__link") + '</div>' +
        '<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="site-menu" aria-label="Abrir menú">' +
          '<span class="menu-toggle__bars" aria-hidden="true"></span>' +
        '</button>' +
      '</div>' +
    '</header>' +
    '<nav class="menu" id="site-menu" aria-label="Principal">' +
      '<ul class="menu__list">' + sectionLinks + '</ul>' +
      '<div class="menu__social">' + socialLinks("menu__social-link") + '</div>' +
    '</nav>';

  // El encabezado va como hermano directo de <body> para que el sticky funcione.
  var slot = document.querySelector("[data-site-header]");
  if (slot) {
    slot.insertAdjacentHTML("afterend", header);
    slot.parentNode.removeChild(slot);
  }

  var socialSlot = document.querySelector("[data-site-social]");
  if (socialSlot) socialSlot.innerHTML = socialLinks("site-social__link");

  // Menú horizontal de secciones (p. ej. bajo la pirámide). Sale de la misma lista SITE.sections.
  var navSlot = document.querySelector("[data-site-nav]");
  if (navSlot) {
    navSlot.insertAdjacentHTML("afterend",
      '<nav class="site-nav" aria-label="Secciones"><ul class="site-nav__list">' + sectionLinks + '</ul></nav>');
    navSlot.parentNode.removeChild(navSlot);
  }

  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("site-menu");
  if (!toggle || !menu) return;

  function isOpen() { return menu.classList.contains("is-open"); }

  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (open) {
      var first = menu.querySelector("a");
      if (first) first.focus();
    } else if (menu.contains(document.activeElement)) {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", function () { setOpen(!isOpen()); });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) setOpen(false);
  });
})();
