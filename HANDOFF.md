# Handoff: CHUEN · Home (pirámide con animación de escritura)

Archivos: `index.html`, `css/styles.css` (home), `css/site.css` + `js/site.js` (encabezado y menú compartidos),
`js/typing.js` (animación). HTML, CSS y JS sin frameworks.
Local: `http://localhost/Chuen_v1/` (XAMPP).

## Resumen

El home cuenta la historia de CHUEN en forma de pirámide (fuente: `Piramide_Texto_Chuen_Home.pdf`).
Como en el video de identidad, las palabras azules están visibles desde el primer cuadro y el texto negro
se escribe letra por letra alrededor de ellas hasta completar la pirámide.

**Regla principal:** la pirámide se ve igual en móvil, tableta y escritorio. Los saltos de línea nunca
cambian: solo cambia la escala.

## Layout

```
┌──────────────────────────────────────────┐
│ CHUEN®                       f  ◎   ≡    │  header sticky: logo + "Since 2011" debajo; redes y hamburguesa der.
│──────────────────────────────────────────│  separador hairline (rgba taupe 28 %)
│            Había una vez un              │
│          mono llamado CHUEN              │  main: pirámide centrada,
│                 …                        │  17 líneas fijas
│  llegar a una forma definitiva, sino…    │
│              ¿y después?                 │
│      ART, SPACES, OBJECTS, STORIES       │  coda (aparece al terminar)
│  HOLASOYCHUEN · ESPACIOS · … · TIENDA    │  menú horizontal (site-nav, de SITE.sections)
│                                          │
│                  ──                      │  .intro (debajo del menú; escala como la pirámide)
│        A   N E W   C H A P T E R         │
│          2 0 1 1  ──  2 0 2 6            │
│         Matter becomes meaning           │
│                                          │
│  Copyright © 2026 CHUEN …                │  footer: solo copyright
└──────────────────────────────────────────┘

Menú (hamburguesa), pantalla completa:
┌──────────────────────────────────────────┐
│ CHUEN®                            ✕      │
│──────────────────────────────────────────│
│             Holasoychuen                 │
│              Espacios                    │  6 secciones, serif 500
│               Objetos                    │
│              Historias                   │
│                 Arte                     │
│                Tienda                    │
│                                          │
│                f    ◎                    │  redes
└──────────────────────────────────────────┘
```

## Componente compartido (encabezado, menú y redes)

Este bloque es **el mismo en todas las páginas y landings**. No se copia ni se modifica por página.

- **Archivos:** `css/site.css` y `js/site.js`. Requieren `css/styles.css` (tokens).
- **Integración en una página nueva:**
  1. `<link rel="stylesheet" href="css/styles.css">` y `<link rel="stylesheet" href="css/site.css">`
  2. `<div data-site-header></div>` justo después de `<body>`
  3. `<div data-site-social></div>` en el footer (opcional)
  4. `<script src="js/site.js" defer></script>`
- **Dónde se cambia el contenido:** solo `SITE` en `js/site.js`: logotipo, secciones (etiqueta y enlace) y redes.
- **Encabezado:** sticky, fondo `--bg`, separador `border-bottom: 1px solid rgba(107,95,78,.28)`.
  Logo a la izquierda; a la derecha, iconos de Facebook e Instagram (40 px) y botón de menú, en todos los tamaños.
- **Menú horizontal de secciones:** bajo la pirámide, generado desde `SITE.sections` en `[data-site-nav]`.
  En escritorio es una fila con separadores; en móvil, 2 filas de 3. El botón de 44 px tiene la
  barra de tres líneas y se convierte en X al abrir.
- **Menú:** pantalla completa, fondo `--bg`, fade de 350 ms. Se cierra con la X, con Esc o al elegir una sección.
  Al abrir, el foco pasa al primer enlace; al cerrar, regresa al botón. Mientras está abierto, el scroll de la página se bloquea.
- **Redes:** Facebook e Instagram como SVG en línea (`currentColor`), 44 px de área táctil, abren en pestaña nueva.

- `body`: grid `auto / 1fr / auto` con `min-height: 100svh`. La pirámide queda centrada en el espacio libre.
- `.pyramid-frame`: `width: min(100%, 60rem)`, `container-type: inline-size`.
- `.intro` y `.pyramid` comparten `font-size: min(2.55cqi, 2.1svh)`. Todo lo de adentro está en `em`,
  así que encabezado y pirámide escalan como una sola pieza y sus proporciones nunca cambian.
  - `2.55cqi`: la línea más larga ocupa ~95 % del ancho del contenedor.
  - `2.1svh`: tope por altura para que todo quepa sin scroll (verificado en 1280×800).

