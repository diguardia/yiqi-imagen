# YiQi Design System — Master Recipe + Prompt

Versión del DS: la que publica `styles.css` en el token `--ds-version` (al escribir esta receta, v1.2.8.128 · 02/12/2026).

La fuente de verdad del estilo es `styles.css`, publicado en
`https://diguardia.github.io/yiqi-imagen/styles.css`. Este documento **no la
reemplaza ni la resume**: es la receta para consumirla en:
- Generación de UI con IA
- Implementación manual
- Estandarización cross-producto

**Ante cualquier diferencia entre este documento y `styles.css`, manda la hoja.**
Los tokens, los componentes y el detalle de cada regla están en `yiqi-design.md`, la guía maestra, que se copia junto con esta receta.

---

## 0 · Modo de uso

Este documento es ejecutable. Cumple 3 funciones:

1. Design System (reglas y piezas que se usan)
2. Receta estructural (qué construir)
3. Prompt operativo (cómo generarlo con IA)

**Regla:** no inventar estilos fuera de lo que publica `styles.css`. Este
documento define qué construir y con qué piezas; los valores los define la hoja.

---

## 1 · Prompt Maestro (usar directamente con IA)

Vas a actuar como un experto en UI implementando estrictamente el YiQi Design System.

**Contexto obligatorio:**
- La fuente de verdad del estilo es `styles.css` del CDN; `yiqi-design.md` documenta cada pieza; este documento es la receta
- No inferir estilos fuera de lo que la hoja publica
- Logo YiQi siempre SVG inline (nunca `<img>`)

**Objetivo:** generar un HTML interactivo autocontenido siguiendo esta receta y el DS.

**Reglas estrictas:**
- Cargar `styles.css` y `yiqi-runtime.js` del CDN (§14). No reescribir sus estilos ni su JS
- Solo usar variables CSS (no colores hardcodeados). No inventar tokens
- Tipografía: Plus Jakarta Sans (`--display`) → títulos y heroes · Inter (`--sans`) → UI · IBM Plex Mono (`--mono`) → kickers, IDs y datos
- Spacing múltiplos de 4
- **Filosofía borderless:** cards, paneles, KPIs, badges y tags sin `border`. La profundidad sale del fondo y de `box-shadow`
- **Borde de un solo lado: prohibido** (`border-left`/`border-top` de acento). El énfasis va con fondo tonal (`--cyan-soft`, `--amber-soft`…)
- **Campos:** `.ds-input`, `.ds-select` y `.ds-textarea` del DS: fondo velado, sin borde visible, 36 px de alto
- **Radios por rol**, nunca un número suelto: `--radius-card`, `--radius-field`, `--radius-control`, `--radius-item`…
- **Fondo plano en apps** — `body { background: var(--bg) }` lo pone `styles.css`; no se escribe fondo. Radiales y grilla solo en la website
- `data-theme="system"` en `<html>` — nunca "dark" ni "light" hardcodeado. El tema y el modo los maneja `yiqi-runtime.js`
- Responsive obligatorio (≤ 980 px celular, ≤ 720 px tarjetas en lugar de tablas)
- Todo KPI visible debe declarar origen validable: módulo + campo(s) + agregado/fórmula + período
- Si un KPI es derivado o una cuenta compuesta, la ayuda contextual debe explicar fórmula/composición en lenguaje funcional
- Si no hay fuente real disponible, el KPI debe mostrarse como "No disponible" o "Dato de ejemplo" (nunca como real)

**Output:**
- 1 archivo HTML completo con `<head>` incluido
- Sin errores · Sin dependencias rotas
- No explicar nada · No texto fuera del HTML

---

## 2 · Receta estructural (Informe estándar)

**Layout base:**
- Topbar sticky: `--topbar-h` (48 px)
- Sidebar con navegación: `--sidebar-w` (232 px); colapsado en riel, `--sidebar-w-collapsed` (56 px)
- Contenido: `.content`, con tope `--content-max` (1200 px) para páginas de lectura. Pantallas de trabajo (tablero, listas, ficha, edición) con `.content.is-full`; configuración y preferencias con `.content.is-narrow` (720 px)

**Secciones obligatorias:**
1. Contexto
2. Resumen (KPIs)
3. Distribución (donut charts)
4. Histórico (línea 12 meses)
5. Análisis (insights + embeds)
6. Detalle (tabla)

**Componentes obligatorios:**

Topbar:
- Logo YiQi (SVG inline)
- Cliente + Período
- Botón de Apariencia (`data-apariencia-abrir`, ícono de paleta): abre el panel de temas y modo
- CTA: "Reserva tu demo"

Sidebar:
- Scroll-spy
- Navegación por secciones

