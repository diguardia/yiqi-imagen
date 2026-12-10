/**
 * YiQi Runtime — v1.2.8.132
 * Utilidades JS compartidas para entregables HTML standalone.
 *
 * Uso:  <script src="/system/sdk/yiqi-runtime.js"></script>
 * API:  window.YiQi  (disponible globalmente)
 *
 * Módulos:
 *   YiQi.setTheme(v)          — toggle 3 pasos: 'dark' | 'system' | 'light'
 *   YiQi.getTheme()           — preferencia guardada
 *   YiQi.resolveTheme(v)      — resuelve 'system' al tema real del OS
 *   YiQi.cycleTheme()         — avanza Oscuro → Sistema → Claro → Oscuro
 *   YiQi.setTema(nombre)      — beta: tema para los dos modos (data-tema)
 *   YiQi.getTema()            — beta: tema guardado
 *   <yiqi-apariencia>         — beta: el panel, en components/apariencia.js
 *   YiQi.upgradeThemeToggles()— shim: cambia el toggle de 3 pasos por el de 1
 *   YiQi.toggleTheme()        — alterna claro/oscuro (atajo ⌘⇧L / Ctrl+Shift+L)
 *   YiQi.shortcuts.enabled(id)— ¿el atajo está prendido? ('theme', 'menu'…)
 *   YiQi.shortcuts.set(id,on) — prende o apaga un atajo ('all' = todos)
 *   YiQi.toast(msg, type?)    — notificación flotante
 *   YiQi.initSortable(el)     — tabla HTML sorteable por columna
 *   YiQi.initScrollSpy(opts)  — nav activo por scroll
 *   YiQi.fmt.currency(n)      — $ 1.234.567,89 (ARS)
 *   YiQi.fmt.number(n)        — 1.234.567
 *   YiQi.fmt.percent(n)       — 12,3 %
 *   YiQi.fmt.date(d)          — 30/04/2026
 *   YiQi.fmt.dateShort(d)     — 30 abr
 *   YiQi.copy.text(str)       — copia al portapapeles → Promise<bool>
 *   YiQi.copy.init()          — engancha [data-ds-copy] (auto al cargar)
 *   YiQi.picker.set(el,v)     — desplegable .ds-picker: fija el valor
 *   YiQi.picker.value(el)     — valor actual del desplegable
 *   YiQi.step.sync(root?)     — campo numérico .ds-input-step: apaga − / + en el mínimo y el máximo
 *
 * © 2026 YiQi S.A. — DS v1.2.8
 */