### Encabezado (`.intro`), relativo al tamaño base

| Elemento | Estilo |
|---|---|
| Filete superior | 1.6em × 1px, `--ink` |
| "A new chapter" (`h1.chapter`) | serif 500, 1.6em, mayúsculas, tracking 0.42em, `--ink` |
| "2011 —— 2026" (`.years`) | serif 500, 1.15em, tracking 0.3em, `--ink`; raya de 1.9em × 1px en `--blue` |
| "Matter becomes meaning" (`.tagline`) | serif itálica 400, 1.75em, `--taupe` |
| Separación con la pirámide | 1.6em |

El encabezado es fijo: no se escribe con la animación.
- `.l` (cada línea): `display: block; white-space: nowrap`. **Nunca quitar el `nowrap`**: es lo que mantiene la forma.

### Mono CHUEN (arriba de la pirámide)

- Archivo: `img/mono-chuen.svg` (fuente: `Mono_Chuen_Principal.svg`), con `fill="#1f1a12"` (`--ink`).
- Markup: `<img class="mono" alt="" aria-hidden="true">` dentro de `.pyramid-frame`, antes de `.pyramid`.
- Tamaño: `height: 6em` con la misma `font-size` que la pirámide (`.intro, .pyramid, .mono`), así escala igual.
  Ajustar solo el `height` en `css/styles.css`.
- Decorativo: `alt=""` y `aria-hidden`. El mensaje completo sigue en el `<p class="sr-only">`.

## Tokens

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#F0EDE8` | Fondo beige arena (color base de la marca) |
| `--ink` | `#1F1A12` | Texto de la pirámide, logo, nav |
| `--blue` | `#00B8C5` | Palabras clave, verbos, cursor, coda, hover, foco |
| `--taupe` | `#6B5F4E` | Tagline, separadores, copyright |
| `--serif` | Cormorant Garamond 500 | Logo y palabras clave (CHUEN, ESPACIOS, OBJETOS, ARTE, HISTORIAS) |
| `--sans` | Hanken Grotesk 300–600 | Cuerpo de la pirámide, verbos (600), footer |
| `--pad` | `clamp(1.25rem, 4vw, 3rem)` | Margen lateral de header y footer |
| `--pyr-max` | `60rem` | Ancho máximo de la pirámide |

### Escala dentro de la pirámide (relativa al tamaño base)

| Clase | Tamaño | Tracking | Líneas |
|---|---|---|---|
| `.l` | 1em | 0.035em | normal |
| `.l--s` | 0.8em | 0.01em | "mono llamado…", "podría convertirse…" |
| `.l--m` | 0.9em | 0.035em | "inesperadas…", "pasaron quince años…" |
| `.l--wide` | 1em | 0.07em | "Había una vez un", "que una forma también…" |
| `.l--gap` | +0.6em arriba | — | inicio de cada bloque |
| `.kw` | 1.38em (1.25em en `.l--s`) serif 500 azul | 0.02em (ARTE 0.14em) | palabras clave |
| `.vb` | 1em sans 600 azul | 0.03em | imaginar, construir, crear, contar |

Interlineado de la pirámide: 1.32.

## Medidas reales verificadas

| Viewport | Tamaño base | Línea más larga / contenedor | ¿Cabe sin scroll? |
|---|---|---|---|
| Móvil 375×812 | 9.1 px | 343 / 357 px | Sí |
| Tableta 768×1024 | 18.6 px | 703 / 730 px | Sí |
| Escritorio 1280×800 | 16.8 px (manda el tope por altura) | — | Sí |

## Contenido

- El texto de la pirámide vive en el arreglo `LINES` de `js/typing.js`. Cada línea es un arreglo de segmentos
  `[texto, tipo]`: sin tipo se escribe, `"kw"` es palabra clave serif, `"vb"` es verbo en negritas.
- Para cambiar un salto de línea se edita `LINES`, nunca el CSS.
- Si se agrega texto, verificar que la línea más larga no pase de ~80 caracteres o desbordará en móvil.
  Si hace falta, bajar `2.55cqi`.