KPI cards (borderless — fondo y sombra):
- accent-cyan · accent-green · accent-amber · accent-muted
- cada card KPI debe incluir línea de fuente o ayuda contextual auditable

Charts: Chart.js con colores desde CSS vars; la serie principal en `--chart-accent` (§11)

Tabla: `.data-table` sortable + filtrable + estado vacío. En el celular, `.ds-cardlist` (§5)

---

## 3 · Contrato de datos

Excel requerido. Columnas obligatorias:

| Columna | Tipo |
|---|---|
| titulo | string |
| sprint | YYYYMM |
| BL | string |
| sector | string |
| tipo | bug \| mejora \| soporte |
| estado | creado \| en_progreso \| resuelto |
| esfuerzo | number |

Opcionales: prioridad · responsable · fecha_creacion · fecha_cierre

---

## 4 · JS: `yiqi-runtime.js`

No se copia JS de tema, tabla ni scroll-spy en cada archivo: lo trae `yiqi-runtime.js` del CDN (§18).

```html
<script src="https://diguardia.github.io/yiqi-imagen/yiqi-runtime.js"></script>
```

- **Tema y modo:** se aplican solos al cargar el script, sin flash. `YiQi.setTheme('dark' | 'system' | 'light')` cambia el modo; `YiQi.setTema('kraft')` el tema (beta). El panel de Apariencia es `<yiqi-apariencia>`, de `components/apariencia.js`
- **Tabla:** `YiQi.initSortable(tabla)` — asc → desc → orden original
- **Scroll-spy:** `YiQi.initScrollSpy({ sections, navItems })`
- **Menú del celular, botón del chat, copiar:** se conectan solos por clase o atributo (§5, §18). Apariencia la arma `components/apariencia.js`

```js
document.addEventListener("DOMContentLoaded", () => {
  YiQi.initSortable(document.querySelector('.data-table'));
  YiQi.initScrollSpy({ sections: '.section', navItems: '.nav-link' });
  renderCharts(); // propio del informe
});
```

---

## 5 · Responsive

| Breakpoint | Comportamiento |
|---|---|
| > 980 px | Sidebar fijo (o riel) · layout completo |
| ≤ 980 px | Celular: barra inferior `.ds-bottomnav--app` (Inicio, destinos y «Menú»). «Menú» (`data-nav-toggle`) abre el sidebar como cajón; con la barra no hay hamburguesa. La topbar lleva solo el logo |
| ≤ 720 px | Las tablas pasan a tarjetas (`.ds-cardlist`). Las pestañas de una pantalla de configuración que no entran pasan a lista (`.ds-navlist`) |
| ≤ 420 px | Celular chico — todo apilado |

En el celular:
- **Cajón:** arriba el esquema (`.sb-schema`, con buscador); los módulos se despliegan (`.nav-group-head` + `.nav-sublist`); la cuenta va al pie (`.sb-account`)
- **Botón de acción:** `.ds-fab`, uno por pantalla
- **Chat de IA:** `.ds-chat-fab`, abajo a la derecha, arriba de la barra y del `.ds-fab`. Se arrastra y se pega al borde más cercano
- **Pantalla interna:** `.ds-appbar`, con la vuelta atrás a la izquierda
- **Campos:** 16 px en pantallas táctiles (`--fs-input-touch`), si no el iPhone hace zoom

Mobile fix obligatorio:
```css
.app-layout, .content, .card, .panel,
.kpi-grid, .table-wrap { min-width: 0; }
img, svg { max-width: 100%; }
```
El scroll horizontal de la página lo corta `styles.css` (`body { position: relative; overflow-x: clip }`); no hace falta repetirlo.

---

## 6 · Layout shell (HTML mínimo)

```html
<html data-theme="system" lang="es">
<head>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://diguardia.github.io/yiqi-imagen/styles.css">
  <script src="https://diguardia.github.io/yiqi-imagen/yiqi-runtime.js"></script>
</head>
<body>
  <header class="topbar app-topbar">
    <!-- .topbar-l: logo SVG · .topbar-c · .topbar-r: Apariencia y cuenta -->
  </header>
  <div class="app-shell">
    <nav class="sidebar" id="app-sidebar"><!-- navegación --></nav>
    <div class="nav-overlay"></div>
    <main class="content">
      <div class="kpi-grid"><!-- cards borderless --></div>
    </main>
  </div>
  <nav class="ds-bottomnav ds-bottomnav--app" aria-label="Navegación">
    <!-- destinos + <button class="ds-bottomnav-item" data-nav-toggle aria-controls="app-sidebar">Menú</button> -->
  </nav>
</body>
```

Plantilla completa del celular: `examples/shell-mobile.html` (§35 del catálogo).

---

## 7 · Fondo de pantalla

