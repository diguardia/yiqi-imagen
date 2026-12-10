# YiQi Design System — Guía maestra v1.2.8.133

> Guía de referencia para implementación de UI en productos YiQi ERP. **La fuente única es este repo, `yiqi-imagen`**: `styles.css` (tokens + componentes, se publica al CDN), `yiqi-design-system.html` (catálogo), `examples/showcase.html` (showcase) y este documento. Casa única del DS desde el **11/06/2026**; `www.yiqi/` es solo el sitio y ya no aloja el Design System — lo consume del CDN como cualquier app.
> Este archivo reemplaza cualquier versión anterior de `yiqi-design.md`.

---

## 0. Identidad de marca

| Elemento | Valor |
|---|---|
| Nombre del producto | **YiQi** — Y mayúscula, i minúscula, Q mayúscula, i minúscula |
| ❌ Incorrecto | `yiqi` `YIQI` `YiQI` `Yiqi` |
| CTA canónica | **"Reserva tu demo"** |
| Copy | Español neutro — sin voseo ni regionalismos |

### Ortografía y sintaxis del copy

- Todo texto visible al usuario debe respetar ortografía en español (acentos, tildes diacríticas y puntuación).
- Evitar mayúsculas sostenidas en labels de UI salvo siglas (`POS`, `SLA`, `SKU`, `API`).
- Usar terminología consistente en todos los módulos:
  - "Facturación", "nota de débito", "nota de crédito", "órdenes", "proyección", "preparación".
- Si un indicador muestra fórmula o composición, redactar en lenguaje funcional claro y gramaticalmente correcto.

### Logo

- Siempre como **SVG inline** — nunca `<img src="logo.svg">` ni `<img src="logo.png">`
- **Dark mode / negativo:** letras `#f3f5f7` (= `--text` dark), símbolo Q `#00ccff`
- **Light mode / positivo:** letras `#17191c` (= `--text` light), símbolo Q `#009fc7`
- **Topbar universal:** letras `var(--text)`, símbolo Q `var(--cyan)`
- No rotar, deformar, recolorear ni aplicar efectos
- **Tamaño canónico en topbar:** `height: 34px; width: auto` (`.topbar-logo-svg`, desde v1.2.8.60; antes 39) — nunca tamaño fijo por ancho
- **Alineación en la topbar** *(v1.2.8.84)*: el dibujo deja vacío el 16 % de la izquierda (la «y» empieza en x=16 del `viewBox` 0 0 100 65). `.topbar-logo-svg` lleva `margin-left: -9px` para que la «y» quede alineada con los íconos del riel. Usar la clase, no un ancho propio.
- **Wordmark en displays estáticos:** sin animación — solo SVG inline sin `data-yiqi-logo`
- **Animación canónica (único eje aprobado):** `data-axis="y"` (flip vertical). Los ejes `x` y `z` están descartados.

### Logo iA Ready

- Siempre como **SVG inline** — nunca `<img src="iAready.svg">`
- Letras "iready" → `var(--text)` · letra "A" → `var(--cyan)`
- No rotar, deformar, recolorear ni aplicar efectos
- Uso habitual: footer, sección de certificaciones, landing de producto
- **Tamaño canónico:** `height: 32px; width: auto`
- Clases helper: `.iar { fill: var(--text) }` · `.iar-a { fill: var(--cyan) }`

```html
<style>.iar{fill:var(--text)}.iar-a{fill:var(--cyan)}</style>
<svg viewBox="0 0 256 68" xmlns="http://www.w3.org/2000/svg" aria-label="iA ready" style="height:32px;width:auto">
  <path class="iar" d="M225.626 67.89C224.75 67.89 224.239 67.452 224.677 66.576L229.933 54.02L216.063 19.491C215.771 18.688 216.209 18.25 217.012 18.25H227.159C227.743 18.25 228.327 18.542 228.546 19.126L235.846 39.712L243.219 19.126C243.438 18.542 244.022 18.25 244.606 18.25H254.753C255.556 18.25 255.921 18.688 255.629 19.491L236.722 67.014C236.503 67.598 235.919 67.89 235.335 67.89H225.626Z"/>
  <path class="iar" d="M190.294 54.896C180.439 54.896 173.65 46.7199 173.65 36.1349C173.65 25.6229 180.439 17.3739 190.294 17.3739C194.747 17.3739 197.886 18.688 200.222 21.243V2.99295C200.222 2.33595 200.733 1.82495 201.39 1.82495H211.391C212.048 1.82495 212.559 2.33595 212.559 2.99295V52.852C212.559 53.509 211.975 54.02 211.318 54.02H202.339C201.682 54.02 201.171 53.509 201.171 52.852L201.025 49.8589C198.616 52.9979 195.185 54.896 190.294 54.896ZM185.622 36.1349C185.622 40.8069 188.834 43.7999 193.068 43.7999C197.375 43.7999 200.368 40.734 200.368 36.062C200.368 31.463 197.375 28.4699 193.068 28.4699C188.834 28.4699 185.622 31.5359 185.622 36.1349Z"/>
  <path class="iar" d="M147.515 54.896C137.66 54.896 130.871 46.72 130.871 36.135C130.871 25.623 137.66 17.374 147.515 17.374C152.552 17.374 155.983 19.199 158.246 22.338L158.392 19.418C158.392 18.761 158.903 18.25 159.56 18.25H168.612C169.269 18.25 169.78 18.761 169.78 19.418V52.852C169.78 53.509 169.196 54.02 168.539 54.02H159.56C158.903 54.02 158.392 53.509 158.392 52.852L158.246 49.859C155.837 52.998 152.406 54.896 147.515 54.896ZM142.843 36.135C142.843 40.807 146.055 43.8 150.289 43.8C154.596 43.8 157.589 40.734 157.589 36.062C157.589 31.463 154.596 28.47 150.289 28.47C146.055 28.47 142.843 31.536 142.843 36.135Z"/>
  <path class="iar" d="M112.868 54.896C101.115 54.896 93.0117 47.012 93.0117 35.989C93.0117 25.477 100.385 17.374 111.554 17.374C122.504 17.374 128.855 25.331 128.855 34.529C128.855 38.398 127.906 40.807 124.329 40.807H104.984C106.298 44.092 109.437 45.333 113.89 45.333C115.934 45.333 118.27 45.26 121.263 43.654C121.847 43.362 122.212 43.508 122.577 44.092L125.935 48.764C126.227 49.202 126.3 49.786 125.57 50.443C122.577 53.509 117.978 54.896 112.868 54.896ZM104.765 32.412H117.978C117.248 28.616 114.62 27.375 111.627 27.375C108.488 27.375 105.714 28.762 104.765 32.412Z"/>
  <path class="iar" d="M69.2676 54.02C68.6106 54.02 68.0996 53.509 68.0996 52.852V19.418C68.0996 18.761 68.6106 18.25 69.2676 18.25H78.9036C79.4876 18.25 79.9256 18.542 79.9986 19.491L80.3636 24.309C81.5316 20.294 83.7216 17.374 87.8096 17.374C89.6346 17.374 90.5836 17.885 91.0946 18.323C91.6786 18.761 91.8246 19.272 91.8246 19.929V28.032C91.8246 28.908 91.3136 29.2 90.2916 28.981C89.5616 28.762 88.8316 28.616 87.5906 28.616C83.2836 28.616 80.3636 30.879 80.3636 36.427V52.852C80.3636 53.509 79.8526 54.02 79.1956 54.02H69.2676Z"/>
  <path class="iar-a" d="M17.7429 54.0199C16.9399 54.0199 16.5019 53.5089 16.7939 52.7789L33.5839 3.79593C33.8029 3.21192 34.3869 2.91992 34.9709 2.91992H45.9939C46.5779 2.91992 47.2349 3.21192 47.4539 3.79593L64.2439 52.7789C64.5359 53.5089 64.0979 54.0199 63.2949 54.0199H52.4179C51.8339 54.0199 51.3229 53.8009 51.1039 53.1439L49.2059 47.0119H31.7589L29.8609 53.1439C29.6419 53.8009 29.2039 54.0199 28.6199 54.0199H17.7429ZM35.2629 35.7699H45.7019L40.5189 19.0529L35.2629 35.7699Z"/>
  <path class="iar" d="M6.64301 13.213C2.774 13.213 0 10.293 0 6.57C0 2.92 2.774 0 6.64301 0C10.439 0 13.286 2.92 13.286 6.57C13.286 10.293 10.439 13.213 6.64301 13.213ZM0.438004 52.852V19.418C0.438004 18.761 0.949003 18.25 1.606 18.25H11.68C12.337 18.25 12.848 18.761 12.848 19.418V52.852C12.848 53.509 12.337 54.02 11.68 54.02H1.606C0.949003 54.02 0.438004 53.509 0.438004 52.852Z"/>
</svg>
```


---

## 1. CSS Custom Properties

### 1.1 Dark mode (`:root` — default)

```css
:root {
  /* Backgrounds */
  --bg:        #0a0a0b;
  --bg-elev:   #0f1013;
  --bg-elev-2: #14161b;
  --bg-soft:   #181b21;

  /* Borders */
  --line:        rgba(255,255,255,.08);
  --line-strong: rgba(255,255,255,.14);

  /* Velo detrás de cajones y modales (nuevo en v1.2.8.40; .72 desde v1.2.8.55) */
  --scrim:       rgba(0,0,0,.72);

  /* Text */
  --text:    #f3f5f7;
  --muted:   #908e8e;
  --muted-2: #7d7c82;  /* WCAG AA 4.6:1 */

  /* Brand — Cyan */
  --cyan:            #00ccff;
  --cyan-soft:       rgba(0,204,255,.10);
  --cyan-soft-2:     rgba(0,204,255,.16);
  --cyan-label:      rgba(0,204,255,.52);
  --cyan-night:      #0b7f9e;              /* barras de dato — ver §26 */
  --text-cyan-muted: rgba(0,195,240,.45);  /* subtítulos activos, labels acento */

  /* Semantic */
  --green:       #15d49c;
  --green-soft:  rgba(21,212,156,.10);
  --amber:       #ffb020;
  --amber-soft:  rgba(255,176,32,.10);
  --red:         #ff637d;
  --red-soft:    rgba(255,99,125,.10);
  --purple:      #a78bfa;
  --purple-soft: rgba(167,139,250,.12);
  /* App brand (Marketplace) — uno por app, NO cyan */
  --violet:       #8b5cf6;  --violet-soft:  rgba(139,92,246,.12);  --violet-soft-2:  rgba(139,92,246,.18);
  --orange:       #ff8a3d;  --orange-soft:  rgba(255,138,61,.12);  --orange-soft-2:  rgba(255,138,61,.18);
  --magenta:      #ff5da2;  --magenta-soft: rgba(255,93,162,.12);  --magenta-soft-2: rgba(255,93,162,.18);
  --mcp:          #c15f3c;  --mcp-soft:     rgba(193,95,60,.14);  /* MCP de YiQi: igual en los dos temas */

  /* Focus glow */
  --glow: 0 0 0 3px rgba(0,204,255,.22);

  /* Typography */
  --sans:    "Inter", system-ui, sans-serif;
  --display: var(--font-display);  /* "Plus Jakarta Sans", "Inter", ui-sans-serif, system-ui, sans-serif */
  --mono:    "IBM Plex Mono", monospace;

  /* Font weights */
  --weight-regular:  400;
  --weight-medium:   500;
  --weight-semibold: 600;
  --weight-bold:     700;

  /* Spacing (base 4px) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-7: 32px;
  --space-8: 48px;

  /* Border radius · escala (los componentes no la usan directo: ver §3.2) */
  --radius-2xs:  2px;
  --radius-xs:   6px;
  --radius-sm:   10px;
  --radius:      14px;
  --radius-md:   var(--radius);   /* obsoleto: era 16 */
  --radius-lg:   18px;
  --radius-xl:   24px;
  --radius-pill: 999px;

  /* Border radius · roles (v1.2.8.95) */
  --radius-panel:    var(--radius-xl);    /* paneles anchos, heros, modales */
  --radius-card:     var(--radius-lg);    /* tarjetas, tablas, hojas */
  --radius-block:    var(--radius);       /* avisos y bloques dentro de una tarjeta */
  --radius-item:     var(--radius-sm);    /* opciones de menú, links del nav, botones chicos y de ícono, tooltips */
  --radius-detail:   var(--radius-xs);    /* checkbox, atajos de teclado, piezas mínimas */
  --radius-hairline: var(--radius-2xs);   /* barras y marcas de pocos píxeles */
  --radius-button:   var(--radius);       /* botones */
  --radius-field:    var(--radius);       /* campos: input, select, textarea, buscador, dropzone */
  --radius-popover:  var(--radius);       /* menús flotantes y toasts */
  --radius-control:  var(--radius-pill);  /* filtros, chips, badges, toggles, selectores en barra */
  --radius-track:    var(--radius-pill);  /* pistas, barras de progreso, scrollbars */

  /* Elevation / Shadows */
  --shadow-sm: 0 1px 3px rgba(0,18,28,.30);
  --shadow-md: 0 4px 14px rgba(0,20,30,.26);
  --shadow-lg: 0 12px 40px rgba(0,26,40,.34), 0 2px 12px rgba(0,204,255,.06);

  /* Transitions */
  --transition-fast: 120ms ease;
  --transition-base: 180ms ease;
  --transition-slow: 240ms ease;

  /* Layout */
  --sidebar-w:   240px;
  --topbar-h:    56px;
  --statusbar-h: 28px;   /* barra de estado inferior — ver §25 */

  /* Nav active border — borderless por defecto */
  --nav-item-active-border: transparent;
}
```

### 1.2 Light mode (`html[data-theme="light"]`)

```css
html[data-theme="light"] {
  /* Backgrounds */
  --bg:        #e9e7e1;   /* v1.2.8.90 */
  --bg-elev:   #f1efe9;
  --bg-elev-2: #fbfaf7;   /* sin blanco puro */
  --card-bg:   #f4f2ec;
  --tile-bg:   #fbfaf7;
  --bg-soft:   #dcdad5;

  /* Borders */
  --line:        rgba(0,0,0,.08);
  --line-strong: rgba(0,0,0,.13);

  /* Velo detrás de cajones y modales (nuevo en v1.2.8.40) */
  --scrim:       rgba(0,0,0,.38);

  /* Text */
  --text:    #17191c;
  --muted:   #5e5a57;
  --muted-2: #636875;  /* WCAG AA 4.8:1 */

  /* Brand — Cyan (shifted para fondo claro) */
  --cyan:            #009fc7;
  --cyan-soft:       rgba(0,159,199,.1);
  --cyan-soft-2:     rgba(0,159,199,.16);
  --cyan-label:      rgba(0,159,199,.52);
  --cyan-night:      var(--cyan);          /* en claro no baja: el cyan ya viene apagado */
  --text-cyan-muted: rgba(0,140,175,.48);

  /* Semantic */
  --green:       #0c9b6d;
  --green-soft:  rgba(12,155,109,.10);
  --amber:       #c78000;
  --amber-soft:  rgba(199,128,0,.10);
  --red:         #d4485e;
  --red-soft:    rgba(212,72,94,.10);
  --purple:      #7c3aed;
  --purple-soft: rgba(124,58,237,.12);
  --violet:       #7c3aed;  --violet-soft:  rgba(124,58,237,.10);  --violet-soft-2:  rgba(124,58,237,.16);
  --orange:       #e07628;  --orange-soft:  rgba(224,118,40,.10);  --orange-soft-2:  rgba(224,118,40,.16);
  --magenta:      #d6336c;  --magenta-soft: rgba(214,51,108,.10);  --magenta-soft-2: rgba(214,51,108,.16);
  --mcp:          #c15f3c;  --mcp-soft:     rgba(193,95,60,.14);  /* MCP de YiQi: igual en los dos temas */

  /* Shadows (más suaves en fondo claro) */
  --shadow-sm: 0 1px 3px rgba(16,36,54,.06);
  --shadow-md: 0 4px 14px rgba(16,36,54,.08);
  --shadow-lg: 0 8px 24px rgba(0,80,110,.09), 0 1px 4px rgba(0,80,110,.05);
}
```

---

## 2. Tipografía

### Imports (en `<head>`)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
```

Plus Jakarta Sans no va en el link: la trae `styles.css` (ver abajo).

### Regla de uso

- **Plus Jakarta Sans (`--display`)** → títulos de página, hero headlines, headings grandes y cifras KPI (`--kpi-num`)
- **Inter (`--sans`)** → todo el texto de interfaz: body, labels, botones, nav
- **IBM Plex Mono (`--mono`)** → tokens, kickers, valores numéricos, IDs, atajos de teclado

### Escala tipográfica

La escala display se pide **siempre con su clase**. La etiqueta desnuda entrega Inter, no Plus Jakarta.

```css
.ds-title-hero    { font: 700 40px/1.05 var(--display); letter-spacing: -0.028em; }
.ds-title-page    { font: 700 30px/1.1  var(--display); letter-spacing: -0.028em; }
.ds-title-section { font: 700 24px/1.15 var(--display); letter-spacing: -0.024em; }
```

**Plus Jakarta Sans viaja con `styles.css`.** Cinco pesos (400–800) en `woff2`, subset latin,
~12K cada uno, declarados con `@font-face` al principio de la hoja y servidos desde `fonts/`.
No hace falta un `<link>` a Google para la display: sale del CDN del DS. Licencia OFL.

> **Corregido en v1.2.8.66.** Esta sección decía Greycliff CF con sus cuatro `@font-face`.
> `styles.css` la reemplazó por Plus Jakarta en **v1.2.7.9** —los `.woff2` de Greycliff
> viajaban en un repo público, que es redistribución, no uso—, pero la guía no se actualizó.
> El logo no cambia: es SVG con trazos vectorizados.

**Las tres clases display bajaron de 800 a 700.** El Heavy se empastaba a 24px; el Bold mantiene la presencia de título y respira. Cambiar el peso de una clase es una línea, y los cuatro pesos están disponibles.


| Uso | Clase | Fuente | Tamaño | Peso | Letter-spacing |
|---|---|---|---|---|---|
| Hero title | `.ds-title-hero` | `--display` | 40px | 700 | -0.028em |
| Placeholder title | `.ds-title-page` | `--display` | 30px | 700 | -0.028em |
| Section hero | `.ds-title-section` | `--display` | 24px | 700 | -0.024em |
| Subtítulo / card heading | — | `--sans` | 16–20px | 600 | -0.02em |
| Panel title | — | `--sans` | 14px | 700 | — |
| Body / celdas | — | `--sans` | 13–14px | 400 | — |
| Label / meta | — | `--sans` | 12px | 500 | — |
| KPI value · cifras | `.kpi-value` | `--kpi-num` | clamp(32–42px) | 500 | -0.02em · `tabular-nums` |
| Kicker / section label | `.brand-kicker` `.section-kicker` `.panel-kicker` | `--sans` | 12px | 600 | caja normal, guion de 22px (desde v1.2.7.15) |
| Título de bloque en tarjeta | `.card-kicker` | `--mono` | 10px | 600 | .1em, uppercase (nuevo en v1.2.8.41) |
| Delta de KPI | `.kpi-delta` | `--kpi-num` | 11px | 600 | .02em (desde v1.2.8.39; antes IBM Plex Mono) |
| Atajo de teclado | `.ds-input-shortcut` | `--mono` | 10px | 600 | — |
| Label de sección del nav | `.nav-label` | `--mono` | 9px | 700 | .15em, uppercase |
| Texto de badge y tag | `.badge` `.tag` | `--display` | 10px | 700 | uppercase, `.04em` (desde v1.2.8.38) |

Los valores de la columna **Clase** son los que la clase entrega de verdad, medidos sobre `styles.css`. Antes esta tabla describía la escala Mono con rangos (`10–13px`, `.10em–.16em`) que no correspondían a ningún selector: el KPI figuraba como 28px/700 cuando `.kpi-value` es `clamp(32–42px)`/500.

Dos filas estaban mal planteadas y se corrigieron: `Label de sección del nav` decía 10px/.12em cuando `.nav-label` es 9px/.15em; e `ID / código` no era un rol tipográfico suelto sino la tipografía interna de `.badge` y `.tag`, así que ahora se llama por lo que es.

**Duplicación abierta:** `.nav-label` (9px, `.15em`, `var(--nav-label-color)`) y `.nav-lbl` (9px, `.14em`, `var(--muted-2)`, con padding propio) cumplen el mismo rol con `.01em` de diferencia. `.nav-label` se usa 13 veces en el catálogo; `.nav-lbl`, 2 en el catálogo y 9 en el showcase. Unificarlas toca 24 usos — sin resolver.

### Etiquetas HTML sin clase

Las escalas de arriba se piden con una clase o con estilo propio. Estas reglas **no se piden**: `styles.css` las aplica a toda etiqueta del documento, tenga clase del sistema o no. Es lo que entrega el canónico si escribís la etiqueta sola.

**El DS no le impone tamaño a ninguna etiqueta.** La única regla es el reseteo de margen; todo lo demás es el default del navegador.

| Etiqueta | Tamaño | Peso | Letter-spacing |
|---|---|---|---|
| `<h1>` | 32px | 700 | normal |
| `<h2>` | 24px | 700 | normal |
| `<h3>` | 18.7px | 700 | normal |
| `<p>` | 16px | 400 | normal |
| `<h4>` | 13.3px | 700 | normal |

```css
h1, h2, h3, h4, p { margin: 0; }
```

Todas heredan `font-family: var(--sans)` y `line-height: 1.4` de `html`.

`h1`, `h2`, `h3` y `h4` **ya no llevan tamaño impuesto**. `h1` y `h2` eran `font-size: 30px; letter-spacing: -0.04em`, y el `h2` además `max-width: 12ch`, que recortaba cualquier título de más de doce caracteres en un sitio que adoptara el DS. Medido al sacarlas: de 98 headings entre catálogo y showcase, **solo 3 cambiaron de render** — las dos muestras de esta sección y `.recovery-title`, que perdió un `letter-spacing` que heredaba sin declararlo. El `max-width` limitaba 78 títulos y no hacía envolver a ninguno: estaba inerte adentro y rompía afuera.

`h3` (18px) y `h4` (15px) se sacaron después, por simetría: costaron 9 elementos que perdieron el tracking de -0.02em y un `<h3>` sin clase del showcase que pasó de 18 a 18.72px. El alto de catálogo y showcase quedó idéntico.

**Las etiquetas entregan Inter, no Plus Jakarta.** La familia viene de `html { font-family: var(--sans) }`. La escala display de la tabla anterior **no se obtiene con `<h1>`**.

**Anti-patrón:** apoyarse en la etiqueta desnuda para maquetar. El tamaño y el recorte del `<h2>` están pensados para el contexto del sistema, no para texto arbitrario.

> Documentado en el catálogo: **04 · Tipografía**, bloque *"Etiquetas HTML sin clase"*.

### Interlinea (line-height) — escala canónica

**Default del sistema: `1.4` (compact)** — aplica al `body` base.

| Nombre | Valor | Uso |
|---|---|---|
| tight | `1.1` | Títulos display, hero headlines |
| snug | `1.35` | Subtítulos, headings de panel |
| **compact** *(default)* | **`1.4`** | **Body UI, descripciones, app-desc, bajadas** |
| normal | `1.55` | Texto de ayuda, prose más largo |
| relaxed | `1.7` | Notas al pie, tooltips |
| loose | `2.0` | Código mono, logs |

```css
body { line-height: 1.4; }  /* compact — default del sistema */
```

**Anti-patrón:** usar `1.6` o `1.7` en texto de interfaz estándar — se ve con demasiado aire.

---

### Nota / callout — `.ds-note`

Bloque de aclaración dentro de una sección. **Borderless:** se separa por fondo elevado, nunca por borde ni franja lateral (§3). El tono es opcional y va **solo en el fondo** — el texto no cambia de color.

```css
.ds-note {
  background: var(--bg-elev);
  border-radius: var(--radius-block);
  padding: 14px 16px;
  font: 400 13px/1.55 var(--sans);
  color: var(--muted);
}
.ds-note strong { color: var(--text); font-weight: 600; }
.ds-note + .ds-note { margin-top: 9px; }
.ds-note--info  { background: var(--cyan-soft); }
.ds-note--warn  { background: var(--amber-soft); }
.ds-note--alert { background: var(--red-soft); }
```

```html
<div class="ds-note ds-note--warn">
  <strong>Atención.</strong> Condición de uso del componente.
</div>
```

| Variante | Fondo | Para qué |
|---|---|---|
| `.ds-note` | `--bg-elev` | Explicación de contexto. El default. |
| `.ds-note--info` | `--cyan-soft` | Referencia cruzada o decisión ya tomada. |
| `.ds-note--warn` | `--amber-soft` | Advertencia o condición de uso. |
| `.ds-note--alert` | `--red-soft` | Anti-patrón del sistema. |

**Contraste medido:** el texto `--muted` da entre 5,13:1 y 6,21:1 sobre los cuatro fondos, en los dos temas.

**Anti-patrones:** poner botones o links de acción dentro de una nota — la nota explica, no pide (para eso está el runtime banner). Y usar el mismo tono en todas las notas de una sección: si todo es ámbar, no hay jerarquía.

> Documentado en el catálogo: **64 · Nota / callout**, ancla `#ds-note`.

---

## 3. Filosofía borderless *(nuevo en v1.2.5)*

**Regla:** los elementos de display van **sin borde** siempre que sea posible. La profundidad se logra con elevación de fondo y `box-shadow`.

```
borde visible → solo en controles interactivos (input, select, textarea, switch, checkbox, search)
sin borde     → cards, panels, KPIs, badges, tags, nav items, modales, accordions, icon cards
```

**Excepción: el marco de la app** *(v1.2.8.67)*. Topbar, sidebar y statusbar se separan del
contenido con una línea `1px solid var(--line)`, las tres igual: abajo, a la derecha y arriba.
Sin línea la topbar mide 1.07 contra el contenido en claro y 1.04 en oscuro, y se pierde; una
sombra sobre casi negro tampoco se ve. El borderless aplica a lo que vive dentro del contenido,
no al marco fijo. Lo pone `styles.css`; las apps no agregan ni quitan esas líneas.

```css
/* ✅ Correcto — card borderless */
.card {
  background: var(--bg-elev);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-sm);   /* profundidad por sombra */
}

/* ✅ Correcto — input con borde (control interactivo) */
.input {
  border: 1px solid var(--line);
}

/* ❌ Incorrecto */
.card { border: 1px solid var(--line); }
.badge { border: 1px solid var(--line); }
```

### No permitido — borde de un solo lado

Callouts, notas y cards con borde en **un solo lado** (`border-left` o `border-top` de acento) quedan **prohibidos**: rompen el sistema flat & borderless y combinan mal con esquinas redondeadas. El énfasis se logra con **fondo tonal** (`--amber-soft`, `--cyan-soft`, etc.), nunca con bordes parciales.

**Excepción: la cita.** Un `blockquote` dentro de texto corrido —por ejemplo, en una respuesta del chat (`.ds-chat-md`)— lleva un borde izquierdo de 2 px en `--line-strong`: es la convención tipográfica de una cita, no un callout. Va siempre neutro, sin color de acento, sin fondo y sin radio. *(v1.2.8.103)*

```css
/* ❌ No permitido — acento lateral */
.callout { border-left: 3px solid var(--amber); border-radius: var(--radius-card); }

/* ✅ Correcto — fondo tonal borderless */
.callout { background: var(--amber-soft); border-radius: var(--radius-card); }
```

---


### 3.1 De dónde vienen las reglas *(nuevo en v1.2.7.11)*

Las reglas del sistema no son gusto de nadie: cada una aplica un principio con medio siglo o más de historia en el diseño de información. El flat & borderless es la última parada de una línea que arranca en la **Bauhaus** (funcionalismo, 1919), pasa por el **Estilo Tipográfico Internacional** suizo (retícula y jerarquía, años 50), llega al *flat design* (iOS 7, 2013) y a la elevación semántica de Material Design (2014). La sección completa, con cada principio anclado a su fuente y a la sección del catálogo donde se cumple, está en **§01 · Filosofía de diseño** del catálogo (`#filosofia`).