- Ortografía y mayúsculas siguen el PDF ("Había", "Primero creó", "Chuen" en minúscula en la línea 14).

## Estados e interacción

| Elemento | Estado | Comportamiento |
|---|---|---|
| Pirámide | Carga | Espera a `document.fonts.ready` + 700 ms y empieza a escribir |
| Pirámide | Escribiendo | 26–48 ms por letra; +180 ms en `, .`; +320 ms en `: ?`; +260 ms al final de línea. Duración total ≈ 35–40 s |
| Pirámide | Clic / toque / Enter / Esc | Completa el texto al instante |
| Pirámide | Terminada | Texto completo y coda visibles; se queda `HOLD_MS` = 12 s |
| Pirámide | Bucle | Las letras negras se desvanecen en `FADE_MS` = 1.6 s (solo en el reinicio, clase `is-resetting`), espera `RESTART_MS` = 0.9 s y vuelve a escribir. Se repite siempre |
| Pirámide | Reduced motion | Texto completo fijo, sin bucle ni cursor |
| Letras pendientes | — | `opacity: 0`: ya ocupan su lugar, por eso la pirámide no salta |
| Menú (hamburguesa) | Abrir / cerrar | Barras → X, fade de 350 ms |
| Enlaces del menú | Hover / foco | Texto en `--blue`, 200 ms |
| Redes | Hover / foco | Color en `--blue`, 200 ms |
| Links | Foco | Contorno 2 px `--blue`, separación 3 px |

## Responsive

| Breakpoint | Cambios |
|---|---|
| Todos | Encabezado idéntico: logo a la izquierda, hamburguesa a la derecha |
| Todos | El menú es pantalla completa con las mismas secciones |
| Todos | La pirámide no cambia: solo escala |

## Movimiento

| Elemento | Disparador | Animación | Duración | Easing |
|---|---|---|---|---|
| Letras | Carga | `opacity 0 → 1` por letra | ver tabla de ritmo | instantáneo |
| Cursor | Mientras escribe | Barra azul que parpadea | 1 s | `steps(1)` |
| Coda | Fin | Fade in | 1.2 s | ease |

`prefers-reduced-motion: reduce` muestra todo completo, sin cursor ni fades.

## Casos límite

- **Sin JS:** `<noscript>` muestra el texto completo como párrafo centrado.
- **Fuentes lentas:** la escritura espera a las fuentes para que la forma no cambie a medio camino.
- **Pantallas muy bajas (ej. 1366×650):** manda el tope `2.1svh` y todo se reduce en proporción.
- **Móvil:** el texto base mide ~9 px. Es el costo de mantener la forma idéntica; se puede ampliar con pellizco.

## Accesibilidad

- El texto completo está en un `<p class="sr-only">`; la pirámide visual lleva `aria-hidden="true"`
  para que el lector de pantalla no lea letra por letra.