**Apps (ERP, dashboards, informes, paneles): fondo plano, y no se escribe.** `styles.css`
ya pone `body { background: var(--bg) }`; adapta por tema. Un `body { background }` propio
en la app es un parche local: si hace falta otra cosa, se agrega al DS.

> v1.2.8.62 — esta sección decía "solo radiales" para dashboards, con los rgba a mano,
> mientras `styles.css` ponía el fondo plano. El frontend del ERP copió las radiales
> (`styles/yiqi-app-shell.css`). Decidido el 09/10/2026: plano.

**Landing, leads, sitio web — radiales + grilla** (solo la website; no es del DS):
```css
body {
  background:
    radial-gradient(circle at 72% 8%, rgba(0,204,255,.07), transparent 28%),
    radial-gradient(circle at 12% 60%, rgba(0,204,255,.04), transparent 22%),
    linear-gradient(rgba(255,255,255,.018) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.018) 1px, transparent 1px),
    var(--bg);
  background-size: auto, auto, 52px 52px, 52px 52px, auto;
}
html[data-theme="light"] body {
  background:
    radial-gradient(circle at 72% 8%, rgba(0,159,199,.06), transparent 28%),
    radial-gradient(circle at 12% 60%, rgba(0,159,199,.04), transparent 22%),
    linear-gradient(rgba(0,0,0,.032) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,0,0,.032) 1px, transparent 1px),
    var(--bg);
  background-size: auto, auto, 52px 52px, 52px 52px, auto;
}
```


## 8 · Tokens

Los tokens están en `yiqi-design.md` §1, que se copia junto con esta receta, y su fuente es el `:root` de `styles.css`. Esta receta ya no los repite: la copia que tenía se quedaba atrás de la hoja.

Los que más se usan:
- Fondos: `--bg`, `--bg-elev`, `--bg-elev-2`, `--card-bg`, `--tile-bg`, `--bg-soft`
- Texto: `--text`, `--muted`, `--muted-2`
- Acento: `--cyan` (único acento), `--cyan-soft`, `--cyan-night` (foco); estados `--green`, `--red`, `--amber` y sus `-soft`
- Gráficos: `--chart-accent` (de noche, el cian apagado)
- Asistente de IA: `--mcp`, `--mcp-soft` (terracota, igual en los dos temas)
- Radios por rol: `--radius-panel`, `--radius-card`, `--radius-block`, `--radius-item`, `--radius-field`, `--radius-button`, `--radius-control`
- Medidas: `--topbar-h`, `--sidebar-w`, `--content-max`, `--fs-body`, `--fs-meta`, `--fs-caption`
- Capas: `--z-*` (§6.9 de la guía); velo: `--scrim`

---

## 9 · Tipografía

- **Plus Jakarta Sans (`--display`)** → títulos, heroes, headings grandes y cifras de KPI
- **Inter (`--sans`)** → UI, body, labels, botones, headings de card (600, -.02em)
- **IBM Plex Mono (`--mono`)** → kickers, IDs y datos

Interlineado de UI compacto (1.4). Escala del texto: `--fs-body` 13, `--fs-meta` 12, `--fs-caption` 11.

---

## 10 · Componentes base

Se usan las clases de `styles.css`, documentadas en `yiqi-design.md` y en el catálogo. No se reescriben sus valores.

**Reglas que no se negocian:**

- **Borderless por defecto.** La profundidad se construye con elevación de fondo y `box-shadow`. Los campos tampoco llevan borde visible: se marcan por un fondo velado.
- **Borde de un solo lado: prohibido.** Nada de `border-left` de acento en callouts, notas o cards. Única excepción: la cita (`blockquote`) en texto corrido, neutra.
- **El estado activo se marca con fondo tonal** (`--cyan-soft`), nunca con anillo.
- **El anillo de color es solo para foco**, con `:focus-visible` (teclado), nunca `:focus`. Color `--cyan-night`.
- **Contraste del foco ≥ 3:1** (WCAG 2.2 §1.4.11).
- **Hover solo con `@media (hover: hover)`**: en táctil no queda pegado.

### Kit de panel

Para dashboards y paneles gerenciales, el canónico ya trae: `.statusbar` + `.ldot`, `.sidebar-tools`, navegación en tabs (`.app-shell.nav-tabs` / `.tab-item` / `.btn-layout`), acordeón de fuente de datos (`.src-*`), ranking con barra (`.branch-list`), watchlist tonal (`.wl-bar` / `.tone-*`), card clickeable, estados sin dato (`.kpi-na`, `.trend-empty`), carrusel de KPIs (`.more-kpis`), tarjeta de tablero (`.panel--tile`), tabla compacta (`.data-table--compact`) y paginación (`.ds-pagination`). **No reimplementarlos.**