| Principio | Tradición | En el DS |
|---|---|---|
| Separar por campo, no por contorno | Gestalt (región común, figura-fondo, 1923) · Tufte, *data-ink ratio* (1983) | Reglas 1–2: elevación tonal, prohibido el borde parcial |
| Menos, pero mejor | Rams, *Weniger, aber besser* (años 60) | Sin gradientes decorativos, glows ni halos |
| Tipografía por rol | Müller-Brockmann (1981) · Bringhurst, microtipografía (1992) | §2: Inter UI, Plex Mono datos, Jakarta cifras; numeral tabular vs proporcional por función |
| La elevación significa | Material Design, elevación semántica (2014) | Tres niveles de fondo + tabla de apilamiento (§6.9) |
| Leyes de interacción | Fitts (1954) · Hick (1952) · Jakob (Nielsen, 2000) | Inputs 16px en táctil, picker en vez de pills, patrones del OS en §30 |
| Accesibilidad como piso | WCAG 2.2 (2023) | Contraste en ambos temas, `:focus-visible`, `prefers-reduced-motion`, tema `system` |

### 3.2 Radios por rol *(nuevo en v1.2.8.95)*

Catálogo **§06 · `#radius`** · showcase `?tab=mockups&card=card-radios`.

Un componente no elige su radio: usa el de su **rol**. Los roles se definen una sola vez en `:root` sobre la escala; cambiar el criterio de un rol es cambiar una línea.

| Rol | Radio | Para qué |
|---|---|---|
| `--radius-control` | píldora | Filtros, chips, badges, toggles, selectores en barra |
| `--radius-track` | píldora | Pistas, barras de progreso, scrollbars |
| `--radius-button` | 14 | Botones |
| `--radius-field` | 14 | Campos: input, select, textarea, buscador, dropzone |
| `--radius-popover` | 14 | Menús flotantes y toasts |
| `--radius-panel` | 24 | Paneles anchos, heros, modales |
| `--radius-card` | 18 | Tarjetas, tablas, hojas |
| `--radius-block` | 14 | Avisos y bloques dentro de una tarjeta |
| `--radius-item` | 10 | Opciones de menú, links del nav, botones chicos y de ícono, tooltips |
| `--radius-detail` | 6 | Checkbox, atajos de teclado, piezas mínimas |
| `--radius-hairline` | 2 | Barras y marcas de pocos píxeles |

**Reglas**

- Un `border-radius` vale un rol, `0`, `50%` (círculos) o `inherit`. Nunca un número ni un paso de la escala.
- Para una pieza nueva se elige el rol que le corresponde. Si ninguno sirve, se propone un rol nuevo; no se escribe un valor.
- Un control dentro de una barra (filtro, selector, chip) es `--radius-control`; un campo donde se escribe es `--radius-field`, también en el header.
- Las superficies se anidan de mayor a menor: panel > card > block > item > detail.
- `--radius-md` (era 16) queda obsoleto, como alias de `--radius`. El 16 desaparece: a la vista no se distinguía del 14 ni del 18.
- Lo verifica `scripts/check-radius.js` (`npm run test:radius`): falla si `styles.css` tiene un radio que no sea un rol.

**Por qué.** Medido en `styles.css` v1.2.8.94: 198 declaraciones sobre 7 pasos de escala, 15 valores a mano y ninguna regla de cuál usar. Los controles usaban 6 radios distintos y las superficies 9.

**Pendiente.** El control mira solo `styles.css`. `ds-doc.css`, `site.css`, los estilos en línea del catálogo y los componentes en JS todavía usan la escala directa.

---

### 3.3 Escala de espacios *(nuevo en v1.2.8.132)*

Todo padding, margin y gap se escribe con un token de la escala, no en px. El nombre es el valor: `--space-12` son 12 px.

| Token | px | Token | px |
|---|---|---|---|
| `--space-2` | 2 | `--space-18` | 18 |
| `--space-4` | 4 | `--space-20` | 20 |
| `--space-6` | 6 | `--space-22` | 22 |
| `--space-8` | 8 | `--space-24` | 24 |
| `--space-10` | 10 | `--space-28` | 28 |
| `--space-12` | 12 | `--space-32` | 32 |
| `--space-14` | 14 | `--space-36` | 36 |
| `--space-16` | 16 | `--space-40` | 40 |

```css
.instance-header { padding: var(--space-14) var(--space-20) var(--space-14) var(--space-16); gap: var(--space-40); }
```

Los componentes existentes todavía escriben px; se pasan a tokens en otra versión. Lo nuevo nace con tokens.

## 4. Token `--text-cyan-muted` *(nuevo en v1.2.5)*

Usar en: subtítulos, estado activo de módulos, labels secundarios con acento cyan.

**Nunca** en CTAs ni texto principal.

```css
/* ✅ Uso correcto */
.section-kicker    { color: var(--text-cyan-muted); }
.mod-card.open .mod-card-header-left { color: var(--text-cyan-muted); }
.nav-item.active   { color: var(--text-cyan-muted); }

/* ❌ Incorrecto — usar --cyan directo para estados activos */
.nav-item.active { color: var(--cyan); }
```

---

## 5. Fondo de pantalla *(corregido en v1.2.8.62)*

| Dónde | Fondo |
|---|---|
| **Apps** — ERP, dashboards, informes, paneles | **Plano:** `body { background: var(--bg) }`. Lo pone `styles.css`; la app no escribe fondo. |
| **Website** — landing, leads, www.yiqi.com.ar | Radiales + grilla (abajo). Es de la website, no del DS. |

**Por qué cambió.** Hasta v1.2.8.61 esta sección y `execution.md` §7 decían "solo radiales"
para dashboards, con los rgba escritos a mano, mientras `styles.css` ponía el fondo plano
("el glow radial vive solo en la website"). El frontend del ERP copió las radiales en
`styles/yiqi-app-shell.css`. Decidido el 09/10/2026: **plano en apps**. Una app con
`body { background }` propio está parcheando en local.

### Website — radiales + grilla

```css
body {
  background:
    radial-gradient(circle at 72% 8%,  rgba(0,204,255,.07), transparent 28%),
    radial-gradient(circle at 12% 60%, rgba(0,204,255,.04), transparent 22%),
    linear-gradient(rgba(255,255,255,.018) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.018) 1px, transparent 1px),
    var(--bg);
  background-size: auto, auto, 52px 52px, 52px 52px, auto;
}
html[data-theme="light"] body {
  background:
    radial-gradient(circle at 72% 8%,  rgba(0,159,199,.06), transparent 28%),
    radial-gradient(circle at 12% 60%, rgba(0,159,199,.04), transparent 22%),
    linear-gradient(rgba(0,0,0,.032) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,0,0,.032) 1px, transparent 1px),
    var(--bg);
  background-size: auto, auto, 52px 52px, 52px 52px, auto;
}
```


### Scrollbars *(global)*

Barras de scroll con **track oscuro** y **thumb sutil**, definidas en `styles.css`. Aplican a toda la página y a cualquier contenedor scrolleable; usan tokens, así que se adaptan a dark/light.

```css
* { scrollbar-width: thin; scrollbar-color: var(--line-strong) var(--bg); }
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--line-strong); border-radius: var(--radius-track); border: 2px solid var(--bg); }
::-webkit-scrollbar-thumb:hover { background: var(--muted-2); }
```

## 6. Layout shell

### Estructura base

```
topbar sticky (56px, z-index: 99)
  └─ SVG logo inline + version pill + toggle 3 pasos + hamburger mobile
sidebar (240px, sticky top: 56px)
  └─ off-canvas en mobile (breakpoint: 980px)
main content
  └─ padding: 28px 36px 40px desktop / 20–22px mobile
  └─ max-width: var(--content-max) = 1200px, alineado a la izquierda
```

### Tope de ancho de página *(nuevo en v1.2.8.37)*

Hasta la 1.2.8.36 esta guía documentaba `max-width: 1100px` en el shell, pero
`.content` no tenía ningún tope: la página se estiraba a lo que midiera el
monitor. En un 27" a 2560px el área útil quedaba en ~2280px, y ahí las filas de
dos extremos —`.funnel-step-top`, `.legend-row`, `.progress-row`, `.branch-row`,
`.statusbar`, todas `justify-content: space-between`— dejaban de leerse como una
fila y pasaban a leerse como dos columnas sin relación.

```css
:root { --content-max: 1200px; }
.content { … max-width: var(--content-max); }
.content.is-full { max-width: none; }
```

**Alineado a la izquierda, no centrado.** No lleva `margin-inline: auto`.
`.content` es el segundo item del grid de `.app-shell`, así que con un
`max-width` definido el `stretch` resuelve a `start` y el bloque queda pegado al
sidebar. Centrarlo haría saltar el contenido al colapsar el sidebar, y va contra
el idioma que el DS ya venía usando componente por componente: todas las grillas
del tablero son `auto-fill` con techo más `justify-content: start`. El tope de
página es esa misma decisión un nivel más arriba.

**Filas al inicio, no estiradas** *(v1.2.8.93)*. `.content` lleva
`align-content: start`. `.app-shell` tiene `min-height: 100vh` y `.content` es su
item, así que mide al menos la ventana; con el valor por defecto (`normal`, que
en una grilla se comporta como `stretch`) las filas automáticas se repartían ese
sobrante. En una pantalla corta de Contable (ventana de 1289 px) el encabezado
medía 354 px en vez de 116 —un hueco de ~190 px arriba— y un aviso de tres
renglones medía 336 px en vez de 97. Una pantalla corta se lee desde arriba: lo
que sobra queda al final, no entre los bloques.

**Por qué 1200.** Descontados los 72px de padding quedan 1128 útiles, que dan 4
columnas de `.kpi-grid` a 273px y 3 de `.dashboard-grid` a 368px. Con 1400 entra
una columna más en cada una, pero cada card cae contra el piso de su `minmax`
—`.dashboard-grid` tiene mínimo 320 y le quedarían 323—: más apretado, no más
útil.

**`.content.is-full`** es la escapatoria a nivel página, equivalente de
`.panel-wide` a nivel panel: para la pantalla que sí necesita todo el ancho.

**Qué pantallas van con `.is-full`** *(v1.2.8.69)*. En una app de datos, todas las de
trabajo: **tablero, listas, ficha, edición y alta**. Sus grillas son `auto-fill` y suman
columnas solas: el formulario de un pedido pasa de 4 a 5 o 6 columnas y scrollea menos.
El tope de 1200 queda para las páginas de lectura (documentación, informes, ayuda), donde
se pensó. Hasta la .68 la guía no lo decía y cada app lo decidía pantalla por pantalla: en
me2, la ficha y el formulario quedaban en 1200 con la mitad del monitor vacía.

**Tres anchos, según qué es la pantalla** *(v1.2.8.77)*:

| Pantalla | Clase | Ancho |
|---|---|---|
| Trabajo: tablero, listas, ficha, edición, alta | `.content.is-full` | todo |
| Lectura: documentación, informes, ayuda | `.content` | 1200 (`--content-max`) |
| Configuración: Preferencias y similares | `.content.is-narrow` | 720 (`--content-narrow`) |

La decide el tipo de pantalla, no la forma de la URL: en me2, `/app/preferencias` caía en
la regla de las listas (`/app/{entidad}`) y el panel medía 1.900 px para un formulario de
380.

**`.ds-note` recibe `max-width: 64ch`** en la misma versión, para alinearlo con
`.panel-description`. Hacen el mismo trabajo —bloque de texto explicativo dentro
de un panel— y era el único de los dos sin medida de lectura: a 13px en un área
de 2280px daba del orden de 230 caracteres por línea, contra los 45–75
recomendados.

### Topbar

```css
.topbar {
  position: sticky; top: 0; z-index: var(--z-topbar);   /* 100 */
  display: flex; align-items: center; justify-content: space-between;
  gap: 16px; padding: 0 28px; height: var(--topbar-h);
  background: rgba(12,12,14,.82);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--line);  /* excepción: separador estructural */
}
html[data-theme="light"] .topbar {
  background: rgba(238,236,231,.88);
}
```

**Header de app *(v1.2.8.96)*.** En escritorio `.app-topbar` usa tres columnas (`minmax(0,1fr) auto minmax(0,1fr)`): el bloque central cae en el centro exacto de la barra aunque los lados midan distinto. A la derecha, al final, el bloque de cuenta (`.account-block`): empresa y usuario juntos, en el mismo lugar en el ERP y en las apps. «Cerrar sesión» va dentro del menú de la cuenta. En celular, sin cambios: logo y menú.

### Sidebar

```css
.sidebar {
  width: var(--sidebar-w);
  position: sticky; top: var(--topbar-h);
  height: calc(100vh - var(--topbar-h));
  overflow-y: auto;
  border-right: 1px solid var(--line);  /* excepción: separador estructural */
  background: var(--bg-elev);           /* plano, como la topbar (v1.2.8.106) */
  padding: 24px 16px;
}
```

El fondo del sidebar es `--bg-elev`, plano, igual que la topbar. Hasta la v1.2.8.105 era un degradé fijo, uno por tema, que no seguía los tokens: ni un cambio de `--bg-elev` ni una paleta lo alcanzaban.

### HTML mínimo

```html
<html data-theme="system" lang="es">
<body>
  <header class="topbar">...</header>
  <div class="app-layout">
    <nav class="sidebar">...</nav>
    <main class="content">
      <div class="kpi-grid">...</div>
      <div class="panel">...</div>
    </main>
  </div>
</body>
```

### Sidebar colapsable (rail)

El sidebar puede colapsar a un **rail de solo iconos** (240px → 68px). El botón al pie (`.sidebar-collapse`) alterna `.app-shell.nav-collapsed`; las etiquetas se ocultan (sr-only) y reaparecen como **tooltip** por `title`. Estado persistido en `localStorage['yiqi-nav-collapsed']`.

```css
:root { --sidebar-w-collapsed: 68px; }

.sidebar { display: flex; flex-direction: column; }   /* el toggle va al pie con margin-top:auto */

.sidebar-collapse {                     /* botón al pie */
  width: 30px; height: 30px; margin: auto 0 0 auto;
  position: sticky; bottom: 0;
  background: transparent; border: 1px solid var(--line);
  border-radius: var(--radius-item); color: var(--muted); cursor: pointer;
}
.sidebar-collapse svg { transition: transform .18s ease; }

.app-shell.nav-collapsed { grid-template-columns: var(--sidebar-w-collapsed) minmax(0,1fr); }
.nav-collapsed .sidebar-collapse svg { transform: rotate(180deg); }
.nav-collapsed .nav-lbl { visibility: hidden; height: 6px; padding: 0; }
.nav-collapsed .nav-link { justify-content: center; padding: 8px; gap: 0; position: relative; }
.nav-collapsed .nav-link span:not(.n-ico) {   /* etiqueta → sr-only */
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap;
}
.nav-collapsed .nav-link::after {             /* tooltip con la etiqueta */
  content: attr(title);
  position: absolute; left: calc(100% + 12px); top: 50%;
  transform: translateY(-50%);
  background: var(--bg-elev-2); color: var(--text);
  border: 1px solid var(--line-strong); border-radius: var(--radius-item);
  padding: 5px 10px; font: 500 12px var(--sans); white-space: nowrap;
  box-shadow: var(--shadow-md); opacity: 0; pointer-events: none;
}
.nav-collapsed .nav-link:hover::after,
.nav-collapsed .nav-link:focus-visible::after { opacity: 1; }
```

```html
<div class="app-shell">
  <nav class="sidebar">
    <div class="nav">
      <span class="nav-lbl">Informe</span>
      <a class="nav-link is-active" href="#..." title="Planificación">
        <span class="n-ico"><svg>…</svg></span><span>Planificación</span>
      </a>
    </div>
    <button class="sidebar-collapse" onclick="toggleCollapse()" aria-expanded="true" title="Colapsar menú">
      <svg>…chevron…</svg>
    </button>
  </nav>
  <main class="content"> … </main>
</div>
```

```js
function applyCollapse(c){
  document.querySelector('.app-shell').classList.toggle('nav-collapsed', c);
  var b = document.querySelector('.sidebar-collapse');
  b.setAttribute('aria-expanded', String(!c));
  b.title = c ? 'Expandir menú' : 'Colapsar menú';
}
function toggleCollapse(){
  var c = !document.querySelector('.app-shell').classList.contains('nav-collapsed');
  applyCollapse(c);
  localStorage.setItem('yiqi-nav-collapsed', c ? '1' : '0');
}
applyCollapse(localStorage.getItem('yiqi-nav-collapsed') === '1');
```

**Reglas.** El `border-right` del `.sidebar` y el borde del botón son bordes completos estructurales (permitidos, no acento de un lado). Activo del ítem por fondo tonal `--cyan-soft`. En `≤ 960px` el rail no aplica: el sidebar entra como drawer off-canvas.

---

---

## 6.9 Orden de apilamiento — z-index

Toda superposición del sistema usa esta escala. **Antes de inventar un `z-index`, buscar acá dónde entra.** Un número nuevo fuera de la tabla es un síntoma: significa que el componente está peleando con otro en vez de ocupar su lugar.

| z-index | Qué | Clases |
|---|---|---|
| **200** | Modal y tooltip del rail colapsado | `.sc-modal`, `.nav-collapsed .nav-link::after` |
| **120** | Toasts | `.pr-toasts` |
| **115** | **Drawer mobile** · chat en celular | `.sidebar` y `.ds-chat` en `≤980px` |
| **110** | **Backdrop del drawer** | `.nav-overlay` en `≤980px` |
| **~100** | Topbar de la app | *la declara cada app; el canónico no la fija* |
| **97** | Statusbar · sidebar en peek | `.statusbar`, `.nav-collapsed.nav-peek .sidebar` |
| **96** | Sidebar colapsado · chat acoplado | `.nav-collapsed .sidebar`, `.ds-chat` en `>980px` (§71) |
| **60** | Popovers y menús | `.kpi-help-pop` |
| **40** | Navegación pegajosa | `.tab-nav` |
| **20** | Menú de esquema | `.schema-menu` |
| **5** | Menú de fila | `.pr-menu` |

**El drawer va por encima de la topbar, no por debajo.** En celular ocupa la pantalla entera: si la topbar lo tapa, el botón de cerrar queda inalcanzable y el drawer se ve recortado. Por eso el drawer está en 115 y su backdrop en 110, por encima del 100 que suelen usar las topbars fijas.

**Corregido el 30/07/2026.** El drawer estaba en 90 y el backdrop en 80 — por debajo de cualquier topbar `fixed`. Apareció al migrar Mi Cuenta, cuya topbar es `z-index: 100`: el drawer entraba desde la derecha pero quedaba cortado bajo el header y su `.nav-close` no recibía clicks.

**Pendiente:** el canónico **no declara `position` ni `z-index` en `.topbar`**, así que cada app lo inventa. Y los 15 valores de la tabla se eligieron de a uno, sin escala. Publicarlos como tokens (`--z-drawer`, `--z-overlay`, `--z-topbar`…) es la salida, pero renumerar exige barrer catálogo, showcase, Analytics Pro y Mi Cuenta buscando solapamientos. Sin resolver.

---


**Desde v1.2.7.11 la escala se publica como tokens** — mismos números, sin renumerar:

```css
--z-modal: 200;  --z-toast: 120;  --z-drawer: 115;  --z-backdrop: 110;
--z-topbar: 100; --z-statusbar: 97; --z-rail: 96;   --z-popover: 60;  --z-nav: 40;
```

Y `.topbar` declara su chrome en el canónico: `position: sticky; top: 0; z-index: var(--z-topbar); background: var(--bg-elev)`. Una app puede pisar el fondo (su hoja carga después del CDN); el sticky y la capa son del sistema. `.app-topbar` es **modificador** (`class="topbar app-topbar"`, grilla logo · centro · acciones) y `.nav-link` es el nombre canónico del ítem de sidebar (`.nav-item` obsoleto).

## 7. Responsive

### Breakpoints

| Breakpoint | Comportamiento |
|---|---|
| `> 1200px` | 3–4 columnas KPIs completos |
| `≤ 1200px` | Grids 3 col → 2 col |
| `≤ 980px` | Sidebar off-canvas, layout 1 columna |
| `≤ 640px` | Espaciados reducidos |
| `≤ 420px` | Mobile pequeño — stacks totales |

### Mobile frame fix (obligatorio)

```css
html, body { overflow-x: clip; }  /* clip en lugar de hidden — no rompe position:sticky */
.app-layout, .content, .card, .panel,
.kpi-grid, .table-wrap { min-width: 0; }
img, svg { max-width: 100%; }
```

### Menú mobile

**Desde v1.2.8.124, en el ERP el menú se abre desde «Menú» de la barra inferior** (`.ds-bottomnav--app`, ver «En el celular»); la hamburguesa queda para las apps sin barra y se oculta sola si la barra está. El botón hamburguesa es **`.nav-hamburger`** (36×36). Va **a la derecha** del topbar (`.topbar-r`), nunca a la izquierda. Solo visible en **`≤ 980px`**; abre el sidebar como drawer off-canvas **desde la derecha** (mismo lado que el botón), con `.nav-overlay` de backdrop y `.nav-close` para cerrarlo desde adentro.

```html
<button class="nav-hamburger" aria-label="Abrir navegación" aria-expanded="false">…</button>
<div class="nav-overlay"></div>
<aside class="sidebar">
  <button class="nav-close" aria-label="Cerrar navegación">…</button>
  …
</aside>
```

**Corregido el 30/07/2026.** Esta sección decía `.mobile-btn` y `≤ 960px`. Ninguna de las dos cosas era cierta: `.mobile-btn` **nunca existió en `styles.css`** y el breakpoint publicado siempre fue 980px. El error hizo que Mi Cuenta implementara el botón a mano, siguiendo la documentación. Las tres clases canónicas son `.nav-hamburger`, `.nav-overlay` y `.nav-close`.

---

---

## 8. Componentes clave

### Botones

```css
.btn {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 10px 16px; border-radius: var(--radius-button);
  border: none; font: 600 13px var(--sans);
  transition: all var(--transition-base); cursor: pointer;
}
/* Valores exactos en styles.css §11. Esta copia se dejo derivar: decia
   .btn-ghost con fondo bg-elev-2 (es transparente) e inventaba un
   .btn-secondary que la hoja nunca publico — y que termino usado en un
   informe a clientes, renderizando como .btn base. 11/08/2026. */
.btn-primary { background: var(--cyan-soft); border-color: var(--cyan-a28); color: var(--cyan); }
.btn-ghost   { background: transparent; border-color: transparent; color: var(--muted); }
.btn-danger  { background: color-mix(in srgb, var(--red) 8%, transparent); color: var(--red); }
.btn-amber   { background: var(--amber-soft); color: var(--amber); }
.btn-wa      { background: var(--wa-soft);    color: var(--wa); }
/* v1.2.8.34 — .btn-wa es color de canal, no de marca: el verde es el de
   WhatsApp y solo se usa para abrir una conversacion. No es variante de exito
   ni de confirmacion. El icono es la EXCEPCION a §9: va el glifo OFICIAL de
   WhatsApp —un path, viewBox 0 0 24 24—, no el de Phosphor. Es una marca
   registrada, no un concepto de interfaz, y ninguno de los dos pesos de
   Phosphor es la marca. Ademas hay que revertir el stroke que .btn svg
   fuerza. Misma regla para cualquier logotipo de terceros en un boton.
   .btn-wa svg { width:17px; height:17px; fill: currentColor; stroke: none; }
   No compite con .btn-solid en la misma vista: el solido es el CTA.

   Los dos valores de --wa salen de la PALETA OFICIAL de WhatsApp, por el
   mismo motivo que el glifo: #25D366 Light Green (Pantone 7479 C) en oscuro
   y #075E54 Teal Green Dark (Pantone 7720 C) en claro. Miden 7.94 y 7.13
   sobre el tinte. Los anteriores —#37d871 y #0b6135— se habian elegido por
   contraste y no estaban en la paleta. El oscuro oficial es TEAL, no verde
   puro, asi que en claro el boton se lee mas azulado. */
/* No hay .btn-secondary. La accion secundaria es .btn-ghost, o .btn a secas. */

/* Tamaños y ancho */
.btn-sm   { min-height: 32px; padding: 0 12px; font-size: 12px; } /* v1.2.8.130: 32 de alto, 36 en táctil */
.btn-lg   { padding: 13px 20px; font-size: 14px; }
.btn-xl   { padding: 16px 32px; font-size: 15px; }
.btn-full { width: 100%; justify-content: center; }
```

### Badges / Tags / Pills — sin borde

```css
.badge {
  display: inline-flex; align-items: center;
  padding: 3px 9px; border-radius: var(--radius-control);
  font: 600 11px var(--mono); letter-spacing: .04em;
  /* sin border — borderless philosophy */
}
.badge-cyan   { background: var(--cyan-soft);   color: var(--cyan); }
.badge-green  { background: var(--green-soft);  color: var(--green); }
.badge-amber  { background: var(--amber-soft);  color: var(--amber); }
.badge-red    { background: var(--red-soft);    color: var(--red); }
.badge-purple { background: var(--purple-soft); color: var(--purple); }
```

### Feature tags — `.tag`

Etiquetas de capacidad del producto. Usan `cyan-soft` background sin dot. Para módulos, funcionalidades, atributos.

```html
<span class="tag">Facturación</span>
<span class="tag">Real-time</span>
<a href="#modulos" class="tag">Stock</a>
```

```css
.tag {
  display: inline-flex; align-items: center;
  padding: 5px 10px; border-radius: var(--radius-control);
  background: var(--cyan-soft); color: var(--cyan);
  font: 700 10px var(--mono); text-decoration: none;
}
@media (hover: hover) { a.tag:hover { background: var(--cyan); color: #fff; } }
```

**Diferencia con `.badge`:** el badge es para estados (activo, pendiente, error) y lleva dot. El `.tag` es para atributos de producto/módulo, sin dot.

---

### Cards / KPIs — sin borde

```css
.card {
  padding: 20px;
  border-radius: var(--radius-card);
  background: var(--bg-elev);
  box-shadow: var(--shadow-sm);   /* profundidad por sombra, no por borde */
}
.card-kicker {
  font: 700 10px var(--mono); letter-spacing: .12em;
  text-transform: uppercase; color: var(--muted-2);
}
.kpi-value {
  font: 700 28px var(--display); letter-spacing: -.03em;
  color: var(--text); margin-top: 8px;
}
/* El DS no publica .kpi-delta-positive/-negative: el estado va como
   modificador sobre .kpi-delta (styles.css). 11/08/2026. */
.kpi-delta.is-positive { color: var(--green); background: var(--green-soft); }
.kpi-delta.is-negative { color: var(--red);   background: var(--red-soft); }
.kpi-delta.is-neutral  { color: var(--muted); background: var(--bg-soft); }
```

### Inputs — excepción borderless

```css
.input {
  width: 100%; padding: 9px 12px;
  border: 1px solid var(--line);  /* controles interactivos sí llevan borde */
  border-radius: var(--radius-item);
  background: var(--bg-elev-2); color: var(--text);
  font: 400 14px var(--sans);
  transition: border-color 160ms, box-shadow 160ms;
  outline: none;
}
.input:focus {
  border-color: var(--cyan);
  box-shadow: var(--glow);
}
```

### Módulos accordion — sin borde, profundidad por sombra

```css
/* El componente se llama .mod-card (styles.css §40), no .module-card.
   El nombre de esta copia no existia en ninguna hoja. 11/08/2026. */
.mod-card { border: none; border-radius: var(--radius-card); background: var(--bg-elev-2); overflow: hidden; }
.mod-card:hover { box-shadow: 0 0 0 1px rgba(0, 204, 255, .14) inset; }
.mod-card.open .mod-card-header-left { color: var(--text-cyan-muted); background: var(--cyan-soft); }
```

### Panel

```css
.panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr);  /* v1.2.8.70 */
  gap: 18px;
  padding: 20px;
  border-radius: var(--radius-panel);
}
```

**Una columna `minmax(0, 1fr)`, no el track implícito** *(v1.2.8.70)*. Sin columna
declarada, la grilla del panel arma un track `auto` cuyo mínimo es el ancho mínimo del
contenido: un hijo que no se achica (una fila de vistas, una tabla sin `.table-wrap`)
estira el panel más allá de la pantalla, y como `html`/`body` van en `overflow-x: clip`,
el borde derecho queda recortado en vez de dar scroll. Es la misma corrección que
`.content` (v1.2.8.37) y `.kpi-grid` (v1.2.8.13). El contenido ancho scrollea dentro de su
propio contenedor. (Hasta la .69 esta sección mostraba un `.panel` en flex que el CSS ya
no usaba.)

### Tablas