- Enlace "Ir al contenido" visible al recibir foco.
- Orden de foco: logo → redes del header (Facebook, Instagram) → botón de menú → (al abrir) 6 secciones y redes → menú horizontal bajo la pirámide → footer.
- Botón de menú: `aria-expanded`, `aria-controls="site-menu"` y `aria-label` que cambia entre "Abrir menú" y "Cerrar menú".
- Menú cerrado con `visibility: hidden`: sus enlaces no reciben foco.
- Redes con `aria-label` ("Facebook", "Instagram"); el SVG es `aria-hidden`.
- Contraste con la paleta nueva (#F0EDE8 / #00B8C5 ≈ 2.1:1): **el azul NO cumple AA para texto**. `--ink` sobre `--bg` sí. Revisar con la marca un azul más oscuro para texto (las palabras clave y la coda). `--taupe` (#6B5F4E) sobre crema da 4.49:1: se queda justo abajo del 4.5:1 de AA en texto chico (copyright). Para pasar habría que oscurecerlo un poco (ej. #665A49); falta que la marca lo apruebe.
- `lang="en"` en las frases en inglés (tagline y coda).

## Versiones: escritorio y móvil

Cada página existe en dos versiones con el mismo nombre de archivo:

| Versión | Archivo | Para |
|---|---|---|
| Escritorio | `index.html` (raíz) | Escritorio y tableta (≥ 768 px) |
| Móvil | `movil/index.html` | Celular (iPhone, Android o < 768 px) |

- **Detección:** `js/device.js`, cargado en el `<head>` de cada página antes que nada. Si el dispositivo no coincide con la carpeta, redirige con `location.replace` (sin botón "atrás" hacia la versión equivocada) y conserva la query y el hash.
- **Forzar una versión:** `?vista=movil` o `?vista=desk`. Sirve para revisar cada versión desde el escritorio.
- **Cambiar el tamaño de la ventana no redirige**: la decisión se toma al cargar.
- **Landing nueva:** crear la versión de escritorio en la raíz y su par en `movil/` con el mismo nombre. Ambas cargan `js/device.js` (escritorio con `js/…`, móvil con `../js/…`).
- **CSS de móvil:** `css/movil.css` se carga solo en `movil/` y va después de `styles.css` y `site.css`, así que sobrescribe. Ahí va todo lo que cambia en celular.
- **Pirámide móvil:** los saltos de línea de `movil/index.html` vienen de `window.CHUEN_PYRAMID_LINES` (fuente: `Piramide_Texto_Chuen_Home-Movil.pdf`). `js/typing.js` usa esa lista si existe y, si no, la de escritorio (`DESK_LINES`). El tamaño es `min(3.4cqi, 2.1svh)` en `css/movil.css`.
- **Favicon (todos los navegadores):** `img/favicon.svg` (navegadores modernos), `img/favicon.ico` (16/32/48), `img/favicon-16.png` y `img/favicon-32.png`, `img/apple-touch-icon.png` (180, iPhone/Safari), `img/icon-192.png` y `img/icon-512.png` (Android) y `site.webmanifest` (raíz). Se generaron con `resvg-py` + Pillow a partir de `img/favicon.svg`. Si cambia el logo, hay que regenerarlos. Las páginas en `movil/` usan `../`. El original `img/mono-chuen.svg` es el logo alto para usar en la página.
- **Encabezado bajo el menú:** solo queda "Matter becomes meaning". Se quitaron "A new chapter" y "2011 — 2026" en escritorio y móvil.
- **Tamaño de la pirámide en escritorio:** el ancho del marco (`.pyramid-frame`) también se limita a `82svh`. Sin eso, en pantallas grandes (≈1080 px de alto) la fuente quedaba limitada por altura pero el ancho no, y el ajuste de línea separaba las letras.
- **Anchos de línea (escritorio):** `DESK_WIDTHS` en `js/typing.js` guarda los anchos de la referencia de alineación de escritorio (grupos 1–2 · 3–5 · 6–8 · 9–11 · 12–14 · 15–16 · 17). Misma lógica que móvil (`fitLines`).
- **Anchos de línea (móvil):** `window.CHUEN_PYRAMID_WIDTHS` en `movil/index.html` guarda el ancho de cada línea como proporción de la más ancha, medido del PDF. `js/typing.js` (`fitLines`) reparte la diferencia entre letras (espaciado) para que cada línea mida `data-w × 0.92 × ancho de la pirámide`. Se recalcula al cambiar el tamaño de la ventana. Para cambiar una línea, ajusta su valor en ese arreglo.
- **Menú bajo la pirámide en móvil:** mismo contenido que escritorio, con separadores, en `css/movil.css` (`.site-nav__list`): 9.6 px, `flex-wrap: wrap`, `max-width: 260px` para que queden 3 + 3, separadores centrados (15.4 px a cada lado). Con texto y separadores en una sola línea no cabe en 375 px; por eso pasó a dos filas.
- **Mono, intro (A new chapter) y header:** igual que escritorio.
- **Compartido por ambas versiones:** `js/site.js` (encabezado, menú hamburguesa, redes y datos de navegación en `SITE`), `js/typing.js` (animación) y los tokens de `styles.css`.

## Pendientes

1. Logo en SVG (hoy es tipográfico, en Cormorant).
2. Ilustración del mono que aparece al final del video, con la cola azul que baja por los escalones. Se necesita en SVG.
3. Tipografías reales de la marca y su licencia. Hoy se usan las aproximaciones de `DESIGN.md`.
4. Destinos de la navegación: Holasoychuen, Espacios, Objetos, Historias, Arte, Tienda (hoy son anclas `#`).
5. URLs de Facebook e Instagram: hoy son `https://www.facebook.com/` y `https://www.instagram.com/` genéricas. Cambiar en `SITE.social` de `js/site.js`.