---

## 11 · Charts

- type: doughnut · cutout: 68% · legend custom
- Colores desde CSS vars (nunca hex hardcodeado). La serie principal (serie única, barra destacada, línea, primera porción) va en `--chart-accent`, no en `--cyan`: de noche es el cian apagado. Botones, links y KPI siguen con `--cyan`
- Las barras de datos y de progreso también usan `--chart-accent`
- Ordenar las porciones de mayor a menor (función propia del informe, por ejemplo `sortDonutDesc()`)
- Al cambiar de tema, se vuelven a pintar con los tokens nuevos

---

## 12 · Branding

- Nombre: **YiQi** (Y y Q mayúsculas)
- CTA: **"Reserva tu demo"**
- Interfaz (ERP, apps, sitio, ayuda): español neutro, con tuteo y sin regionalismos
- Logo SVG inline obligatorio (nunca `<img>`)

---

## 13 · Versionado

Incluir en el footer o en la barra de estado la versión del DS, **leída, nunca escrita a mano**:

```html
© 2026 YiQi S.A. · [Nombre entregable] · <span data-ds-version="DS v{v}"></span>
```

`{v}` se completa con el token `--ds-version` de `styles.css`, que viaja con la hoja y no necesita red. Un número escrito a mano envejece solo.

```js
const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-version').trim().replace(/^["']|["']$/g, '');
document.querySelectorAll('[data-ds-version]').forEach(el => { el.textContent = el.dataset.dsVersion.replace('{v}', v); });
```

---

## 14 · Dependencias

**Modo estándar:**
```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://diguardia.github.io/yiqi-imagen/styles.css">
<script src="https://diguardia.github.io/yiqi-imagen/yiqi-runtime.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
```

**Iconos** (Phosphor 2.1.1, el set del DS):
```html
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css">
```

---

## 15 · Output contract

El HTML final debe:
- Renderizar correctamente, en claro y en oscuro
- Ser responsive, con la navegación del celular (§5)
- No tener errores JS
- Mantener consistencia visual DS
- Ser reutilizable para cualquier cliente

---

## 16 · Convención de archivo

`[nombre]-v1_0_0.html` (puntos → guiones bajos)

---

## 17 · Regla crítica final

Si algo no está definido:
→ NO inventar
→ Buscarlo en `yiqi-design.md` y en el catálogo; si no está, usar el criterio mínimo de este documento y pedir que se sume al DS

---

## 18 · YiQi Runtime (JS compartido)

```html
<script src="https://diguardia.github.io/yiqi-imagen/yiqi-runtime.js"></script>
```

Reemplaza el bloque de JS que antes se copiaba en cada archivo. API global:

```js
// Tema y modo
YiQi.setTheme('dark' | 'system' | 'light')  // modo; persiste en localStorage
YiQi.getTheme()                              // modo guardado
YiQi.setTema('kraft')                        // tema (beta); YiQi.temas lista los disponibles

// Toast
YiQi.toast('Guardado', 'success')            // types: success | error | warning | info
YiQi.toast('Error al cargar', 'error', 5000) // duration en ms (default 3000)

// Tabla sorteable
YiQi.initSortable(document.querySelector('.mi-tabla'))
// Asc → desc → orden original; números es-AR; fechas d/m/aaaa; .col-status ordena por estado.

// ScrollSpy (nav activo por sección)
YiQi.initScrollSpy({
  sections:  '.section',     // selector o NodeList
  navItems:  '.nav-item',    // selector o NodeList
  threshold: 0.25            // opcional
})

// Copiar al portapapeles: botones con [data-ds-copy] (YiQi.copy)

// Formatters
YiQi.fmt.currency(1500000)   // → $ 1.500.000
YiQi.fmt.number(12345)       // → 12.345
YiQi.fmt.percent(12.3)       // → 12,3 %
YiQi.fmt.date('2026-04-30')  // → 30/04/2026
YiQi.fmt.dateShort(new Date) // → 30 abr
```

Se conectan solos, por clase o atributo:
- **Menú del celular:** `.nav-hamburger` o `[data-nav-toggle]` + `.sidebar` + `.nav-overlay`
- **Esquema y cuenta del cajón:** `.sb-schema-row`, `.sb-account-row`
- **Botón del chat:** `.ds-chat-fab` se arrastra y recuerda dónde quedó

El panel de Apariencia no es del runtime: lo arma `components/apariencia.js`, que conecta los botones con `[data-apariencia-abrir]`.

El tema se inicializa automáticamente al cargar el script (sin esperar DOMContentLoaded),
eliminando el flash de tema incorrecto.

---

*YiQi ERP · Design System · Master Recipe · actualizada para v1.2.8.128 · 02/12/2026*
