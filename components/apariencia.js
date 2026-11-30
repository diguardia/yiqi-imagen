/* ============================================================
   YiQi Apariencia — Web Component (DS §96 · beta, v1.2.8.115)
   Uso:  <yiqi-apariencia></yiqi-apariencia>
         <script src="https://diguardia.github.io/yiqi-imagen/components/apariencia.js" defer></script>
   Necesita yiqi-runtime.js (YiQi.setTheme, YiQi.setTema) y styles.css.
   Dibuja el modo (claro, oscuro, sistema) con íconos y la lista de temas.
   El tema vale para los dos modos. La lista de temas y sus
   nombres salen del runtime: un tema nuevo o un nombre nuevo se cambian en
   yiqi-imagen y llegan solos a cada app.
   Atributos: sin-atajo (oculta la línea del atajo ⌘⇧L).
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
        b.addEventListener('click', function () { Y.setTheme(m[0]); });
        grupo.appendChild(b);
      });
      modo.appendChild(grupo);
      if (!this.hasAttribute('sin-atajo') && Y.shortcuts && Y.shortcuts.enabled('theme')) {
        var at = el('p', { style: 'margin:8px 0 0;color:var(--muted);font-size:12px' });
        at.append('Atajo: ', el('kbd', { class: 'ds-kbd' }, Y.shortcuts.themeLabel()), ' alterna claro y oscuro.');
        modo.appendChild(at);
      }
      this.appendChild(modo);

      var nombres = Y.temaNombres || {};
      var bloque = el('div', {});
      bloque.appendChild(el('p', { class: 'card-kicker', style: 'margin:0 0 8px' }, 'Tema'));
      var lista = el('div', { class: 'ds-tema-list', role: 'radiogroup', 'aria-label': 'Tema' });
      Y.temas.forEach(function (k) {
        var b = el('button', { class: 'ds-tema-opt', type: 'button', role: 'radio', 'aria-checked': 'false', 'data-tema-opcion': k });
        b.append(nombres[k] || k);
        var use = el('span', { class: 'ds-tema-use', 'aria-hidden': 'true' });
        use.append(el('span', {}, 'Usar'), el('span', {}, 'En uso'));
        b.appendChild(use);
        lista.appendChild(b);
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
      this.querySelectorAll('[data-tema-opcion]').forEach(function (b) {
        b.setAttribute('aria-checked', String(b.getAttribute('data-tema-opcion') === t));
      });
    }
  }
  customElements.define('yiqi-apariencia', YiqiApariencia);
}());