```css
.table-wrap { overflow-x: auto; }
.table { width: 100%; border-collapse: collapse; font-size: 13px; }
.table th {
  font: 600 11px var(--mono); letter-spacing: .06em;
  text-transform: uppercase; color: var(--muted-2);
  padding: 8px 12px; border-bottom: 1px solid var(--line); text-align: left;
}
.table td {
  padding: 11px 12px; color: var(--muted);
  border-bottom: 1px solid var(--line);
}
.table tr:last-child td { border-bottom: none; }
.table tr:hover td { background: var(--bg-soft); }
```

### Celda de dos niveles — `.product-title` / `.product-sku`

Identificador y descripción apilados dentro de **una sola celda**, no en dos columnas.

```css
.product-title { font-weight: 600; }
.product-sku   { display: block; margin-top: 2px; font-size: 11px;
                 color: var(--muted-2); font-family: var(--mono); }
```

```html
<td>
  <strong class="product-title">A-0004-00012847</strong>
  <span class="product-sku">Abono mensual julio</span>
</td>
```

El `display: block` de `.product-sku` **es parte del componente**. Sin él, el `<span>` renderiza inline, el `margin-top` no aplica y la descripción queda pegada al identificador en la misma línea. Fue un defecto real: la regla existía desde antes con el `margin-top` pero sin el `display`, y salió a la luz cuando Mi Cuenta se volvió el primer consumidor de estas dos clases (30/07/2026).

**Anti-patrón:** separar el código y la descripción en columnas distintas. Duplica el ancho de la tabla y rompe el apilado en mobile.

> Documentado en el catálogo: **16 · Tablas**, ancla `#product-meta`.

---

### Nav item

```css
.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 10px; border-radius: var(--radius-item);
  font: 500 13px var(--sans); color: var(--muted);
  transition: all var(--transition-base);
}
.nav-item:hover  { background: var(--bg-soft); color: var(--text); }
.nav-item.active {
  background: var(--cyan-soft);
  color: var(--text-cyan-muted);    /* nunca --cyan directo */
  border-left: 2px solid var(--nav-item-active-border);  /* transparent — borderless */
}
```

---


### Load progress

Barra de carga con porcentaje. Aparece mientras la app se conecta al backend o carga datos pesados.

```html
<div class="load-progress">
  <div class="load-progress-track">
    <div class="load-progress-fill" style="width: 65%"></div>
  </div>
  <div class="load-progress-meta">
    <span>Conectando con el servidor...</span>
    <strong>65%</strong>
  </div>
</div>
```

- Fill: degradado `var(--cyan)` → `var(--green)`, animado con `transition: width 0.35s ease`
- Estado completo: `width: 100%`

---

### Session warning

Aviso inline no crítico. Para alertas de sesión, límites de uso, o información de contexto que requiere atención sin interrumpir el flujo.

```html
<p class="session-warning">
  Tu sesión expira en 10 minutos. Guardá tu trabajo antes de continuar.
</p>
```

- Color ámbar (`var(--amber)`) con fondo y borde sutiles
- Max-width 52ch — nunca ocupa todo el ancho

---

### Runtime banner

Banner de estado que ocupa el ancho completo de un panel. Dos variantes según el estado de conexión.

```html
<!-- Datos de prueba (mock) -->
<div class="runtime-banner" data-state="mock">
  <div>
    <span>Modo demo</span>
    <strong>Datos de ejemplo activos</strong>
    <p>Conectá tu empresa para ver datos reales.</p>
  </div>
  <button class="btn btn-primary">Conectar</button>
</div>

<!-- Error de conexión -->
<div class="runtime-banner" data-state="error">
  <div>
    <span>Sin conexión</span>
    <strong>No se pudo alcanzar el servidor</strong>
    <p>Revisa tu conexión o intenta más tarde.</p>
  </div>
</div>
```

- `data-state="mock"` → borde cyan + glow (app corriendo con datos de prueba)
- `data-state="error"` → borde rojo (fallo de conexión)
- Sin `data-state` → neutro, solo fondo oscuro semitransparente

---

### Skeleton / Shimmer

Placeholders animados que reemplazan el contenido mientras carga. Evitan el efecto de "pantalla en blanco" y comunican que algo viene.

```html
<div class="card skeleton-card">
  <div class="skeleton-line skeleton-label" style="margin-bottom:10px"></div>
  <div class="skeleton-line skeleton-value" style="margin-bottom:14px"></div>
  <div class="skeleton-line skeleton-text"></div>
  <div class="skeleton-line skeleton-text" style="width:80%;margin-top:6px"></div>
</div>
```

Clases de tamaño disponibles:

| Clase | Ancho | Alto | Uso |
|---|---|---|---|
| `.skeleton-label` | 42% | 12px | Etiqueta / kicker |
| `.skeleton-value` | 70% | 28px | Valor numérico grande |
| `.skeleton-text` | 100% | 12px | Línea de texto |

- Animación: `yiqi-shimmer` — barrido horizontal de luz de 1.4s
- Se adapta al modo claro automáticamente

---

### Coherence badge

Badge de estado para tablas de coherencia contable — compara totales entre comprobantes (pedidos, remitos, facturas, cobranzas) y marca si están alineados.

```html
<!-- Datos coherentes -->
<span class="coherence-badge is-good">98,2%</span>

<!-- Diferencia detectada -->
<span class="coherence-badge is-alert">87,4%</span>
```

- `.is-good` → verde, diferencia < umbral aceptable
- `.is-alert` → ámbar, diferencia supera el umbral


### Toggle switch — borderless

```html
<label class="switch-label">
  <div class="switch-track on"><div class="switch-thumb"></div></div>
  <span class="switch-text">Notificaciones por email</span>
</label>
<label class="switch-label">
  <div class="switch-track"><div class="switch-thumb"></div></div>
  <span class="switch-text" style="color:var(--muted)">Modo mantenimiento</span>
</label>
```

```css
.switch-label { display:flex; align-items:center; gap:12px; cursor:pointer; user-select:none; }
.switch-track {
  position:relative; width:40px; height:22px; flex-shrink:0;
  background:var(--bg-soft);
  border-radius:var(--radius-control);
  box-shadow:var(--shadow-sm);   /* profundidad por sombra, no borde */
  transition:background 200ms ease;
}
.switch-track.on { background:var(--cyan); }
.switch-thumb {
  position:absolute; top:3px; left:3px;
  width:16px; height:16px;
  background:var(--text); border-radius:50%;
  box-shadow:0 1px 4px rgba(0,0,0,.28);
  transition:transform 200ms cubic-bezier(.4,0,.2,1), background 200ms ease;
}
.switch-track.on .switch-thumb { transform:translateX(18px); background:#fff; }
.switch-text { font:500 13px var(--sans); color:var(--text); }
```

- **Filosofía:** borderless — el track usa `box-shadow` en lugar de `border`
- Estado on: `var(--cyan)` como fondo, thumb blanco
- Estado off: `var(--bg-soft)`, thumb en `var(--text)`

### Checkbox — borderless

```html
<label class="checkbox-label">
  <div class="checkbox checked">
    <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
  </div>
  Importar datos al guardar
</label>
<label class="checkbox-label">
  <div class="checkbox"></div>
  <span style="color:var(--muted)">Enviar notificación al proveedor</span>
</label>
```

```css
.checkbox-label { display:flex; align-items:center; gap:10px; cursor:pointer; user-select:none; font:500 13px var(--sans); color:var(--text); }
.checkbox {
  width:18px; height:18px; flex-shrink:0;
  background:var(--bg-soft);
  border-radius:var(--radius-detail);
  box-shadow:var(--shadow-sm);   /* profundidad por sombra, no borde */
  display:grid; place-items:center;
  transition:background 180ms ease, box-shadow 180ms ease;
}
.checkbox.checked { background:var(--cyan); box-shadow:none; }
.checkbox svg {
  width:11px; height:11px; fill:none; stroke:#fff;
  stroke-width:2.5; stroke-linecap:round; stroke-linejoin:round;
  opacity:0; transition:opacity 150ms ease;
}
.checkbox.checked svg { opacity:1; }
```

- **Filosofía:** borderless — unchecked usa `box-shadow`, nunca `border`
- Checked: `var(--cyan)` + checkmark SVG blanco inline

### Search Input

Componente de búsqueda borderless. Implementado en `site.css`.

```html
<div class="search-wrap">
  <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
  <input class="search-input" type="text" placeholder="Buscar…">
  <button class="search-clear" aria-label="Limpiar">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
         stroke-linecap="round" width="14" height="14">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  </button>
  <kbd class="search-kbd">⌘K</kbd>  <!-- opcional -->
</div>
```

```css
.search-wrap  { position: relative; display: block; }
.search-icon  { position: absolute; left: 13px; top: 50%; transform: translateY(-50%);
                width: 15px; height: 15px; color: var(--muted-2); pointer-events: none; }
.search-input { width: 100%; height: 44px; padding: 0 40px;
                background: var(--bg-elev-2); border: 1px solid transparent;
                border-radius: var(--radius-field); color: var(--text);
                font: 400 13px var(--sans); outline: none; caret-color: var(--cyan); }
.search-input::placeholder { color: var(--muted-2); }
.search-input:focus { border-color: rgba(0,204,255,.3);
                      box-shadow: 0 0 0 3px var(--cyan-soft); }
.search-clear { position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
                background: none; border: none; cursor: pointer;
                color: var(--muted-2); display: none; }
.search-clear.visible { display: block; }
.search-kbd   { position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
                font: 500 10px var(--mono); color: var(--muted-2);
                background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.12);
                border-radius: var(--radius-detail); padding: 1px 5px; pointer-events: none; }
.search-kbd.hidden { opacity: 0; }
/* Sin ícono izquierdo */
.search-input--no-icon { padding-left: 14px; }
```

- `search-clear` se muestra/oculta con `.visible` según si hay texto
- `search-kbd` se oculta con `.hidden` cuando el input tiene foco
- Sin borde por defecto, focus ring cyan

### Selector de período / rango

Filtro de rango temporal del topbar (Analytics Pro y paneles). Input compuesto: un solo botón activo a la vez. Documentado en catálogo §27 (Panel Gerencial) y showcase (Primitivos).

```css
/* Borderless — cápsula sin borde ni divisores (filosofía §04) */
.range-filter {
  display: inline-flex; align-items: center; gap: 2px;
  padding: 2px;
  border-radius: var(--radius-control);
  background: var(--bg-elev-2);
}
.range-btn {
  padding: 6px 14px;
  font: 500 13px var(--sans); color: var(--muted);
  background: transparent; border: none;
  border-radius: var(--radius-control);     /* pill, sin divisores */
}
.range-btn:hover         { background: var(--bg-soft); color: var(--text); }
.range-btn.is-active     { background: var(--cyan-soft); color: var(--cyan); font-weight: 600; }
.range-btn:focus-visible { outline: 2px solid var(--cyan-a28); outline-offset: -2px; }
```

```html
<div class="range-filter" role="group" aria-label="Período de análisis">
  <button class="range-btn is-active" type="button" data-range="last_7_days">Ult. 7 días</button>
  <button class="range-btn" type="button" data-range="current_month">Mes en curso</button>
  <button class="range-btn" type="button" data-range="last_30_days">Ult. 30 días</button>
</div>
```

- Un solo `.is-active` a la vez; la app togglea según `data-range`
- `role="group"` + `aria-label` en el contenedor; cada botón es `type="button"`
- **Borderless**: sin borde ni divisores; activo como pill `--cyan-soft` (filosofía §04)
- En el topbar se aplica `flex-wrap:nowrap` para que no rompa en 2 filas

---

### Botón de ícono

Botón **borderless** de ícono solo (`.btn-icon`), para cualquier acción que se identifique por su ícono: cerrar un drawer, marcar favorito, bajar un Excel al lado del nombre de un reporte. Canónico en `styles.css`. `.close-btn` es **alias** del mismo objeto, conservado por compatibilidad; reemplaza las copias locales `.ds-nav-x`, `.sc-drawer-x`, `.mobile-nav-close`.

```css
.btn-icon, .close-btn {
  display: grid; place-items: center; width: 38px; height: 38px;
  border: none; border-radius: var(--radius-item);
  background: transparent; color: var(--muted); cursor: pointer;
}
.btn-icon:hover         { color: var(--text); background: var(--bg-soft); }
.btn-icon:focus-visible { outline: 2px solid var(--cyan-night); outline-offset: 2px; }

.btn-icon-sm     { width: 32px; height: 32px; }   /* filas de lista y de tabla */
.btn-icon-lg     { width: 44px; height: 44px; }   /* superficies táctiles */
.btn-icon-danger { color: var(--red); }
```

- **No hereda de `.btn`**: `.btn` es padding 10/16 y relleno `color-mix`; esto es una caja cuadrada sin relleno. El prefijo es de familia, no de herencia.
- Siempre con **nombre accesible**: `aria-label` que diga qué hace y sobre qué (`"Descargar Excel — Ventas por sucursal"`), no «Descargar» a secas.
- Dentro de una fila clickeable tiene que ser un `<button>` real con `stopPropagation`, nunca un `<a>` anidado en otro `<a>`.
- Solo apariencia; el **posicionamiento** es contextual (absoluto en el nav, flex-end en el drawer)
- Documentado en catálogo §10 (Botones) → ancla `#close-btn`

> **v1.2.8.34** — antes esta sección decía que `.close-btn` estaba «espejado en `site.css`» (no lo estaba: `site.css` nunca la declaró) y documentaba el foco viejo `box-shadow: 0 0 0 3px var(--cyan-soft)` (~1,2:1), reemplazado hace tiempo por el anillo del sistema. Dos afirmaciones falsas sobre el mismo componente.

---

### Alert badge

Badge rojo (`.alert-badge-dot`) sobre un ícono contenedor (`.alert-badge`) para notificaciones/alertas. Canónico en `styles.css`. Documentado en catálogo §10 → ancla `#alert-badge`.

```html
<button class="alert-badge" aria-label="Alertas (3)">
  <svg>…campana…</svg>
  <span class="alert-badge-dot">3</span>
</button>
```

---

### Favorito (star toggle)

Estrella de favorito **borderless** (`.fav-star`): outline en reposo, **ámbar relleno** al marcar (`.is-active`). No es una alerta — no lleva badge. Canónico en `styles.css`, catálogo §11 → ancla `#fav-star`.

```html
<button class="fav-star" type="button" aria-pressed="false" aria-label="Marcar como favorito">
  <svg>…estrella…</svg>
</button>
```

- Toggle por JS: alterna `.is-active` + `aria-pressed`
- Borderless, foco accesible (ring `--cyan-soft`)

---

### Avatar / Tag / Tooltip *(canónicos en styles.css)*

**Avatar** (`.avatar`): círculo con **iniciales multicolor** (`.avatar--cyan|green|amber|red|blue`) y soporte de **imagen** (SVG) que cae a iniciales si falla:

```html
<span class="avatar avatar--green">
  <img src="…avatar.svg" alt="" onerror="this.remove()"> LR
</span>
```

- Imagen: **DiceBear `notionists`** — SVG vectorial por seed-URL (`api.dicebear.com/9.x/notionists/svg?seed=`). Para self-host real: guardar el `.svg` en `assets/` o inline-arlo en el markup (cero dependencia de CDN).
- Tamaños: `.avatar--sm` (30px) / base 36px / `.avatar--lg` (44px). Borderless.

**Tag** (`.tag`): pill borderless mono, `--cyan-soft`. **Tooltip** (`.tooltip-box` / `--elev`): caja borderless. Documentados en catálogo §22 → ancla `#avatar`.

**Sin `title` en un control que ya muestra su texto** *(v1.2.8.99)*. La etiqueta nativa del navegador repite lo que se ve, sale con la letra y el fondo del sistema operativo (fuera del DS) y tapa lo que está debajo. Pasó con el selector de empresa de Contable y Analytics Pro: «Empresa» encima de «ERP Demo». El nombre accesible es el texto visible; si hace falta otro, va en `aria-label`. `title` queda solo para un botón de solo ícono (su nombre no se ve) y para un texto cortado con elipsis (el `title` muestra el completo). El ERP nuevo ya lo aplica (`doc-tabs-add`: «el tooltip nativo repetía lo que ya se ve»). Catálogo §22 → ancla `#tooltip-nativo`.

---

### Inputs — canónico `.ds-input`

Familia canónica en `styles.css`: `.ds-input`, `.ds-select`, `.ds-textarea`, con `.ds-input-wrap` + `.ds-input-icon` + `.ds-input-shortcut` (⌘K) y estado `.err` (fondo `--red-soft`). Borderless. El chip del atajo va **sin fondo** (texto `--muted-2` mono) y **se oculta cuando el campo tiene texto** (`input:not(:placeholder-shown) ~ .ds-input-shortcut`): es una pista para el campo vacío. Desde v1.2.8.64; antes llevaba `--bg-elev-2`, un rectángulo blanco sobre el campo en claro (1.33). Requiere `placeholder` en el input y el chip después del campo. **Botón para vaciar** *(v1.2.8.80)*: `.ds-input-clear`, una ✕ que aparece solo cuando hay texto, en el lugar del atajo. En el celular no hay Esc y había que borrar letra por letra. Al tocarla, la app vacía el campo y le devuelve el foco. Va en todo buscador: el del menú, el de las listas y los de los desplegables.

**Reposo: velo del 6 % sobre `--text`, no un color fijo** *(v1.2.8.48)*. Hasta la .47 el reposo era `var(--bg)`, el fondo de la página. Apoyado sobre el lienzo —que también es `--bg`— el contraste medido en render era **1.00 en claro y en oscuro**: mismo color, borde transparente, el campo no se veía y quedaba flotando el placeholder. La nota vieja decía que «contrasta dentro de cards `bg-elev-2`», y eso era cierto solo ahí: 1.10. Un color fijo no resuelve el caso general —`--bg-elev-2` se ve sobre el lienzo pero da 1.00 dentro de un panel en oscuro—; el velo no depende de sobre qué esté apoyado y no baja de **1.12** en ninguna superficie ni tema. Es el mismo mecanismo que `.ds-picker-toggle` usa desde la v1.2.8.34 por este mismo síntoma.

**Foco:** anillo `outline` separado; el fondo **no** cambia (ver la tabla de foco más abajo). **Error:** fondo `--red-soft`. Se usa `background-color` (no shorthand) para no pisar el chevron del `.ds-select`.

```html
<div class="ds-input-wrap">
  <svg class="ds-input-icon">…</svg>
  <input class="ds-input" placeholder="Buscar…">
  <kbd class="ds-input-shortcut">⌘K</kbd>
</div>
<!-- v1.2.8.80: con botón para vaciar -->
<div class="ds-input-wrap">
  <svg class="ds-input-icon">…</svg>
  <input class="ds-input" type="search" placeholder="Buscar…">
  <kbd class="ds-input-shortcut">⌘K</kbd>
  <button class="ds-input-clear" type="button" aria-label="Borrar búsqueda"><i class="ph ph-x"></i></button>
</div>
<input class="ds-input err">
```

- Deprecadas: `.input` (estaba en `ds-doc.css`) y `.sc-input` (showcase) — son la misma cosa con otro nombre.
- El buscador de tablas (`.table-toolbar-search`) usa este primitivo: `.ds-input-wrap` + `.ds-input-icon` + `.ds-input` (solo aporta `min-width`).

---

---

### Banner de apps (Marketplace) *(nuevo en v1.2.7)*

Banner promocional por app del Marketplace. Web component `<app-banner app="…">` (`ana | prov | inv | pos | pick | cons`), con variante `variant="vertical"`. Paleta invertida (tarjeta clara) como el banner de Analytics Pro; gradiente sutil con el acento. **El acento es 100% por token, uno por app, NUNCA cyan** (el cyan es la marca madre YiQi, presente solo en el logo del lockup). **El botón «Conocer la app» lleva a `https://www.yiqi.com.ar/app.html?id=<app>`, absoluto** *(v1.2.8.94)*: con el link relativo daba 404 en cualquier sitio que no fuera `www.yiqi` (el showcase y las previews), igual que el link a iAready, que ya era absoluto. El SVG del lockup ya no lleva `id="Layer_1"`: con un banner por app la página repetía el id.

| App | Acento (token) | Estado |
|---|---|---|
| Analytics Pro | `--violet` | Disponible |
| Front de Proveedores OCR | `--orange` | En desarrollo |
| Inventariado Mobile | `--green` | En desarrollo |
| YiQi POS | `--amber` | Disponible |
| Picking List | `--magenta` | En desarrollo |
| Consulta de pedidos | `--blue` | En desarrollo |

```html
<script src="components/app-banner.js" defer></script>
<app-banner app="inv"></app-banner>
<app-banner app="ana" variant="vertical"></app-banner>
```

Reglas:
- Acento vía `var(--<token>)`; el logo YiQi usa `var(--cyan)`/`var(--text)` (paleta invertida del banner). Cero color suelto en el componente.
- **CTA de color de app** (`.mb-cta` / `--accent`): fondo = color de la app; **tinta legible** `--accent-ink` (clara sobre acentos oscuros como violeta, oscura sobre los claros). Aplica a todas las apps (ficha, banner y bundles).
- Lleva ícono de la app + lockup "Homologado por YiQi" + slot de ilustración (imagen Gemini), a altura completa.
- Analytics Pro tiene **dos versiones**: el banner premium (`<analytics-pro-banner>`) y esta variante unificada.
- Catálogo: §30 · Web → "Banners de apps" (`#app-banners`).

## 9. Iconografía

**HTML standalone:** usar **SVG stroke inline**. El CDN de Phosphor puede fallar offline.

```html
<!-- Ejemplo SVG inline (recomendado para standalone) -->
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
     stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
     width="16" height="16">
  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
  <polyline points="9 22 9 12 15 12 15 22"/>
</svg>
```

**Next.js:** Phosphor Icons sigue siendo válido.

```html
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css">
```

**Mapa módulo → ícono** *(canónico desde v1.2.8.56, ver §45)*. Un ícono por módulo del ERP, el mismo en el riel, en el menú expandido, en la navegación móvil y en cualquier lista de módulos. Un módulo que no esté en la tabla usa la reserva y muestra su nombre completo en el tooltip.

| Ícono Phosphor | Módulo del ERP |
|---|---|
| `ph-users-three` | Clientes y proveedores |
| `ph-shopping-cart` | Ventas |
| `ph-bag` | Compras |
| `ph-package` | Stock |
| `ph-bank` | Finanzas |
| `ph-calculator` | Contabilidad |
| `ph-handshake` | Comercial / CRM |
| `ph-kanban` | Gestión |
| `ph-identification-badge` | RRHH |
| `ph-hand-coins` | Sueldos *(nuevo en v1.2.8.127)* |
| `ph-factory` | Producción |
| `ph-seal-check` | Calidad |
| `ph-cash-register` | POS |
| `ph-book-open` | Editorial |
| `ph-sliders-horizontal` | Parámetros |
| `ph-shield-check` | Seguridad |
| `ph-wrench` | YiQi Services |
| `ph-squares-four` | Reserva (módulo sin ícono) |

---

## 10. Principios UX

YiQi Design no es estética. Es diseño de **superficies de decisión sobre datos de negocio**.

**Pregunta central:** ¿Qué tiene que decidir el usuario ahora?

**Arquitectura de pantalla (orden obligatorio):**
1. Contexto — Hero card
2. Estado — KPIs
3. Dirección — Tendencias / gráficos
4. Diagnóstico — Tabla de detalle
5. Acción — CTA / decisión

**Regla:** arriba → decisión / abajo → explicación.

**Touch behavior:** envolver `:hover` en `@media (hover: hover)` para evitar el "doble tap" en móvil. Agregar `touch-action: manipulation` en elementos clickeables (divs con onclick, cards accordion, etc.).

```css
@media (hover: hover) {
  .card:hover { background: var(--cyan-soft-2); }
}
.card { touch-action: manipulation; cursor: pointer; }
```

**Anti-patrón:** títulos bicolor (texto + `em` en cyan) — recurso genérico sobreusado. Usar siempre `var(--text)` en títulos.

**Color semántico:** cyan = foco/acción · green = positivo · amber = alerta · red = crítico · muted = secundario.

---

## 11. Toggle de tema — 3 pasos *(actualizado en v1.2.7.3)*

El toggle tiene tres estados: **Oscuro / Sistema / Claro**. `Sistema` es el default — respeta la preferencia del sistema operativo del usuario.

**v1.2.7.3 — borderless.** El contenedor `.theme-toggle` va sin fondo ni sombra: los tres íconos quedan sueltos sobre la barra. El estado activo se marca con `--cyan-soft` y texto `--cyan`, no con un fondo gris. Unifica el toggle de topbar con el del sidebar (`.sb-theme-switch`), que ya usaba cyan.

```html
<html data-theme="system" lang="es">

<!-- Segmented control en topbar -->
<div class="theme-toggle" role="group" aria-label="Tema">
  <button class="theme-opt" onclick="setTheme('dark')">Oscuro</button>
  <button class="theme-opt" onclick="setTheme('system')">Sistema</button>
  <button class="theme-opt" onclick="setTheme('light')">Claro</button>
</div>
```

```js
function resolveTheme() {
  const s = localStorage.getItem('yiqi-theme') || 'system';
  return s === 'system'
    ? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
    : s;
}
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  const s = localStorage.getItem('yiqi-theme') || 'system';
  document.querySelectorAll('.theme-opt').forEach((b, i) =>
    b.classList.toggle('active', ['dark','system','light'][i] === s));
}
function setTheme(v) {
  localStorage.setItem('yiqi-theme', v);
  applyTheme(v === 'system' ? resolveTheme() : v);
  document.querySelectorAll('.theme-opt').forEach((b, i) =>
    b.classList.toggle('active', ['dark','system','light'][i] === v));
}
window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => {
  if ((localStorage.getItem('yiqi-theme') || 'system') === 'system') applyTheme(resolveTheme());
});
applyTheme(resolveTheme());
```

> ⚠️ `toggleTheme()` binario está **deprecated** desde v1.2.5. Usar `setTheme(v)`.

---

## 12. Uso semántico del color

| Color | Token | Uso |
|---|---|---|
| Cyan | `--cyan` | CTA, links, foco, acción principal |
| Cyan muted | `--text-cyan-muted` | Subtítulos activos, kickers, labels acento |
| Green | `--green` | Éxito, positivo, incremento |
| Amber | `--amber` | Advertencia, instalación, acción secundaria |
| Red | `--red` | Error, peligro, decremento, eliminación |
| Indigo | `--indigo` | Acento — `created` en barra de coherencia + categorías decorativas (reemplaza al viejo `--purple`) |
| Muted | `--muted` | Texto secundario, estados neutrales |

**Regla:** el color es semántico, nunca decorativo. No hardcodear hex — siempre tokens.