(function (global) {
  'use strict';

  /* ── CONSTANTES ─────────────────────────────────────────── */
  var STORAGE_KEY = 'yiqi-theme';
  var _mq = window.matchMedia('(prefers-color-scheme: dark)');

  /* ── El tema tambien viaja en cookie ──────────────────────────────
     localStorage es POR ORIGEN: lo que elige el visitante en
     yiqi.com.ar no es legible desde ayudaerp.yiqi.com.ar, que es otro
     origen. Resultado: cruzabas del sitio a la ayuda y el tema se
     perdia — no porque no se guardara, sino porque la ayuda no podia
     leerlo.

     Una cookie con domain=.yiqi.com.ar si cruza subdominios. Se escribe
     ademas del localStorage, no en su lugar: el localStorage sigue
     siendo la fuente dentro de cada origen (mas rapido, sin viajar en
     cada request) y la cookie es el puente entre subdominios.

     El dominio se deriva del host, asi que en localhost, en un preview
     de Azure o en un archivo local no se escribe nada y no molesta.
     12/08/2026. */
  var COOKIE_KEY = 'yiqi-theme';
  /* El dominio se reconoce explicito en vez de derivarse del host: adivinar
     el dominio registrable a partir de los puntos falla con TLDs de dos
     partes como .com.ar. Si algun dia hay otro dominio, se agrega aca. */
  var COOKIE_DOM = (function () {
    var m = (location.hostname || '').match(/(^|\.)(yiqi\.com\.ar)$/);
    return m ? '.' + m[2] : null;   // null en localhost, IP, previews y file://
  })();

  function guardarCookieTema(v) {
    if (!COOKIE_DOM) return;
    try {
      document.cookie = COOKIE_KEY + '=' + encodeURIComponent(v) +
        ';domain=' + COOKIE_DOM + ';path=/;max-age=31536000;SameSite=Lax';
    } catch (e) {}
  }

  function leerCookieTema() {
    try {
      var m = document.cookie.match(/(?:^|;\s*)yiqi-theme=([^;]*)/);
      var v = m ? decodeURIComponent(m[1]) : null;
      return (v === 'dark' || v === 'light' || v === 'system') ? v : null;
    } catch (e) { return null; }
  }

  /* ══════════════════════════════════════════════════════════
     1. TEMA — 3 pasos: Oscuro · Sistema · Claro
     ══════════════════════════════════════════════════════════ */

  /**
   * Resuelve 'system' al tema real según el OS.
   * 'dark' y 'light' pasan directo.
   */
  function resolveTheme(v) {
    return v === 'system' ? (_mq.matches ? 'dark' : 'light') : v;
  }

  /** Aplica data-theme al <html>. */
  function applyTheme(v) {
    document.documentElement.dataset.theme = resolveTheme(v);
    applyTema();
  }

  /* ── Temas · beta (v1.2.8.115) ─────────────────────────────────────
     El usuario elige un tema (Preferencias › Apariencia) y el modo claro u
     oscuro cambia entre la versión clara y la oscura de ese mismo tema. Se
     guarda en 'yiqi-tema' y se pone en <html> como data-tema. YiQi es el DS
     tal cual: sin data-tema. */
  var TEMA_KEY = 'yiqi-tema';
  var TEMA_NOMBRES = { 'yiqi': 'YiQi', 'kraft': 'Kraft', 'concreto': 'Concreto', 'neutro': 'Neutro', 'silicio': 'Silicio', 'grafito': 'Grafito', 'plasma': 'Plasma', 'volt': 'Volt' };
  /* Orden del menú: YiQi primero (predeterminado), después la familia del cian de más
     cálido a más frío, y al final los de otro acento. */
  var TEMAS = ['yiqi', 'kraft', 'concreto', 'neutro', 'grafito', 'silicio', 'plasma', 'volt'];
  /* v1.2.8.125: estos cuatro son variantes de noche; de día se ven como YiQi (Acero sale: no se distinguía). */
  var TEMAS_SOLO_OSCURO = ['concreto', 'neutro', 'grafito', 'silicio'];
  function getTema() {
    var v = null;
    try { v = localStorage.getItem(TEMA_KEY); } catch (e) {}
    /* Hasta v1.2.8.114 se guardaba {dia, noche}: se toma el de noche. */
    if (v && v.charAt(0) === '{') { try { var o = JSON.parse(v); v = o.noche || o.dia; } catch (e) { v = null; } }
    if (v === 'kraft-azul' || v === 'kraft-cian') v = 'kraft'; /* nombres anteriores, hasta v1.2.8.121 */
    if (v === 'acero') v = 'concreto'; /* Acero sale en v1.2.8.125: el gris más parecido */
    return TEMAS.indexOf(v) >= 0 ? v : 'yiqi';
  }
  function applyTema() {
    var html = document.documentElement, tema = getTema();
    if (tema === 'yiqi') html.removeAttribute('data-tema'); else html.dataset.tema = tema;
  }
  function syncTemaPicker(root) {
    var t = getTema(), modo = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    (root || document).querySelectorAll('[data-tema-opcion]').forEach(function (b) {
      var m = b.dataset.temaModo; /* v1.2.8.125: opción de un grupo Día o Noche */
      b.setAttribute('aria-checked', String(b.dataset.temaOpcion === t && (!m || m === modo)));
    });
  }
  /** Fija el tema: setTema('kraft'). Vale para los dos modos. */
  function setTema(v) {
    if (TEMAS.indexOf(v) < 0) return;
    try { localStorage.setItem(TEMA_KEY, v); } catch (e) {}
    applyTema();
    syncTemaPicker();
    /* v1.2.8.125: un tema solo de noche elegido de día pasa la página a oscuro;
       si no, el usuario lo elige y no ve ningún cambio. */
    if (TEMAS_SOLO_OSCURO.indexOf(v) >= 0 && document.documentElement.getAttribute('data-theme') === 'light') setTheme('dark');
    try { document.dispatchEvent(new CustomEvent('yiqi:temachange', { detail: { tema: v } })); } catch (e) {}
  }
  /* Al tocar se aplica y se guarda. Un [data-tema-saved] cercano avisa «Guardado». */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-tema-opcion]');
    if (!b) return;
    setTema(b.dataset.temaOpcion);
    /* v1.2.8.125: en los grupos Día y Noche la opción también fija el modo. */
    if (b.dataset.temaModo === 'light' || b.dataset.temaModo === 'dark') { setTheme(b.dataset.temaModo); syncTemaPicker(); }
    var scope = b.closest('yiqi-apariencia, .modal-panel, .card, section') || document;
    var aviso = scope.querySelector('[data-tema-saved]');
    if (aviso) { aviso.textContent = 'Guardado'; clearTimeout(aviso._t); aviso._t = setTimeout(function () { aviso.textContent = ''; }, 2000); }
  });
  document.addEventListener('DOMContentLoaded', function () { syncTemaPicker(); });
  /* El tema se pone una vez y vale para los dos modos; se vuelve a aplicar
     si cambia data-theme por si otra pieza lo hubiera quitado. */
  new MutationObserver(applyTema).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  /* Otra pestaña o un iframe de la misma página cambió el tema (por ejemplo, las
     pantallas del showcase): se aplica acá también, sin recargar. */
  /* Menú del celular (§35): la cuenta, la empresa y cada módulo abren y cierran
     su lista con aria-expanded y aria-controls. */
  document.addEventListener('click', function (e) {
    var row = e.target.closest && e.target.closest('.sb-account-row, .sb-schema-row, .nav-group-head');
    if (!row) return;
    var panel = document.getElementById(row.getAttribute('aria-controls'));
    var open = row.getAttribute('aria-expanded') !== 'true';
    row.setAttribute('aria-expanded', String(open));
    if (panel) panel.hidden = !open;
  });
  window.addEventListener('storage', function (e) {
    if (e.key !== TEMA_KEY) return;
    applyTema(); syncTemaPicker();
    try { document.dispatchEvent(new CustomEvent('yiqi:temachange', { detail: { tema: getTema() } })); } catch (err) {}
  });


  /** Marca el botón activo en el toggle (.theme-opt[data-val]) y sincroniza
      el toggle de un solo botón (.theme-cycle[data-pref]). */
  function updateThemeSwitch(v) {
    document.querySelectorAll('.theme-opt').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.val === v);
    });
    document.querySelectorAll('[data-theme-cycle]').forEach(function (btn) {
      btn.dataset.pref = v;
      btn.setAttribute('aria-label', 'Tema: ' + (_THEME_LABEL[v] || v) + '. Cambiar al siguiente.');
      btn.setAttribute('title', 'Tema · ' + (_THEME_LABEL[v] || v));
      /* v1.2.8.89 — el atajo se anuncia al lector de pantalla. */
      btn.setAttribute('aria-keyshortcuts', /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '') ? 'Meta+Shift+L' : 'Control+Shift+L');
    });
  }

  /* ── Toggle de tema en un solo botón ──────────────────────────────
     Mismo ciclo de tres pasos del .theme-toggle, sin ocupar 90px con dos
     estados que nadie está usando. El orden arranca en Oscuro porque es
     el default del sistema. */
  /* ── SHIM DE MIGRACION · sacar cuando las apps esten migradas ─────
     Reemplaza el toggle de tres botones por el de uno solo, al vuelo.
     Existe porque el CDN publica CSS y conducta, no marcado: sin esto
     cada una de las 25 paginas que usan .theme-toggle habria que
     editarla a mano para ver el cambio.
     Es un puente, no un estado permanente: mientras viva, el codigo de
     la app dice una cosa y la pantalla muestra otra. Cuando el marcado
     este migrado de verdad, esta funcion se elimina. */
  var _TC_ICONS =
    '<svg class="tc-dark" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>' +
    /* "sistema" era un monitor: decia "computadora", no "sigue al tema del
       sistema, puede salir claro u oscuro". Va el circulo mitad lleno, el
       glifo estandar de automatico/contraste, que a 13px se lee. Sol y luna
       partidos se probaron y se descartaron: dos siluetas superpuestas a
       13px se emborronan. El relleno de la mitad ES el mensaje: unica
       excepcion a la familia de trazo. Necesita .tc-fill en styles.css
       porque el DS declara fill:none en el svg y el padre le gana al
       atributo del hijo. */
    '<svg class="tc-system" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path class="tc-fill" d="M12 3a9 9 0 0 1 0 18Z"/></svg>' +
    '<svg class="tc-light" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>';

  /**
   * Cambia .theme-toggle / .sb-theme-switch por .theme-cycle.
   * Idempotente: marca lo que ya convirtio.
   * Con data-theme-keep-steps en el contenedor, lo deja como esta.
   */
  function upgradeThemeToggles(root) {
    var scope = root || document;
    var n = 0;
    /* .theme-switch entra a la lista: era la unica de las cuatro formas del
       toggle que el puente no levantaba, y ademas la unica con CERO reglas
       en styles.css — cada archivo que la usa la dibuja con CSS propio. El
       header de la web es uno de esos. Canonico decidido: un solo boton que
       cicla oscuro -> sistema -> claro. */
    scope.querySelectorAll('.theme-toggle, .sb-theme-switch, .theme-switch').forEach(function (old) {
      if (old.hasAttribute('data-theme-keep-steps')) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-cycle';
      btn.setAttribute('data-theme-cycle', '');
      btn.setAttribute('aria-label', 'Cambiar tema');
      btn.innerHTML = _TC_ICONS;
      old.parentNode.replaceChild(btn, old);
      n++;
    });
    if (n) updateThemeSwitch(getTheme());
    return n;
  }
  var _THEME_ORDER = ['dark', 'system', 'light'];
  var _THEME_LABEL = { dark: 'Oscuro', system: 'Sistema', light: 'Claro' };

  /* Despues de _THEME_LABEL a proposito: upgradeThemeToggles llama a
     updateThemeSwitch, que lo lee. Con el script diferido, readyState ya
     es 'interactive' y la funcion corre en el acto. */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { upgradeThemeToggles(); });
  else upgradeThemeToggles();


  /** Avanza al siguiente paso del ciclo y devuelve el nuevo valor. */
  function cycleTheme() {
    var i = _THEME_ORDER.indexOf(getTheme());
    var next = _THEME_ORDER[(i + 1) % _THEME_ORDER.length];
    setTheme(next);
    return next;
  }

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest && ev.target.closest('[data-theme-cycle]');
    if (!btn) return;
    ev.preventDefault();
    cycleTheme();
  });

  /**
   * Cambia el tema, lo persiste y actualiza el switch.
   * @param {'dark'|'system'|'light'} v
   */
  function setTheme(v) {
    localStorage.setItem(STORAGE_KEY, v);
    guardarCookieTema(v);          // para que la eleccion cruce a los subdominios
    applyTheme(v);
    updateThemeSwitch(v);
    /* v1.2.8.89 — avisa a la app: el ERP nuevo dibuja su propio selector de
       tema y, si el cambio vino del atajo, tiene que enterarse. */
    try { document.dispatchEvent(new CustomEvent('yiqi:themechange', { detail: { preference: v, theme: resolveTheme(v) } })); } catch (e) {}
  }

  /**
   * Devuelve la preferencia guardada ('system' por defecto).
   * Orden: localStorage de este origen, y si no hay, la cookie de dominio.
   * Ese fallback es lo que hace que al entrar por primera vez a un
   * subdominio se herede el tema que el visitante ya eligio en otro.
   */
  function getTheme() {
    return localStorage.getItem(STORAGE_KEY) || leerCookieTema() || 'system';
  }

  /* Reacciona a cambios del OS cuando la preferencia es 'system'. */
  _mq.addEventListener('change', function () {
    if (getTheme() === 'system') applyTheme('system');
  });

  /* Inicialización inmediata — evita flash de tema incorrecto. */
  (function () {
    var saved = getTheme();
    applyTheme(saved);
    /* Si vino de la cookie, se copia al localStorage de este origen para que
       la proxima carga no dependa de la cookie. Y si vino del localStorage y
       todavia no hay cookie, se escribe: asi el primer visitante que ya tenia
       preferencia guardada tambien empieza a compartirla. */
    if (!localStorage.getItem(STORAGE_KEY)) {
      try { localStorage.setItem(STORAGE_KEY, saved); } catch (e) {}
    }
    if (!leerCookieTema()) guardarCookieTema(saved);
    document.addEventListener('DOMContentLoaded', function () {
      updateThemeSwitch(saved);
    });
  })();


  /* ══════════════════════════════════════════════════════════
     1b. ATAJOS DE TECLADO (v1.2.8.89)
     ══════════════════════════════════════════════════════════
     Cada atajo se puede apagar, y todos juntos también: lo pide Preferencias
     › Atajos de teclado, y lo piden las pautas de accesibilidad para las
     teclas sueltas como «/» (WCAG 2.1.4). La preferencia vive en
     localStorage 'yiqi-shortcuts' como {all, theme, menu…}: lo que no está
     guardado cuenta como prendido. La app que dibuja Preferencias escribe
     con YiQi.shortcuts.set(); la que tiene atajos propios pregunta con
     YiQi.shortcuts.enabled(id) antes de actuar.

     Cambiar entre claro y oscuro: ⌘⇧L en Mac, Ctrl+Shift+L en el resto.
     Alterna entre los dos temas; si la preferencia es «Sistema», pasa al
     contrario del que se ve. «Sistema» se elige desde el selector, no desde
     el atajo. Probado el 14/10/2026: el navegador se lo deja a la página. */
  var SHORTCUTS_KEY = 'yiqi-shortcuts';
  var _isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');

  function readShortcuts() {
    try { return JSON.parse(localStorage.getItem(SHORTCUTS_KEY)) || {}; } catch (e) { return {}; }
  }
  function shortcutEnabled(id) {
    var s = readShortcuts();
    if (s.all === false) return false;
    return id ? s[id] !== false : true;
  }
  function setShortcutEnabled(id, on) {
    var s = readShortcuts();
    s[id] = !!on;
    try { localStorage.setItem(SHORTCUTS_KEY, JSON.stringify(s)); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent('yiqi:shortcutschange', { detail: s })); } catch (e) {}
    return s;
  }

  /** Alterna claro/oscuro desde el tema que se VE, y devuelve el nuevo. */
  function toggleTheme() {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    return next;
  }

  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.repeat) return;
    if (e.code !== 'KeyL' || !e.shiftKey || e.altKey) return;
    var primary = _isMac ? (e.metaKey && !e.ctrlKey) : (e.ctrlKey && !e.metaKey);
    if (!primary || !shortcutEnabled('theme')) return;
    e.preventDefault();
    toggleTheme();
  });

  var ShortcutsAPI = {
    enabled: shortcutEnabled,
    set: setShortcutEnabled,
    /** Texto del atajo de tema para mostrar en pantalla. */
    themeLabel: function () { return _isMac ? '⌘⇧L' : 'Ctrl+Shift+L'; }
  };


  /* ══════════════════════════════════════════════════════════
     2. TOAST — notificación flotante
     ══════════════════════════════════════════════════════════ */

  var _toastContainer = null;


  /* ── Drawer de navegación (mobile) ─────────────────────────────
     Conecta .nav-hamburger o «Menú» de la barra inferior ([data-nav-toggle],
     v1.2.8.124) + .sidebar + .nav-overlay. Idempotente. */
  function initNavDrawer(root) {
    var scope  = root || document;
    var btns   = scope.querySelectorAll('.nav-hamburger, [data-nav-toggle]');
    var side   = scope.querySelector('.sidebar');
    var scrim  = scope.querySelector('.nav-overlay');
    var close  = scope.querySelector('.nav-close');
    if (!btns.length || !side || !scrim || side.dataset.navDrawer) return;
    side.dataset.navDrawer = '1';

    function set(open) {
      side.classList.toggle('is-open', open);
      scrim.classList.toggle('is-open', open);
      Array.prototype.forEach.call(btns, function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    }
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener('click', function () { set(!side.classList.contains('is-open')); });
    });
    scrim.addEventListener('click', function () { set(false); });
    if (close) close.addEventListener('click', function () { set(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') set(false);
    });
    side.addEventListener('click', function (e) {
      /* Navegar cierra el menú; abrir un módulo o Apariencia no (v1.2.8.124). */
      if (e.target.closest('.nav-link:not(.nav-group-head):not([data-apariencia-abrir])')) set(false);
    });
    return set;
  }

  document.addEventListener('DOMContentLoaded', function () { initNavDrawer(); });

  /* ── Chat flotante que se arrastra (.ds-chat-fab, v1.2.8.128) ──────────
     Se arrastra con el dedo; al soltarlo va al borde izquierdo o derecho más
     cercano y queda a esa altura. Sube hasta 16 px debajo de la barra superior y
     no baja de su lugar de siempre. Menos de 6 px de recorrido es un toque: abre
     el chat. Recuerda el lugar en el teléfono (localStorage). Solo actúa sobre el
     botón fijo: la demo estática del showcase no se mueve. */
  var CHAT_FAB_KEY = 'yiqi-chat-fab';
  function chatFabLeer() { try { return JSON.parse(localStorage.getItem(CHAT_FAB_KEY)) || null; } catch (e) { return null; } }
  function chatFabGuardar(v) { try { localStorage.setItem(CHAT_FAB_KEY, JSON.stringify(v)); } catch (e) {} }
  function chatFabFijo(b) { var cs = getComputedStyle(b); return cs.position === 'fixed' && cs.display !== 'none'; }
  function chatFabSubido(b) { return parseFloat(b.style.getPropertyValue('--chat-fab-subir')) || 0; }
  /* Cuánto puede subir desde su lugar de siempre: hasta 16 px debajo de la barra superior. */
  function chatFabMax(b) {
    var top = b.getBoundingClientRect().top + chatFabSubido(b);
    var barra = document.querySelector('.app-topbar, .topbar');
    var piso = (barra ? barra.getBoundingClientRect().bottom : 0) + 16;
    return Math.max(0, top - piso);
  }
  function chatFabAplicar(b, v) {
    b.classList.toggle('is-izq', v.lado === 'izq');
    b.style.setProperty('--chat-fab-subir', Math.min(Math.max(v.subir || 0, 0), chatFabMax(b)) + 'px');
  }
  function initChatFab() {
    var v = chatFabLeer();
    if (v) Array.prototype.forEach.call(document.querySelectorAll('.ds-chat-fab'), function (b) { if (chatFabFijo(b)) chatFabAplicar(b, v); });
  }
  (function () {
    var st = null, soltadoEn = 0;
    document.addEventListener('pointerdown', function (e) {
      var b = e.target.closest && e.target.closest('.ds-chat-fab');
      if (!b || !e.isPrimary || e.button !== 0 || !chatFabFijo(b)) return;
      st = { b: b, id: e.pointerId, x0: e.clientX, y0: e.clientY, r: b.getBoundingClientRect(), s0: chatFabSubido(b), max: chatFabMax(b), movido: false, dx: 0, dy: 0 };
    });
    document.addEventListener('pointermove', function (e) {
      if (!st || e.pointerId !== st.id) return;
      var dx = e.clientX - st.x0, dy = e.clientY - st.y0;
      if (!st.movido) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        st.movido = true;
        try { st.b.setPointerCapture(e.pointerId); } catch (err) {}
        st.b.classList.add('is-arrastrando');
      }
      var W = document.documentElement.clientWidth;
      st.dx = Math.min(Math.max(dx, -st.r.left), W - st.r.right);
      st.dy = st.s0 - Math.min(Math.max(st.s0 - dy, 0), st.max);
      st.b.style.translate = st.dx + 'px ' + (st.dy - st.s0) + 'px';
    });
    function soltar(e) {
      if (!st || e.pointerId !== st.id) return;
      var s = st; st = null;
      if (!s.movido) return;
      soltadoEn = Date.now();
      var b = s.b, antes = b.getBoundingClientRect();
      var centro = s.r.left + s.dx + s.r.width / 2;
      var v = { lado: centro < document.documentElement.clientWidth / 2 ? 'izq' : 'der', subir: s.s0 - s.dy };
      /* Sin transición mientras se mide: si no, la medida toma la posición a mitad de camino. */
      b.style.transition = 'none';
      b.classList.remove('is-arrastrando');
      b.style.translate = '';
      chatFabAplicar(b, v);
      chatFabGuardar(v);
      /* FLIP: arranca donde se soltó y se desliza al borde. */
      var despues = b.getBoundingClientRect();
      b.style.translate = (antes.left - despues.left) + 'px ' + (antes.top - despues.top - v.subir) + 'px';
      void b.offsetWidth;
      b.style.transition = '';
      b.style.translate = '';
    }
    document.addEventListener('pointerup', soltar);
    document.addEventListener('pointercancel', soltar);
    /* Un arrastre no es un toque: el click que lo sigue no abre el chat. */
    document.addEventListener('click', function (e) {
      if (Date.now() - soltadoEn < 400 && e.target.closest && e.target.closest('.ds-chat-fab')) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
    window.addEventListener('resize', function () {
      var v = chatFabLeer();
      if (v) Array.prototype.forEach.call(document.querySelectorAll('.ds-chat-fab'), function (b) { if (chatFabFijo(b)) chatFabAplicar(b, v); });
    });
  })();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initChatFab); else initChatFab();

  function _ensureToastContainer() {
    if (_toastContainer) return _toastContainer;
    _toastContainer = document.createElement('div');
    _toastContainer.style.cssText = [
      'position:fixed',
      'bottom:24px',
      'right:24px',
      'z-index:9999',
      'display:flex',
      'flex-direction:column',
      'gap:8px',
      'pointer-events:none'
    ].join(';');
    document.body.appendChild(_toastContainer);
    return _toastContainer;
  }

  var _TOAST_COLORS = {
    success: { text: 'var(--green)',  border: 'rgba(0, 196, 140, 0.28)',  bg: 'rgba(0, 196, 140, 0.10)' },
    error:   { text: 'var(--red)',    border: 'rgba(242, 95, 92, 0.28)',   bg: 'rgba(242, 95, 92, 0.10)' },
    warning: { text: 'var(--amber)',  border: 'rgba(246, 166, 35, 0.28)',  bg: 'rgba(246, 166, 35, 0.10)' },
    info:    { text: 'var(--cyan)',   border: 'rgba(0, 204, 255, 0.24)',   bg: 'rgba(0, 204, 255, 0.08)' },
  };

  /**
   * Muestra una notificación flotante.
   * @param {string}  msg              Texto del toast.
   * @param {'success'|'error'|'warning'|'info'} [type='info']
   * @param {number}  [duration=3000]  Ms antes de desaparecer.
   */
  function toast(msg, type, duration) {
    type     = type     || 'info';
    duration = duration || 3000;

    var c = _TOAST_COLORS[type] || _TOAST_COLORS.info;
    var el = document.createElement('div');

    el.style.cssText = [
      'pointer-events:auto',
      'padding:10px 14px',
      'border-radius:var(--radius, 10px)',
      'border:1px solid ' + c.border,
      'background:' + c.bg,
      'color:' + c.text,
      'font:500 13px var(--sans, Inter, sans-serif)',
      'backdrop-filter:blur(8px)',
      '-webkit-backdrop-filter:blur(8px)',
      'box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18))',
      'max-width:320px',
      'opacity:0',
      'transform:translateY(8px)',
      'transition:opacity 180ms ease, transform 180ms ease'
    ].join(';');

    el.textContent = msg;
    _ensureToastContainer().appendChild(el);

    /* Entrada */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });

    /* Salida */
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(function () { el.remove(); }, 200);
    }, duration);
  }


  /* ══════════════════════════════════════════════════════════
     3. SORTABLE TABLE — tabla ordenable por columna
     ══════════════════════════════════════════════════════════ */

  /**
   * Hace sorteable una tabla HTML por sus encabezados.
   * v1.2.8.83 — ya no tiene logica propia: delega en ds-components.js, la
   * unica implementacion del DS (YiQiDS.initSortableTable). La copia que vivia
   * aca leia mal los numeros con punto de miles (ponia 350 por encima de
   * 10.857) y dibujaba sus propias flechas en vez de publicar aria-sort.
   * Si la pagina no cargo ds-components.js, se carga de la misma carpeta que
   * este archivo. Ojo: al cargar, ds-components.js ordena toda .data-table.
   * Ya no hace falta data-col en los <th>.
   * @param {HTMLElement} tableEl  El elemento <table>.
   */
  var _base = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  function initSortable(tableEl) {
    if (!tableEl) return;
    if (window.YiQiDS && window.YiQiDS.initSortableTable) { window.YiQiDS.initSortableTable(tableEl); return; }
    var pend = initSortable._pend || (initSortable._pend = []);
    pend.push(tableEl);
    if (pend.length > 1) return;
    var s = document.createElement('script');
    s.src = _base + 'ds-components.js';
    s.onload = function () {
      initSortable._pend = null;
      if (window.YiQiDS && window.YiQiDS.initSortableTable) pend.forEach(window.YiQiDS.initSortableTable);
    };
    document.head.appendChild(s);
  }


  /* ══════════════════════════════════════════════════════════
     4. SCROLL SPY — nav activo por sección visible
     ══════════════════════════════════════════════════════════ */

  /**
   * Marca el nav item activo según la sección visible en pantalla.
   * @param {{
   *   sections:  string|NodeList,  — selector CSS o NodeList de secciones
   *   navItems:  string|NodeList,  — selector CSS o NodeList de links
   *   activeClass?: string,        — clase a agregar (default: 'active')
   *   threshold?: number,          — 0–1, fracción visible para activar (default: 0.25)
   * }} opts
   */
  function initScrollSpy(opts) {
    opts = opts || {};
    var activeClass = opts.activeClass || 'active';
    var threshold   = opts.threshold   != null ? opts.threshold : 0.25;

    var sections = typeof opts.sections === 'string'
      ? document.querySelectorAll(opts.sections)
      : opts.sections;
    var navItems = typeof opts.navItems === 'string'
      ? document.querySelectorAll(opts.navItems)
      : opts.navItems;

    if (!sections || !sections.length || !navItems || !navItems.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navItems.forEach(function (item) {
          var href = item.getAttribute('href') || item.dataset.section || '';
          item.classList.toggle(activeClass, href === '#' + id);
        });
      });
    }, { threshold: threshold });

    sections.forEach(function (sec) { observer.observe(sec); });

    return observer; /* por si se quiere desconectar luego */
  }


  /* ══════════════════════════════════════════════════════════
     5. FORMATTERS — números, moneda, fechas
     ══════════════════════════════════════════════════════════ */

  var _fmtCurrency = new Intl.NumberFormat('es-AR', {
    style:    'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  var _fmtNumber = new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  var _fmtPercent = new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  var _fmtDate = new Intl.DateTimeFormat('es-AR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  });

  var _fmtDateShort = new Intl.DateTimeFormat('es-AR', {
    day: 'numeric', month: 'short',
  });

  var fmt = {
    /** $ 1.234.567 */
    currency: function (n) {
      if (n == null || isNaN(n)) return '—';
      return _fmtCurrency.format(n);
    },
    /** 1.234.567 */
    number: function (n) {
      if (n == null || isNaN(n)) return '—';
      return _fmtNumber.format(n);
    },
    /** 12,3 % */
    percent: function (n) {
      if (n == null || isNaN(n)) return '—';
      return _fmtPercent.format(n) + ' %';
    },
    /** 30/04/2026 */
    date: function (d) {
      if (!d) return '—';
      var dt = d instanceof Date ? d : new Date(d);
      return isNaN(dt) ? String(d) : _fmtDate.format(dt);
    },
    /** 30 abr */
    dateShort: function (d) {
      if (!d) return '—';
      var dt = d instanceof Date ? d : new Date(d);
      return isNaN(dt) ? String(d) : _fmtDateShort.format(dt);
    },
  };


  /* ══════════════════════════════════════════════════════════
     EXPORTAR API GLOBAL
     ══════════════════════════════════════════════════════════ */


  /* ═══════════════════════════════════════════════════════════════════════
     LOGO YiQi — animacion (v1.2.7.9)
     Promovido desde el catalogo, donde vivia inline y duplicado en dos
     archivos mientras cada app copiaba el suyo o lo dejaba estatico.
     Es el primer componente del DS con comportamiento distribuible: la
     conducta viaja por el CDN igual que el CSS.

     Uso:
       1. El SVG lleva data-yiqi-logo y las clases de parte
          (.yq-y .yq-i1s .yq-q .yq-i2s .yq-i1d .yq-i2d, mas .yql/.yqs/.anim).
          El marcado canonico esta en el catalogo, seccion 08 - Logo.
       2. Cargar este archivo. Los logos presentes se animan solos al cargar.
       3. Para repetir:  YiQi.logo.play(svg, { force:true })
          Solo la Q y los puntos, sin la subida: play(svg, { only:'q' }).
          data-axis="y" | "x" | "z" cambia el giro de la Q.
       4. Repeticion por inactividad (v1.2.8.92): data-idle="<ms>". Si la
          pantalla queda quieta ese tiempo —sin teclas, mouse, toques ni
          scroll— repite solo la Q y los puntos, y sigue cada <ms> mientras
          siga quieta. Cualquier actividad reinicia la cuenta. El logo del
          login (.yiqi-login-logo) la trae por defecto a 8000 ms;
          data-idle="off" la apaga. No corre con la pestana oculta.
       5. data-loop="<gap>": repite la Q y los puntos cada 1450 + gap ms,
          haya o no actividad. No corre si el logo tiene inactividad activa
          (el login la trae por defecto): para usarlo, data-idle="off". Estaba documentado desde v1.2.7 y el motor
          no lo implementaba; se repone en v1.2.8.92.
     Respeta prefers-reduced-motion salvo force:true.
     ═══════════════════════════════════════════════════════════════════════ */
  var LogoAPI = (function (global) {
  'use strict';
    if (global.YiQiLogo) return global.YiQiLogo;
  const PARTS = { all:'yq-all', y:'yq-y', i1s:'yq-i1s', i2s:'yq-i2s', q:'yq-q', i1d:'yq-i1d', i2d:'yq-i2d' };
  const T = { body:520, qDur:820, yDelay:0, i1sDelay:90, i2sDelay:160, qDelay:260, dotGap1:90, dotGap2:170 };
  const reduceMotion = () => global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (svg, cls) => svg.querySelector('.' + cls);
  function qFrames(axis) {
    if (axis === 'z') {
      return { easing:'cubic-bezier(.18,.7,.2,1)', frames:[
        { opacity:0, transform:'rotate(360deg) scale(.3)',  offset:0 },
        { opacity:1, transform:'rotate(10deg) scale(1.05)', offset:.72 },
        { opacity:1, transform:'rotate(0deg) scale(1)',     offset:1 } ]};
    }
    const f = axis === 'x' ? (a,b)=>'scaleX('+b+') scaleY('+a+')' : (a,b)=>'scaleX('+a+') scaleY('+b+')';
    return { easing:'cubic-bezier(.45,.02,.25,1)', frames:[
      { opacity:0,   transform:f(.82,.82),  offset:0   },
      { opacity:1,   transform:f(1,.84),    offset:.12 },
      { opacity:.30, transform:f(0,.88),    offset:.32 },
      { opacity:1,   transform:f(-.92,.92), offset:.5  },
      { opacity:.30, transform:f(0,.96),    offset:.7  },
      { opacity:1,   transform:f(1.05,1),   offset:.88 },
      { opacity:1,   transform:f(1,1),      offset:1   } ]};
  }
  function clear(svg){ Object.values(PARTS).forEach(c=>{ const el=$(svg,c); if(el) el.getAnimations().forEach(a=>a.cancel()); }); }
  function reset(svg){ clear(svg); Object.values(PARTS).forEach(c=>{ const el=$(svg,c); if(el){ el.style.opacity=''; el.style.transform=''; } }); }
  function play(svg, opts){
    opts = opts || {};
    const axis = (opts.axis || svg.dataset.axis || 'y').toLowerCase();
    const rate = opts.rate != null ? +opts.rate : 1;
    const k = 1 / rate;
    clear(svg);
    if (reduceMotion() && !opts.force) { reset(svg); return; }
    const ease = 'cubic-bezier(.22,1,.36,1)';
    const A = (c, frames, o) => $(svg,c) && $(svg,c).animate(frames, Object.assign({fill:'both'}, o));
    const onlyQ = opts.only === 'q';
    /* only:'q' = repeticion: sin la subida y sin la espera inicial de la Q */
    const q0 = onlyQ ? 0 : T.qDelay;
    if (!onlyQ) {
      const rise = [{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}];
      A(PARTS.y,   rise, {duration:T.body*k, delay:T.yDelay*k,   easing:ease});
      A(PARTS.i1s, rise, {duration:T.body*k, delay:T.i1sDelay*k, easing:ease});
      A(PARTS.i2s, rise, {duration:T.body*k, delay:T.i2sDelay*k, easing:ease});
    }
    const qf = qFrames(axis);
    A(PARTS.q,   qf.frames, {duration:T.qDur*k, delay:q0*k, easing:qf.easing});
    A(PARTS.i1d, qf.frames, {duration:T.qDur*k, delay:(q0+T.dotGap1)*k, easing:qf.easing});
    A(PARTS.i2d, qf.frames, {duration:T.qDur*k, delay:(q0+T.dotGap2)*k, easing:qf.easing});
  }

  /* Repeticion por inactividad (data-idle) y en intervalo fijo (data-loop).
     Un solo temporizador y un solo juego de listeners pasivos para todos los
     logos de la pagina: el costo es un setTimeout. */
  const IDLE_DEFAULT = 8000;
  const idleLogos = new Map();
  const wired = new WeakSet();
  let idleTimer = null;
  function idleMs(svg){
    const v = svg.dataset.idle;
    if (v === 'off' || v === '0') return 0;
    if (v) return +v || IDLE_DEFAULT;
    return svg.classList.contains('yiqi-login-logo') ? IDLE_DEFAULT : 0;
  }
  function armIdle(){
    clearTimeout(idleTimer);
    if (!idleLogos.size) return;
    idleTimer = setTimeout(fireIdle, Math.min.apply(null, Array.from(idleLogos.values())));
  }
  function fireIdle(){
    if (!document.hidden) idleLogos.forEach(function(ms, svg){
      if (svg.isConnected) play(svg, { only:'q' }); else idleLogos.delete(svg);
    });
    armIdle();
  }
  let listening = false;
  function listen(){
    if (listening) return; listening = true;
    ['keydown','pointerdown','pointermove','wheel','touchstart','input','scroll'].forEach(function(e){
      global.addEventListener(e, armIdle, { passive:true, capture:true });
    });
  }
  function wire(svg){
    if (wired.has(svg)) return; wired.add(svg);
    const ms = idleMs(svg);
    if (ms) { idleLogos.set(svg, ms); listen(); armIdle(); }
    /* Si el logo repite por inactividad, data-loop no corre: los dos juntos
       daban una repeticion cada ~4 s (Centro de costos trae data-loop="2600"
       en su login). Para usar data-loop en un login: data-idle="off". */
    const gap = svg.dataset.loop;
    if (!ms && gap != null && gap !== 'off') {
      const id = setInterval(function(){
        if (!svg.isConnected) { clearInterval(id); return; }
        if (!document.hidden) play(svg, { only:'q' });
      }, 1450 + (+gap || 2600));
    }
  }
    /* autoInit sirve para HTML estatico. En una SPA —React, Vue— el script
       corre antes de que el framework monte: no encuentra ningun logo y no
       pasa nada. Por eso init() es publico: la app lo llama despues del
       primer render. Es idempotente. */
    function init(root){ (root || document).querySelectorAll('[data-yiqi-logo]').forEach(function(svg){ if (!wired.has(svg)) play(svg); wire(svg); }); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ init(); });
    else init();
    global.YiQiLogo = { play: play, reset: reset, init: init };
    return global.YiQiLogo;
  }(window));

  /* ══════════════════════════════════════════════════════════
     6. COPIAR AL PORTAPAPELES — .ds-copy / [data-ds-copy]
     ──────────────────────────────────────────────────────────
     Uso:  1. <link> a styles.css  (clase .ds-copy)
           2. Cargar este archivo.
           3. <button class="ds-copy" data-ds-copy="card">…</button>

     Modos de data-ds-copy:
       "link"   → la URL de este bloque, con el ancla del id mas cercano
                  hacia arriba. Para compartir una seccion o una fila.
       "block"  → el <pre>/<code> dentro del .code-block-wrap contenedor.
       "card"   → el markup del demo: clona la card contenedora y le saca
                  el encabezado (.sc-card-h) y la bajada (.sc-card-sub),
                  que son andamiaje de la pagina, no del componente.
       selector → cualquier selector CSS; se resuelve con querySelector.

     Se engancha por delegacion en document: sirve para HTML estatico y
     para nodos que aparecen despues (tabs, render de framework). No hace
     falta llamar a init(); esta expuesto igual por simetria con logo.
     ══════════════════════════════════════════════════════════ */

  /* Atributos que solo existen para el runtime de la pagina de demo.
     Si viajan en el snippet, el que pega el codigo se lleva ruido. */
  var _COPY_STRIP_ATTRS = ['data-apcount', 'data-apprefix', 'data-ds-copy', 'data-ds-copy-src'];

  /* Andamiaje de la pagina de demo: encabezado y bajada de la card, en los
     dos sistemas que conviven (.sc-card del showcase y .card de la galeria). */
  var _COPY_CHROME = '.sc-card-h, .sc-card-sub, .sc-card-actions, .card-h, .card-when';

  /* ── El snippet es una plantilla, no una captura ───────────────────────
     Lo que sirve del showcase es la estructura: las clases, el anidado y
     el orden. "Sucursal Centro" y "$ 3.200.000" son relleno del demo — si
     viajan, el que pega tiene que borrarlos a mano uno por uno.
     Por eso el texto se reemplaza por … y las repeticiones se colapsan a
     una, con un comentario que dice cuantas habia. ───────────────────── */
  var _PLACEHOLDER = '…';
  /* En estos el contenido ES la estructura: vaciarlos deja un cascaron. */
  var _COPY_KEEP_TEXT = { SVG:1, PATH:1, CIRCLE:1, RECT:1, LINE:1, POLYLINE:1, POLYGON:1, G:1, DEFS:1, USE:1, CANVAS:1, SCRIPT:1, STYLE:1 };

  function _sig(el) {
    return el.tagName + '.' + (el.getAttribute('class') || '');
  }

  function _skeleton(root) {
    /* 1 · colapsar hermanos repetidos: misma etiqueta y mismas clases. */
    var stack = [root];
    while (stack.length) {
      var el = stack.pop();
      if (_COPY_KEEP_TEXT[el.tagName]) continue;
      var kids = Array.prototype.filter.call(el.childNodes, function (n) { return n.nodeType === 1; });
      var i = 0;
      while (i < kids.length) {
        var j = i + 1;
        while (j < kids.length && _sig(kids[j]) === _sig(kids[i])) j++;
        if (j - i > 1) {
          var n = j - i;
          for (var k = i + 1; k < j; k++) kids[k].remove();
          kids[i].after(document.createComment(' × ' + n + ' en el demo · repetir ' +
            (kids[i].getAttribute('class') ? '.' + kids[i].getAttribute('class').split(' ')[0] : kids[i].tagName.toLowerCase()) + ' '));
        }
        stack.push(kids[i]);
        i = j;
      }
    }
    /* 2 · el texto de ejemplo se va. Las clases ya dicen que va en cada lugar. */
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var texts = [], t;
    while ((t = walker.nextNode())) texts.push(t);
    texts.forEach(function (node) {
      if (!node.nodeValue.trim()) return;
      var p = node.parentNode;
      if (p && _COPY_KEEP_TEXT[p.tagName]) return;
      node.nodeValue = _PLACEHOLDER;
    });
    return root;
  }

  /* Serializador con indentacion: innerHTML devuelve el HTML tal como estaba
     escrito, y despues de podar queda con sangrias que ya no corresponden. */
  var _COPY_VOID = { AREA:1, BASE:1, BR:1, COL:1, EMBED:1, HR:1, IMG:1, INPUT:1, LINK:1, META:1, PARAM:1, SOURCE:1, TRACK:1, WBR:1 };

  function _openTag(el) {
    var s = '<' + el.tagName.toLowerCase();
    Array.prototype.forEach.call(el.attributes, function (a) { s += ' ' + a.name + '="' + a.value + '"'; });
    return s + '>';
  }

  function _serialize(node, depth) {
    depth = depth || 0;
    var pad = new Array(depth + 1).join('  ');
    if (node.nodeType === 3) { var v = node.nodeValue.trim(); return v ? pad + v : ''; }
    if (node.nodeType === 8) return pad + '<!--' + node.nodeValue + '-->';
    if (node.nodeType !== 1) return '';
    var tag = node.tagName.toLowerCase();
    if (_COPY_VOID[node.tagName]) return pad + _openTag(node);
    if (_COPY_KEEP_TEXT[node.tagName]) return pad + node.outerHTML;
    var kids = Array.prototype.filter.call(node.childNodes, function (n) {
      return n.nodeType === 1 || n.nodeType === 8 || (n.nodeType === 3 && n.nodeValue.trim());
    });
    if (!kids.length) return pad + _openTag(node) + '</' + tag + '>';
    /* Un solo hijo de texto: cabe en una linea y se lee mejor. */
    if (kids.length === 1 && kids[0].nodeType === 3) {
      return pad + _openTag(node) + kids[0].nodeValue.trim() + '</' + tag + '>';
    }
    var out = [pad + _openTag(node)];
    kids.forEach(function (k) { var s = _serialize(k, depth + 1); if (s) out.push(s); });
    out.push(pad + '</' + tag + '>');
    return out.join('\n');
  }

  function _serializeChildren(root) {
    return Array.prototype.map.call(root.childNodes, function (n) { return _serialize(n, 0); })
      .filter(Boolean).join('\n');
  }

  function _dedent(str) {
    var lines = str.replace(/\t/g, '  ').split('\n');
    var min = Infinity;
    lines.forEach(function (l) {
      if (!l.trim()) return;
      min = Math.min(min, l.match(/^ */)[0].length);
    });
    if (!isFinite(min) || min === 0) return lines.join('\n').trim();
    return lines.map(function (l) { return l.slice(min); }).join('\n').trim();
  }

  function _copySource(btn) {
    var mode = btn.getAttribute('data-ds-copy') || '';

    /* "link" -> URL absoluta de este bloque, para compartirlo. El ancla sale
       del id mas cercano hacia arriba, asi que el mismo boton sirve en una
       seccion, en una subseccion o en una fila de tabla sin configurar nada.
       Sin id no copia la URL pelada: no copia. Un link que cae al tope de la
       pagina es peor que ningun link, porque el que lo recibe no se entera. */
    if (mode === 'link') {
      var anc = btn.closest('[id]');
      if (!anc || !anc.id) return '';
      return location.origin + location.pathname + location.search + '#' + anc.id;
    }

    if (mode === 'block') {
      var wrap = btn.closest('.code-block-wrap');
      var code = wrap && wrap.querySelector('pre, code');
      return code ? code.textContent.trim() : '';
    }

    if (mode === 'card') {
      var card = btn.closest('[data-ds-copy-src], .sc-card, .pr-card, .card');
      if (!card) return '';
      var clone = card.cloneNode(true);
      clone.querySelectorAll(_COPY_CHROME).forEach(function (n) { n.remove(); });
      clone.querySelectorAll('*').forEach(function (n) {
        _COPY_STRIP_ATTRS.forEach(function (a) { n.removeAttribute(a); });
        /* initSortable escribe cursor:pointer en cada <tr>. Es del runtime de
           la pagina, no del componente: si viaja, ensucia el snippet. */
        var st = n.getAttribute('style');
        if (st && /cursor\s*:/.test(st)) {
          st = st.replace(/(^|;)\s*cursor\s*:[^;]*/gi, '').replace(/^;+|;+$/g, '').trim();
          if (st) n.setAttribute('style', st); else n.removeAttribute('style');
        }
      });
      return _serializeChildren(_skeleton(clone));
    }

    var target = mode && document.querySelector(mode);
    if (!target) return '';
    if (btn.hasAttribute('data-ds-copy-raw')) return _dedent(target.innerHTML);
    return _serializeChildren(_skeleton(target.cloneNode(true)));
  }

  /* navigator.clipboard exige contexto seguro. El catalogo se abre seguido
     con file://, donde en algunos navegadores no esta: de ahi el fallback
     con textarea, deprecado pero todavia el unico camino. */
  function _copyFallback(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-9999px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }

  function copyText(text) {
    if (!text) return Promise.resolve(false);
    if (global.navigator && global.navigator.clipboard && global.isSecureContext) {
      return global.navigator.clipboard.writeText(text)
        .then(function () { return true; })
        .catch(function () { return _copyFallback(text); });
    }
    return Promise.resolve(_copyFallback(text));
  }

  var _COPY_MS = 1400;

  function _flashCopy(btn, ok) {
    var ico = btn.querySelector('.ph');
    var prev = ico ? ico.className : null;
    btn.classList.remove('is-copied', 'is-failed');
    btn.classList.add(ok ? 'is-copied' : 'is-failed');
    if (ico) ico.className = 'ph ' + (ok ? 'ph-check' : 'ph-x');
    clearTimeout(btn._dsCopyT);
    btn._dsCopyT = setTimeout(function () {
      btn.classList.remove('is-copied', 'is-failed');
      if (ico && prev) ico.className = prev;
    }, _COPY_MS);
  }

  function _onCopyClick(ev) {
    var btn = ev.target.closest && ev.target.closest('[data-ds-copy]');
    if (!btn) return;
    ev.preventDefault();
    copyText(_copySource(btn)).then(function (ok) { _flashCopy(btn, ok); });
  }

  var _copyBound = false;
  function initCopy() {
    if (_copyBound) return;   /* idempotente: la delegacion es global, se ata una sola vez */
    document.addEventListener('click', _onCopyClick);
    _copyBound = true;
  }
  initCopy();


  /* ══════════════════════════════════════════════════════════
     7. PICKER — desplegable de seleccion unica (.ds-picker)
     ──────────────────────────────────────────────────────────
     El <select> nativo delega el menu al sistema operativo. Este lo
     dibuja el DS. Marcado minimo:

       <div class="ds-picker" data-ds-picker>
         <button class="ds-picker-toggle" aria-haspopup="listbox" aria-expanded="false">
           <span class="ds-picker-value">Todo 2026</span>
           <svg class="ds-picker-chev">…</svg>
         </button>
         <div class="ds-picker-menu" role="listbox" hidden>
           <button class="ds-picker-option is-active" role="option" data-value="ytd">Todo 2026</button>
         </div>
       </div>

     Al elegir emite 'ds-picker:change' sobre el .ds-picker, con
     detail = { value, label }. Teclado: ↓ ↑ Home End Enter Esc.
     ══════════════════════════════════════════════════════════ */

  function _pickerParts(el) {
    return {
      toggle: el.querySelector('.ds-picker-toggle'),
      menu:   el.querySelector('.ds-picker-menu'),
      value:  el.querySelector('.ds-picker-value')
    };
  }

  function _pickerOpts(el) {
    return Array.prototype.slice.call(el.querySelectorAll('.ds-picker-option'));
  }

  function pickerClose(el) {
    var p = _pickerParts(el);
    if (!p.menu || p.menu.hidden) return;
    p.menu.hidden = true;
    if (p.toggle) p.toggle.setAttribute('aria-expanded', 'false');
  }

  function pickerCloseAll(except) {
    document.querySelectorAll('[data-ds-picker]').forEach(function (el) {
      if (el !== except) pickerClose(el);
    });
  }

  function pickerOpen(el) {
    var p = _pickerParts(el);
    if (!p.menu) return;
    pickerCloseAll(el);
    p.menu.hidden = false;
    if (p.toggle) p.toggle.setAttribute('aria-expanded', 'true');
    var act = el.querySelector('.ds-picker-option.is-active') || _pickerOpts(el)[0];
    if (act) act.focus();
  }

  /** Valor actual del picker. */
  function pickerValue(el) {
    var act = el.querySelector('.ds-picker-option.is-active');
    return act ? act.dataset.value : null;
  }

  /**
   * Fija el valor sin emitir el evento. Sirve para sincronizar el picker
   * cuando el estado cambia por otro camino (deep link, otro control).
   */
  function pickerSet(el, value) {
    var hit = null;
    _pickerOpts(el).forEach(function (o) {
      var on = o.dataset.value === String(value);
      o.classList.toggle('is-active', on);
      o.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) hit = o;
    });
    var p = _pickerParts(el);
    if (hit && p.value) p.value.textContent = hit.textContent.trim();
    return hit ? hit.dataset.value : null;
  }

  function _pickerPick(el, opt) {
    pickerSet(el, opt.dataset.value);
    pickerClose(el);
    var p = _pickerParts(el);
    if (p.toggle) p.toggle.focus();
    el.dispatchEvent(new CustomEvent('ds-picker:change', {
      bubbles: true,
      detail: { value: opt.dataset.value, label: opt.textContent.trim() }
    }));
  }

  /* ── Campo numérico con menos y más · .ds-input-step (v1.2.8.100) ──────────
     Cada botón lleva data-ds-step="-1" o "1". Usa stepDown/stepUp del input,
     así respeta min, max y step, y emite input y change para que la app se
     entere. En el mínimo y el máximo el botón que no aplica queda apagado. */
  function _stepSync(wrap) {
    var inp = wrap.querySelector('input');
    if (!inp) return;
    var v = parseFloat(inp.value);
    var min = inp.min !== '' ? parseFloat(inp.min) : null;
    var max = inp.max !== '' ? parseFloat(inp.max) : null;
    wrap.querySelectorAll('[data-ds-step]').forEach(function (b) {
      var d = parseFloat(b.getAttribute('data-ds-step'));
      b.disabled = !isNaN(v) && ((d < 0 && min !== null && v <= min) || (d > 0 && max !== null && v >= max));
    });
  }
  var StepAPI = {
    sync: function (root) {
      (root || document).querySelectorAll('.ds-input-step').forEach(_stepSync);
    }
  };
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('.ds-input-step [data-ds-step]');
    if (!b) return;
    var wrap = b.closest('.ds-input-step');
    var inp = wrap.querySelector('input');
    if (!inp || inp.disabled || inp.readOnly) return;
    ev.preventDefault();
    if (inp.value === '') inp.value = inp.min !== '' ? inp.min : '0';
    else if (parseFloat(b.getAttribute('data-ds-step')) < 0) inp.stepDown(); else inp.stepUp();
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));
    _stepSync(wrap);
  });
  document.addEventListener('input', function (ev) {
    var wrap = ev.target.closest && ev.target.closest('.ds-input-step');
    if (wrap) _stepSync(wrap);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { StepAPI.sync(); });
  else StepAPI.sync();

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t.closest) return;
    var opt = t.closest('.ds-picker-option');
    if (opt) {
      var host = opt.closest('[data-ds-picker]');
      if (host) { ev.preventDefault(); _pickerPick(host, opt); return; }
    }
    var tog = t.closest('.ds-picker-toggle');
    if (tog) {
      var el = tog.closest('[data-ds-picker]');
      if (el) {
        ev.preventDefault();
        var p = _pickerParts(el);
        if (p.menu && p.menu.hidden) pickerOpen(el); else pickerClose(el);
        return;
      }
    }
    /* Clic afuera: se cierran todos. */
    pickerCloseAll(t.closest('[data-ds-picker]'));
  });

  document.addEventListener('keydown', function (ev) {
    var el = ev.target.closest && ev.target.closest('[data-ds-picker]');
    if (!el) return;
    var p = _pickerParts(el);
    var opts = _pickerOpts(el);
    var open = p.menu && !p.menu.hidden;

    if (ev.key === 'Escape' && open) {
      ev.preventDefault(); pickerClose(el); if (p.toggle) p.toggle.focus(); return;
    }
    if ((ev.key === 'ArrowDown' || ev.key === 'Enter' || ev.key === ' ') && !open && ev.target === p.toggle) {
      ev.preventDefault(); pickerOpen(el); return;
    }
    if (!open) return;
    var i = opts.indexOf(document.activeElement);
    if (ev.key === 'ArrowDown') { ev.preventDefault(); (opts[i + 1] || opts[0]).focus(); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); (opts[i - 1] || opts[opts.length - 1]).focus(); }
    else if (ev.key === 'Home') { ev.preventDefault(); opts[0] && opts[0].focus(); }
    else if (ev.key === 'End') { ev.preventDefault(); opts[opts.length - 1] && opts[opts.length - 1].focus(); }
    else if (ev.key === 'Tab') { pickerClose(el); }
  });

  /* Sincroniza la etiqueta con la opcion activa del marcado. Idempotente. */
  function initPickers(root) {
    (root || document).querySelectorAll('[data-ds-picker]').forEach(function (el) {
      var v = pickerValue(el);
      if (v != null) pickerSet(el, v);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { initPickers(); });
  else initPickers();

  var PickerAPI = { open: pickerOpen, close: pickerClose, set: pickerSet, value: pickerValue, init: initPickers };

  var CopyAPI = { text: copyText, source: _copySource, init: initCopy };

  global.YiQi = {
    /* Tema */
    setTheme:     setTheme,
    getTheme:     getTheme,
    resolveTheme: resolveTheme,
    applyTheme:   applyTheme,

    /* Temas · beta */
    setTema:      setTema,
    getTema:      getTema,
    temas:        TEMAS,
    temaNombres:  TEMA_NOMBRES,
    temasSoloOscuro: TEMAS_SOLO_OSCURO,

    cycleTheme:   cycleTheme,
    toggleTheme:  toggleTheme,
    upgradeThemeToggles: upgradeThemeToggles,

    /* Atajos de teclado */
    shortcuts:    ShortcutsAPI,

    /* UI */
    toast:          toast,
    initSortable:   initSortable,
    initNavDrawer:  initNavDrawer,
    initScrollSpy:  initScrollSpy,

    /* Formato */
    fmt: fmt,

    /* Logo animado */
    logo: LogoAPI,

    /* Copiar al portapapeles */
    copy: CopyAPI,

    /* Desplegable de selección única */
    picker: PickerAPI,

    /* Campo numérico con menos y más */
    step: StepAPI,

    /* Meta */
    version: '1.2.8.132',
  };

}(window));
