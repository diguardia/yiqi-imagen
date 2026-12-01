/* ============================================================
   YiQi Apariencia — Web Component (DS §96 · beta, v1.2.8.118)
   Uso:  <yiqi-apariencia></yiqi-apariencia>
         <script src="https://diguardia.github.io/yiqi-imagen/components/apariencia.js" defer></script>
   Necesita yiqi-runtime.js (YiQi.setTheme, YiQi.setTema) y styles.css.
   Dibuja el modo (claro, oscuro, sistema) con íconos y la lista de temas.
   Los temas van en dos grupos, Día y Noche: tocar uno pone ese tema y ese
   modo (v1.2.8.125). La lista de temas y sus
   nombres salen del runtime: un tema nuevo o un nombre nuevo se cambian en
   yiqi-imagen y llegan solos a cada app.
   Atributos: sin-atajo (oculta la línea del atajo ⌘⇧L).
   Panel: cualquier botón con [data-apariencia-abrir] abre un panel lateral
   derecho con el componente adentro (v1.2.8.118). Se cierra con Listo, ×,
   Esc o clic afuera. Lo usan el catálogo y el showcase.
   ============================================================ */
(function () {
  if (customElements.get('yiqi-apariencia')) return;
  var ICON = {
    light: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"></path></svg>',
    dark: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"></path></svg>',
    system: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path></svg>'
  };
  var MODOS = [['light', 'Claro'], ['dark', 'Oscuro'], ['system', 'Sistema']];

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }

  class YiqiApariencia extends HTMLElement {
    connectedCallback() {
      var Y = window.YiQi;
      if (!Y || !Y.setTema) { this.textContent = 'Falta yiqi-runtime.js.'; return; }
      this.style.display = 'grid';
      this.style.gap = '18px';
      this.innerHTML = '';

      var modo = el('div', {});
      modo.appendChild(el('p', { class: 'card-kicker', style: 'margin:0 0 8px' }, 'Modo'));
      var grupo = el('div', { class: 'range-filter ds-modo', role: 'radiogroup', 'aria-label': 'Modo' });
      MODOS.forEach(function (m) {
        var b = el('button', { class: 'range-btn', type: 'button', role: 'radio', 'aria-checked': 'false', 'data-modo': m[0], 'aria-label': m[1], title: m[1] });
        b.innerHTML = ICON[m[0]];
        b.addEventListener('click', function () {
          /* v1.2.8.125: «Sistema» es YiQi siguiendo al teléfono; elegir un tema lo fija. */
          if (m[0] === 'system') Y.setTema('yiqi');
          Y.setTheme(m[0]);
        });
        grupo.appendChild(b);
      });
      modo.appendChild(grupo);
      if (!this.hasAttribute('sin-atajo') && Y.shortcuts && Y.shortcuts.enabled('theme')) {
        var at = el('p', { class: 'ds-apariencia-atajo', style: 'margin:8px 0 0;color:var(--muted);font-size:12px' });
        at.append('Atajo: ', el('kbd', { class: 'ds-kbd' }, Y.shortcuts.themeLabel()), ' alterna claro y oscuro.');
        modo.appendChild(at);
      }
      this.appendChild(modo);

      var nombres = Y.temaNombres || {};
      var bloque = el('div', {});
      /* v1.2.8.125: dos grupos, Día y Noche. Tocar un tema pone ese tema y ese modo,
         así desde la lista se vuelve al claro. Los solo de noche van solo en Noche. */
      var lista = el('div', { class: 'ds-tema-list', role: 'radiogroup', 'aria-label': 'Tema' });
      var soloNoche = Y.temasSoloOscuro || [];
      [['light', 'Tema día'], ['dark', 'Tema noche']].forEach(function (g) {
        lista.appendChild(el('p', { class: 'card-kicker ds-tema-grupo' }, g[1]));
        Y.temas.forEach(function (k) {
          if (g[0] === 'light' && soloNoche.indexOf(k) >= 0) return;
          var b = el('button', { class: 'ds-tema-opt', type: 'button', role: 'radio', 'aria-checked': 'false', 'data-tema-opcion': k, 'data-tema-modo': g[0] });
          b.append(nombres[k] || k);
          var pv = el('span', { class: 'ds-tema-pv', 'data-tema-pv': k, 'aria-hidden': 'true' }, nombres[k] || k);
          b.appendChild(pv);
          var use = el('span', { class: 'ds-tema-use', 'aria-hidden': 'true' });
          use.append(el('span', {}, 'Usar'), el('span', {}, 'En uso'));
          b.appendChild(use);
          lista.appendChild(b);
        });
      });
      bloque.appendChild(lista);
      this.appendChild(bloque);

      this.appendChild(el('span', { class: 'ds-prefs-saved', 'data-tema-saved': '', role: 'status' }));
      this._sync = this.sync.bind(this);
      document.addEventListener('yiqi:themechange', this._sync);
      document.addEventListener('yiqi:temachange', this._sync);
      this.sync();
    }
    disconnectedCallback() {
      document.removeEventListener('yiqi:themechange', this._sync);
      document.removeEventListener('yiqi:temachange', this._sync);
    }
    sync() {
      var Y = window.YiQi, pref = Y.getTheme(), t = Y.getTema();
      this.querySelectorAll('[data-modo]').forEach(function (b) {
        var on = b.getAttribute('data-modo') === pref;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-checked', String(on));
      });
      var modo = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      this.querySelectorAll('[data-tema-opcion]').forEach(function (b) {
        var m = b.getAttribute('data-tema-modo');
        b.setAttribute('aria-checked', String(b.getAttribute('data-tema-opcion') === t && (!m || m === modo)));
      });
    }
  }
  customElements.define('yiqi-apariencia', YiqiApariencia);

  /* Panel lateral para [data-apariencia-abrir]. Se arma una sola vez. */
  var panel = null, volver = null;
  function cerrar() { if (!panel || panel.hidden) return; panel.hidden = true; if (volver) volver.focus(); }
  function abrir(b) {
    volver = b;
    if (!panel) {
      panel = el('div', { class: 'modal-backdrop modal-backdrop--side', hidden: '' });
      var p = el('div', { class: 'modal-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Apariencia' });
      var head = el('div', { style: 'display:flex;align-items:center;gap:12px' });
      var h = el('h3', { class: 'panel-title', style: 'margin:0' }, 'Apariencia ');
      h.appendChild(el('span', { class: 'badge badge-cyan' }, 'beta'));
      var x = el('button', { class: 'btn btn-ghost btn-sm ds-panel-close', type: 'button', 'aria-label': 'Cerrar', style: 'margin-left:auto' }, '\u00d7');
      x.addEventListener('click', cerrar);
      head.append(h, x);
      var foot = el('div', { class: 'ds-prefs-foot' });
      var listo = el('button', { class: 'btn btn-primary', type: 'button' }, 'Listo');
      listo.addEventListener('click', cerrar);
      foot.append(el('span', {}), listo);
      p.append(head, el('yiqi-apariencia', {}), foot);
      panel.appendChild(p);
      panel.addEventListener('click', function (e) { if (e.target === panel) cerrar(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
      document.body.appendChild(panel);
    }
    panel.hidden = false;
    var sel = panel.querySelector('[data-tema-opcion][aria-checked="true"]') || panel.querySelector('[data-tema-opcion]');
    if (sel) sel.focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-apariencia-abrir]');
    if (b) { e.preventDefault(); abrir(b); }
  });
}());