> **Excepción documentada — `--text-white`:** el contador de `.alert-badge-dot` (campanita) usa `color: var(--text-white)` (#ffffff fijo) porque va sobre el rojo sólido y no debe adaptarse al tema. Es la única utilidad de blanco constante; no se usa para texto general.

> **Excepción documentada — `--text-on-amber`:** texto oscuro fijo (`#1a0d00`) para chips/badges ámbar (mejor contraste que blanco sobre ámbar). Constante en ambos temas, igual que `--text-white`.

---

## 13. Reglas críticas de implementación

1. **Tokens siempre** — nunca hardcodear colores (`background: #000`, `fill="#17191c"`, etc.)
2. **Logo SVG inline** — nunca `<img>`. Símbolo Q adaptado por tema vía `var(--cyan)`.
3. **Borderless philosophy** — elementos de display sin borde; profundidad con `box-shadow: var(--shadow-sm)`. Excepción: inputs, selects, textareas, switches, checkboxes.
4. **Fondo plano en apps** — `var(--bg)` de `styles.css`; sin radiales ni grilla. Radiales y grilla solo en la website (§5).
5. **`data-theme="system"` como default** — nunca `"dark"` ni `"light"` hardcodeado.
6. **Toggle 3 pasos** — `setTheme(v)` con `"dark" | "system" | "light"`. No `toggleTheme()`.
7. **`--text-cyan-muted`** — para estados activos y labels con acento. Nunca `var(--cyan)` directo en texto de estado.
8. **Plus Jakarta Sans** (`var(--display)`) en títulos y heroes; cifras KPI en `--kpi-num`, que es la misma display. Datos técnicos e IDs en `--mono` (IBM Plex Mono).
9. **SVG inline para íconos** en HTML standalone — no Phosphor CDN sin fallback.
10. **Spacing múltiplos de 4** — sin valores arbitrarios.
11. **Archivos self-contained** — fuentes y scripts embebidos o desde CDN confiable.
12. **Convención de nombres** — `[proyecto]-v1_0_0.html` (puntos → guiones bajos).
13. **Trazabilidad obligatoria de KPIs** — cada indicador visible debe incluir origen validable: módulo + campo(s) + agregado/fórmula + periodo.
14. **Composición de cuentas visible** — cuando un indicador represente una cuenta o total compuesto, debe aclarar qué incluye, qué excluye y con qué criterio.
15. **No inventar datos faltantes** — si la fuente no está disponible, mostrar estado "No disponible" o "Dato de ejemplo" explícitamente.

---

## 14. Checklist antes de deploy

- [ ] `data-theme="system"` en `<html>` como estado inicial
- [ ] Variables CSS completas en `:root` y `html[data-theme="light"]`
- [ ] Token `--text-cyan-muted` declarado en ambos modos
- [ ] Logo YiQi en SVG inline (nunca `<img>`)
- [ ] Fuentes Plus Jakarta Sans + Inter + IBM Plex Mono cargadas
- [ ] `overflow-x: clip` en `html, body` — no `hidden` (rompe `position: sticky`)
- [ ] `min-width: 0` en todos los containers del grid
- [ ] Toggle 3 pasos: `setTheme()` + `resolveTheme()` + listener `prefers-color-scheme`
- [ ] Cards, panels, badges sin `border` — profundidad por `box-shadow`
- [ ] Fondo con solo 2 radiales cyan (sin grilla `background-size`)
- [ ] Colores hardcodeados reemplazados por custom properties
- [ ] CTA canónica: **"Reserva tu demo"** (sin voseo)
- [ ] Nombre de marca: **YiQi**
- [ ] Footer con versión DS: `· DS v1.2.7`
- [ ] Todo KPI visible muestra fuente validable (módulo + campo(s) + agregado/fórmula + periodo)
- [ ] KPIs derivados o cuentas compuestas incluyen fórmula/composición en ayuda contextual
- [ ] KPIs sin fuente disponible se muestran como no disponibles o demo, nunca como reales

---

## 15. Dependencias estándar

```html
<!-- Fuentes -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">

<!-- Iconos (solo Next.js — en standalone usar SVG inline) -->
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css">

<!-- Charts (cuando aplique) -->
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
```

---

---

## 16. Patrón — Tabla de implementación

Combina un **timeline de 4 pasos numerados** con una **infografía de plazos por fases**. Se usa en propuestas e informes para comunicar el proceso de puesta en marcha.

### Clases

Prefijo `impl-` en todas las clases para evitar colisiones.

| Clase | Elemento |
|---|---|
| `.impl-timeline` | Grid de 4 columnas para los pasos |
| `.impl-tl-step` | Contenedor de cada paso (nodo + contenido) |
| `.impl-tl-node` | Círculo numerado en `var(--cyan)` |
| `.impl-tl-content` | Título + descripción centrados bajo el nodo |
| `.impl-plazos-card` | Card de plazos con barra + detalle |
| `.impl-plazos-bar` | Barra de 3 fases: cyan · green · amber |
| `.impl-plazos-phases` | Grid de 3 columnas con descripción por fase |
| `.impl-plazos-note` | Nota al pie con íconos y lista de aclaraciones |

### Tokens usados

`--bg-elev-2` · `--radius-lg` · `--shadow-sm` · `--cyan` · `--green` · `--amber` · `--mono` · `--display` · `--line`

### Fases de la barra (colores)

| Fase | Color | Semanas orientativas |
|---|---|---|
| Configuración | `--cyan` (25%) | Sem 1–3 |
| Módulos e integraciones | `--green` (42%) | Sem 4–8 |
| Ajuste · Go live | `--amber` (33%) | Sem 9–12 |

### Reglas

- El total de semanas se destaca con `font-size: 18px` en `var(--text)`, antecedido por el número en negrita.
- La nota al pie usa flex con ícono SVG inline alineado al tope + lista con `›` en `var(--cyan)`.
- Responsive: en `≤ 760px` el timeline pasa a 2 columnas; en `≤ 480px` a 1 columna y la línea conectora desaparece.

---

## 17. Patrón — Contador animado

Función `runCounters()` que anima cifras de `0` al valor destino con easing cúbico en 900 ms. Sin dependencias. Activación por `IntersectionObserver`.

### Atributos HTML

| Atributo | Tipo | Descripción |
|---|---|---|
| `data-count` | number | Valor destino. Requerido. |
| `data-prefix` | string | Texto antes de la cifra. Ej: `$` |
| `data-suffix` | string | Texto después de la cifra. Ej: `%`, ` ped.` |

### Función canónica

```js
function runCounters(root = document) {
  root.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const isInt  = Number.isInteger(target);
    const dur    = 900;
    let start = null;
    function fmt(v) {
      return isInt
        ? prefix + Math.round(v) + suffix
        : prefix + v.toFixed(1).replace('.', ',') + suffix;
    }
    el.textContent = fmt(0);
    function step(ts) {
      if (!start) start = ts;
      const p    = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3); // ease-out-cubic
      el.textContent = fmt(ease * target);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// Activación por IntersectionObserver
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { runCounters(e.target); io.unobserve(e.target); } });
}, { threshold: 0.3 });
document.querySelectorAll('.kpi-block').forEach(b => io.observe(b));
```

### Reglas

- Siempre inicializar los elementos en `0` antes de que el usuario los vea (evitar flash del valor final).
- Decimales: usar coma como separador decimal (`toFixed(1).replace('.', ',')`).
- Activar por `IntersectionObserver` cuando la cifra está fuera del viewport inicial.
- Tipografía canónica para cifras: `IBM Plex Mono`, `font-variant-numeric: tabular-nums`.

---

## 18. Patrón — Pantalla de acceso (Login) *(nuevo en v1.2.7)*

Login centrado para apps YiQi (ERP, Analytics Pro). Card única, sin recuadros superfluos.

### Estructura
- **Logo animado** (≤260px) en loop (ver "Logo animado en loop" abajo).
- Línea de marca en una sola línea, muted: `Analytics Pro. Tu negocio en 5 segundos.`
- **Slot de estado** (`.auth-status`) con altura reservada (no desplaza la card al aparecer).
- **Card** (`background: var(--bg-elev-2)`, `border: 1px solid var(--line)`, `radius-xl`) con el formulario.
- **Footer**: `www.yiqi.com.ar` (link centrado).

### Terminología canónica
`Usuario o correo electrónico` · `Contraseña` · `Mantener sesión iniciada` · `Iniciar sesión` · `¿Olvidaste tu contraseña?`

### Formulario
- Campo contraseña con botón **ojo** (`#i-eye` / `#i-eye-slash`) para mostrar/ocultar.
- **Mantener sesión iniciada**: checkbox `accent-color: var(--cyan)` (persiste el usuario).
- **¿Olvidaste tu contraseña?**: link muted, **dentro de la card, debajo del botón, alineado a la izquierda** (`justify-self: start`).

### Estado de acceso sin reflow
El mensaje (validando / error / éxito) aparece **sin mover la card**: reservar espacio con `min-height` y alternar `visibility`, nunca `display`.

```css
.auth-status { min-height: 18px; text-align: center; border: none; background: none; }
.auth-status[data-state="idle"]    { visibility: hidden; }
.auth-status[data-state="loading"] { color: var(--cyan); }
.auth-status[data-state="success"] { color: var(--green); }
.auth-status[data-state="error"]   { color: var(--red); }
```

### Override de autofill
El navegador pinta los campos autocompletados de celeste; forzar tokens DS:

```css
input:-webkit-autofill, input:-webkit-autofill:hover, input:-webkit-autofill:focus {
  -webkit-text-fill-color: var(--text);
  -webkit-box-shadow: 0 0 0 1000px var(--bg-elev) inset;
  caret-color: var(--text);
  transition: background-color 9999s ease-in-out 0s;
}
```

### Logo animado: repetición *(v1.2.7; inactividad nueva en v1.2.8.92)*
Al cargar, el motor `YiQiLogo` (§0) corre la animación completa: suben las letras, gira la Q y caen los puntos (1,25 s). Las repeticiones animan **solo la Q y los dos puntos**, sin la subida (0,99 s), con los mismos fotogramas y curvas.

| Modo | Atributo | Cuándo repite |
|---|---|---|
| Inactividad | `data-idle="<ms>"` | Tras `<ms>` sin teclas, mouse, toques ni scroll, y cada `<ms>` mientras siga quieto. Cualquier actividad reinicia la cuenta. |
| Intervalo fijo | `data-loop="<gap>"` | Cada `1450 + gap` ms, haya o no actividad. No corre si el logo tiene inactividad activa: en un login, poner además `data-idle="off"`. |

```html
<!-- El logo del login la trae por defecto: 8000 ms -->
<svg class="yiqi-login-logo" data-yiqi-logo ...> … </svg>
<!-- Apagarla en un login -->
<svg class="yiqi-login-logo" data-yiqi-logo data-idle="off" ...> … </svg>
<!-- Activarla en otro logo -->
<svg data-yiqi-logo data-idle="8000" ...> … </svg>
```

- **El login la trae por defecto** (`.yiqi-login-logo` → 8000 ms): si la pantalla queda quieta, hay movimiento. Decidido por Seba el 05/11/2026. Lo mismo en React: `<YiQiLogoAnimated idle={8000} />` (template/login), que antes repetía cada 4 s sin mirar la actividad.
- No corre con la pestaña oculta ni con `prefers-reduced-motion`.
- Costo: un `setTimeout` y listeners pasivos compartidos por todos los logos de la página.
- `data-loop` estaba documentado desde v1.2.7 pero el motor del runtime (v1.2.7.9) no lo implementaba: se repuso en v1.2.8.92.
- Para repetir a mano: `YiQi.logo.play(svg, { only: 'q' })`.
- **Cómo saber si una app usa la animación canónica:** carga `yiqi-runtime.js` del CDN y el SVG lleva `data-yiqi-logo`. Que repita o no ya no sirve como prueba.

### Tamaño del logo — token `--login-logo-w` *(nuevo en v1.2.7)*

El ancho del logo en la pantalla de acceso es **260px**, tokenizado (no hardcodear el valor):

```css
.yiqi-login-logo { width: var(--login-logo-w); }   /* --login-logo-w: 260px */
```

Definido en `styles.css` junto al resto de tokens `--login-*`.

## 19. Patrón — Aplicaciones (App shell) *(nuevo en v1.2.7)*

Marco común para todas las apps YiQi del marketplace: **topbar + sidebar + área de contenido**. Se toma del DS; cada app solo construye lo de adentro. Las apps comparten tokens, paleta, radios y sombras con la web; lo que cambia es intencional, no deriva.

### Anatomía del shell

| Parte | Clase | Notas |
|-------|-------|-------|
| Barra superior | `.topbar` | Sticky, alto 56px, fondo translúcido + `backdrop-filter: blur(16px)`, borde inferior `--line`. |
| Pill de producto | `.t-pill` | Mono 10px mayúsculas, borde `--line`, fondo `--bg-elev-2`, color `--muted`. |
| Bloque de cuenta *(v1.2.8.96)* | `.account-block` | Empresa y usuario juntos, al final de la barra: `.schema-toggle` (con `.topbar-schema-logo` si hay logo) + `.account-menu`. Igual en el ERP y en todas las apps. |
| Menú de la cuenta *(v1.2.8.96)* | `.account-menu` + `.account-menu-trigger` + `.account-menu-panel` | El avatar (`.avatar`, 32 px) abre un `.pr-menu.pr-menu--end` con nombre, dato secundario, opciones y «Cerrar sesión». |
| Chip de cuenta *(obsoleto desde v1.2.8.96)* | `.account-chip` | Usar `.account-block`. Se conserva hasta que migren las apps. |
| Selector de esquema | `.schema-toggle` | Botón `aria-haspopup` con menú de esquemas borderless (apps multi-esquema). |
| Actualizar | `.btn-refresh` | Botón **solo ícono** (`ph-arrows-clockwise`), pill `--cyan-soft-2`/`--cyan`; re-renderiza la vista. |
| Cerrar sesión | `.btn-exit` | Pill `--bg-elev-2`/`--muted`; hover `--red`. |
| Contenedor lateral | `.sidebar` | Sticky, altura `100vh − topbar`, scroll propio, flex column. |
| Item de navegación | `.nav-item` | Alto 40px, sans 13px. Activo: fondo `--cyan-soft`, texto `--cyan`. |

El área de contenido es lo único propio de cada app. El footer del shell muestra `© <año> YiQi S.A.` y la versión del DS.

## 20. Patrón — Animación de gráficos *(nuevo en v1.2.7)*

Animaciones de entrada consistentes para todos los charts (Chart.js 4.4.0). Los gráficos leen `--cyan` vía `getComputedStyle` y se adaptan al tema.

```js
// Patrón canónico — pegar en options{} de cualquier chart
const chartAnim = {
  duration: 900,               // 900 barras · 1000 línea · 1000 donut
  easing:   'easeOutQuart'
};

// Respetar prefers-reduced-motion
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) chartAnim.duration = 0;

// Uso en new Chart()
options: {
  animation: chartAnim,
  // ...
}
```

Regla: toda animación debe anularse (`duration: 0`) cuando el usuario pidió `prefers-reduced-motion: reduce`.

## 21. Componente — Banner Analytics Pro *(nuevo en v1.2.7)*

Componente promocional **para la web** (no es una app): banner de difusión de Analytics Pro con mock de dashboard (4 KPIs, chart con ejes, top categorías) y una sola CTA. Implementado como web component self-contained.

```html
<!-- Cargar el componente una vez -->
<script src="components/analytics-pro-banner.js" defer></script>

<!-- Usar -->
<analytics-pro-banner base="./"></analytics-pro-banner>
```

- `base`: prefijo de rutas (por defecto `./`).
- `preview` (opcional): ruta a un preview; si falta, el banner igual renderiza su mock inline.
- Centrado, `max-width` ~1240px; el mock no se estira en pantallas anchas.
- Requiere Chart.js disponible en la página.


## 22. Patrón — Enlace cruzado (`ds-xref`) *(nuevo)*

Afordance **meta** para navegar entre el catálogo y el showcase ("Ver fuente" / "Ver en vivo"). Es metalenguaje de documentación, **no** un componente de producto: por eso es deliberadamente distinto del `.btn`.

### Anatomía

- Sin caja: `inline-flex`, `border:none`, `background:transparent`.
- `font:600 12.5px var(--sans)`, color `var(--muted-2)`, ícono `ph-arrow-square-out` (14px).
- Hover/focus: color `var(--cyan)` + `background:var(--cyan-soft)`; focus-visible con ring `0 0 0 3px var(--cyan-soft)`.

### Reglas

- Usar **solo** para saltar entre superficies de documentación (catálogo ↔ showcase). Nunca como CTA de producto.
- Viaja pegado al título del componente; no compite con el contenido.
- 100% tokens existentes; definido una sola vez en `styles.css` (fuente única).
- Catálogo: §34. Deep-link al showcase con `?tab=<vista>&card=<id>`.


## 22b. `ds-doc.css` = solo chrome del catálogo *(limpieza)*

`ds-doc.css` ya **no re-declara** componentes canónicos. Se eliminaron las copias de `.btn`, `.badge`, `.switch-track/thumb/label/text`, `.checkbox*`, `.card-accent` y la familia `.input` (todos viven en `styles.css`). Esto evita *drift* y override accidental — p. ej. el toggle del catálogo recupera su versión borderless.

`ds-doc.css` conserva únicamente lo propio del catálogo: navegación, helpers de demo (`.ph-tag`, `.card-kicker/value/delta`) y posicionamiento de chrome. Regla: si un componente se usa fuera del catálogo, su fuente es `styles.css`; `ds-doc.css` no lo redefine.

## 23. Primitivos interactivos en el catálogo (§33–§18) *(nuevo)*

Los primitivos que vivían solo en el showcase ahora tienen **fuente canónica** en el catálogo, con demo en vivo y CSS en `styles.css` (fuente única de componentes):

| Primitivo | Sección catálogo | Clases | JS (data-attr) |
|---|---|---|---|
| Slider | §33 `#prim-slider` | `.pr-slider`, `.pr-slider-val` | readout por id |
| Tabs | §36 `#prim-tabs` | `.pr-tabbar`, `.pr-tabbtn`, `.pr-tabpanel`; variante `.pr-tabbar--flat` (estilo Nav item: sin track, `radius-sm`) | `[data-pr-tabs]` |
| Dialog | §37 `#prim-dialog` | `.sc-modal*` | `[data-pr-dialog]` / `[data-pr-dialog-close]` |
| Dropdown | §38 `#prim-dropdown` | `.pr-pop-wrap`, `.pr-menu*` | `[data-pr-menu]` |
| Popover | §39 `#prim-popover` | `.pr-menu.pr-pop` | `[data-pr-menu]` |
| Toast | §18 `#prim-toast` | `.pr-toasts`, `.pr-toast` | `[data-pr-toast]` + host `#prToasts` |

Tres primitivos más se documentan en secciones existentes: **Switch/Check → §12 Inputs**, **Tooltip → §22 Varios**, **Accordion → §15 Navegación**.

### Enlace cruzado

Cada primitivo está unido a su demo con el afordance `.ds-xref` (§26) en los dos sentidos: "Ver fuente" (showcase → catálogo) y "Ver en vivo" (catálogo → showcase, con deep-link `?tab=primitivos&card=<id>` que abre la vista y centra la card).


## 24. Aplicaciones — Picking (propuesta) *(nuevo)*

Vocabulario de primitivos para la app de picking (lector de códigos + flujo de depósito). Catálogo **§29 · Aplicaciones** (`#apps-picking`); demo en el showcase (tab Mockups, `#card-picking`); enlazados en ambos sentidos con `.ds-xref`. **Datos simulados**, no toca producción — banner `DATOS SIMULADOS · PROPUESTA · NO MODIFICA YIQI`. 100% tokenizado (`var()` + `color-mix`).

### Primitivos propuestos

- **Flujo**: progress card (barra + % + ítems), status chips (pendiente / en proceso / completado), result state (éxito / error / not-found), key-value list, callout de ubicación.
- **Escaneo**: scanner viewport (marco `var(--cyan)`) con **barra de scan fija** en `var(--red)` y brillo claro que recorre en horizontal (`.pk-scanline` + `@keyframes pk-sheen`); al confirmar un scan pasa a estado `.is-added` → barra y contorno en `var(--green)` y aparece el pill **“Agregado”** (`.pk-added-pill`). Además: stepper de zoom, input group.
- **Estructura**: icon buttons, avatar chip, section header + contador, truncate "Leer más", list item card, banner / notice persistente.
- **Estados**: skeleton, empty state, error de cámara.
- **Finalización**: pantalla de cierre del flujo (`.pk-done`) cuando todos los scans están completos.

Es una **propuesta visual**: nombres de clase, props y JS se formalizan cuando llegue el funcional de la app.

### Pantalla de finalización (`.pk-done`)

Hero de cierre del flujo de picking: se muestra cuando todos los artículos pendientes fueron procesados. **Borderless** — separa por fondo (`--bg-elev`) y sombra (`--shadow-lg`), nunca por borde de acento. El ícono reusa el idioma de éxito del DS (`--green-soft` / `--green`); el aviso superior es el primitivo `.pr-toast` (no se redefine). El título usa `--display` por ser un hero de cierre. CTA = botón primario del DS. Catálogo: **§38 · Picking → Finalización** (`#pk-done`); demo en el showcase (`#card-picking`).

```css
.pk-done{
  display:flex; flex-direction:column; align-items:center; text-align:center;
  gap:14px; max-width:380px; margin:0 auto; padding:36px 28px;
  background:var(--bg-elev); border-radius:var(--radius-block); box-shadow:var(--shadow-lg);
  animation:hfIn .3s ease;
}
.pk-done-icon{
  width:72px; height:72px; border-radius:50%;
  background:var(--green-soft); color:var(--green);
  display:grid; place-items:center; margin-bottom:2px;
}
.pk-done-kicker{ font:700 10px var(--mono); letter-spacing:.14em; text-transform:uppercase; color:var(--green); margin:0; }
.pk-done-title{ font:600 26px/1.2 var(--display); letter-spacing:-.02em; color:var(--text); margin:0; }
.pk-done-sub{ font:400 13px/1.4 var(--sans); color:var(--muted); max-width:300px; margin:0; }
.pk-done .btn{ width:100%; justify-content:center; margin-top:8px; }
```

```html
<div class="pk-done">
  <div class="pk-done-icon"><i class="ph ph-check"></i></div>
  <p class="pk-done-kicker">Scans completos</p>
  <h3 class="pk-done-title">Picking List terminada</h3>
  <p class="pk-done-sub">Todos los artículos pendientes fueron procesados.</p>
  <button class="btn btn-primary" type="button">Volver a Picking Lists</button>
</div>
```

**Reglas**: solo tokens (cero hex); sin borde de acento ni franja lateral; `--display` solo en el título (hero); dark/light vía tokens; el toast de confirmación es la variante `.pr-toast.is-success` (ver abajo), no un componente nuevo.

### Toast · variante success (`.pr-toast.is-success`)

Variante tonal del primitivo de toast (§26) para confirmaciones de peso, como el cierre del flujo de picking. Fondo `--green-soft`, texto e ícono `--green`, **sin ring** (borderless, separa por fondo). Botón de cierre opcional `.pr-toast-close`. No altera el toast neutro ni el comportamiento de stack del primitivo; la posición la define la app. Pantalla compuesta (toast + `.pk-done`) en el showcase: `#card-picking-done`.

```css
.pr-toast.is-success{ align-items:flex-start; background:var(--green-soft); box-shadow:var(--shadow-lg); }
.pr-toast.is-success .ph{ color:var(--green); }
.pr-toast.is-success strong{ color:var(--green); }
.pr-toast.is-success span{ color:var(--green); opacity:.8; }
.pr-toast-close{ flex-shrink:0; margin-left:auto; width:22px; height:22px; display:grid; place-items:center; border:none; border-radius:var(--radius-item); background:none; color:var(--muted); opacity:.65; cursor:pointer; font-size:13px; transition:opacity .15s; }
.pr-toast-close:hover{ opacity:1; }
.pr-toast.is-success .pr-toast-close{ color:var(--green); }
```

```html
<div class="pr-toast is-success show">
  <i class="ph ph-check-circle-fill"></i>
  <strong>Picking List terminada. Todos los scans están completos.</strong>
  <button class="pr-toast-close" type="button" aria-label="Cerrar">&times;</button>
</div>
```


---

## 25. Kit de panel *(nuevo en v1.2.7.5)*

Nueve componentes promovidos desde **Analytics Pro**, que los tenía como CSS local. Catálogo **§52–§60** (grupo *Kit de panel*); un ejemplo de cada uno en el showcase, pestaña **Analytics Pro**. En `styles.css` son las secciones **§44–§52** — el catálogo y el CSS numeran distinto.

| Catálogo | CSS | Componente | Clase raíz |
|---|---|---|---|
| §52 | §44 | Statusbar | `.statusbar` + `.ldot` |
| §53 | §45 | Herramientas del sidebar | `.sidebar-tools` |
| §54 | §46 | Navegación en tabs | `.app-shell.nav-tabs`, `.tab-item`, `.btn-layout` |
| §55 | §47 | Fuente de datos | `.src-item` / `.src-card` |
| §56 | §48 | Ranking con barra | `.branch-list` |
| §57 | §49 | Watchlist tonal | `.wl-bar`, `.tone-*` |
| §58 | §50 | Card clickeable | `.kpi-clickable` / `.card-clickable` |
| §59 | §51 | Sin dato | `.kpi-na`, `.trend-empty` |
| §60 | §52 | Carrusel de KPIs | `.more-kpis` |

### Statusbar

Barra de estado fija al pie, alto `--statusbar-h` (28px), fondo `--bg-elev`, `--shadow-sm`. **Borderless.** Se oculta bajo 980px. El layout tiene que descontarla:

```css
.sidebar { height: calc(100vh - var(--topbar-h) - var(--statusbar-h)); }
.content { padding-bottom: calc(40px + var(--statusbar-h)); }
```

El bloque izquierdo trunca con elipsis (solo `.statusbar-desc`); el derecho nunca se recorta. El punto de estado `.ldot` con `-g` / `-a` / `-r` es reutilizable fuera de la barra.

### Al canonizar se limpiaron cuatro cosas

Lo que venía de Analytics Pro no entró tal cual:

- `.watchlist-card.tone-* .metric-icon` perdió el `border-color` — el acento va por **fondo tonal**, no por borde (§3).
- `.kpi-clickable` perdió `transition: border-color`, que no tenía efecto: la card no lleva borde.
- `.tab-nav` tenía `padding` declarado dos veces; quedó uno.
- `#runtime-description` (un ID de la app) pasó a la clase `.statusbar-desc`.

### Qué NO se promovió

- **`.login-input` y familia** — traen `border: 1px solid var(--line)` y chocan con `.ds-input` borderless. Sin resolver: o la app usa `.ds-input`, o el DS acepta un input con borde.
- **`styles-cockpit.css` y `styles-chart-modal.css`** de Analytics Pro (~115 bloques) — son una vista específica del producto, no biblioteca.

---

## 26. Token `--cyan-night` *(nuevo en v1.2.7.5)*

Relleno de las **barras de dato**: embudo, franja horaria y ranking de sucursal. El `--cyan` pleno compite con el verde de estado cuando hay varias barras juntas; el noche baja el volumen sin salirse de la marca.

**En modo claro vale `var(--cyan)`** — ahí el cyan ya viene apagado y bajarlo más lo dejaba pesando como si fuera texto. Es el mismo token con distinto valor por tema, así que los componentes no se enteran.

```css
/* ✅ Uso correcto — relleno de barra de dato */
.funnel-fill      { background: var(--cyan-night); }
.hourly-bar-fill  { background: var(--cyan-night); }
.branch-fill      { background: var(--cyan-night); }

/* ❌ Incorrecto — acentos, texto y estados siguen con --cyan */
.nav-link.is-active { color: var(--cyan-night); }
```

### Altura de barras

Las tres barras horizontales están unificadas en un mismo bloque del canónico y **se cambian juntas**:

| Barra | Alto | Clase |
|---|---|---|
| Dato (embudo, franja, sucursal) | **4px** | `.funnel-track`, `.hourly-bar-track`, `.branch-bar` |
| Watchlist | 6px | `.wl-bar` |
| Carga en la topbar | 2px | `.load-progress--topline` |

---

## 27. Foco por teclado *(nuevo en v1.2.7.6)*

**Anillo separado, y nada más.** El componente no cambia de fondo al enfocarse: el anillo ya dice "estás acá", y dos señales para lo mismo se leen como dos estados distintos.

```css
.ds-input:focus-visible,
.ds-select:focus-visible,
.ds-textarea:focus-visible,
.btn:focus-visible,
.kpi-clickable:focus-visible,
.card-clickable:focus-visible {
  outline: 2px solid var(--cyan-night);
  outline-offset: 2px;
}
```

| Regla | Valor | Por qué |
|---|---|---|
| Color | `--cyan-night` | El mismo cyan apagado de las barras de dato. **4.1:1** en oscuro, **3.1:1** en claro. |
| Grosor | 2px | |
| Separación | `outline-offset: 2px` | Sin el aire, el anillo se lee como **borde del componente** en vez de como estado — y contra el borde de `.btn-primary` se ve doble. |
| Fondo | No cambia | Antes `.ds-input:focus` pasaba a `--bg-soft`: redundante y confuso. |
| Disparador | `:focus-visible` | El anillo aparece al navegar con teclado, no al hacer clic. |

**Mínimo obligatorio: 3:1** (WCAG 2.2 §1.4.11, indicadores no textuales). Medido sobre la card, lo que había antes no llegaba: solo cambio de fondo **1.53:1**, `--focus-ring` al 22% **1.53:1**, `outline` en `--cyan-a38` **2.35:1**. Un foco que no se ve es un formulario inoperable sin mouse.

**Alcance:** es el anillo de todo el sistema. Campos, `.btn`, cards clickeables, `.nav-hamburger`, `.nav-close`, `.close-btn`, `.fav-star`, `.sidebar-collapse`, `.ds-xref`, `.kpi-help`, `.kpi-collapse` y el checkbox de `.login-remember`. Antes cada uno lo resolvia por su cuenta con `box-shadow: 0 0 0 3px var(--cyan-soft)` (~1.2:1).

**Excepcion — controles dentro de un segmentado.** `.range-btn`, `.pr-tabbtn` y `.schema-option` llevan el mismo anillo con `outline-offset: -2px`: con offset positivo se saldria de la pildora contenedora.

### Guiar el próximo paso ≠ marcar el foco

El anillo es **reactivo**: dice dónde estás. Guiar hacia adelante es comportamiento, no estilo:

- `autofocus` en el primer campo vacío.
- `tabindex="-1"` en controles auxiliares que no van en el recorrido (el ojo de mostrar contraseña).
- `autocomplete` correcto, para que el navegador ofrezca la credencial guardada.
- Al fallar, devolver el foco al campo del error en lugar de dejarlo en el botón.

---

## 28. Recuperar contraseña *(nuevo en v1.2.7.6)*

Segunda card del login, en la **misma caja**. Catálogo: **36 · Login → Recuperar contraseña** (`#login-recovery`).

```css
.login-card.is-card-hidden { visibility: hidden; pointer-events: none; }
.login-copy      { margin: 0; font-size: 13px; color: var(--muted); }
.recovery-title  { margin: 0; font-size: 20px; font-weight: 700; color: var(--text); }
.recovery-msg    { margin: 0; font-size: 12px; color: var(--green); }
.recovery-msg[data-state="error"] { color: var(--red); }
.recovery-actions { display: flex; gap: 10px; margin-top: 6px; }
.recovery-actions .btn { flex: 1; margin-top: 0; }
.btn-back        { background: var(--bg-soft); color: var(--text); }
```

**La alternancia va por `visibility`, no por `display`.** Con `display:none` la caja cambia de alto al conmutar entre login y recuperación, y el formulario salta.

---

## 29. Sidebar — controles, hover-peek y fijado *(nuevo en v1.2.7.6)*

Promovido desde `informes-yiqi/comercial.html`. El rail (`.nav-collapsed`) ya estaba canonizado; esto agrega lo que le faltaba. Catálogo: **34 · Shell → Controles, hover-peek y fijado** (`#sidebar-peek`).

| Comportamiento | Clase | Regla |
|---|---|---|
| Controles al pie | `.sidebar-ctrls` | Sticky abajo. En rail pasan a columna. Ocultos bajo 980px. |
| Fijar | `.sb-lock` + `.nav-locked` | Candado; fijado muestra `.ico-locked` en `--cyan` y cancela el peek. |
| Flecha | `.sb-arrow` | Rota 180° en rail. |
| Hover-peek | `.nav-peek` | El sidebar se despliega **como overlay** (`z-index: 97` + `--shadow-lg`): no empuja el contenido. El botón del pie (`.sidebar-collapse`) se queda en la misma x que en el rail: no se mueve con el peek *(v1.2.8.99)*. |
| Tooltip | `.nav-link::after` | `attr(title)` en hover y en `:focus-visible`. Oculto en peek. |

**Nombres:** `comercial.html` usa `.ds-layout`, `.nav-section-label`, `.nav-icon` y `.sidebar-theme`. El canónico usa `.app-shell`, `.nav-lbl`, `.n-ico` y `.sb-theme-switch`. Se promovió con los nombres canónicos; **comercial tiene que renombrar** para consumirlo.

---

## 30. Navegación móvil *(nuevo en v1.2.7.10)*

Catálogo **§67 · `#nav-movil`**. El chrome de una app del ERP en el teléfono: cómo se
**navega**, no cómo se muestra el dato. Cinco componentes nuevos.

**Dos patrones de navegación móvil NO entran acá porque ya existen:**

| patrón | dónde vive | clase |
|---|---|---|
| Menú de tres puntos | §24 · Dropdown | `.pr-menu` · `.pr-menu-item` · `.pr-menu-text` · `.pr-menu-sep` · `.pr-menu-sub` |
| Menú lateral | §35 · Kit base | `.sidebar` + `.nav-overlay` + `.nav-close` |

**Ojo con `.pr-tabbar`:** es un segmented control horizontal, no una barra inferior.
La barra de cinco destinos es `.ds-bottomnav`. No son variantes del mismo componente
aunque en castellano las dos se digan «tabs».

### Reglas

- **`.ds-applist`** — grid de módulos. `.is-active` en **uno solo**: si se colorean
  varios, ninguno es el activo.
- **`.ds-bottomnav`** — hasta **cinco** destinos de primer nivel. Es navegación, no
  acciones: lo que se *hace* va en el FAB. Reserva el indicador de home con
  `env(safe-area-inset-bottom)`.
- **`.ds-fab`** — **una sola por pantalla**. Es el único relleno cyan sólido del
  sistema; con dos, ninguno es el primario. Distinto de `.llm-fab`, que es el botón
  del asistente. Al expandir con `.ds-fab-actions`, la etiqueta va **afuera**, a la
  izquierda: adentro no entra, y truncarla deja el ícono solo.
- **`.ds-sheet`** — `.ds-sheet-grab` es obligatoria: sin manija el usuario no sabe
  que la puede arrastrar. La acción destructiva va última, con `.is-danger`.
- **`.ds-appbar`** — la vuelta atrás **siempre** a la izquierda: es donde el pulgar
  la busca y donde la pone el sistema operativo. El título trunca con elipsis; el
  contexto va en `--mono` debajo.

### CSS

```css
.ds-applist        { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px }
.ds-applist-item   { display:grid; justify-items:center; gap:6px; text-decoration:none }
.ds-applist-ico    { width:44px; height:44px; border-radius:var(--radius-block);
                     background:var(--bg-elev-2); color:var(--muted) }
.ds-applist-item.is-active .ds-applist-ico { background:var(--cyan-soft); color:var(--cyan) }

.ds-bottomnav      { display:grid; grid-auto-flow:column; grid-auto-columns:1fr;
                     padding:9px 6px calc(9px + env(safe-area-inset-bottom,12px));
                     background:var(--bg-elev) }
.ds-bottomnav-item.is-active { color:var(--cyan) }

.ds-fab            { position:absolute; right:16px; bottom:16px; width:52px; height:52px;
                     border-radius:var(--radius-control); background:var(--cyan);
                     color:var(--accent-ink); box-shadow:var(--shadow-md) }

.ds-sheet          { border-radius:var(--radius-card) var(--radius-card) 0 0;
                     background:var(--bg-elev); box-shadow:var(--shadow-lg) }
.ds-sheet-grab     { width:36px; height:4px; background:var(--line-strong); margin:0 auto 12px }
.ds-sheet-item.is-danger { color:var(--red) }

.ds-appbar         { display:flex; align-items:center; gap:12px; padding:11px 14px;
                     background:var(--bg-elev) }
.ds-appbar-t strong{ font:600 14px var(--sans); letter-spacing:-.02em;
                     white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
```

### HTML

```html
<nav class="ds-bottomnav" aria-label="Navegación principal">
  <a class="ds-bottomnav-item is-active" href="#" aria-current="page">
    <i class="ph ph-house"></i><span>Inicio</span>
  </a>
</nav>

<button class="ds-fab" type="button" aria-label="Nueva venta"><i class="ph ph-plus"></i></button>

<div class="ds-sheet" role="dialog" aria-label="Acciones">
  <div class="ds-sheet-grab"></div>
  <h3 class="ds-sheet-title">OV #4821</h3>
  <button class="ds-sheet-item" type="button"><i class="ph ph-eye"></i>Ver detalle</button>
  <button class="ds-sheet-item is-danger" type="button"><i class="ph ph-trash"></i>Anular</button>
</div>

<header class="ds-appbar">
  <button class="ds-appbar-back" type="button" aria-label="Volver"><i class="ph ph-caret-left"></i></button>
  <div class="ds-appbar-t"><strong>Órdenes de venta</strong><span>1.247 · Mes en curso</span></div>
  <div class="ds-appbar-actions"><button type="button" aria-label="Buscar"><i class="ph ph-magnifying-glass"></i></button></div>
</header>
```


### Lista de secciones · `.ds-navlist` *(nuevo en v1.2.8.126)*

En el celular, las pestañas de Preferencias no entraban en 358 px: «Asistente de IA»
quedaba cortado y nada decía que había más. **Cuando las secciones de una pantalla de
configuración no entran en una fila, van en `.ds-navlist`**, y cada una abre su pantalla
con `.ds-appbar` (volver a la izquierda, el nombre de la sección como título). Las
pestañas de una ficha de registro siguen en una fila que se desliza.

- Tarjeta `--card-bg` con `--radius-card`. Filas de 50 px como mínimo, **sin líneas entre
  filas**: la tarjeta agrupa y el alto separa.
- Ícono de 20 px en `--muted`, nombre en 14 px `--text`, flecha `ph-caret-right` en
  `--muted-2`. La flecha dice que la fila abre otra pantalla.
- Hover solo con `@media (hover: hover)`; foco con `--cyan-night`.

```html
<nav class="ds-navlist" aria-label="Preferencias">
  <a class="ds-navlist-item" href="#perfil"><i class="ph ph-user"></i><span class="ds-navlist-text">Perfil</span><i class="ph ph-caret-right ds-navlist-go" aria-hidden="true"></i></a>
  <a class="ds-navlist-item" href="#notificaciones"><i class="ph ph-bell"></i><span class="ds-navlist-text">Notificaciones</span><i class="ph ph-caret-right ds-navlist-go" aria-hidden="true"></i></a>
</nav>

<!-- Al tocar una fila -->
<header class="ds-appbar">
  <button class="ds-appbar-back" type="button" aria-label="Volver a Preferencias"><i class="ph ph-caret-left"></i></button>
  <div class="ds-appbar-t"><strong>Perfil</strong><span>Preferencias</span></div>
</header>
```

## 31. Bloque destacado — spotlight *(nuevo en v1.2.8.35)*

La sección estrella de una landing: el argumento a la izquierda, la prueba a la
derecha. Kicker, título, copy, un claim sobre fondo tonal y pills al pie;
enfrente, una ventana de datos (`.mockup`) que muestra el producto sin capturar
pantalla. En 880px colapsa a una columna.

**No es una card.** No lleva fondo, ni relleno, ni sombra propios: hereda el
fondo de la sección donde vive. Se llamaba `.highlight-card` en las seis
landings de partners y ese nombre ya era una card del sistema — el canónico la
pintaba de blanco en tema claro y cada archivo lo tapaba con su propio parche.
El renombre a `.spotlight` es lo que resuelve el choque, no un cambio de gusto.

### Reglas

- El `.spotlight` va **dentro** de la sección que aporta el color. Nunca envuelto
  en una `.card`.
- El claim se destaca **por fondo tonal** (`--cyan-soft`), nunca por borde ni
  franja lateral (§3).
- `.spotlight-title` usa `--display` a 700/32px. Es la **excepción declarada** al
  §2: título de sección estrella, no de card.
- La cifra de `.mockup-qty` va en `--display` 800/22px. Si el valor es texto o
  precio, el bloque lleva `.mockup-vlist` y la cifra baja a `--sans` 700/14px —
  `"$ 89.900"` en display a 22px no entra en la columna de 52px.
- Las barras arrancan en `width: 0` a propósito. Se llenan al entrar en viewport
  pasando el `data-bar` al ancho.

### HTML

```html
<div class="spotlight">
  <div class="spotlight-grid">
    <div>
      <span class="spotlight-tag">B2B + B2C</span>
      <h2 class="spotlight-title">Vende mayorista y minorista.</h2>
      <p class="spotlight-text">Copy del bloque.</p>
      <div class="spotlight-claim">
        <span class="spotlight-claim-text">El remate.</span>
      </div>
      <div class="spotlight-tags"><span class="tag">Venta B2B</span></div>
    </div>
    <div>
      <div class="mockup mockup-vlist" aria-label="Doble lista de precios">
        <div class="mockup-chrome">
          <div class="mockup-dots"><span></span><span></span><span></span></div>
          <span class="mockup-chrome-label">Producto</span>
          <div class="mockup-chrome-spacer"></div>
        </div>
        <div class="mockup-body">
          <div class="mockup-row">
            <div class="mockup-row-info">
              <span class="mockup-loc">Precio minorista</span>
              <div class="mockup-bar-wrap"><div class="mockup-bar-fill" data-bar="100"></div></div>
            </div>
            <span class="mockup-qty">$ 89.900</span>
            <span class="mockup-status">Público</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

```js
// Al entrar en viewport
el.querySelectorAll('.mockup-bar-fill[data-bar]').forEach(function (b) {
  b.style.width = b.dataset.bar + '%';
});
```


## 32. Densidad compacta — tarjeta y fila de tabla *(nuevo en v1.2.8.43)*

Dos variantes para cuando el espacio es el recurso escaso: una tarjeta de
tablero y una lista larga. **No cambian el default**: se piden por clase, y
donde no se piden todo sigue igual.

El tamaño base de `.panel` y `.data-table` está calibrado para el informe —un
documento de ocho a quince filas, donde los 47,2 px de fila respiran bien—.
`.data-table` la usan seis archivos y cuatro son informes o el panel
gerencial. El frontend del ERP es el único consumidor con tableros de
tarjetas chicas y listas de cincuenta filas, y heredó la métrica del
documento.

Medido el 01/10/2026 sobre una tarjeta de 340 px de alto: 126 px de cromo
antes del primer dato y **3 filas visibles**. En la lista de página completa,
19 filas en un viewport de 1080. Con las variantes: **6 filas en la misma
tarjeta, y un 20% más de filas en cualquier lista**.

### CSS

```css
.panel--tile {
  padding: 12px;
  gap: 10px;
  border-radius: var(--radius-card);   /* v1.2.8.47 */
}

.data-table--compact th,
.data-table--compact td {
  padding: 10px 12px;
}

@media (max-width: 720px) {
  .data-table--compact th,
  .data-table--compact td {
    padding: 14px 12px;
  }
}
```

### Reglas

- `.panel--tile` se suma a `.panel`, no la reemplaza. Relleno 12 y separación
  10, contra 20 y 18 de la base. Es para una tarjeta que vive dentro de una
  grilla, donde el margen de la grilla ya separa.
- **El radio baja a 18 (`--radius-lg`).** Medido en render sobre `styles.css`:
  `.panel` y `.hero-card` dan 24; `.decision-card`, `.status-panel`,
  `.summary-card` y `.watchlist-card` dan 18. El criterio del sistema no es
  "todas las cards igual" sino **superficie grande 24, superficie chica 18** —
  el hero y el panel ancho ocupan la página; las otras cuatro viven dentro de
  una grilla. La tarjeta de tablero es de las chicas y heredaba el 24 de
  `.panel` sin que nadie lo eligiera: en ~700 px con una tabla adentro la curva
  se come la esquina de la primera celda. Se corrige acá y no en `.panel`: el
  radio del panel ancho no es lo que está mal. `border-radius` no toca el box
  model, así que no mueve layout.
- `.data-table--compact` se suma a `.data-table`. La fila pasa de 47,2 a 39,2 px.
- **Por debajo de 720 px la fila compacta vuelve sola a 14 px.** El dedo
  necesita más superficie que el mouse. La tarjeta no vuelve: ahí el relleno
  chico rodea, no estorba al toque.
- **Cuándo sí:** tarjeta de tablero con una tabla adentro; lista de cincuenta
  filas o más donde lo que importa es cuántas entran en pantalla.
- **Cuándo no:** informes y documentos. Si la tabla es el contenido principal
  de la página, va la base.
- **Nunca** pisando el relleno a mano desde el CSS de una app. Si hace falta
  otra densidad, se pide una variante acá.

### HTML

```html
<div class="panel panel--tile">
  <div class="panel-header">
    <p class="panel-title">Cotizaciones aprobadas</p>
    <button class="btn-icon btn-icon-sm" type="button" aria-label="Quitar">&times;</button>
  </div>
  <table class="data-table data-table--compact">
    <thead><tr><th>Nro</th><th>Cliente</th><th class="num">Importe</th></tr></thead>
    <tbody>
      <tr><td>1524.4</td><td>Nordia SRL</td><td class="num">$ 182.400</td></tr>
    </tbody>
  </table>
</div>
```


## 33. Paneles desplegables — sin scroll siempre que se pueda *(v1.2.8.44)*

`.schema-menu` tenía `max-height: 260px` fijo. De esos 260 se van 16 de
relleno y 48 del buscador que varios paneles llevan adentro: quedaban ~196
para la lista y entraban **3 opciones enteras**, con la cuarta cortada. Y como
el tope estaba en píxeles, cuántas veías dependía de cuánto medía cada fila.

**El criterio es: sin scroll siempre que se pueda.** Lo único que limita es la
pantalla.

```css
.schema-menu {
  max-height: calc(100dvh - var(--topbar-h) - 24px);
  overflow-y: auto;
}
```

### Panel con buscador adentro

Cuando el panel lleva un campo de búsqueda, el scroll va en la **lista**, no
en el panel: si no, el buscador se va con el contenido al bajar.

```html
<div class="schema-menu">
  <input class="ds-input" type="text" placeholder="Buscar...">
  <div class="schema-menu-list">
    <button class="schema-option">…</button>
  </div>
</div>
```

```css
.schema-menu-list { max-height: inherit; overflow-y: auto; }
```

Lo usaban mal tres consumidores —el selector de esquemas, el menú de Ayuda y
el de favoritos—, cada uno pisando el tope en su CSS local. Cuando tres apps
pisan la misma regla, el valor del sistema está mal.


## 34. Alto de los controles — 36 px *(v1.2.8.45)*

Medido en render el 01/10/2026: `.ds-input` y `.ds-select` medían **40 px**
(height propia) y `.btn` medía **35** — lo que sale de `padding: 10px 16px`
sobre una línea de 13 px. Cinco píxeles, así que toda barra que pone un botón
al lado de un campo quedaba desalineada.

Ninguno de los dos números estaba elegido. Quedan los dos en **36**: par,
sobre la escala de 4, y más compacto, que es lo que pide un ERP con
formularios largos.

```css
.ds-input, .login-input, .ds-select { height: 36px; }

.btn {
  min-height: 36px;   /* el alto se fija, no sale del padding */
  padding: 0 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
```

**La regla:** el alto de un control se declara, no se hereda del interlineado
del texto que lleve adentro. Un botón con una etiqueta de dos palabras y otro
con una de ocho tienen que medir lo mismo.

El botón de ícono (`.btn-icon-sm`) sigue en **32**: es cuadrado y vive dentro
de encabezados, no en una fila de formulario.


## 35. Modal y diálogo de confirmación *(nuevo en v1.2.8.46)*

El sistema no tenía modal para apps: `.sc-modal` es del showcase, así que
cada consumidor escribió el suyo. Este sube del CSS local del frontend del
ERP, con los comentarios de los dos bugs que costó resolverlo.

### CSS

```css
.modal-backdrop {
  position: fixed; inset: 0; z-index: var(--z-modal);
  display: flex; align-items: center; justify-content: center;
  padding: 24px; background: var(--scrim);
}

.modal-panel {
  width: min(680px, 100%);
  padding: 22px;
  border-radius: var(--radius-panel);
  background: var(--tile-bg);   /* v1.2.8.55: era --bg-elev-2, ver §44 */
  box-shadow: var(--shadow-lg);
  max-height: calc(100dvh - 48px);
  min-height: 0;
  overflow-y: auto;
}

.modal-panel-wide { width: min(920px, 100%); }
.confirm-dialog   { width: min(440px, 100%); }
```

**Los dos valores que parecen de más y no lo son.** `max-height` en unidades
absolutas y `min-height: 0`: sin los dos, un formulario largo estira el
backdrop —que ya es `fixed; inset: 0`— y termina scrolleando el `body` por
detrás en vez del panel. Y `100dvh` en lugar de `100vh` porque en mobile
Safari y Chrome cuentan la barra de direcciones como viewport.

### Por qué no alcanza `window.confirm`

**No puede nombrar lo que se borra.** Dice «¿Eliminar 1 registro?» y el
usuario no sabe cuál. Por eso el diálogo lleva el título y el cuerpo
separados: el cuerpo existe para decir qué se lleva puesto la acción.

### Reglas

- **Nombrar siempre.** Un «¿Eliminar este registro?» genérico se acepta sin
  leer. Si la acción borra algo, el diálogo dice qué: nombre, número,
  importe, y si tiene vuelta atrás.
- **Un solo color.** Cancelar va en `.btn` base. Nunca dos botones de color
  en el mismo diálogo.
- **El peligroso va último**, a la derecha, y es el único con color: se lee
  antes que el texto.
- **Escape cierra** y devuelve el foco al control que lo abrió. El foco entra
  en Cancelar, no en el botón peligroso.

### HTML

```html
<div class="modal-backdrop" role="dialog" aria-modal="true">
  <div class="modal-panel confirm-dialog">
    <p class="confirm-dialog-title">¿Eliminar la cotización 1524.4?</p>
    <p class="confirm-dialog-body">
      Es de <strong>Nordia SRL</strong>, por $ 182.400.
      Esta acción no se puede deshacer.
    </p>
    <div class="confirm-dialog-actions">
      <button class="btn" type="button">Cancelar</button>
      <button class="btn btn-danger" type="button">Eliminar</button>
    </div>
  </div>
</div>
```


---

## 36. Pestañas de documento *(nuevo en v1.2.8.49)*

Pestañas que **abren un documento y lo cierran**, como las de un navegador. No
confundir con `.tab-nav`/`.tab-item`: esas son píldoras con fondo `--cyan-soft`
para elegir una vista *dentro* de una pantalla. Aquellas flotan sobre el lienzo;
estas lo sostienen.

**Lo que define al componente es que la pestaña activa se funde con la superficie
de abajo** — mismo `--card-bg`, sin radio inferior, y el panel sin esquina arriba
a la izquierda. Se lee que el contenido pertenece a esa pestaña, no que está
debajo de una lista de opciones. Si ese fondo no coincide, no es este componente.

### CSS

```css
.doc-tabs { display: flex; align-items: flex-end; gap: 2px; padding: 0;
            background: var(--bg); overflow-x: auto; scrollbar-width: none }
.doc-tab  { height: 30px; padding: 0 4px 0 12px; gap: 4px;   /* v1.2.8.59; antes 36, 0 6px 0 14px y 5px */
            background: transparent; color: var(--muted);
            font: 500 12px var(--sans);
            border-radius: var(--radius-item) var(--radius-item) 0 0 }
.doc-tab.is-active { background: var(--card-bg); color: var(--text); font-weight: 600 }

.doc-tab-menu { display: none }
.doc-tab.is-active .doc-tab-menu { display: inline-flex }
.doc-tab--fija .doc-tab-menu,
.doc-tab--fija .doc-tab-close { display: none }

.doc-tabs-panel { background: var(--card-bg); padding: 14px;
                  border-radius: 0 var(--radius-panel) var(--radius-panel) var(--radius-panel) }
```

### HTML

```html
<div class="doc-tabs" role="tablist">
  <button class="doc-tab is-active" role="tab" aria-selected="true">
    Comercial
    <span class="btn-icon doc-tab-menu"><i class="ph ph-dots-three"></i></span>
    <span class="btn-icon doc-tab-close"><i class="ph ph-x"></i></span>
  </button>
  <button class="doc-tab doc-tab--fija" role="tab">Inicio</button>
  <button class="btn-icon btn-icon-sm doc-tabs-add"><i class="ph ph-plus"></i></button>
</div>
<div class="doc-tabs-panel"> … </div>
```

### Reglas

- **Un botón por pestaña, no dos.** La ✕ se ve siempre porque se usa siempre. El
  menú de tres puntos **solo en la activa**: no se renombra un documento que no
  estás mirando. Con tres pestañas, tres ✕ y un solo menú — contra los seis
  botones que daba un lápiz más una ✕ en cada una.
- **Lo decide el CSS, no el consumidor.** El menú se renderiza siempre y
  `.doc-tab.is-active .doc-tab-menu` lo muestra. Si cada frontend lo resolviera
  con su propia condición, en tres apps habría tres reglas distintas.
- **El doble clic se mantiene** como atajo para renombrar. Es el camino de quien
  ya lo sabe, no el único.
- **Nada de hover-only.** En pantalla táctil no hay hover: una acción que aparece
  al pasar el mouse no aparece nunca.
- **El menú va con `MenuButton`**, con el patrón ARIA completo — flechas,
  Home/End, Escape y roving tabindex. No un `div` con `onClick`.
- Alto **36**: el de los controles desde la v1.2.8.45.

---

## 37. Selector de archivo *(nuevo en v1.2.8.50)*

El DS no tenía regla para `input[type="file"]`: el campo Foto del frontend mostraba el
control nativo del navegador, un recuadro blanco en tema oscuro. Patrón estándar: el
input nativo se esconde (accesible, no `display:none`) y la zona estilada lo dispara.

**Ocupa el ancho completo de la grilla** (`grid-column: 1 / -1`), como el textarea. Un
bloque de ~90 px dentro de una celda de 269 desalinea la fila. Decisión del 02/10/2026:
zona de arrastre sobre campo compacto.

```html
<label class="ds-dropzone">
  <input type="file" accept="image/*">
  <span class="ds-dropzone-ico"><svg>…</svg></span>
  <span class="ds-dropzone-t">Arrastra una imagen o haz clic para elegir</span>
  <span class="ds-dropzone-s">JPG o PNG · hasta 5 MB</span>
</label>

<!-- con archivo -->
<div class="ds-dropzone">
  <div class="ds-dropzone-file">
    <span class="ds-dropzone-thumb"><img src="…" alt=""></span>
    <div class="ds-dropzone-info"><b>foto-perfil-2026.jpg</b><span>1,2 MB · JPG</span></div>
    <button class="ds-dropzone-clear" type="button" aria-label="Quitar"><svg>…</svg></button>
  </div>
</div>
```

| Estado | Clase | Qué cambia |
|---|---|---|
| Reposo | — | velo `--text` al 6 %, radio 14 |
| Hover / arrastrando | `:hover`, `.is-over` | fondo `--cyan-soft` |
| Foco (teclado) | `:focus-within` | anillo `--cyan-night`, como `.ds-input` |
| Con archivo | `.ds-dropzone-file` adentro | miniatura 44 (`--cyan-soft`), nombre, peso en mono, quitar |
| Deshabilitado | `.is-disabled` | opacidad .5, sin eventos — el "disponible después de guardar" |
| Subiendo *(v1.2.8.85)* | `.is-uploading` + `.ds-dropzone-progress` | nombre, «Subiendo · 368 de 595 KB», barra fina `--cyan`; acción «Cancelar» |
| Guardado *(v1.2.8.85)* | `.ds-dropzone-file.is-saved` | ~4 s: miniatura `--green-soft` con tilde, «Guardado en el registro»; después vuelve al reposo |
| Error *(v1.2.8.85)* | `.ds-dropzone-file.is-error` | miniatura `--red-soft`, «No se pudo subir. El registro quedó como estaba.», «Reintentar» |

Tipografía: texto principal `--fs-body` 500, ayuda `--fs-caption`, peso del archivo en
`--mono` 11. Sin borde punteado: el sistema es borderless, la zona se distingue por fondo.

**Cuando el archivo se guarda al instante** *(v1.2.8.85)*. En la ficha del ERP el adjunto se
guarda en el registro apenas se sube, sin pasar por «Guardar»: por eso cada paso se avisa en
el mismo campo.

- **Dos acciones** a la derecha, en `.ds-dropzone-actions`: ↻ Reemplazar y ✕ Quitar
  (`.btn-icon.btn-icon-sm`, nombre en `aria-label`). «Quitar» no usa el lugar de otra acción.
- **Quitar pide confirmación** (`.confirm-dialog`): «¿Quitar el adjunto? {archivo} se quita
  del registro al instante.» No hay otra instancia para arrepentirse.
- **Al terminar de subir:** estado `.is-saved` unos 4 s y aviso «Adjunto guardado»
  (`.pr-toast.is-success`). Después, reposo con la nota `.ds-dropzone-note`: «Guardado en el
  registro. Reemplazar o quitar también se guarda al instante.»
- **Cancelar** corta la subida y deja el campo como estaba (vacío o con el archivo anterior).

```html
<!-- subiendo -->
<div class="ds-dropzone is-uploading">
  <div class="ds-dropzone-file">
    <span class="ds-dropzone-thumb"><i class="ph ph-file"></i></span>
    <div class="ds-dropzone-info"><b>Preventa_2026-10-09.pdf</b><span>Subiendo · 368 de 595 KB</span>
      <span class="ds-dropzone-progress"><i style="width:62%"></i></span></div>
    <div class="ds-dropzone-actions"><button class="btn btn-sm btn-ghost" type="button"><i class="ph ph-x"></i> Cancelar</button></div>
  </div>
</div>
<!-- con archivo -->
<div class="ds-dropzone">
  <div class="ds-dropzone-file">
    <span class="ds-dropzone-thumb"><i class="ph ph-file"></i></span>
    <div class="ds-dropzone-info"><b>Preventa_2026-10-09.pdf</b><span>595 KB · <a href="…">Descargar</a></span></div>
    <div class="ds-dropzone-actions">
      <button class="btn-icon btn-icon-sm" type="button" aria-label="Reemplazar"><i class="ph ph-arrows-clockwise"></i></button>
      <button class="btn-icon btn-icon-sm" type="button" aria-label="Quitar"><i class="ph ph-x"></i></button>
    </div>
  </div>
</div>
<p class="ds-dropzone-note">Guardado en el registro. Reemplazar o quitar también se guarda al instante.</p>
```

**Punto de estado sin variante** *(v1.2.8.85)*: `.ldot` solo es gris (`--muted-2`); antes no
tenía color y no se veía. Nueva variante `.ldot-b` (azul, borrador o previo), para que el
punto coincida con `.badge-blue`.

---

### Vista de archivos: lista o íconos *(nuevo en v1.2.8.131 · catálogo §97)*

Los adjuntos de un registro van en una lista sin tope, con comentario, quién lo subió y cuándo. Con PDF alcanza la lista; con fotos, la persona reconoce el archivo al verlo, y para eso está la vista de íconos. `.ds-viewswitch` cambia entre las dos y la app recuerda la última vista de cada persona.

```html
<div class="ds-files is-grid">            <!-- o is-list -->
  <div class="ds-files-bar">
    <span class="ds-files-count">6 archivos</span>
    <div class="ds-viewswitch" role="group" aria-label="Vista">
      <button class="ds-viewswitch-btn" aria-pressed="false" aria-label="Lista"><i class="ph ph-list-bullets"></i></button>
      <button class="ds-viewswitch-btn" aria-pressed="true" aria-label="Íconos"><i class="ph ph-squares-four"></i></button>
    </div>
  </div>
  <div class="ds-files-grid">
    <div class="ds-file-card" tabindex="0">
      <div class="ds-file-thumb"><img src="…" alt=""></div>   <!-- o <i class="ph ph-file-pdf"></i> -->
      <div class="ds-file-card-name">obra-frente.jpg</div>
      <div class="ds-file-card-comment">Frente terminado</div>
      <div class="ds-file-card-meta">Paula Díaz · 09/12/2026</div>
      <div class="ds-file-card-actions">…</div>
    </div>
  </div>
  <div class="ds-files-list">
    <table class="data-table data-table--compact">…
      <td class="ds-file-comment"><span class="ds-file-comment-text">…</span></td>
      <td class="num"><span class="ds-file-row-actions">…</span></td>
    </table>
  </div>
</div>
```

**Reglas**
- Selector: dos botones de 28 dentro de un velo al 6 %; el activo con `aria-pressed="true"` y `--cyan-soft`. Radios concéntricos 10 / 6.
- Tarjeta: `--tile-bg`, radio de tarjeta, 8 de aire; miniatura 4:3 (la foto recortada, o el ícono del tipo sobre el velo); nombre con «…», comentario en 2 líneas, quién y cuándo en mono.
- Acciones (descargar, reemplazar, quitar): aparecen con hover o foco; en pantallas táctiles quedan siempre visibles.
- Lista: la tabla compacta del DS; el comentario pasa de renglón hasta 3 líneas, no se corta en una.

## 38. `--tile-bg` — la tarjeta dentro de un panel *(nuevo en v1.2.8.51)*

En oscuro `--bg-elev-2` y `--card-bg` valen lo mismo (`#14161b`). Una tarjeta de tablero
(`.panel--tile`, que hereda `--bg-elev-2`) sobre `.doc-tabs-panel` (`--card-bg`) medía
**1.00** de contraste: no se despegaba. En claro daban 1.07 y se veía.

Nuevo token **`--tile-bg`**: `#1e222a` en oscuro (**1.14** contra el panel, sobre el mínimo
de 1.12 que fijó `.ds-input`), `#ffffff` en claro (sin cambio). `.panel--tile` lo usa como
fondo. Se eligió entre tres con las opciones a la vista: subir la tarjeta a `--bg-soft`
invertía la elevación en claro; bajar el panel a `--bg-elev` aplastaba todo a 1.05.

```css
.panel--tile { background: var(--tile-bg); }
```

Es el fondo de **la tarjeta que vive dentro de un panel**. Una card suelta sobre el lienzo
sigue en `--bg-elev-2`.

---

## 39. Sombra de "hay más" en scroll horizontal *(nuevo en v1.2.8.52)*

Subido del frontend (`components/ui/scroll-shadow.tsx`): una tabla de 20+ columnas dentro de
`.table-wrap` se corta a la derecha sin ninguna pista de que se puede scrollear. `.scroll-shadow`
envuelve a `.table-wrap` y el consumidor muestra `.scroll-shadow-edge-left` / `-right` según
`scrollLeft` y `scrollWidth`. El degradado sale de `--bg-soft`, el fondo hundido del sistema.

```html
<div class="scroll-shadow">
  <div class="table-wrap"> <table class="data-table">…</table> </div>
  <span class="scroll-shadow-edge scroll-shadow-edge-right" aria-hidden="true"></span>
</div>
```

## 40. `.topbar` es sticky — y ocupa su lugar en el flujo *(documentado en v1.2.8.52, vigente desde 1.2.7.11)*

`.topbar` declara `position: sticky; top: 0; z-index: var(--z-topbar); background: var(--bg-elev)`.
**Sticky, no fixed**: ocupa sus 56 px en el flujo. Una app no debe sumar `margin-top` ni
`padding-top` al contenido para "dejarle lugar" — el frontend lo hizo durante meses y dejaba 56 px
de hueco sobre cada pantalla. Una app puede pisar el fondo; el `position` y el `z-index` son del
sistema.

## 41. Foco en `.schema-toggle` *(fix en v1.2.8.52)*

`.schema-toggle:focus-visible` con el anillo del sistema (`2px --cyan-night`, offset 2). Sin la
regla aparecía el contorno negro del navegador sobre el pill.

---

## 42. Fila seleccionada en `.data-table` *(nuevo en v1.2.8.53)*

No existía: al tildar un registro solo cambiaba el tilde. Se marca por **fondo tonal**, nunca
por borde lateral (§3): `tr.is-selected` o `tr[aria-selected="true"]` → `--cyan-soft-2`.

Por qué el 14–16 % y no el `--cyan-soft` del 10 %: medido contra el hover del sistema
(4 % gris: 1.04 claro / 1.05 oscuro), el 10 % daba **1.07** en claro — pasar el mouse por una
fila se parecía a tenerla seleccionada. `--cyan-soft-2` da **1.14 / 1.30**. El hover sobre una
fila seleccionada no la cambia. El tilde (`.checkbox.checked`) acompaña siempre: el color no va solo.

```html
<tr class="is-selected"><td><span class="checkbox checked"></span></td><td>…</td></tr>
```

---

## 43. Input con acción al final *(nuevo en v1.2.8.54)*

`.ds-input-wrap` solo ponía un ícono a la izquierda. Para el **+** (crear) y el **↗** (ir al
registro) de los campos de referencia, cada consumidor armaba `.btn-icon` al lado del input.
Entra `.ds-input-action`: el patrón de `.login-eye` generalizado — la acción pertenece al
campo y adentro se lee así. Con dos acciones (`.has-2`) ocupa 72 px; en una celda de 269 deja
197 al valor.

```html
<div class="ds-input-action has-2">
  <input class="ds-input" value="Marina Soler">
  <button class="ds-input-btn" type="button" aria-label="Ir al registro"><i class="ph ph-arrow-square-out"></i></button>
  <button class="ds-input-btn" type="button" aria-label="Crear"><i class="ph ph-plus"></i></button>
</div>
```

Los botones van **después** del input en el markup; el CSS los ubica desde la derecha
(`:nth-last-child`). Se eligió entre tres: al lado partía en tres cajas lo que es una cosa;
el grupo pegado metía un borde interno, la única línea del formulario.

**También con `.ds-select`** *(desde v1.2.8.65)*: el desplegable reserva 64 / 96 px y corre su flecha
a la izquierda de los botones. Antes la flecha quedaba debajo; el frontend lo parcheaba en local.

---

## 44. Diálogo en oscuro: velo y superficie *(cambio en v1.2.8.55)*

En oscuro el diálogo de confirmación no se despegaba del panel de atrás y la tabla se leía a
través del velo (punto 8 del frontend). Son dos problemas con dos palancas:

- **Superficie.** `.modal-panel` pintaba `--bg-elev-2`, el mismo gris que la tarjeta de
  atrás: 1.09 contra la tabla velada. Pasa a `--tile-bg` (el token de la v1.2.8.51 para
  "superficie sobre panel oscuro"): 1.27. En claro `--tile-bg` es blanco, igual que antes.
- **Velo.** `--scrim` en oscuro sube de `.55` a `.72`. Con `.55` el texto de la tabla seguía
  en 3.88 contra su fila; con `.72` queda en 2.10, se intuye y no se lee. No `.80`: da 1.58 y
  el fondo es negro liso, se pierde dónde estás. En claro sigue `.38`.

Oscurecer solo el velo no despega el diálogo (1.09 → 1.12): gris casi negro sobre gris casi
negro. Cambiar solo la superficie lo despega pero la tabla se sigue leyendo entera. Van las dos.

`--scrim` también lo usa `.nav-overlay` (el velo del menú en celular), que en oscuro se
oscurece en la misma medida. Las apps que pisaban `.modal-panel` con `--bg-elev-2` tienen que
quitar esa regla o el cambio no les llega.

---

## 45. Íconos por módulo y estado activo del menú *(v1.2.8.56)*

**Qué se veía.** El riel del frontend del ERP mostraba las dos primeras letras de cada módulo (CP, RR, CC, PA, CA): una sigla no se reconoce sin aprender la lista y dos módulos pueden compartir letras. Y el ítem activo del menú (`.nav-link.is-active`) pintaba el texto en `--cyan`: **2.6:1** sobre `--bg` claro para 12.5 px, con un piso de 4.5:1.

**Qué cambia.**

1. **Mapa módulo → ícono**, en §9. Dieciséis módulos del ERP (los de `Modulos-y-entidades-del-ERP.md`) más Inicio y una reserva (`ph-squares-four`) para cualquier módulo que un esquema agregue. El mapa es del sistema: el frontend lo consume, no lo escribe. La tabla anterior de §9 era genérica (Inventario, Facturación, CRM) y contradecía al catálogo (Compras: `shopping-cart` en la guía, `Bag` en el catálogo); queda una sola.
2. **`.nav-link.is-active` pasa a `color: var(--text)`**, ícono incluido. El estado lo marca el fondo `--cyan-soft`, no el trazo (§3, borderless: el color va en el fondo). Si una app necesita cyan como texto sobre fondo claro, es un token nuevo, no `--cyan`.

**Qué no cambia.** Las medidas del ítem: `.sidebar .nav-link` sigue en 40 px mínimo y 12.5 px. El riel colapsado (`.nav-collapsed`), el tooltip por `title` y la persistencia `yiqi-nav-collapsed`.

**Markup del riel**

```html
<a class="nav-link is-active" href="/app/ventas" title="Ventas">
  <span class="n-ico"><i class="ph ph-shopping-cart"></i></span>
  <span class="nav-lbl-text">Ventas</span>
</a>
```

---

## 46. Menú lateral: submenú compacto, scroll sin carril y selector de esquema suelto *(v1.2.8.57)*

**Submenú.** `.nav-sublist` (contenedor) o `.nav-link--sub` (link suelto): opción de 30 px, 12 px, `--muted` y `--text` al hover. Sangría de 28 px y **sin línea guía**. El `.sidebar .nav-link` base sigue en 40: es para el primer nivel.

```html
<div class="nav-sublist">
  <a class="nav-link" href="…">Empresa</a>
  <a class="nav-link" href="…">Contacto</a>
</div>
```

**Scroll del sidebar.** Sin carril. El pulgar es fino y aparece solo con el mouse sobre el menú; abajo, un desvanecido de 24 px avisa que hay más. Antes el carril global (`--bg`) se veía como una franja oscura sobre el sidebar (`--bg-elev-2`).

**`.schema-toggle` suelto.** Fuera de `.account-chip` mide 32 px y es píldora entera. Dentro del chip conserva la media píldora y el alto del chip.

**Mapa de íconos (§9).** Sale Inicio: no es un módulo y no va en el menú. Al tablero se llega por el logo y por la pestaña Inicio.

---

## 47. Cola de decisión, pasos y cadena *(nuevo en v1.2.8.58)*

Catálogo **§79 · `#cola-decision`**. Tres componentes promovidos desde **YiQi Fiorentino**
(la bandeja de propuestas sobre tickets, `fiorentino/tracking-app`), donde vivían como CSS
local de la app. La regla del repo es que lo reusable se agrega acá primero; la app ya los
tenía resueltos y medidos.

| Componente | Clase raíz | Para qué |
|---|---|---|
| Tarjeta de la cola | `.dq-card` (sobre `.panel`) | Una decisión por tarjeta, varias tarjetas por página, recorrido con el teclado. |
| Pasos | `.ds-steps` | Avance de un proceso: hecho ✓, en curso ▶, fallido ✕, por `::marker`. |
| Cadena | `.ds-chain` | Niveles de un recorrido con flechas (trunk → demo → cliente). |

### Reglas

- **La tarjeta seleccionada se alinea arriba, no se centra.** `.dq-card` lleva
  `scroll-margin-top: calc(var(--topbar-h) + 12px)` y `.is-selected` un outline cyan hacia
  adentro. Medido en Fiorentino el 08/10/2026: centrada, en una tarjeta de 1.400 px no se
  veían ni el título ni los botones.
- **`.dq-actions` es el último hijo y es sticky al pie de la tarjeta.** Los márgenes negativos
  compensan el padding de `.panel`. Bajo una statusbar, la app sube `bottom` a
  `--statusbar-h`. Los formularios inline (`.dq-form`) van antes, no después.
- **Lo que se decide va primero.** `.dq-diag` antes que `.dq-items`: arriba la decisión,
  abajo la explicación (§10).
- **Un lote largo muestra tres ítems** y pliega el resto en un `details.dq-more`.
- **Posición en la cola** en `.dq-pos` ("4 de 12"): el operador sabe cuánto falta.
- **Estado por fondo, nunca por borde**: `.dq-block` y `.dq-items` en `--bg-soft`,
  `.ds-chain-node.is-ok` en `--green-soft`, `.is-warn` en `--amber-soft`.
- **`.ldot.is-pulsing`** es el punto de §25 latiendo: "esto se actualiza solo". Se apaga con
  `prefers-reduced-motion`.

### HTML mínimo

```html
<section class="panel dq-card is-selected">
  <div class="dq-head"><div>
    <h3 class="dq-title">Lote de 6 tickets <span class="dq-pos">1 de 5</span></h3>
    <div class="dq-badges"><span class="badge badge-cyan">lote · 6</span></div>
  </div></div>
  <p class="dq-diag">Lo que se decide.</p>
  <div class="dq-items">
    <div class="dq-item"><div class="dq-item-meta"><strong>#24415</strong> Asunto</div>
      <details class="dq-more"><summary class="kpi-note">Lo que pidió el cliente</summary><p class="dq-item-text">…</p></details></div>
  </div>
  <form class="dq-form"><textarea class="ds-input"></textarea></form>
  <div class="dq-actions"><button class="btn btn-primary btn-sm">Aprobar</button></div>
</section>

<ol class="ds-steps">
  <li class="is-done">Tomado</li><li class="is-current">Aplicando el fix</li>
</ol>

<div class="ds-chain">
  <div class="ds-chain-node is-ok"><strong>ERP</strong></div>
  <div class="ds-chain-arrow">→</div>
  <div class="ds-chain-node"><strong>Cliente</strong></div>
</div>
```

---

## 48. Pestañas de documento: forma y exceso *(v1.2.8.59)*

**Forma.** `.doc-tab` de 30 px y 12 px. La primera pestaña va al ras del lienzo, que tiene el borde superior izquierdo siempre recto. La activa se une al lienzo con dos curvas hacia afuera de 10 px (la primera, solo la derecha). El hover de una inactiva es una píldora de 6 px que no toca el lienzo. Radios en escala: botones de la fila 6, pestaña 10, tarjeta dentro del lienzo 10, lienzo 24 con 14 de padding (concéntricos). El «+» va separado 14 px.

**Exceso.** Con `.doc-tabs-scroll` adentro de `.doc-tabs`, solo scrollean las pestañas. Se encogen hasta mostrar 7 caracteres del nombre (con elipsis en `.doc-tab-name`), nunca menos de lo que pide su contenido (v1.2.8.129), antes de scrollear; `.doc-tabs-add` y `.doc-tabs-more` quedan fijos a la derecha. Con mouse, la ✕ de las inactivas aparece con hover; en táctil, siempre.

**Lo que hace la app** (el DS no trae JS para esto): contar las pestañas fuera de vista y escribir «N más» en `.doc-tabs-more` (oculto con `hidden` cuando es 0), abrir con él la lista de todos los tableros, y mantener la activa a la vista (`scrollIntoView({ inline: 'nearest' })`). Sin `title` en las pestañas salvo que el nombre esté cortado.

```html
<div class="doc-tabs" role="tablist">
  <div class="doc-tabs-scroll">
    <div class="doc-tab doc-tab--fija"><button class="doc-tab-name" role="tab">Inicio</button></div>
    <div class="doc-tab is-active">
      <button class="doc-tab-name" role="tab" aria-selected="true">Comercial</button>
      <button class="btn-icon doc-tab-menu" aria-label="Acciones"><i class="ph ph-dots-three"></i></button>
      <button class="btn-icon doc-tab-close" aria-label="Cerrar"><i class="ph ph-x"></i></button>
    </div>
  </div>
  <button class="doc-tabs-more" hidden><i class="ph ph-caret-down"></i>4 más</button>
  <button class="btn-icon doc-tabs-add" aria-label="Nuevo tablero"><i class="ph ph-plus"></i></button>
</div>
<div class="doc-tabs-panel">…</div>
```

---

**Grupo a la derecha** *(v1.2.8.133)*. Cuando hay pestañas que no son parte de la secuencia —en la ficha de un registro, Comentarios y Eventos son historial—, van dentro de `.doc-tabs-end`, que las lleva contra el borde derecho (`margin-left: auto`, `gap: var(--space-2)`). Es la regla de la primera pestaña, en espejo: la última del grupo va al ras del lienzo y, activa, no lleva la curva derecha; el lienzo suma `.doc-tabs-panel--end`, que deja recta también la esquina superior derecha. La primera pestaña del grupo conserva su curva izquierda. Sin grupo a la derecha, nada cambia.

```html
<div class="doc-tabs" role="tablist">
  <button class="doc-tab doc-tab--fija is-active" role="tab" aria-selected="true">General</button>
  <button class="doc-tab doc-tab--fija" role="tab">Acciones</button>
  <div class="doc-tabs-end">
    <button class="doc-tab doc-tab--fija" role="tab">Comentarios</button>
    <button class="doc-tab doc-tab--fija" role="tab">Eventos</button>
  </div>
</div>
<div class="doc-tabs-panel doc-tabs-panel--end"> … </div>
```

## 49. Topbar de 48 y riel de 56 *(v1.2.8.60)*

`--topbar-h` 56 → 48, `--sidebar-w-collapsed` 68 → 56, `--sidebar-w` 240 → 232. Los controles de la topbar miden 32 y quedan 8 px arriba y abajo; la caja de ícono del riel (32) queda con 12 por lado. El logo de la topbar baja a 34 px de alto (escalado, sin deformar). En celular la topbar pierde el padding vertical: con 12 + 36 + 12 no entraba en 48 y el contenido se apoyaba en la línea.

Las apps que usan los tokens se ajustan solas (revisado en `informes-yiqi/comercial.html`). Una app que escriba 56 o 68 a mano tiene que pasarlo al token.

---

## 50. Tablero Inicio solo con el sistema *(v1.2.8.61)*

Armado en `examples/erp-inicio.html` sin CSS propio, el tablero Inicio mostró seis faltantes:

- Íconos de Phosphor en el menú: `.n-ico .ph` a 17 px, 18 en el riel. Antes heredaban el tamaño del texto.
- Pestaña inactiva: la ✕ aparece sobre el final del nombre al pasar el mouse y no reserva lugar.
- `.content.is-tablero`: 8 px arriba y 16 a los costados, para que las pestañas cuelguen de la topbar.
- `.topbar` con 16 px a los costados: el logo quedaba a 8 px del borde y cada app lo escribía a mano.
- Pestañas que se encogen: el piso pasa de 110 px fijos a 7 caracteres de nombre. Una pestaña corta medía 110 aunque no hiciera falta.
- Tarjetas de lista: `.tile-grid`, `.tile-head`, `.tile-list` y `.tile-row` (con `.is-fav` y `--dated`). Sirven para favoritos, novedades y recientes; una tabla dentro de la tarjeta se salía.

---

## 51. Barra de acciones pegajosa del formulario *(nuevo en v1.2.8.63)*

Guardar / Aplicar / Cancelar al pie de una ficha larga. El frontend la resolvía con una
franja `--bg-elev` de esquinas rectas dentro del panel redondeado, y el DS no tenía barra
pegajosa. Decidido con tres opciones a la vista el 09/10/2026: **fundido**. Sin superficie
propia ni borde: el contenido que pasa por debajo se desvanece al fondo del panel en 18 px;
en reposo no se ve nada.

```html
<div class="panel">
  …campos…
  <div class="ds-form-actions">
    <span class="ds-form-actions-hint">* Campos requeridos</span>
    <button class="btn btn-ghost" type="button">Cancelar</button>
    <button class="btn btn-ghost" type="button">Aplicar</button>
    <button class="btn btn-primary" type="submit">Guardar</button>
  </div>
</div>
```

Reglas: va como **último hijo de un `.panel`** (padding 20, radio 24): los márgenes
negativos la llevan a ras del panel y toma su radio inferior. Con la barra de estado fija
(§44, > 980 px) se apoya sobre ella.

**Alineación** *(v1.2.8.68)*: los botones van **a la derecha**, con el principal contra el
borde: `Cancelar · Aplicar · Guardar`, el mismo orden y lado que `.confirm-dialog-actions`.
El aviso `.ds-form-actions-hint` va a la izquierda (lo ubica el CSS; en el markup conviene
ponerlo primero para que el orden de lectura coincida). Hasta la .67 iban a la izquierda con
el principal primero: en un formulario de cuatro columnas, quien terminaba en la última
tenía que cruzar la pantalla para guardar.

Las otras dos opciones, descartadas: una línea
`--line` arriba metía el único borde del formulario (§3); una franja `--bg-soft` dividía el
panel en dos aunque el formulario entrara entero en pantalla.

---

## 52. Lista de datos de la ficha *(nuevo en v1.2.8.71)*

Etiqueta + valor en una ficha que se lee sin editar. El sistema no tenía componente y el
ERP escribía un `<dl>` sin clases: quedaba el formato del navegador, etiqueta a 16 px y
valor corrido 40 px, sin grilla. `.ds-dl` usa la **misma grilla que el formulario de
edición** (auto-fill, mínimo 240 px): cada dato queda en el mismo lugar al pasar de leer a
editar. En celular cae a una columna.

```html
<h2 class="panel-kicker">General</h2>
<dl class="ds-dl">
  <div><dt>Nombre</dt><dd>Duna Metalúrgica</dd></div>
  <div><dt>Segmento</dt><dd>C</dd></div>
  <div><dt>Fecha de baja</dt><dd class="is-empty">—</dd></div>
</dl>
```

Reglas: etiqueta en `--fs-meta` (12 px) y `--muted`, como `.ds-label`; valor en `--fs-body` (13 px) y `--text`; un valor vacío
se escribe «—» con `.is-empty` (`--muted-2`). Cada par va en su propio `<div>` dentro del
`<dl>`, que es HTML válido y lo que permite la grilla. Los valores largos cortan donde
haga falta (`overflow-wrap: anywhere`) en vez de ensanchar la columna.

---

## 53. La página no se corre de costado en el iPhone *(v1.2.8.72)*

`html` y `body` van en `overflow-x: clip` para que nada ensanche la página. Pero un
elemento `position: absolute` sin ancestro posicionado (un popover, un tooltip) se ubica
contra la raíz, no contra el `body`, y el recorte del `body` no lo alcanza. En el iPhone
(Safari y Chrome, los dos WebKit) eso deja arrastrar la página entera hacia un costado
desde el margen, con la topbar corrida. En la computadora no se nota.

```css
body { position: relative; }
```

Con eso el `body` pasa a ser el bloque contenedor de esos elementos y su recorte los
alcanza. Los `position: fixed` no cambian. Probado en el teléfono con
`examples/prueba-scroll.html` (casos E y F). Las apps no tienen que hacer nada.

---

## 54. Lista en tarjetas para el celular *(nuevo en v1.2.8.73)*

Una lista de entidad es una tabla de 8 a 10 columnas: a 390 px mide ~1200 y solo se ve el
nombre y media columna más. **Debajo de 720 px la app dibuja cada fila como tarjeta**;
arriba sigue la tabla.

```html
<ul class="ds-cardlist">
  <li class="ds-cardlist-item">
    <label class="ds-cardlist-check"><input type="checkbox" aria-label="Seleccionar Duna Metalúrgica"></label>
    <a class="ds-cardlist-link" href="/es/app/23/ESQUEMA/61">
      <span class="ds-cardlist-body">
        <span class="ds-cardlist-title">Duna Metalúrgica</span>
        <span class="ds-cardlist-sub">Metalúrgica Duna SRL</span>
        <span class="ds-cardlist-meta">
          <span class="badge badge-green">Activo</span>
          <span><b>Segmento</b> C</span>
          <span><b>Creado</b> 12/09/2026</span>
        </span>
      </span>
      <i class="ph ph-caret-right ds-cardlist-go" aria-hidden="true"></i>
    </a>
  </li>
</ul>
```

Reglas:

- **Qué columnas:** las primeras de la vista, en su orden. La 1.ª es el título, la 2.ª el
  subtítulo y hasta tres más van en `.ds-cardlist-meta` como «etiqueta valor». Un estado
  va como `.badge`. Así cada vista decide sola qué se ve en el celular.
- **Toque:** toda la tarjeta abre la ficha. El checkbox va en su propio `<label>`, fuera
  del enlace (un control adentro de un `<a>` no es HTML válido), con 40 px de ancho.
- **Selección:** fondo `--cyan-soft`, nunca borde. Sale solo con `:has(input:checked)`;
  `.is-selected` queda para cuando la app lo marca a mano.
- Sin checkbox (lista sin acciones masivas), el enlace toma 14 px de margen izquierdo solo.

---

## 55. Paginación *(nuevo en v1.2.8.74)*

El sistema no tenía paginación y el ERP la armaba con dos `.btn` y un texto: «Página 1 de 9»
en 14 px pesaba más que los botones, no decía cuántos registros había, ocupaba media fila
y el tamaño de página iba en otra. `.ds-pagination` va al pie de la tabla, con **un solo
markup y dos disposiciones**:

- **Escritorio:** cuántos («1–50 de 412») y el tamaño de página a la izquierda;
  `‹ 1 de 9 ›` a la derecha.
- **≤ 720 px:** una fila a todo el ancho. «Anterior» y «Siguiente», con texto, en los
  extremos; cuántos, en el medio. El tamaño de página y «1 de 9» no se muestran.

```html
<nav class="ds-pagination" aria-label="Paginación">
  <span class="ds-pagination-count">1–50 de 412</span>
  <label class="ds-pagination-size">Por página
    <select class="ds-select"><option>50</option><option>100</option></select>
  </label>
  <button class="btn ds-pagination-btn ds-pagination-prev" type="button" aria-label="Página anterior" disabled>
    <i class="ph ph-caret-left" aria-hidden="true"></i><span class="ds-pagination-label">Anterior</span>
  </button>
  <span class="ds-pagination-page">1 de 9</span>
  <button class="btn ds-pagination-btn ds-pagination-next" type="button" aria-label="Página siguiente">
    <span class="ds-pagination-label">Siguiente</span><i class="ph ph-caret-right" aria-hidden="true"></i>
  </button>
</nav>
```

Reglas: los botones son `.btn` con `.ds-pagination-btn`; en escritorio llevan solo la
flecha y su nombre en `aria-label`. En la primera y la última página el botón que no
aplica va `disabled`. Con una sola página no se muestran los botones: queda solo
`.ds-pagination-count`.

---

## 56. Ajustes del celular *(v1.2.8.75)*

Tres cambios que el DS aplica solo; las apps no tienen que hacer nada:

- **Panel con 14 px de margen interno a 720 px o menos** (20 en escritorio). A 390 px el
  contenido pasa de 318 a 330 px de ancho. `.ds-form-actions` y `.dq-actions`, que se
  apoyan a ras del panel, acompañan el cambio. Elegido con dos teléfonos a la vista.
- **⌘K oculto en pantallas táctiles** (`hover: none` y `pointer: coarse`): sin teclado,
  el atajo no sirve.
- **`.pr-tabbar--flat` en una sola fila** en el celular, que se desliza de costado. Las
  pestañas de una ficha ocupaban cinco o seis filas.

---

## 57. Controles del navegador en el tema correcto *(v1.2.8.76)*

El navegador dibuja algunos controles por su cuenta: el calendario de
`input[type="date"]`, la lista desplegada de un `<select>`, las barras de scroll y el
autocompletado. Sin `color-scheme`, en tema oscuro los dibujaba en claro.

```css
:root { color-scheme: dark; }
html[data-theme="light"] { color-scheme: light; }
```

Sigue a los tokens; las apps no hacen nada. El calendario nativo se queda: es accesible y
funciona bien en el celular. Su idioma lo pone el navegador, no la página.

---

## 58. Pestañas planas que saltan de renglón y filas del cajón *(v1.2.8.78)*

**`.pr-tabbar--flat` salta de renglón en escritorio.** No lo hacía: las 19 pestañas de una
ficha se salían del panel y el frontend lo resolvía con un ajuste local. En el celular
sigue en una sola fila que se desliza (v1.2.8.75).

**En el celular la lista no lleva panel.** Debajo de 720 px, el `.panel` que contiene una
`.ds-cardlist` pierde fondo, margen y radio: las tarjetas (blancas en claro) iban sobre el
panel casi blanco con contraste 1,04. Sobre `--bg` se distinguen, y la lista gana 28 px
de ancho. Lo hace el DS solo.

**Topbar del celular:** la hamburguesa sola a la derecha; las alarmas y la campana al
centro (`.topbar-c`), a la vista: un aviso que pide atención no se esconde detrás del menú.
La cuenta no va en la topbar: es la primera fila del cajón (`.nav-link` con el avatar y el
nombre), que abre idioma, tema, Preferencias y cerrar sesión.

**Ordenar la lista en tarjetas: `.ds-cardlist-sort`.** Con tarjetas no hay encabezado de
tabla para tocar. Un botón de ícono junto al buscador abre un `.pr-menu` con las columnas
de la vista y el sentido, marcados con `aria-checked`. Solo aparece a 720 px o menos. Se
eligió el ícono y no una fila «Ordenar por» para no gastar una fila en algo que se usa
poco. Suma `.pr-menu--end` (menú alineado a la derecha del botón) y `.pr-menu-label`.

```html
<div class="list-toolbar">
  <input class="ds-input" placeholder="Buscar…">
  <div class="pr-pop-wrap ds-cardlist-sort">
    <button class="btn-icon" type="button" aria-label="Ordenar" aria-haspopup="menu" data-pr-menu>
      <i class="ph ph-sort-descending" aria-hidden="true"></i>
    </button>
    <div class="pr-menu pr-menu--end" role="menu">
      <p class="pr-menu-label">Ordenar por</p>
      <button class="pr-menu-item" role="menuitemradio" aria-checked="true">Fecha de creación <i class="ph ph-check"></i></button>
      <button class="pr-menu-item" role="menuitemradio" aria-checked="false">Nombre <i class="ph ph-check"></i></button>
      <button class="pr-menu-item" role="menuitemradio" aria-checked="false">Cliente <i class="ph ph-check"></i></button>
      <div class="pr-menu-sep"></div>
      <button class="pr-menu-item" role="menuitemradio" aria-checked="false">Ascendente <i class="ph ph-check"></i></button>
      <button class="pr-menu-item" role="menuitemradio" aria-checked="true">Descendente <i class="ph ph-check"></i></button>
    </div>
  </div>
</div>
```

**Filas del cajón con `.nav-link`.** Esquema, YiQi Bot, Favoritos y Ayuda son
`.nav-link` (también como `<button>`) con su `.n-ico`. Lo que va a la derecha —el esquema
elegido, «BETA»— va en **`.nav-link-end`**: empujado al borde, en mono y
`--muted-2`.

```html
<button class="nav-link" type="button">
  <span class="n-ico"><i class="ph ph-buildings" aria-hidden="true"></i></span>
  Esquema
  <span class="nav-link-end">YiQi <i class="ph ph-caret-down" aria-hidden="true"></i></span>
</button>
<button class="nav-link" type="button">
  <span class="n-ico"><i class="ph ph-chat-circle" aria-hidden="true"></i></span>
  YiQi Bot
  <span class="nav-link-end"><span class="badge">Beta</span></span>
</button>
```

---

## 59. Tope de ancho por celda en la tabla compacta *(v1.2.8.79)*

Las celdas no saltan de renglón (`nowrap`), y sin tope una columna medía lo que su texto
más largo: un título de 60 caracteres ocupaba ~260 px y empujaba el resto de las columnas
fuera de la pantalla. En `.data-table--compact` cada celda tiene un tope de 280 px y el
texto se corta con «…». **La app pone el valor completo en `title`.**

**El encabezado no decide el ancho de la columna.** Lo deciden los datos: el título no
aporta ancho (`max-width: 0`) y se corta con «…» si no entra, con el título completo en
`title`. Tiene un piso de 72 px para que siga legible sobre datos cortos. Las columnas se
ordenan tocando el título (`aria-sort`): la flecha ↕ ↑ ↓ va fija a la derecha de la celda,
con su lugar reservado, así no se corta con el título.

**Punto de estado al inicio de la fila.** Entre el checkbox y la primera columna, un
`.ldot` del color del estado (`.ldot-c` en curso, `-g` concretada, `-r` desestimada, `-a`
en espera), con el nombre en `title` y `aria-label`. El estado se ve sin deslizar aunque la
columna Estado esté al final de la vista. Esa columna sigue, con la etiqueta sin punto
(`.badge.no-dot`) para no repetirlo. El encabezado de `.col-status` va vacío.

```html
<tr>
  <td><input type="checkbox" aria-label="Seleccionar"></td>
  <td class="col-status"><span class="ldot ldot-c" role="img" aria-label="En curso" title="En curso"></span></td>
  <td title="Julia Peralta">Julia Peralta</td>
  …
  <td><span class="badge badge-cyan no-dot">En curso</span></td>
</tr>
```

Medido en una lista de me2 a 1000 px: de 4 a 5 columnas a la vista y de 6 a 8 filas. La
tabla normal, la de los informes, no cambia. Las listas de entidad usan la compacta.

Los encabezados que arma la app desde la ruta del dato se acortan antes de llegar a la
tabla: «Contacto - Nombre» → «Contacto»; «Origen del contacto - Origen del contacto» →
«Origen del contacto». Se deja completo cuando la segunda parte dice qué dato es
(«Contacto - Email»).

## 60. Gráfico ampliado *(nuevo en v1.2.8.81)*

En el tablero un gráfico mide ~540 × 200: los valores no se leen, las fechas van en diagonal
y no hay forma de ver los números. Analytics Pro ya abría el gráfico en grande; el ERP no.
Ahora **todo el cuerpo del mosaico es un botón** (`.ds-chart-open`) que abre el diálogo
canónico ancho (`.modal-backdrop` › `.modal-panel.modal-panel-wide.ds-chart-detail`).

- **Abrir:** el `<canvas>` va dentro de `<button class="ds-chart-open">`, con `aria-haspopup="dialog"`
  y `aria-label="Ver el detalle de …"`. Cursor de lupa; al pasar el mouse aparece la pista
  «Ver detalle» (`.ds-chart-open-hint`), que en pantallas táctiles se ve siempre. Los íconos
  del encabezado del mosaico (abrir vista, ajustar, quitar) no cambian.
- **El diálogo, de arriba abajo:** encabezado con kicker, título y período, más «Ver registros»
  y la ✕; los totales de cada serie (`.ds-chart-kpis`); un botón por serie que la oculta o la
  muestra (`.ds-chart-series` con `aria-pressed`); el gráfico a 340 px de alto
  (`.ds-chart-canvas`); y una tabla compacta con un período por fila, una columna por serie y
  una fila de totales en `<tfoot>`, ordenable por cualquier encabezado.
- **Gráfico y tabla se hablan:** al pasar por una fila, el gráfico marca ese período con su
  tooltip; al tocar un punto, la fila se resalta con `tr.is-hit` y se lleva a la vista.
- **Cerrar:** la ✕, Esc o un toque en el velo. El foco vuelve al mosaico.
- **≤ 720 px:** pantalla completa, totales en una columna, gráfico a 260 px y «Ver registros»
  solo con el ícono.

**Reglas del gráfico (Chart.js), en el mosaico y en el detalle:**

- **Cantidades y montos no comparten eje.** Montos a la izquierda (`y`), cantidades a la
  derecha (`y1`, sin grilla). Con un solo eje, una cantidad de 0 a 6 junto a montos de
  millones queda como una línea pegada al 0.
- **Números en es-AR:** `Intl.NumberFormat('es-AR')`, con punto de miles. En el eje, montos
  abreviados («12,4 M», «850 k»); en el tooltip y la tabla, completos («$ 12.418.300»).
- **Fechas derechas y cortas:** «jul 25» en el eje (`maxRotation: 0`, `autoSkip`), «jul 2025»
  en el tooltip y la tabla. Nunca «2025-07».
- **Curva sin rebote:** `cubicInterpolationMode: 'monotone'`. La curva común se pasa de los
  datos y dibuja valores que no existen.
- Colores de las series: los de la paleta del DS (`--cyan`, `--green`, `--amber`…), los
  mismos en el mosaico, el detalle, los totales y los botones de serie.

```html
<!-- en el mosaico -->
<button class="ds-chart-open" type="button" aria-haspopup="dialog" aria-label="Ver el detalle de $ Cotiz. Aprobadas">
  <canvas></canvas>
  <span class="ds-chart-open-hint"><i class="ph ph-magnifying-glass-plus" aria-hidden="true"></i>Ver detalle</span>
</button>

<!-- el diálogo -->
<div class="modal-backdrop">
  <div class="modal-panel modal-panel-wide ds-chart-detail" role="dialog" aria-modal="true" aria-labelledby="cd-title">
    <header class="ds-chart-detail-head">
      <div>
        <p class="card-kicker">Tablero · Comercial</p>
        <h2 class="ds-chart-detail-title" id="cd-title">$ Cotiz. Aprobadas</h2>
        <p class="ds-chart-detail-sub">jul 2025 – sep 2026 · por mes</p>
      </div>
      <div class="ds-chart-detail-actions">
        <a class="btn btn-sm btn-ghost" href="…" aria-label="Ver registros"><i class="ph ph-arrow-square-out" aria-hidden="true"></i><span class="ds-chart-action-label">Ver registros</span></a>
        <button class="btn-icon btn-icon-sm" type="button" aria-label="Cerrar"><i class="ph ph-x" aria-hidden="true"></i></button>
      </div>
    </header>
    <div class="ds-chart-kpis">
      <div class="ds-chart-kpi"><span class="ds-chart-kpi-label"><span class="ds-chart-dot" style="background:var(--cyan)"></span>Neto implementación</span><span class="ds-chart-kpi-value">$ 43.613.700</span></div>
      …
    </div>
    <div class="ds-chart-legend">
      <button class="ds-chart-series" type="button" aria-pressed="true"><span class="ds-chart-dot" style="background:var(--cyan)"></span>Neto implementación</button>
      …
      <span class="ds-chart-note">Montos a la izquierda · cantidad a la derecha</span>
    </div>
    <div class="ds-chart-canvas"><canvas></canvas></div>
    <div class="table-wrap">
      <table class="data-table data-table--compact">…<tfoot><tr><td>Total</td>…</tr></tfoot></table>
    </div>
  </div>
</div>
```

## 61. Color de un dato *(nuevo en v1.2.8.82)*

Cuando el dato **es** un color (campo tipo Color: criticidad, ranking, categoría), el ERP lo
pintaba como un círculo de 14 px con borde: grande, saturado y con la misma forma que el punto
de estado (`.ldot`), que dice otra cosa. Ahora es `.ds-swatch`, **un cuadrado de 10 px**
(esquinas de 2 px, sin borde). **El círculo queda para el estado; el cuadrado, para el color de
un dato.**

- El color va *inline*, tal como se configuró. **No se lleva a la paleta del DS:** rompe las
  escalas (el negro de «Urgente» caía en gris; el naranja de «Alta» y el amarillo de «Media»
  quedaban iguales).
- **No se invierte en oscuro:** el negro no pasa a blanco. Quien usa tema claro y quien usa
  oscuro verían colores distintos para el mismo dato, y el blanco se lee como «vacío».
- **Casi negros** (luminancia relativa < 0,05): `.ds-swatch--dark` agrega un borde fino de
  `--text` al 35 % para que no se pierdan en el tema oscuro. La app lo decide al pintar.
- El hexa va en `title` y `aria-label`, nunca como texto. La columna, centrada.
- Mismo cuadrado en la lista, la ficha de lectura (`.ds-dl`) y cualquier lugar con un campo
  tipo Color.

```html
<span class="ds-swatch" style="background:#e8743b" role="img" aria-label="#e8743b" title="#e8743b"></span>
<span class="ds-swatch ds-swatch--dark" style="background:#111111" role="img" aria-label="#111111" title="#111111"></span>
```

```js
// cuándo poner --dark: luminancia relativa (WCAG) menor a 0,05
function esCasiNegro(hex) {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255)
    .map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.05;
}
```

## 62. Orden de tablas: una sola implementación *(v1.2.8.83)*

Había tres formas de ordenar una tabla en el sistema y no ordenaban igual. `YiQi.initSortable()`
del runtime leía mal los números con punto de miles (ponía 350 por encima de 10.857 y
$ 284.000 por encima de $ 12.418.300) y dibujaba sus propias flechas. La de `ds-components.js`
ordenaba las fechas como texto (1/2/2024 antes que 26/4/2022). Ahora hay **una sola**, en
`ds-components.js`; `YiQi.initSortable(tabla)` delega en ella (si la página no la cargó, la
carga de la misma carpeta; ya no hace falta `data-col`).

- **Tres pasos por encabezado:** ascendente → descendente → **orden de la vista**. El orden por
  defecto no se pierde: vuelve el de las filas tal como llegaron y `aria-sort` pasa a `none`.
- **Números en es-AR:** «10.857», «175,73», «$ 12.418.300». Columna `.num` o celdas que son números.
- **Fechas d/m/aaaa**, con hora opcional, se ordenan como fechas.
- **La columna de estado ordena** por el nombre del estado (el `title` del punto). Su flecha
  aparece centrada solo cuando está ordenada, para que la columna no cambie de ancho.
- `data-sort` en una celda sigue ordenando por algo distinto de lo que muestra.
- No ordenan: el encabezado con la casilla de selección y los vacíos que no sean `.col-status`.
- Teclado: Enter o barra sobre el encabezado.

**En el ERP** el orden lo hace el servidor (con paginación, ordenar solo la página visible da un
resultado falso), pero las reglas son las mismas: tres pasos con vuelta al orden de la vista
guardada, y la columna de estado ordenable.

## 63. Menú de acciones: qué va acá y qué no *(v1.2.8.86)*

`.pr-menu` es la pieza de todo lo que **hace algo o lleva a algún lado**: el menú «Más» de una
ficha (cambios de estado, reportes, eliminar), favoritos, la cuenta, las vistas.
`.schema-option` es solo para el selector de esquema de la topbar: es grande y pesado a
propósito, porque elegir un esquema cambia toda la app. Elegir un valor de un campo es el
desplegable (`.ds-picker-option`), no este menú.

El frontend nuevo había armado el «Más» y los favoritos con `.schema-option` porque
`.pr-menu` tenía tres problemas, que se corrigen acá:

- **Capa.** Tenía `z-index: 5`, fuera de la tabla de apilamiento de §01: el menú de un tile del
  tablero quedaba debajo del tile de al lado. Ahora toma `--z-popover`, como `.schema-menu`.
- **Alto.** No tenía tope: con veinte favoritos se salía de la pantalla. Toma el de
  `.schema-menu` (`calc(100dvh - var(--topbar-h) - 24px)`) y scrollea recién cuando no entra.
- **Eliminar.** `.danger` solo se ponía rojo al pasar el mouse. Ahora texto e ícono van en
  `--red` siempre: es la única opción sin vuelta atrás y se reconoce antes de llegar a ella.
  Va al final, después de `.pr-menu-sep`, y pide confirmación.

Entra `.pr-menu-sub`: el dato chico a la derecha de una opción (visitas en favoritos, estado
al que lleva una transición). Y `a.pr-menu-item` va sin subrayado, para las opciones que llevan
a otra pantalla.

```css
.pr-menu { z-index: var(--z-popover); max-height: calc(100dvh - var(--topbar-h) - 24px); overflow-y: auto; }
a.pr-menu-item { text-decoration: none; }
.pr-menu-item.danger,
.pr-menu-item.danger .ph { color: var(--red); }
.pr-menu-sub { margin-left: auto; padding-left: 12px; font: 400 11px var(--mono); color: var(--muted-2); white-space: nowrap; }
```

```html
<div class="pr-menu" role="menu">
  <button class="pr-menu-item" role="menuitem"><i class="ph ph-arrow-right"></i>Dar de baja<span class="pr-menu-sub">Inactiva</span></button>
  <div class="pr-menu-sep"></div>
  <button class="pr-menu-item" role="menuitem"><i class="ph ph-file-text"></i>Ficha de empresa</button>
  <div class="pr-menu-sep"></div>
  <button class="pr-menu-item danger" role="menuitem"><i class="ph ph-trash"></i>Eliminar</button>
</div>

<!-- favoritos: cada opción lleva a otra pantalla -->
<div class="pr-menu" role="menu">
  <p class="pr-menu-label">Favoritos</p>
  <a class="pr-menu-item" role="menuitem" href="…"><i class="ph ph-buildings"></i>Empresa Alícuota<span class="pr-menu-sub">12</span></a>
</div>
```

## 64. Menú de acciones y desplegable: teclado, selección y texto largo *(v1.2.8.87)*

Pedidos del frontend del 13/10 (FE-099). Los cinco los resolvía con reglas locales; pasan al
sistema para que el frontend las borre.

- **Foco de teclado en `.pr-menu-item`.** El menú se recorre con ↑/↓ y no tenía foco visible.
  Lleva el mismo anillo que `.ds-picker-option`.
- **Opción deshabilitada.** `.pr-menu-item:disabled` o `[aria-disabled="true"]`, igual que
  `.btn`: .45 y sin puntero. Se deshabilita solo si la acción va a estar disponible en esta
  misma vista; si nunca lo va a estar, la opción no se muestra.
- **`.pr-menu-text`: el nombre se corta con «…».** Va dentro de la opción, antes de
  `.pr-menu-sub`, que nunca se recorta. Vale también en el cajón del celular: una opción, un
  renglón. Un favorito de nombre largo se lee entero en su pantalla, no en el menú.
- **`.ds-picker-menu--wrap`.** En buscadores y combos el panel mide lo que el campo, no lo que
  su opción más larga, y un nombre largo parte en renglones en vez de salirse.
- **`[aria-selected]`.** En `.ds-picker-option`, `[aria-selected="true"]` vale lo mismo que
  `.is-active`. Y el ✓ que `.pr-menu-item[aria-checked]` muestra a la derecha funciona también
  con `[aria-selected]`, para las opciones de listbox (barra de vistas).
- **`.ds-timestamp`.** La fecha chica de comentarios, hoja de ruta e historial: 11 px, mono,
  `--muted`, cifras tabulares. Reemplaza el uso de `.schema-option-id` fuera del selector de
  esquema.

**Posición del menú (§24).** El menú abre hacia abajo y alineado a la izquierda de su botón
(`.pr-menu--end` para alinearlo a la derecha). Si al abrir no entra en la pantalla o en su
contenedor, se da vuelta: arriba en vez de abajo, o del otro lado. Lo mide quien lo abre, al
abrir; el CSS no puede saberlo.

```html
<div class="pr-menu" role="menu">
  <a class="pr-menu-item" role="menuitem" href="…"><i class="ph ph-buildings"></i><span class="pr-menu-text">Empresa Alícuota Distribuidora del Litoral</span><span class="pr-menu-sub">12</span></a>
  <button class="pr-menu-item" role="menuitem" disabled><i class="ph ph-file-text"></i>Resumen de cuenta</button>
</div>

<div class="ds-picker-menu ds-picker-menu--wrap" role="listbox">
  <button class="ds-picker-option" role="option" aria-selected="true">Cliente con nombre largo que parte en dos renglones<i class="ph ph-check"></i></button>
</div>

<p class="ds-timestamp">13/10/2026 10:55</p>
```

## 65. Card que gira: las caras separadas en profundidad *(v1.2.8.88)*

En `.ds-flip` las dos caras estaban en el mismo plano. Cuál se ve adelante lo decide el
navegador, y donde `backface-visibility` falla, el frente se veía al revés a través del dorso
(visto el 13/10/2026 en yiqi.com.ar/tornado.html). Ahora cada cara queda 1 px hacia su lado:
la que mira al frente siempre está adelante, se oculte o no la otra. A la vista no cambia nada,
y con `prefers-reduced-motion` las caras siguen sin transformarse.

```css
.ds-flip-in > .ds-flip-cara { transform: rotateY(0deg) translateZ(1px); }
.ds-flip-dorso { transform: rotateY(180deg) translateZ(1px); }
```

**Fondo de la card que gira.** Si la superficie (fondo, radio, relleno) va en el contenedor
`.ds-flip`, las caras quedan transparentes y cualquier falla del giro deja ver la otra cara.
Conviene ponerla en cada cara (`.ds-flip-cara` y `.ds-flip-dorso`) y dejar el contenedor sin
fondo. Así quedaron las páginas de integraciones y las landings de captación de yiqi.com.ar.

## 66. Atajos de teclado *(nuevo en v1.2.8.89)*

**Cambiar entre claro y oscuro:** `⌘⇧L` en Mac, `Ctrl+Shift+L` en el resto. Lo pone
`yiqi-runtime.js` en toda página que lo carga, incluido el ERP nuevo. Alterna entre los dos
temas desde el que se ve; si la preferencia es «Sistema», pasa al contrario. «Sistema» se elige
desde el selector. Probado el 14/10/2026: el navegador se lo deja a la página.

**Todo atajo se puede apagar**, uno por uno o todos juntos, desde Preferencias › Atajos de
teclado. Es un pedido de Seba y lo piden las pautas de accesibilidad para teclas sueltas como
«/» (WCAG 2.1.4).

- La preferencia vive en `localStorage['yiqi-shortcuts']` como `{all, theme, menu…}`. Lo que no
  está guardado cuenta como prendido.
- `YiQi.shortcuts.enabled(id)`: la app pregunta antes de actuar en sus atajos propios. Con el
  general apagado devuelve `false` para todos.
- `YiQi.shortcuts.set(id, on)`: lo usa la pantalla de Preferencias. `'all'` es el general.
- `YiQi.toggleTheme()`: lo que corre el atajo.
- Eventos en `document`: `yiqi:themechange` (cada cambio de tema, venga de donde venga; la app
  que dibuja su propio selector lo escucha) y `yiqi:shortcutschange`.
- Los botones de tema del DS llevan `aria-keyshortcuts`.

**Preferencias › Atajos de teclado.** Pestaña propia. Arriba el interruptor general; abajo un
renglón por atajo: nombre, qué hace, las teclas y su interruptor. Con el general apagado, los
de abajo quedan atenuados y deshabilitados. Esc y Tab no se listan.

**`.ds-kbd`** escribe las teclas: mono 11 px, `--muted`, sin fondo ni borde (el criterio de
`.ds-input-shortcut`: es una pista, no un control). `.ds-kbd-or` separa dos alternativas.

```html
<span class="ds-kbd">⌘K</span><span class="ds-kbd-or">o</span><span class="ds-kbd">/</span>
```

```js
// atajo propio de la app
if (window.YiQi && !YiQi.shortcuts.enabled('menu')) return;
```

## 67. Tema claro sin blanco puro *(v1.2.8.90)*

Las tarjetas (`--tile-bg`) y las superficies más altas (`--bg-elev-2`) eran `#ffffff`. Pasan a
`#fbfaf7`, un blanco apenas cálido, y toda la escala del tema claro baja un paso para que la
separación entre superficies quede igual:

| Token | Antes | Ahora |
|---|---|---|
| `--bg` | `#eeece7` | `#e9e7e1` |
| `--bg-elev` | `#f6f4ef` | `#f1efe9` |
| `--card-bg` | `#f9f7f2` | `#f4f2ec` |
| `--bg-elev-2` · `--tile-bg` | `#ffffff` | `#fbfaf7` |
| `--bg-soft` (hover) | `#e1dfdb` | `#dcdad5` |

- Tarjeta/lienzo 1,07 y tarjeta/fondo 1,19, como antes. Cambiar solo el blanco la dejaba en
  1,04: en claro las tarjetas ya se distinguían poco del lienzo.
- El hover (`--bg-soft`) sigue separando 1,13 / 1,21 / 1,33 sobre las tres superficies.
- Texto gris: `--muted-2` sobre `--bg` queda en 4,5, el mínimo para texto chico. No bajar más
  la escala sin oscurecer también `--muted-2`.
- El tema oscuro no cambia. Elegido por Seba el 14/10/2026 entre cuatro escalas.
- **v1.2.8.91:** una regla vieja pintaba `.card`, `.panel`, `.kpi-card` y ocho cards más con
  `rgba(255,255,255,.92)` en claro y les ganaba a los tokens: seguían en `#fdfdfd`. Se quita;
  las cards toman `--card-bg` (`#f4f2ec`) y la tarjeta de tablero `--tile-bg` (`#fbfaf7`).
  Ninguna superficie del tema claro es `#ffffff`. No volver a fijar fondos de card por tema:
  el tema lo resuelven los tokens.


## 68. Sitio: componentes de la home *(nuevo en v1.2.8.97)*

Seis piezas que nacieron en la home de yiqi.com.ar el 17/11/2026 y pasan al DS el 18/11. Estilos en `styles.css` §75; catálogo §87 a §92; showcase, pestaña **Sitio**.

| Pieza | Clase o etiqueta | Uso |
|---|---|---|
| Píldora del hero | `.hero-pill` > `.hero-pill-a` + `.hero-pill-b` | Anuncio arriba del titular: texto y «Ver →». Un solo anuncio; `.hero-pill-x` es la parte del texto que se oculta en celular. Inter 500 13,5 px, radio `--radius-control`. |
| Solapas de bifurcación | `.bif-zone` > `.bif-notch` (`role="tablist"`) > `.px-tab` + `.bif-panel` | Cuelgan del hero y parten la página en ramas; cada solapa muestra una rama entera. La muesca tiene esquinas cóncavas (`::before`/`::after`) y radio inferior `--radius-panel`. Ícono `.px-ic` con `.px-ic-erp` (cian), `.px-ic-apps` (violeta) o `.px-ic-mcp` (terracota). `.px-l` es la parte del rótulo que se oculta en celular. |
| Barra de producto | `.px-bar` > `.px-ic` + `.px-bar-txt` (`b` + `span`) + `a` | Barra oscura montada sobre el mockup de cada rama: ícono, nombre, una línea que complementa el título (no lo repite) y un botón. En celular el botón ocupa el ancho. |
| Formulario en ventana | `.form-modal` (+ `.is-open`) > `.hero-form-wrap` + `.form-modal-close` | El Demo Form (§ Demo Form) dentro de un velo. La × se alinea con el título; la acción va en botón solid. Cierra con ×, Esc o clic en el velo. |
| Animación del MCP | `<yiqi-mcp-anim>` (`components/mcp-anim.js`) | Cuatro módulos que mandan un pulso al núcleo «MCP DE YIQI» y un chat que pregunta, consulta y responde. Shadow DOM: no hereda ni pisa estilos. |
| Apilado de apps en celular | `.app-grid-featured[data-apilado]` (`components/apps-apilado.js`) | En celular las cards se apilan al scrollear; primero las disponibles y después las en desarrollo. Muestra 4 y «Ver las N apps» sigue el apilado hacia abajo, sin carrusel. Con `data-apilado-boton="externo"` el botón lo pone otro elemento, que dispara `apilado:todas` sobre la grilla. En escritorio, la grilla de siempre. |

### Reglas

- Ningún ancestro del apilado puede tener `overflow: hidden`: el `position: sticky` se mide contra ese ancestro y las cards arrancan despegadas del título (pasó en la home el 17/11: 100 px de hueco).
- La barra de producto no repite el título de su rama: lo complementa.
- Las solapas se hacen por tres: lo que cambia en una rama cambia en las otras.
- Desde v1.2.8.97 la muesca usa `--radius-panel` (24 px) también en escritorio; en la home era 36 px, un radio fuera de la escala.

---

## 69. Campo de solo lectura y valor que cambió solo *(nuevo en v1.2.8.98)*

Pedido 16 del frontend (`docs/pedidos-al-diseno-2026-10-01.md`). En un formulario de edición
conviven campos que se escriben y valores que no: un calculado, un número de comprobante, un
dato bloqueado. El frontend les copiaba el fondo gris de `.ds-input`, y el fondo de los campos
quiere decir «acá se escribe»: no se distinguía qué se podía escribir y qué no (lo marcó
Christian). Tampoco había regla para avisar que un valor cambió solo.

```css
.ds-field-static {            /* la misma caja que .ds-input, sin el fondo */
  display: flex; align-items: center;
  min-height: 36px; margin: 0; padding: 0 14px;
  border-radius: var(--radius-field);
  font: 400 var(--fs-body)/1.4 var(--sans); color: var(--text);
  overflow-wrap: anywhere;
  transition: background-color var(--tr);
}
.ds-field-static.is-empty { color: var(--muted-2); }
.ds-field-static.is-num   { font-family: var(--kpi-num); font-variant-numeric: tabular-nums; }

.ds-input.is-autofilled, .ds-select.is-autofilled,
.ds-textarea.is-autofilled, .ds-field-static.is-autofilled { background-color: var(--cyan-soft); }
```

```html
<div class="ds-field">
  <span class="ds-label">Subtotal</span>
  <p class="ds-field-static is-num">$ 360.000,00</p>
</div>
<div class="ds-field">
  <span class="ds-label">Vendedor asignado</span>
  <p class="ds-field-static is-empty">—</p>
</div>
```

Reglas:

- **Si tiene caja, se escribe; si no tiene, no.** El valor no editable va en `.ds-field-static`, nunca
  con el fondo de `.ds-input` ni como input deshabilitado.
- Mismo alto (36 px) y mismo aire (14 px) que un campo: la fila queda alineada y el valor empieza
  donde empieza el texto de los editables de la columna.
- La etiqueta va en `<span class="ds-label">`: no hay control al que apuntar con `for`.
- Sin dato: «—» con `.is-empty`. Cifras: `.is-num` (tipografía tabular).
- **Valor que cambió solo** (lo completó un cálculo o un botón): `.is-autofilled`, en editables y
  estáticos. Fondo `--cyan-soft`, nunca borde. La app pone la clase y la saca a los ~2 s; el
  fundido lo da la transición del campo.
- Para una ficha que se lee entera, sin editar, va `.ds-dl` (§ Lista de datos de la ficha).
- Antes, el frontend lo resolvía con `.entity-readonly-value` y `.entity-field-filled` en
  `globals.css`; pasan a estas clases del DS.

## 70. Campo numérico con menos y más *(nuevo en v1.2.8.100)*

`input[type="number"]` mostraba las flechas del navegador: un control del sistema operativo
dentro del campo, con su letra y su fondo, que el DS nunca estilizó. Lo marcó Seba en el «Día»
de la fecha de cierre de Contable. Se eligió entre tres a la vista: las flechas nativas, sin
flechas y menos y más.

```css
.ds-input[type="number"] { -moz-appearance: textfield; appearance: textfield; }
.ds-input[type="number"]::-webkit-inner-spin-button,
.ds-input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
.ds-input-step .ds-input { font-variant-numeric: tabular-nums; }
.ds-input-step .ds-input-btn:disabled { opacity: .35; cursor: default; background: transparent; color: var(--muted-2); }
```

```html
<div class="ds-input-action has-2 ds-input-step">
  <input class="ds-input" type="number" inputmode="numeric" min="1" max="31" value="31">
  <button class="ds-input-btn" type="button" data-ds-step="-1" aria-label="Restar uno"><i class="ph ph-minus"></i></button>
  <button class="ds-input-btn" type="button" data-ds-step="1" aria-label="Sumar uno"><i class="ph ph-plus"></i></button>
</div>
```

Reglas:

- **Ningún `.ds-input` numérico muestra las flechas del navegador.** Se ocultan solas, sin clase.
- Los botones son los de `.ds-input-action.has-2` (§ Input con acción al final): menos primero,
  más al final. Sin borde, el mismo gris que las demás acciones del campo.
- `yiqi-runtime.js` los hace andar: usa `stepDown` / `stepUp` (respeta `min`, `max` y `step`),
  emite `input` y `change`, y apaga el botón que no aplica en el mínimo y el máximo
  (`YiQi.step.sync()` si los valores cambian por código). Una app con su propio estado (React)
  puede manejar el clic ella misma con el mismo markup.
- `inputmode="numeric"` pide el teclado numérico en el celular.
- Sin botones cuando el número es largo o no se recorre de a uno (un CUIT, un importe): ahí va
  un `.ds-input` numérico solo.

---

## 71. Chat de producto `.ds-chat` *(nuevo en v1.2.8.101)*

Panel lateral donde el usuario conversa con su ERP. Dos proveedores en el mismo panel: **su propia IA**
(Anthropic en el MVP, con su API key, a través del MCP de YiQi) y **«YiQi»** (el YiQi Bot, montado
como iframe). Diseño y decisiones en `yiqi-frontend/docs/chat-ia-propia.md` (cerradas el 20/11/2026).
El lenguaje visual sale de `<yiqi-mcp-anim>` (§68): encabezado con estado, burbuja del usuario,
«Consultando YiQi ERP», tarjeta «desde YiQi ERP» y vista previa con Cancelar / Confirmar. Aquel es de
marketing y vive en Shadow DOM; este es el canónico, con los tokens del sistema, en claro y en oscuro.
Catálogo §95, demo en `examples/erp-chat.html` y en el showcase (pestaña YiQi Frontend).

### Dónde vive

| Ancho | Comportamiento | Capa (§6.9) |
|---|---|---|
| **>980 px** | Acoplado a la derecha, debajo de la topbar, como la barra secundaria de VS Code. **Empuja** el contenido: la app pone `.has-chat` en un ancestro común (`<html>`, `<body>` o la raíz del shell) y el contenedor de la página se corre `--chat-w`. Ancho redimensionable de 320 a 640 px. | 96 (`--z-rail`) |
| **≤980 px** | Pantalla completa, **por encima de la topbar**, igual que el drawer. | 115 (`--z-drawer`) |

**No es modal:** sin backdrop, sin trampa de foco y sin `aria-modal`. El foco entra al textarea al
abrir y vuelve al disparador al cerrar; Tab sale del panel a la página como desde cualquier región.

```css
.ds-chat {
  position: fixed; top: var(--chat-top, var(--topbar-h)); right: 0; bottom: var(--chat-bottom, 0);
  z-index: var(--z-rail);
  width: clamp(320px, var(--chat-w, 400px), 640px);
  display: flex; flex-direction: column;
  background: var(--bg-elev); border-left: 1px solid var(--line);
}
@media (min-width: 981px) {
  .has-chat .ds-layout, .has-chat .app-shell, .has-chat .ds-chat-push {
    padding-right: clamp(320px, var(--chat-w, 400px), 640px);
  }
}
@media (max-width: 980px) {
  .ds-chat { inset: 0; width: 100%; height: 100dvh; z-index: var(--z-drawer); background: var(--bg); }
}
```

Variables que pone la app: `--chat-w` (el ancho que eligió el usuario, recordado en `localStorage`),
`--chat-top` (si su topbar no mide `--topbar-h`) y `--chat-bottom` (con `.statusbar`, vale
`var(--statusbar-h)`). Contenedores que se corren: `.ds-layout` (el shell del frontend),
`.app-shell` (la grilla del DS) o cualquier otro con `.ds-chat-push`.

### Anatomía

```html
<!-- Disparador en la topbar, después del bloque de cuenta: también se ve en celular, junto a la hamburguesa.
     La marca del asistente (.ds-chat-mark): cuadro terracota con el globo en blanco, el mismo ícono de la solapa «MCP de YiQi» de la home. -->
<button class="btn-icon btn-icon-sm ds-chat-trigger" aria-controls="chat" aria-expanded="true"
        aria-label="Asistente de IA (Ctrl+I)"><span class="ds-chat-mark" aria-hidden="true"><span class="ds-chat-mcp"></span></span></button>

<aside class="ds-chat" id="chat" aria-label="Asistente de IA">
  <div class="ds-chat-resize" role="separator" tabindex="0" aria-orientation="vertical"
       aria-controls="chat" aria-label="Ancho del asistente"
       aria-valuemin="320" aria-valuemax="640" aria-valuenow="400"></div>

  <header class="ds-chat-head">
    <span class="ds-chat-prov" data-prov="anthropic" aria-hidden="true"><span class="ds-chat-mcp"></span></span>
    <div class="ds-chat-id">
      <h2 class="ds-chat-title">Claude <span class="ds-chat-model">· Sonnet</span></h2>
      <p class="ds-chat-meta"><span class="ds-chat-dot" data-state="ok"></span><span>Conectado</span>
        <span aria-hidden="true">·</span><span class="ds-chat-schema">DEMO</span></p>
    </div>
    <div class="ds-chat-tools">
      <button class="btn-icon btn-icon-sm" aria-haspopup="menu" aria-expanded="false"
              aria-controls="chat-menu" aria-label="Más opciones"><i class="ph ph-dots-three"></i></button>
      <div class="pr-menu pr-menu--end ds-chat-menu" id="chat-menu" role="menu">…</div>
      <button class="btn-icon btn-icon-sm" aria-label="Cerrar asistente"><i class="ph ph-x"></i></button>
    </div>
  </header>

  <!-- Aviso de conexión, si hace falta -->
  <div class="ds-chat-banner" data-kind="warn" role="alert">…</div>

  <div class="ds-chat-body" role="log" aria-live="polite" aria-label="Conversación" tabindex="0">
    <div class="ds-chat-msg is-user">¿Cuánto vendí en octubre por canal?</div>

    <details class="ds-chat-tool" data-state="ok">
      <summary><span class="ds-chat-q" aria-hidden="true"></span>
        <span class="ds-chat-tool-name">Ventas por mes</span><span class="ds-chat-tool-res">12 filas</span>
        <i class="ph ph-check-circle ds-chat-tool-st" aria-hidden="true"></i>
        <i class="ph ph-caret-down" aria-hidden="true"></i></summary>
      <pre class="ds-chat-tool-detail">ventas_por_mes(desde: "2026-10-01", …)</pre>
    </details>

    <div class="ds-chat-msg is-assistant ds-chat-md"><!-- markdown sanitizado -->
      <p>… el pedido más grande fue el <a class="ds-chat-ref" href="/es/ventas/pedido/4512">
        <i class="ph ph-receipt"></i>Pedido 4512</a>.</p>
    </div>

    <section class="ds-chat-card ds-chat-confirm" data-state="pending" aria-label="Vista previa de orden de compra">
      <div class="ds-chat-card-src"><span class="ds-chat-q" aria-hidden="true"></span>desde YiQi ERP</div>
      <p class="ds-chat-card-kicker">Vista previa · Orden de compra</p>
      <ul class="ds-chat-card-rows"><li><span>Proveedor</span><span>Bulonera Sur S.R.L.</span></li>…</ul>
      <div class="ds-chat-card-foot">
        <span class="ds-chat-outcome" aria-live="polite"></span>
        <button class="btn btn-sm btn-ghost">Cancelar</button>
        <button class="btn btn-sm btn-solid">Confirmar</button>
      </div>
    </section>
  </div>
  <p class="ds-chat-sr" role="status"></p>

  <footer class="ds-chat-foot">
    <div class="ds-chat-context">
      <span class="ds-chat-ctx"><i class="ph ph-file-text" aria-hidden="true"></i>
        <span class="ds-chat-ctx-label">Pedido 4512</span>
        <button class="ds-chat-ctx-x" aria-label="Quitar «Pedido 4512» del contexto"><i class="ph ph-x"></i></button></span>
    </div>
    <form class="ds-chat-composer">
      <textarea class="ds-chat-input" rows="1" aria-label="Mensaje para el asistente"
                placeholder="Pregunta lo que quieras sobre tu empresa…"></textarea>
      <button class="ds-chat-send" type="submit" aria-label="Enviar"><i class="ph ph-arrow-up"></i></button>
    </form>
    <p class="ds-chat-note">Usa tu cuenta de Anthropic. Los costos los cobra Anthropic.</p>
  </footer>
</aside>
```

### Piezas

| Pieza | Clases | Regla |
|---|---|---|
| Panel | `.ds-chat`, `.is-inline`, `.is-frame` | `.is-inline`: embebido en una caja (catálogo, vista previa de Preferencias), ni fijo ni acoplado. `.is-frame`: proveedor «YiQi». |
| Borde de ancho | `.ds-chat-resize`, `.is-dragging` | Separador con teclado: ←/→ de a 16 px, Inicio/Fin al mínimo/máximo. Mientras se arrastra, `.is-chat-resizing` junto a `.has-chat`. Se oculta en ≤980 px. |
| Encabezado | `.ds-chat-head`, `.ds-chat-prov[data-prov]`, `.ds-chat-title`, `.ds-chat-model`, `.ds-chat-meta`, `.ds-chat-dot[data-state]`, `.ds-chat-schema`, `.ds-chat-tools` | Proveedor y modelo, estado y esquema activo. `data-prov`: `anthropic` (terracota, solo para identificarlo) o `yiqi` (cian, con la Q). `data-state` del punto: `ok`, `busy`, `warn`, `error`, `off`. |
| Menú ⋯ | `.pr-menu.pr-menu--end.ds-chat-menu`, `.ds-chat-menu-head` | El menú de acciones del DS (§63-64): proveedor (`menuitemradio`), Nueva conversación, Historial, Uso de esta conversación, Configuración de la conexión. |
| Historial | `.ds-chat-hist`, `.ds-chat-hist-item`, `.is-current`, `.ds-chat-hist-open`, `.ds-chat-hist-title`, `.ds-chat-hist-when`, `.ds-chat-hist-acts`, `.ds-chat-hist-empty` | Segunda vista del menú, con «‹ Historial» arriba. Agrupado por fecha con `.pr-menu-label`. Renombrar y borrar aparecen al pasar o con foco; en táctil, siempre. Solo conversaciones del esquema activo. |
| Aviso | `.ds-chat-banner[data-kind]` | `warn` (requiere reconectar, tope alcanzado), `error`, sin atributo = informativo. Por fondo, nunca por borde. Lleva su acción. |
| Mensajes | `.ds-chat-msg.is-user`, `.is-assistant`, `.is-streaming`, `.is-error`, `.ds-chat-stopped` | Usuario: burbuja a la derecha. Asistente: sin burbuja, a todo el ancho. Error del turno: fondo rojo suave y Reintentar. |
| Markdown | `.ds-chat-md` | Párrafos, listas, títulos chicos, código, citas (borde izquierdo neutro: la excepción declarada en «No permitido — borde de un solo lado») y tablas compactas con scroll propio. Siempre sanitizado (`sanitize-html`). |
| Registro | `.ds-chat-ref` | Registro nombrado en la respuesta: link a su ficha del front. |
| Chip de tool | `.ds-chat-tool[data-state]`, `.ds-chat-tool-name`, `.ds-chat-tool-res`, `.ds-chat-tool-st`, `.ds-chat-tool-detail` | `<details>` nativo: se pliega con teclado sin JS. `running` (puntos animados, ícono `ph-circle-notch`), `ok` (`ph-check-circle`, resultado resumido: «12 filas»), `error` (fondo rojo suave, `ph-warning-circle`). |
| Tarjeta | `.ds-chat-card`, `.ds-chat-card-src`, `.ds-chat-card-kicker`, `.ds-chat-card-rows`, `.ds-chat-card-foot` | Resultado «desde YiQi ERP». Adentro va `.ds-chat-card-rows` o `.ds-dl`. |
| Confirmación | `.ds-chat-confirm[data-state]`, `.ds-chat-outcome`, `.ds-chat-spin` | `pending` → `running` (botones deshabilitados, «Creando…») → `done` / `cancelled` / `error`. El estado lo dice la línea de resultado, que reemplaza a los botones. |
| Cargando | `.ds-chat-typing` (tres puntos), `.ds-chat-skel` + `.skeleton-line` | Puntos: el modelo está pensando y todavía no llegó texto. Esqueleto: se está abriendo una conversación del historial. |
| Vacío | `.empty-state` + `.ds-chat-suggest` | Título, una línea y tres preguntas de ejemplo. Desconectado: `.empty-state[data-kind="neutral"]` con Conectar y Usar YiQi. |
| Pie | `.ds-chat-foot`, `.ds-chat-context`, `.ds-chat-ctx`, `.ds-chat-ctx-label`, `.ds-chat-ctx-x`, `.ds-chat-composer`, `.ds-chat-input`, `.ds-chat-send`, `.is-stop`, `.ds-chat-note` | Ver reglas. |
| Iframe | `.ds-chat-frame` | Cuerpo del proveedor «YiQi»: reemplaza a `.ds-chat-body` y el pie se esconde. |
| Isotipo | `.ds-chat-q` | La Q de YiQi como máscara: toma el color del texto. |

### Reglas

- **Las escrituras pasan siempre por la tarjeta de confirmación.** Confirmar lo dispara la UI, con
  `confirmar=true`; nunca el modelo, aunque el usuario escriba «sí». Botones reales: `.btn-ghost`
  para Cancelar y `.btn-solid` para Confirmar.
- **El composer crece con el texto** hasta ~8 renglones (168 px) y después hace scroll. Con
  `field-sizing: content` donde existe; donde no, la app copia `scrollHeight` a `height` en cada
  `input`. Enter envía, Shift+Enter hace salto de línea (y nada durante una composición IME).
- **Enviar y detener son el mismo botón.** Mientras responde: `.is-stop`, ícono `ph-stop` y
  `aria-label="Detener"`. Deshabilitado si el textarea está vacío. Al detener, el texto que llegó
  queda y abajo va `.ds-chat-stopped` («Detenido por ti»).
- **El aviso de costos va siempre** con el proveedor del usuario: «Usa tu cuenta de {proveedor}. Los
  costos los cobra {proveedor}». Con «YiQi» no hay pie.
- **Contexto de pantalla:** un chip por cosa que el usuario está viendo, con nombre legible y una ×
  para quitarlo. Se manda como contexto, sin datos.
- **Desconectado y requiere reconectar no son errores.** Desconectado: estado vacío neutral con
  Conectar. 401 del proveedor: aviso `warn` «Requiere reconectar» con su botón; la conversación
  queda visible y el composer se deshabilita. Un error del turno (529, red) va en el mensaje, con
  Reintentar.
- **Proveedor «YiQi»:** `.is-frame`, `data-prov="yiqi"` y `<iframe class="ds-chat-frame">` en lugar
  del cuerpo. Encabezado, menú ⋯ y selector de proveedor siguen siendo del panel. Mientras
  YiQi-WebChat no hable el mismo protocolo, sin chips de tool, tarjetas ni contexto.
- **Accesibilidad.** `<aside aria-label>` no modal. El cuerpo es `role="log"` con
  `aria-live="polite"`: anuncia cada mensaje nuevo. El mensaje que llega por streaming lleva
  `aria-busy="true"` y `.is-streaming` hasta el evento `done`, para que el lector no lo lea palabra
  por palabra. `.ds-chat-sr` (`role="status"`) anuncia lo que no es texto: «Consultando Ventas por
  mes», «Respuesta lista». Foco visible en todo con el anillo del DS (el composer lo muestra en la
  caja entera con `:focus-within`). Escape cierra el menú; el panel se cierra con su × o con Ctrl+I.
- **Movimiento:** con `prefers-reduced-motion` se apagan puntos, cursor, pulso y spinner.

### Para el frontend

El panel vive en el app shell, fuera de la página: el estado abierto/cerrado sobrevive a la
navegación. Al abrir en escritorio, `.has-chat` en `<html>`; `--chat-w` se guarda en `localStorage`.
Los eventos del stream (`text_delta`, `tool_start`, `tool_end`, `confirm_required`, `done`, `error`)
se dibujan así: `tool_start` → `.ds-chat-tool[data-state="running"]`; `tool_end` → `ok` o `error`
con el resumen en `.ds-chat-tool-res`; `confirm_required` → `.ds-chat-confirm[data-state="pending"]`;
`text_delta` → texto en el `.ds-chat-msg.is-assistant.is-streaming`; `done` → se sacan
`.is-streaming` y `aria-busy`.


## 72. Temas *(beta desde v1.2.8.107; un tema para los dos modos desde v1.2.8.115)*

En el menú de la cuenta, «Apariencia» abre un panel lateral donde el usuario elige un tema, y el modo (claro, oscuro o sistema) cambia entre la versión clara y la oscura de ese mismo tema. Beta: en prueba en Analytics Pro, no se anuncia a las apps.

| Tema | Claro | Oscuro |
|---|---|---|
| YiQi | El DS tal cual, sin `data-tema` | El DS tal cual |
| Kraft | Papel `#e7dfd1`, tarjetas `#f3eee4`, acento cian de YiQi (hereda, no declara acento) | Marrón poco saturado `#1c1a16`, acento cian de YiQi |
| Concreto | Como YiQi (solo oscuro, v1.2.8.125) | Gris casi neutro `#262624`, acento cian de YiQi |
| Plasma | Violeta claro, acento ciruela | Violeta oscuro, acento rosado |
| Neutro | Como YiQi (solo oscuro) | Negro puro `#000000`, texto `#ececec`, acento cian de YiQi |
| Silicio | Como YiQi (solo oscuro) | Azul de oblea `#151d28`, acento cian de YiQi |
| Grafito | Como YiQi (solo oscuro) | Gris lápiz `#26282b`, acento cian de YiQi |
| Volt | Neutro, acento violeta `#5b42d7` (menos saturado desde v1.2.8.125) | Negro, acento lima `#bdd864` |

**Reglas**
- Un tema que de día no se distingue de YiQi es solo de noche: Concreto, Neutro, Grafito y Silicio. En el panel la lista va en dos grupos, Día y Noche (`.ds-tema-grupo`, `[data-tema-modo]`): tocar un tema pone ese tema y ese modo; los solo de noche van solo en Noche. «Sistema» vuelve a YiQi, que sigue al teléfono. Acero salió en v1.2.8.125 por lo mismo; quien lo tenía guardado pasa a Concreto.
- El acento nunca es rojo, ámbar ni verde: son los estados, y los estados no cambian con el tema.
- Si un acento no se lee sobre claro, cambia de color en vez de oscurecerse (Volt: lima de noche, violeta de día).
- La Q del logo sigue cian en todos los temas.
- Los valores viven en `styles.css` como bloques fijos `html[data-tema="…"]`. No se edita un valor suelto.

**Panel.** Apariencia lleva arriba el modo con íconos (`.range-filter.ds-modo`) y debajo la lista de temas (`.ds-tema-list`): cada tema es solo su nombre (`.ds-tema-opt[data-tema-opcion]`) y la app es la vista previa. El elegido lleva fondo `--bg-soft` y la marca «En uso». En los temas oscuros, `--bg-soft` va un escalón más claro que `--tile-bg` (contraste ≥ 1,12 entre los dos); si queda igual, la opción elegida no se distingue del panel (v1.2.8.116). Al tocar se aplica y se guarda. En todas las apps es igual: el ítem «Apariencia» del menú de la cuenta abre un panel lateral derecho (`.modal-backdrop--side`), así la pantalla de atrás sirve de vista previa. En me2 la fila «Tema» sale del menú de la cuenta. Al pasar el mouse, solo el botón del tema muestra su fondo y el nombre en su acento (`.ds-tema-pv[data-tema-pv]`, que toma los colores de los mismos bloques de tema); al hacer clic se aplica a toda la app.

**Componente.** En una app con `styles.css` y `yiqi-runtime.js` del CDN: `<yiqi-apariencia></yiqi-apariencia>` más `<script src="https://diguardia.github.io/yiqi-imagen/components/apariencia.js" defer></script>`. Los temas y sus nombres salen de `YiQi.temas` y `YiQi.temaNombres`: un tema, un nombre o un color nuevos se cambian en yiqi-imagen y llegan solos. Sin el componente: `YiQi.setTema('kraft')`.

**Abrir el panel.** Un botón con `data-apariencia-abrir` abre el panel lateral armado por `apariencia.js` (título, ×, `<yiqi-apariencia>` y Listo; cierra con Listo, ×, Esc o clic afuera). Así lo usan el catálogo y el showcase, con un `.btn-icon` con ícono de paleta en la barra de arriba (v1.2.8.118).

**En el celular.** Arriba del drawer va el esquema (`.sb-schema`, «Esquema» como en me2), que despliega los esquemas del usuario con un buscador arriba (`.sb-schema-search`); cada módulo es un `.nav-group-head` que abre su `.nav-sublist` sin cerrar el menú. La navegación va en la barra inferior (`.ds-bottomnav--app`: Inicio, Favoritos, Buscar, Avisos y Menú); «Menú» lleva `data-nav-toggle` y abre el drawer, que no repite Inicio ni el buscador. Con la barra, la hamburguesa se oculta sola. La cuenta va al pie del drawer (§35, `.sb-account`): una fila con avatar, nombre y mail que despliega ahí mismo Apariencia, Preferencias y Cerrar sesión; el idioma va en Preferencias. Apariencia abre el panel de temas como hoja desde abajo. El chat de IA se abre con `.ds-chat-fab`, botón flotante abajo a la derecha con la marca del asistente (círculo `--mcp`, globo `.ds-chat-mcp` en blanco, 52 px como el `.ds-fab`): sube sobre la `.ds-bottomnav` y, si hay `.ds-fab`, se apila arriba con 64 px de aire (más de un diámetro). Oculto arriba de 980 px (v1.2.8.124). Desde v1.2.8.128 se arrastra: al soltarlo va al borde izquierdo o derecho más cercano, como con un imán, y queda a esa altura; sube hasta 16 px debajo de la barra superior y no baja de su lugar de siempre. Menos de 6 px de recorrido es un toque y abre el chat. Recuerda el lugar en el teléfono. La conducta la pone `yiqi-runtime.js`; una app que no lo carga la repite con la misma regla.

**En vivo.** El runtime escucha el evento `storage`: si otra pestaña o un iframe de la misma página cambia el tema, se aplica sin recargar (v1.2.8.123).

**Barras de datos y de progreso** (`.progress-fill`, `.load-progress-fill`, `.hourly-bar-fill`, `.branch-fill`, `.wl-bar`, `.mockup-bar-fill`, `.ds-dropzone-progress`) usan `--chart-accent`, igual que los gráficos: de noche, el cian apagado (v1.2.8.125).

**Gráficos.** El color principal de un gráfico (la serie única, la barra destacada, la línea, la primera porción de una torta) es `--chart-accent`, no `--cyan`. Vale `var(--cyan)`, salvo de noche con el cian de la marca (YiQi, Kraft, Concreto, Acero, Neutro, Grafito y Silicio), donde es `#41adc8`: `#00ccff` en superficies grandes encandila. Las barras comunes siguen en `--cyan-chart-bar` y las áreas en `--cyan-chart-line`, que de noche se apagan igual. Botones, links, KPI y la Q siguen con `--cyan` (v1.2.8.121).

*YiQi ERP · Design System v1.2.8.133 · Última actualización: 10/12/2026*
*Reemplaza todas las versiones anteriores de yiqi-design.md*
