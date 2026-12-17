/* Colores de sedosas — interfaz de usuario */
(function () {
  'use strict';

  const D = window.SILKIE_DATA;
  const G = window.SILKIE_GENETICS;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const colorById = {};
  D.colors.forEach((c) => { colorById[c.id] = c; });
  const modeled = D.colors.filter((c) => c.model === 'modeled');
  const locusByKey = {};
  D.loci.forEach((l) => { locusByKey[l.key] = l; });
  const registryById = {};
  (D.registry || []).forEach((e) => { registryById[e.id] = e; });

  const TABS = ['colores', 'cruzar', 'conseguir', 'plumaje', 'registro', 'guia'];
  const SUBTABS = ['colores', 'cruzar', 'conseguir', 'plumaje'];
  const PRIMARY = ['sedosa', 'registro', 'guia'];
  const PRIMARY_OF = { colores: 'sedosa', cruzar: 'sedosa', conseguir: 'sedosa', plumaje: 'sedosa', registro: 'registro', guia: 'guia' };
  let lastSilkieTab = 'colores';
  const DOC_TITLES = {
    colores: 'Colores de la sedosa · Registro de gallinas',
    cruzar: 'Cruzar colores de sedosa · Registro de gallinas',
    conseguir: '¿Qué cruzo para conseguir…? · Registro de gallinas',
    plumaje: 'Variantes de plumaje: rizada y satin · Registro de gallinas',
    registro: 'Registro de gallinas: razas, capas y variantes',
    guia: 'Genética 101 · Registro de gallinas',
  };

  const MANUAL_SW = {
    buff: 'radial-gradient(circle at 32% 26%, #f4dfae 0%, #e3c07d 55%, #c79c57 100%)',
    'paint-few': [
      'radial-gradient(circle at 62% 58%, #17161b 0 7%, transparent 7.8%)',
      'radial-gradient(circle at 32% 26%, #fffdf7 0%, #f5f0e6 62%, #e7dfd0 100%)',
    ].join(', '),
    rojo: 'radial-gradient(circle at 32% 26%, #d0633f 0%, #b0432a 55%, #8a2e1d 100%)',
    'mille-fleur': [
      'radial-gradient(circle at 28% 28%, #f7f3ea 0 8%, transparent 9%)',
      'radial-gradient(circle at 70% 24%, #f7f3ea 0 7%, transparent 8%)',
      'radial-gradient(circle at 62% 68%, #f7f3ea 0 8%, transparent 9%)',
      'radial-gradient(circle at 30% 72%, #f7f3ea 0 7%, transparent 8%)',
      'radial-gradient(circle at 32% 26%, #c08a52 0%, #96643a 55%, #704a29 100%)',
    ].join(', '),
  };

  const state = {
    tab: 'colores',
    filter: 'todos',
    search: '',
    target: 'paint',
    recipesAll: false,
    parents: {
      A: { geno: G.genotypeFor(colorById.negro, 'M'), baseColorId: 'negro' },
      B: { geno: G.genotypeFor(colorById.blanco, 'F'), baseColorId: 'blanco' },
    },
    f1Undo: null,
    advOpen: { A: false, B: false },
    detailOpen: false,
    dialogColor: null,
    plumageA: 'rizada',
    plumageB: 'sedosa',
    plumageF2: false,
    registryFilter: 'todos',
    registrySearch: '',
    registryOpenId: null,
    eggA: 'marron-oscuro',
    eggB: 'azul-het',
  };

  /* ------------------------------------------------------------------ *
   *  Utilidades
   * ------------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function fmtPct(p, digits) {
    const v = p * 100;
    if (v <= 0) return '0 %';
    if (v < 0.05) return '<0,1 %';
    const d = typeof digits === 'number' ? digits : 1;
    const rounded = Number(v.toFixed(d));
    if (Math.abs(rounded - Math.round(rounded)) < 0.05) return Math.round(rounded) + ' %';
    return rounded.toFixed(d).replace('.', ',') + ' %';
  }
  function eggsFor(p, conf) {
    if (p >= 0.9999) return 1;
    if (p <= 0) return null;
    const c = conf || 0.9;
    const n = Math.ceil(Math.log(1 - c) / Math.log(1 - p));
    return n > 999 ? null : n;
  }
  function scrollBehavior() {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    } catch (e) { return 'auto'; }
  }
  function extLink(url, labelHTML) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + labelHTML +
      '<span class="sr-only"> (se abre en una pestaña nueva)</span></a>';
  }
  function swatchHTML(sw, size, extra) {
    return '<span class="swatch ' + (size || 'md') + ' ' + (extra || '') + '" style="background:' + sw + '" aria-hidden="true"></span>';
  }
  function phenoOf(color, sex) {
    if (color.model === 'manual') {
      return { id: color.id, name: color.name, swatch: MANUAL_SW[color.id] || '#d8cfc2' };
    }
    return G.classify(G.genotypeFor(color, sex || 'M'));
  }
  const IMAGES = window.SILKIE_IMAGES || {};
  /* Acepta entradas mínimas { src, alt, author, license, licenseUrl, pageUrl, source }:
     si src termina en -1200.jpg se derivan thumb (-400.jpg) y srcset (400/640/1200). */
  function normalizeImage(im) {
    if (!im || !im.src) return null;
    if (im.srcset || im.thumb) return im;
    const m = /^(.*)-1200\.jpg$/.exec(im.src);
    if (m) {
      return Object.assign({}, im, {
        thumb: m[1] + '-400.jpg',
        srcset: m[1] + '-400.jpg 400w, ' + m[1] + '-640.jpg 640w, ' + im.src + ' 1200w',
      });
    }
    return im;
  }
  function imagesFor(id) {
    const v = IMAGES[id];
    if (!v) return [];
    return (Array.isArray(v) ? v : [v]).map(normalizeImage).filter(Boolean);
  }
  function imageFor(id) { return imagesFor(id)[0] || null; }
  function imgTag(im, opts) {
    const o = opts || {};
    const cls = o.cls ? ' class="' + esc(o.cls) + '"' : '';
    const sizes = o.sizes ? ' sizes="' + esc(o.sizes) + '"' : '';
    const srcset = im.srcset ? ' srcset="' + esc(im.srcset) + '"' : '';
    const pos = im.position && im.position !== '50% 50%' ? ' style="object-position:' + esc(im.position) + '"' : '';
    const load = o.eager ? ' loading="eager" fetchpriority="high"' : ' loading="lazy" decoding="async"';
    return '<img' + cls + ' src="' + esc(im.src) + '"' + srcset + sizes + pos + ' alt="' + esc(im.alt || '') + '"' + load + '>';
  }
  function creditHTML(im) {
    const parts = [];
    if (im.author) {
      parts.push(im.pageUrl ? extLink(im.pageUrl, esc(im.author)) : esc(im.author));
    }
    if (im.license) {
      parts.push(im.licenseUrl ? extLink(im.licenseUrl, esc(im.license)) : esc(im.license));
    }
    if (im.source) parts.push(esc(im.source));
    return parts.join(' · ');
  }
  function colorGenoText(color) {
    if (color.model === 'manual') return color.genotypeText;
    const m = G.fmtGenotype(G.genotypeFor(color, 'M'));
    const f = G.fmtGenotype(G.genotypeFor(color, 'F'));
    return m === f ? m : '♂ ' + m + '  ·  ♀ ' + f;
  }
  function badgesHTML(color) {
    return color.badges.map((b) => {
      let cls = '';
      if (/no resuelta|modelo|complejo|orientativo|no estándar|en desarrollo/i.test(b)) cls = ' warn';
      else if (/ligado|sexo/i.test(b)) cls = ' info';
      else if (/dominante/i.test(b)) cls = ' plum';
      return '<span class="badge' + cls + '">' + esc(b) + '</span>';
    }).join('');
  }
  function sexInfo(r) {
    const hasM = r.pM > 1e-12;
    const hasF = r.pF > 1e-12;
    if (hasM && !hasF) return { type: 'M' };
    if (hasF && !hasM) return { type: 'F' };
    if (hasM && hasF && Math.abs(r.pM - r.pF) > 1e-9) return { type: 'split' };
    return null;
  }
  function sexNoteHTML(r) {
    const si = sexInfo(r);
    if (!si) return '';
    if (si.type === 'M') return '<span class="sex-note">solo machos ♂</span>';
    if (si.type === 'F') return '<span class="sex-note">solo hembras ♀</span>';
    return '<span class="sex-note" title="Porcentaje dentro de cada sexo">♂ ' + fmtPct(r.pM) + ' de machos · ♀ ' + fmtPct(r.pF) + ' de hembras</span>';
  }
  function carrierBadges(list) {
    if (!list || !list.length) return '';
    return '<span class="carrier">Porta: ' + esc(list.join(' · ')) + '</span>';
  }
  function genoBlockHTML(r) {
    const vars = r.variants || [];
    if (!vars.length) return '';
    if (vars.length === 1) {
      const v = vars[0];
      return '<span class="geno-label">Genotipo:</span> <span class="geno">' + esc(v.label) + '</span>' + carrierBadges(v.carriers);
    }
    return '<div class="variants"><span class="geno-label">Genotipos posibles:</span>' +
      vars.map((v) =>
        '<span class="variant-row"><span class="geno">' + esc(v.label) + '</span>' +
        '<span class="variant-pct">' + fmtPct(v.p) + '</span>' + carrierBadges(v.carriers) + '</span>'
      ).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ *
   *  URL, historial y pestañas
   * ------------------------------------------------------------------ */
  function hashForState() {
    if (state.tab === 'registro') return '#registro' + (state.registryOpenId ? '/' + state.registryOpenId : '');
    if (state.tab === 'plumaje') return '#plumaje/' + state.plumageA + '/' + state.plumageB;
    if (state.tab === 'conseguir') return '#conseguir/' + state.target;
    if (state.tab === 'cruzar') {
      const a = G.findColorForGenotype(state.parents.A.geno);
      const b = G.findColorForGenotype(state.parents.B.geno);
      return '#cruzar' + (a && b ? '/' + a.id + '/' + b.id : '');
    }
    return '#' + state.tab;
  }
  function syncUrl(mode) {
    const h = hashForState();
    if (location.hash === h) return;
    try {
      if (mode === 'push') history.pushState({ tab: state.tab }, '', h);
      else history.replaceState({ tab: state.tab }, '', h);
    } catch (e) { /* file:// puede fallar en algunos navegadores */ }
  }
  function parseHash(hash) {
    const raw = String(hash || '').replace(/^#/, '');
    let parts;
    try { parts = raw.split('/').map(decodeURIComponent); } catch (e) { parts = raw.split('/'); }
    const tab = TABS.includes(parts[0]) ? parts[0] : 'colores';
    const res = { tab };
    if (tab === 'conseguir' && parts[1] && colorById[parts[1]]) res.target = parts[1];
    if (tab === 'cruzar' && parts[1] && parts[2] && colorById[parts[1]] && colorById[parts[2]] &&
        colorById[parts[1]].model !== 'manual' && colorById[parts[2]].model !== 'manual') {
      res.a = parts[1];
      res.b = parts[2];
    }
    if (tab === 'plumaje') {
      const pids = (D.plumage.types || []).map((t) => t.id);
      if (parts[1] && pids.includes(parts[1])) res.pA = parts[1];
      if (parts[2] && pids.includes(parts[2])) res.pB = parts[2];
    }
    if (tab === 'registro' && parts[1] && registryById[parts[1]]) res.rid = parts[1];
    return res;
  }
  function setTab(tab, opts) {
    opts = opts || {};
    if (!TABS.includes(tab)) tab = 'colores';
    state.tab = tab;
    if (SUBTABS.includes(tab)) lastSilkieTab = tab;
    const primary = PRIMARY_OF[tab];
    /* Nivel 1: Sedosa · Registro · Genética 101 */
    $$('#tabs .tab').forEach((b) => {
      const on = b.dataset.primary === primary;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    /* Nivel 2: herramientas de la sedosa */
    $$('#subtabs .subtab').forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    /* Envoltorios principales */
    const primaryPanels = { sedosa: 'panel-sedosa', registro: 'panel-registro', guia: 'panel-guia' };
    Object.keys(primaryPanels).forEach((k) => {
      const el = document.getElementById(primaryPanels[k]);
      if (!el) return;
      const on = k === primary;
      el.classList.toggle('is-active', on);
      el.hidden = !on;
    });
    /* Subpaneles de la sedosa */
    SUBTABS.forEach((t) => {
      const el = document.getElementById('panel-' + t);
      if (!el) return;
      const on = t === tab;
      el.classList.toggle('is-active', on);
      el.hidden = !on;
    });
    document.title = DOC_TITLES[tab] || DOC_TITLES.colores;
    if (!opts.keepUrl) syncUrl(opts.push ? 'push' : 'replace');
    if (opts.focus) {
      let focusEl;
      if (opts.primaryFocus) focusEl = $('#tabs .tab[data-primary="' + primary + '"]');
      else if (SUBTABS.includes(tab)) focusEl = $('#subtabs .subtab[data-tab="' + tab + '"]');
      else focusEl = $('#tabs .tab[data-primary="' + primary + '"]');
      if (focusEl) focusEl.focus({ preventScroll: true });
    }
    if (!opts.keepScroll) window.scrollTo(0, 0);
  }
  function goPrimary(primary, opts) {
    const target = primary === 'sedosa' ? (lastSilkieTab || 'colores') : primary;
    setTab(target, Object.assign({ push: true }, opts || {}));
  }
  function applyLocation() {
    const p = parseHash(location.hash);
    // Fijar la pestaña destino antes de recalcular: updateCrossResults sincroniza el hash.
    state.tab = p.tab;
    let changedTarget = false;
    if (p.target && p.target !== state.target) {
      state.target = p.target;
      state.recipesAll = false;
      changedTarget = true;
    }
    if (p.a && p.b) {
      const ga = G.genotypeFor(colorById[p.a], 'M');
      const gb = G.genotypeFor(colorById[p.b], 'F');
      if (!G.sameGenotype(ga, state.parents.A.geno) || !G.sameGenotype(gb, state.parents.B.geno)) {
        state.parents.A = { geno: ga, baseColorId: p.a };
        state.parents.B = { geno: gb, baseColorId: p.b };
        state.f1Undo = null;
        renderParentCard('A');
        renderParentCard('B');
        updateCrossResults();
      }
    }
    if (changedTarget) {
      renderTargetPicker();
      renderTarget();
    }
    if ((p.pA && p.pA !== state.plumageA) || (p.pB && p.pB !== state.plumageB)) {
      if (p.pA) state.plumageA = p.pA;
      if (p.pB) state.plumageB = p.pB;
      state.plumageF2 = false;
      syncPlumageParents();
      renderPlumageResults();
    }
    const wantRid = p.tab === 'registro' && p.rid ? p.rid : null;
    if (wantRid && state.registryOpenId !== wantRid) {
      openRegistryEntry(wantRid, { keepUrl: true });
    } else if (!wantRid && state.registryOpenId) {
      state.registryOpenId = null;
      if (regDialog && regDialog.open) regDialog.close();
    }
    setTab(p.tab, { keepUrl: true, keepScroll: true });
  }

  /* ------------------------------------------------------------------ *
   *  COLORES — rejilla, filtros, ficha
   * ------------------------------------------------------------------ */
  function renderFilters() {
    const host = $('#color-filters');
    if (host.children.length) {
      $$('[data-filter]', host).forEach((b) => {
        const on = b.dataset.filter === state.filter;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      return;
    }
    const counts = { todos: D.colors.length };
    D.colors.forEach((c) => { counts[c.group] = (counts[c.group] || 0) + 1; });
    host.innerHTML = D.groups.map((g) =>
      '<button type="button" class="chip' + (state.filter === g.id ? ' is-active' : '') + '" data-filter="' + g.id + '" aria-pressed="' + (state.filter === g.id) + '">' + esc(g.label) + ' <span class="chip-count">' + (counts[g.id] || 0) + '</span></button>'
    ).join('');
  }

  function cardHTML(c) {
    const ph = phenoOf(c, 'M');
    const im = imageFor(c.id);
    const actions = c.model === 'manual'
      ? '<button class="link-btn solid" type="button" data-action="open" data-id="' + c.id + '">Ver ficha</button>' +
        '<button class="link-btn" type="button" data-action="target" data-id="' + c.id + '">¿Cómo se consigue?</button>'
      : '<button class="link-btn solid" type="button" data-action="cross" data-id="' + c.id + '">Cruzar →</button>' +
        '<button class="link-btn" type="button" data-action="target" data-id="' + c.id + '">¿Cómo se consigue?</button>';
    const cover = im
      ? '<div class="card-photo" data-action="open" data-id="' + c.id + '" title="' + esc(im.credit || '') + '">' +
          imgTag(im, { sizes: '(max-width: 560px) 92vw, (max-width: 1180px) 45vw, 270px' }) +
        '</div>'
      : '<div class="card-cover" aria-hidden="true">' + swatchHTML(ph.swatch, 'xl') + '<span class="cover-note">Muestra de color</span></div>';
    const sw = im ? swatchHTML(ph.swatch, 'sm') : '';
    return '<article class="color-card">' +
      '<div class="card-media">' + cover + '</div>' +
      '<div class="card-body">' +
        '<div class="card-top">' + sw +
          '<div class="card-titles"><h3 class="card-title"><button type="button" class="title-btn" data-action="open" data-id="' + c.id + '">' + esc(c.name) + '</button></h3>' +
          '<p class="color-alias">' + esc(c.alias) + '</p></div>' +
        '</div>' +
        '<div class="badges">' + badgesHTML(c) + '</div>' +
        '<p class="tagline">' + esc(c.tagline) + '</p>' +
        '<div class="card-geno">' + esc(colorGenoText(c)) + '</div>' +
        '<div class="card-actions">' + actions + '</div>' +
      '</div>' +
    '</article>';
  }

  function searchBlob(c) {
    return norm([
      c.name, c.alias, c.tagline, c.description, c.id, c.genotypeText || '',
      (c.badges || []).join(' '), (c.howTo || []).join(' '), c.gotcha || '',
      c.model === 'manual' ? '' : colorGenoText(c),
    ].join(' '));
  }

  function renderGrid() {
    const q = norm(state.search.trim());
    const list = D.colors.filter((c) => {
      if (state.filter !== 'todos' && c.group !== state.filter) return false;
      if (!q) return true;
      return searchBlob(c).includes(q);
    });
    const grid = $('#color-grid');
    if (!list.length) {
      const gLabel = (D.groups.find((g) => g.id === state.filter) || {}).label || 'Todos';
      const bits = [];
      if (state.filter !== 'todos') bits.push('del tipo «' + esc(gLabel) + '»');
      if (state.search.trim()) bits.push('que coincidan con «' + esc(state.search.trim()) + '»');
      grid.innerHTML = '<div class="callout soft empty-state"><p>No hay colores ' + (bits.join(' ') || 'con esos criterios') +
        '. Prueba con otros términos' + (state.filter !== 'todos' ? ' o quita el filtro' : '') + '.</p>' +
        '<button type="button" class="btn ghost small" data-clear-filters>Limpiar filtros y búsqueda</button></div>';
      const liveEmpty = $('#color-live');
      if (liveEmpty) liveEmpty.textContent = 'No hay colores con esos criterios.';
      return;
    }
    /* Rejilla única y fluida (las categorías se filtran con los chips, que muestran su recuento). */
    grid.innerHTML = '<div class="color-grid">' + list.map(cardHTML).join('') + '</div>';
    const live = $('#color-live');
    if (live) live.textContent = list.length + (list.length === 1 ? ' color mostrado.' : ' colores mostrados.');
  }

  const dialog = $('#color-dialog');
  const dialogBody = $('#dialog-body');
  const regDialog = $('#registry-dialog');
  const regDialogBody = $('#registry-dialog-body');
  function photoCaption(im) {
    return creditHTML(im) + (im.note ? ' · <span class="photo-note">' + esc(im.note) + '</span>' : '');
  }
  function dialogPhotoHTML(id) {
    const photos = imagesFor(id);
    if (!photos.length) return '';
    const main = photos[0];
    let html = '<figure class="dialog-photo">' +
      '<div class="dialog-photo-main" id="dialog-photo-main">' + imgTag(main, { sizes: '(max-width: 700px) 92vw, 640px', eager: true }) + '</div>' +
      '<figcaption id="dialog-photo-credit" aria-live="polite">' + photoCaption(main) + '</figcaption>';
    if (photos.length > 1) {
      html += '<div class="dialog-thumbs" role="group" aria-label="Más fotos de ejemplo">' +
        photos.map((p, i) =>
          '<button type="button" class="dialog-thumb' + (i === 0 ? ' is-active' : '') + '" data-dialog-photo="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="Ver foto ' + (i + 1) + ' de ' + photos.length + '" title="' + esc(p.alt || p.credit || '') + '">' +
            '<img src="' + esc(p.thumb || p.src) + '" alt="" loading="lazy" decoding="async">' +
          '</button>'
        ).join('') + '</div>';
    }
    html += '</figure>';
    return html;
  }
  function openDialog(id) {
    const c = colorById[id];
    if (!c) return;
    state.dialogColor = id;
    const ph = phenoOf(c, 'M');
    let html = '<div class="dialog-top">' + swatchHTML(ph.swatch, 'xl') +
      '<div><p class="alias">' + esc(c.alias) + '</p><h3 id="dialog-title">' + esc(c.name) + '</h3>' +
      '<div class="badges">' + badgesHTML(c) + '</div></div></div>' +
      dialogPhotoHTML(id) +
      '<p class="dialog-desc">' + esc(c.description) + '</p>' +
      '<div class="geno-box"><span>Genotipo</span><code>' + esc(colorGenoText(c)) + '</code></div>';
    if (c.model === 'manual') {
      html += '<div class="callout warn"><strong>Sin cálculo automático.</strong> Este color no se calcula con proporciones exactas en esta web: la ficha es una guía cualitativa basada en los genes conocidos y la selección.</div>';
    }
    if (c.caveat === 'paint') {
      if (c.model !== 'manual') html += '<div class="callout warn"><strong>Genética no confirmada.</strong> No hay estudios genéticos publicados sobre el paint: la hipótesis más aceptada es blanco dominante heterocigoto (I/i⁺) sobre base negra, con expresión muy variable. Los porcentajes son orientativos. Lee «Dálmata / Paint» en Genética 101.</div>';
    }
    html += '<h4>Cómo conseguirlo</h4><ul class="howto">' + c.howTo.map((h) => '<li>' + esc(h) + '</li>').join('') + '</ul>' +
      '<div class="callout warn"><strong>Ojo con…</strong> ' + esc(c.gotcha) + '</div>' +
      '<div class="dialog-actions">';
    if (c.model !== 'manual') {
      html += '<button class="btn primary small" type="button" data-dialog-action="cross" data-id="' + c.id + '">Abrir en la calculadora →</button>';
    }
    html += '<button class="btn ghost small" type="button" data-dialog-action="target" data-id="' + c.id + '">Ver qué cruzar para conseguirlo</button>' +
      '<button class="btn ghost small" type="button" data-dialog-action="close">Cerrar</button></div>';
    dialogBody.innerHTML = html;
    if (dialog.open) dialog.close();
    dialog.showModal();
    const inner = $('.dialog-inner', dialog);
    if (inner) inner.scrollTop = 0;
  }
  function closeDialog() { if (dialog.open) dialog.close(); }

  /* ------------------------------------------------------------------ *
   *  CRUZAR — padres y resultados
   * ------------------------------------------------------------------ */
  function sexOfParent(p) { return p === 'A' ? 'M' : 'F'; }

  function colorOptionsHTML(p) {
    const g = state.parents[p].geno;
    const matched = G.findColorForGenotype(g);
    let html = modeled.map((c) =>
      '<option value="' + c.id + '"' + (matched && matched.id === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'
    ).join('');
    html += '<option value="__custom"' + (!matched ? ' selected' : '') + '>Personalizado (portador / genotipo no estándar)</option>';
    return html;
  }

  function locusRowHTML(p, locus, g, sex) {
    const pair = g[locus.key];
    function selHTML(slot) {
      const val = pair[slot];
      const opts = locus.alleles.map((a) =>
        '<option value="' + a + '"' + (a === val ? ' selected' : '') + '>' + esc(D.alleles[locus.key][a].label) + '</option>'
      ).join('');
      return '<select data-parent="' + p + '" data-locus="' + locus.key + '" data-slot="' + slot + '" aria-label="' + esc(locus.name) + ', alelo ' + (slot + 1) + '" title="' + esc(locus.summary) + '">' + opts + '</select>';
    }
    let control;
    if (locus.type === 'auto' || sex === 'M') {
      control = selHTML(0) + selHTML(1);
    } else {
      control = selHTML(0) + '<span class="w-allele" title="La hembra es ZW: solo tiene un alelo Z">W</span>';
    }
    return '<div class="locus-row"><span class="locus-name" title="' + esc(locus.summary) + '">' + esc(locus.short || locus.name) + '</span>' +
      '<div class="allele-pair">' + control + '</div></div>';
  }

  function renderParentEditor(p) {
    const sex = sexOfParent(p);
    const g = state.parents[p].geno;
    let html = '<div class="locus-group-title">Autosómicos</div>';
    D.loci.filter((l) => l.type === 'auto').forEach((l) => { html += locusRowHTML(p, l, g, sex); });
    html += '<div class="locus-group-title">Ligados al sexo (Z)</div>';
    D.loci.filter((l) => l.type === 'z').forEach((l) => { html += locusRowHTML(p, l, g, sex); });
    html += '<p class="locus-help">W = cromosoma sin genes de color: la gallina solo tiene un alelo Z. Pasa el cursor (o mantén pulsado) sobre el nombre de un gen para ver qué hace.</p>';
    html += '<button type="button" class="adv-reset" data-reset="' + p + '" hidden></button>';
    $('#editor-' + p).innerHTML = html;
  }

  function syncParentMeta(p) {
    const g = state.parents[p].geno;
    const ph = G.classify(g);
    $('#pheno-' + p).textContent = ph.name;
    $('#swatch-' + p).style.background = ph.swatch;
    const carr = G.carriersOf(g);
    $('#geno-' + p).innerHTML = esc(G.fmtGenotype(g)) +
      (carr.length ? '<span class="carrier-line">Porta: ' + esc(carr.join(' · ')) + '</span>' : '');
    const matched = G.findColorForGenotype(g);
    $('#color-' + p).value = matched ? matched.id : '__custom';
    const reset = $('#editor-' + p + ' .adv-reset');
    if (reset) {
      const base = state.parents[p].baseColorId ? colorById[state.parents[p].baseColorId] : null;
      const canReset = !!(base && !G.sameGenotype(g, G.genotypeFor(base, sexOfParent(p))));
      reset.hidden = !canReset;
      if (canReset) reset.textContent = 'Restablecer al genotipo de «' + base.name + '»';
    }
  }

  function renderParentCard(p) {
    const sex = sexOfParent(p);
    const g = state.parents[p].geno;
    const ph = G.classify(g);
    const card = $('.parent-card[data-parent="' + p + '"]');
    card.innerHTML =
      '<div class="parent-head">' +
        '<span class="sex-badge"><span class="sex-ico">' + (sex === 'M' ? '♂' : '♀') + '</span>' + (sex === 'M' ? 'Gallo · padre' : 'Gallina · madre') + '</span>' +
        '<span class="swatch md" id="swatch-' + p + '" style="background:' + ph.swatch + '" aria-hidden="true"></span>' +
      '</div>' +
      '<label class="field-label" for="color-' + p + '">Color de partida</label>' +
      '<select class="select" id="color-' + p + '">' + colorOptionsHTML(p) + '</select>' +
      '<h3 class="parent-pheno" id="pheno-' + p + '">' + esc(ph.name) + '</h3>' +
      '<p class="parent-geno" id="geno-' + p + '"></p>' +
      '<details class="adv" id="adv-' + p + '">' +
        '<summary>Editar genotipo (avanzado)</summary>' +
        '<div class="locus-grid" id="editor-' + p + '"></div>' +
      '</details>';
    renderParentEditor(p);
    syncParentMeta(p);
    const adv = $('#adv-' + p);
    adv.open = !!state.advOpen[p];
    adv.addEventListener('toggle', () => { state.advOpen[p] = adv.open; });
  }

  function resultRowHTML(r) {
    return '<div class="result-row">' + swatchHTML(r.swatch, 'md') +
      '<div class="result-main">' +
        '<div class="result-top"><strong>' + esc(r.name) + '</strong><span class="pct">' + fmtPct(r.overall) + '</span></div>' +
        '<div class="bar"><span style="width:' + (r.overall * 100).toFixed(2) + '%"></span></div>' +
        '<div class="result-meta">' + sexNoteHTML(r) + genoBlockHTML(r) + '</div>' +
      '</div></div>';
  }

  function detailHTML(pa, pb) {
    const rows = G.locusBreakdown(pa, pb);
    let inner = '';
    if (!rows.length) {
      inner = '<p style="margin:8px 0 2px;font-size:13.5px;color:var(--muted)">No hay variación en los genes del modelo: todos los hijos salen genéticamente iguales que los padres para estos loci.</p>';
    } else {
      inner = rows.map((row) => {
        const loc = locusByKey[row.id];
        const name = esc(loc.key) + ' <small>' + esc(loc.name.split('·')[1] ? loc.name.split('·')[1].trim() : '') + '</small>';
        if (row.type === 'auto') {
          const outs = row.outcomes.map((o) => '<span class="outcome">' + esc(o.label) + ' <b>' + fmtPct(o.p) + '</b></span>').join('');
          return '<div class="locus-detail-row"><div class="locus-detail-name">' + name + '</div><div class="outcomes">' + outs + '</div></div>';
        }
        const oM = row.sons.map((o) => '<span class="outcome">' + esc(o.label) + ' <b>' + fmtPct(o.p) + '</b></span>').join('');
        const oF = row.daughters.map((o) => '<span class="outcome">' + esc(o.label) + ' <b>' + fmtPct(o.p) + '</b></span>').join('');
        return '<div class="locus-detail-row"><div class="locus-detail-name">' + name + '</div>' +
          '<div class="z-split"><div><span class="z-label">Hijos ♂</span>' + oM + '</div>' +
          '<div><span class="z-label">Hijas ♀</span>' + oF + '</div></div></div>';
      }).join('');
    }
    return '<details class="detail-details"><summary>Ver proporciones gen a gen</summary>' + inner + '</details>';
  }

  function updateCrossResults() {
    const pa = state.parents.A.geno;
    const pb = state.parents.B.geno;
    const res = G.analyzeCross(pa, pb);
    const phA = G.classify(pa);
    const phB = G.classify(pb);

    let html = '<div class="result-head">' +
      '<h3 class="result-title"><span class="pair">' + esc(phA.name) + ' <span class="x">♂</span></span> <span class="x">×</span> <span class="pair">' + esc(phB.name) + ' <span class="x">♀</span></span></h3>' +
      '<p class="result-sub">' + (res.list.length === 1 ? 'Un único resultado posible' : res.list.length + ' resultados posibles') + ' · probabilidades por huevo</p>' +
      '</div>';

    if (state.f1Undo) {
      html += '<div class="undo-bar"><span>Mostrando la F2 de <strong>' + esc(state.f1Undo.label) + '</strong>.</span>' +
        '<button class="btn ghost small" type="button" id="undo-f1-btn">↶ Volver a los padres anteriores</button></div>';
    }

    if (res.hasPaintParent) {
      html += '<div class="callout warn" style="margin:0 0 12px"><strong>Hipótesis I/i⁺ (no confirmada).</strong> Sin estudios genéticos publicados: paint × paint ≈ 50 % paint, 25 % negro y 25 % blanco dominante, pero la expresión es muy variable (manchas pequeñas, «black paints», pocos «few-spot»). Consulta la ficha de Paint.</div>';
    }

    const TOP = 10;
    const top = res.list.slice(0, TOP);
    const rest = res.list.slice(TOP);
    html += '<div class="result-list">' + top.map(resultRowHTML).join('') + '</div>';
    if (rest.length) {
      html += '<details class="more-results"><summary>Otros resultados poco probables (' + rest.length + ')</summary>' +
        '<div class="result-list">' + rest.map(resultRowHTML).join('') + '</div></details>';
    }

    const f1m = G.fmtGenotype(res.f1.rooster);
    const f1f = G.fmtGenotype(res.f1.hen);
    const f1text = res.f1.uniform
      ? 'F1 típica: ♂ <code>' + esc(f1m) + '</code> × ♀ <code>' + esc(f1f) + '</code>. Cría esos hijos entre sí para ver la F2.'
      : 'Una F1 posible (la más frecuente): ♂ <code>' + esc(f1m) + '</code> × ♀ <code>' + esc(f1f) + '</code>. La F1 no es uniforme; el botón carga esta combinación.';
    html += '<div class="result-foot">' +
      '<p>' + f1text + '</p>' +
      '<button class="btn primary" type="button" id="f1-btn">Cruzar la F1 entre sí →</button>' +
      '</div>';

    $('#cross-result').innerHTML = html;

    // Detalle gen a gen (conservar si estaba abierto)
    const wasOpen = state.detailOpen;
    $('#cross-detail').innerHTML = detailHTML(pa, pb);
    const det = $('#cross-detail details');
    if (det) {
      det.open = wasOpen;
      det.addEventListener('toggle', () => { state.detailOpen = det.open; });
    }

    // Anuncio breve para lectores de pantalla
    const live = $('#cross-live');
    if (live) {
      live.textContent = phA.name + ' por ' + phB.name + ': ' + res.list.length +
        (res.list.length === 1 ? ' resultado. ' : ' resultados. ') +
        'Más probable: ' + res.list[0].name + ', ' + fmtPct(res.list[0].overall) + '.';
    }
    syncUrl('replace');
  }

  function useInCross(id, which) {
    const c = colorById[id];
    if (!c || c.model === 'manual') return;
    const p = which || 'A';
    state.parents[p].geno = G.genotypeFor(c, sexOfParent(p));
    state.parents[p].baseColorId = c.id;
    state.f1Undo = null;
    renderParentCard(p);
    updateCrossResults();
  }

  function onParentChange(e) {
    const t = e.target;
    if (t.matches('select[data-locus]')) {
      const p = t.dataset.parent;
      const locus = t.dataset.locus;
      const slot = Number(t.dataset.slot);
      state.parents[p].geno[locus][slot] = t.value;
      state.f1Undo = null;
      syncParentMeta(p);
      updateCrossResults();
      return;
    }
    if (t.id === 'color-A' || t.id === 'color-B') {
      const p = t.id === 'color-A' ? 'A' : 'B';
      if (t.value === '__custom') return;
      const c = colorById[t.value];
      if (!c) return;
      state.parents[p].geno = G.genotypeFor(c, sexOfParent(p));
      state.parents[p].baseColorId = c.id;
      state.f1Undo = null;
      renderParentEditor(p);
      syncParentMeta(p);
      updateCrossResults();
    }
  }

  function onParentClick(e) {
    const rst = e.target.closest('[data-reset]');
    if (!rst) return;
    const p = rst.dataset.reset;
    const base = state.parents[p].baseColorId ? colorById[state.parents[p].baseColorId] : null;
    if (!base) return;
    state.parents[p].geno = G.genotypeFor(base, sexOfParent(p));
    state.f1Undo = null;
    renderParentEditor(p);
    syncParentMeta(p);
    updateCrossResults();
    const sel = $('#color-' + p);
    if (sel) sel.focus({ preventScroll: true });
  }

  function swapParentsUI() {
    const swapped = G.swapParents(state.parents.A.geno, state.parents.B.geno);
    state.parents.A.geno = swapped[0];
    state.parents.B.geno = swapped[1];
    const ma = G.findColorForGenotype(swapped[0]);
    const mb = G.findColorForGenotype(swapped[1]);
    state.parents.A.baseColorId = ma ? ma.id : null;
    state.parents.B.baseColorId = mb ? mb.id : null;
    state.f1Undo = null;
    renderParentCard('A');
    renderParentCard('B');
    updateCrossResults();
  }

  function crossF1() {
    const res = G.analyzeCross(state.parents.A.geno, state.parents.B.geno);
    if (!res.f1.rooster || !res.f1.hen) return;
    const phA = G.classify(state.parents.A.geno);
    const phB = G.classify(state.parents.B.geno);
    state.f1Undo = {
      A: { geno: G.clone(state.parents.A.geno), baseColorId: state.parents.A.baseColorId },
      B: { geno: G.clone(state.parents.B.geno), baseColorId: state.parents.B.baseColorId },
      label: phA.name + ' × ' + phB.name,
    };
    state.parents.A.geno = G.clone(res.f1.rooster);
    state.parents.B.geno = G.clone(res.f1.hen);
    const ma = G.findColorForGenotype(state.parents.A.geno);
    const mb = G.findColorForGenotype(state.parents.B.geno);
    state.parents.A.baseColorId = ma ? ma.id : null;
    state.parents.B.baseColorId = mb ? mb.id : null;
    renderParentCard('A');
    renderParentCard('B');
    updateCrossResults();
    const undo = $('#undo-f1-btn');
    if (undo) undo.focus({ preventScroll: true });
    const parentsEl = $('#parents');
    if (parentsEl) parentsEl.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  }

  function undoF1() {
    if (!state.f1Undo) return;
    state.parents.A = { geno: G.clone(state.f1Undo.A.geno), baseColorId: state.f1Undo.A.baseColorId };
    state.parents.B = { geno: G.clone(state.f1Undo.B.geno), baseColorId: state.f1Undo.B.baseColorId };
    state.f1Undo = null;
    renderParentCard('A');
    renderParentCard('B');
    updateCrossResults();
    const b = $('#f1-btn');
    if (b) b.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------------ *
   *  CONSEGUIR — recetas por color objetivo
   * ------------------------------------------------------------------ */
  const recipeCache = {};
  function recipesFor(targetId) {
    if (recipeCache[targetId]) return recipeCache[targetId];
    const out = [];
    for (const a of modeled) {
      for (const b of modeled) {
        // «Paint few-spot» es un fenotipo extremo y raro: no lo usamos como
        // progenitor recomendado salvo que sea justo el objetivo.
        if (targetId !== 'paint-few' && (a.id === 'paint-few' || b.id === 'paint-few')) continue;
        const res = G.analyzeCross(G.genotypeFor(a, 'M'), G.genotypeFor(b, 'F'));
        const hit = res.list.find((r) => r.id === targetId);
        if (!hit) continue;
        const others = res.list
          .filter((r) => r.id !== targetId)
          .map((r) => {
            const si = sexInfo(r);
            const carr = [];
            (r.variants || []).forEach((v) => v.carriers.forEach((c) => { if (!carr.includes(c)) carr.push(c); }));
            return {
              name: r.name,
              p: r.overall,
              only: si && si.type === 'M' ? 'M' : si && si.type === 'F' ? 'F' : null,
              carriers: carr,
            };
          });
        out.push({
          a, b, hit, others,
          bothSame: a.id === targetId && b.id === targetId,
        });
      }
    }
    // Orden «de criador»: primero el cruce del color consigo mismo, luego el color
    // con un color básico, después con cualquier otro, y al final las parejas
    // que no llevan el color objetivo (aunque den un % alto).
    const basic = { negro: 0, blanco: 1, azul: 2, splash: 3 };
    const isBasic = (id) => Object.prototype.hasOwnProperty.call(basic, id);
    out.forEach((rec) => {
      const aT = rec.a.id === targetId;
      const bT = rec.b.id === targetId;
      const other = aT && !bT ? rec.b : bT && !aT ? rec.a : rec.a;
      if (aT && bT) rec.tier = 1;
      else if ((aT || bT) && isBasic(other.id)) rec.tier = 2;
      else if (!aT && !bT && rec.hit.overall >= 0.9999) rec.tier = 2.5;
      else if (aT || bT) rec.tier = 3;
      else rec.tier = 4;
      rec.basicOrder = isBasic(other.id) ? basic[other.id] : 99;
      rec.bothSex = !!(rec.hit.bestM && rec.hit.bestF);
    });
    out.sort((x, y) =>
      (x.tier - y.tier) ||
      (y.hit.overall - x.hit.overall) ||
      (x.basicOrder - y.basicOrder) ||
      (Number(y.bothSex) - Number(x.bothSex)) ||
      x.a.name.localeCompare(y.a.name, 'es') ||
      x.b.name.localeCompare(y.b.name, 'es')
    );
    // Quitar parejas espejo (A ♂ × B ♀ y B ♂ × A ♀) cuando dan exactamente lo mismo.
    const seen = new Set();
    const unique = [];
    for (const rec of out) {
      const pairKey = [rec.a.id, rec.b.id].slice().sort().join('+');
      const othersKey = rec.others
        .map((o) => o.name + ':' + o.p.toFixed(4) + ':' + (o.only || ''))
        .slice().sort().join(',');
      const sig = pairKey + '|' + rec.hit.overall.toFixed(4) + '|' + othersKey +
        '|' + Number(!!rec.hit.bestM) + Number(!!rec.hit.bestF);
      if (seen.has(sig)) continue;
      seen.add(sig);
      unique.push(rec);
    }
    recipeCache[targetId] = unique;
    return unique;
  }

  function renderTargetPicker() {
    const host = $('#target-picker');
    if (host.children.length) {
      $$('[data-target]', host).forEach((b) => {
        const on = b.dataset.target === state.target;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      revealActiveTargetChip();
      return;
    }
    host.innerHTML = D.colors.map((c) => {
      const ph = phenoOf(c, 'M');
      return '<button type="button" class="target-chip' + (state.target === c.id ? ' is-active' : '') + '" data-target="' + c.id + '" aria-pressed="' + (state.target === c.id) + '">' +
        swatchHTML(ph.swatch, '') + '<span>' + esc(c.name) + '</span>' +
        (c.model === 'manual' ? '<span class="mini-tag">complejo</span>' : '') + '</button>';
    }).join('');
    revealActiveTargetChip();
  }

  function revealActiveTargetChip() {
    const host = $('#target-picker');
    if (!host || host.scrollWidth <= host.clientWidth + 4) return;
    const active = $('.target-chip.is-active', host);
    if (!active) return;
    const hr = host.getBoundingClientRect();
    const ar = active.getBoundingClientRect();
    if (ar.left < hr.left || ar.right > hr.right) {
      host.scrollLeft += (ar.left + ar.width / 2) - (hr.left + hr.width / 2);
    }
  }

  function recipeHTML(rec) {
    const pa = phenoOf(rec.a, 'M');
    const pb = phenoOf(rec.b, 'F');
    const othersText = rec.others.length
      ? 'También salen: ' + rec.others.map((o) =>
          fmtPct(o.p) + ' ' + esc(o.name) + (o.only === 'M' ? ' (♂)' : o.only === 'F' ? ' (♀)' : '') +
          (o.carriers && o.carriers.length ? ' — porta ' + esc(o.carriers.join(', ')) : '')
        ).join(' · ')
      : 'Es el único resultado posible.';
    const n = eggsFor(rec.hit.overall);
    const eggs = n ? '<span class="recipe-eggs" title="Número aproximado de huevos para tener un 90 % de probabilidad de sacar al menos un pollito de este color (asumiendo 50 % machos y 50 % hembras, huevos independientes)">≈ ' + n + ' huevo' + (n === 1 ? '' : 's') + ' para 90 %</span>' : '';
    return '<div class="recipe">' +
      '<div class="recipe-parents">' +
        '<span class="mini-parent">' + swatchHTML(pa.swatch, '') + '<span class="sex">♂</span> ' + esc(rec.a.name) + '</span>' +
        '<span class="recipe-x">×</span>' +
        '<span class="mini-parent">' + swatchHTML(pb.swatch, '') + '<span class="sex">♀</span> ' + esc(rec.b.name) + '</span>' +
      '</div>' +
      '<div class="recipe-body">' +
        '<div class="recipe-bar"><span style="width:' + (rec.hit.overall * 100).toFixed(2) + '%"></span></div>' +
        '<div class="recipe-meta"><strong>' + fmtPct(rec.hit.overall) + '</strong>' + sexNoteHTML(rec.hit) + eggs + '</div>' +
        '<div class="recipe-others">' + othersText + '</div>' +
      '</div>' +
      '<button class="btn ghost small recipe-load" type="button" data-load-a="' + rec.a.id + '" data-load-b="' + rec.b.id + '">Abrir en la calculadora →</button>' +
    '</div>';
  }

  function renderTarget() {
    const c = colorById[state.target] || colorById.paint;
    const ph = phenoOf(c, 'M');
    const im = imageFor(c.id);
    const mediaHTML = im
      ? '<div class="target-media">' + imgTag(im, { cls: 'target-photo', sizes: '140px' }) +
        '<span class="swatch md target-media-chip" style="background:' + ph.swatch + '" aria-hidden="true"></span></div>'
      : swatchHTML(ph.swatch, 'xl');
    let html = '<div class="target-head">' + mediaHTML +
      '<div class="target-head-info"><p class="alias">' + esc(c.alias) + '</p><h3>' + esc(c.name) + '</h3>' +
      '<div class="badges">' + badgesHTML(c) + '</div>' +
      '<p class="geno-line">' + esc(colorGenoText(c)) + '</p></div></div>';

    if (c.caveat === 'paint') {
      if (c.model !== 'manual') html += '<div class="callout warn" style="margin:0 0 14px"><strong>Genética no confirmada.</strong> No hay estudios genéticos publicados sobre el paint. Los cruces de abajo salen de la hipótesis más aceptada (blanco dominante heterocigoto I/i⁺ sobre base negra) y de la experiencia de criadores: úsalos como orientación.</div>';
    }
    if (c.model === 'manual') {
      html += '<div class="callout warn" style="margin:0 0 14px"><strong>Sin cálculo automático.</strong> Este color no se calcula con proporciones exactas en esta web: la ficha es una guía cualitativa basada en los genes conocidos y la selección. Por eso no hay lista de parejas con porcentajes.</div>';
    }

    html += '<div class="target-block"><h4>Cómo se consigue</h4>' +
      '<ul class="howto">' + c.howTo.map((h) => '<li>' + esc(h) + '</li>').join('') + '</ul></div>';

    if (c.model !== 'manual') {
      const recipes = recipesFor(c.id);
      const LIMIT = 8;
      const shown = state.recipesAll ? recipes : recipes.slice(0, LIMIT);
      html += '<div class="target-block"><h4>Parejas que lo producen <small>ordenadas con criterio de criador: primero el mismo color y los básicos</small></h4>';
      if (!recipes.length) {
        html += '<p>Ninguna pareja del catálogo lo produce directamente. Sigue los pasos de arriba para llegar por portadores.</p>';
      } else {
        html += '<div class="recipes">' + shown.map(recipeHTML).join('') + '</div>';
        if (recipes.length > LIMIT) {
          html += '<button class="more-btn" type="button" id="more-recipes">' +
            (state.recipesAll ? 'Ver solo las 8 primeras' : 'Ver las ' + recipes.length + ' parejas') + '</button>';
        }
        if (recipes.length <= 2) {
          html += '<div class="callout soft"><strong>¿Pocas parejas directas?</strong> Es normal cuando el color depende de alelos recesivos o de combinaciones poco frecuentes: si no tienes dos ejemplares, crea portadores (F1) y crúzalos entre sí. Pulsa «Abrir en la calculadora →» y luego «Cruzar la F1 entre sí» para ver la F2.</div>';
        }
        html += '<p class="recipes-note">En genes ligados al sexo (chocolate, cuco, perdiz plateada) el sexo de cada progenitor cambia el resultado: por eso algunas parejas solo dan el color en machos o en hembras. En el resto, intercambiar ♂ y ♀ da lo mismo. «≈ N huevos para 90 %» es el número orientativo de huevos necesario para tener un 90 % de probabilidad de sacar al menos un pollito de ese color.</p>';
      }
      html += '</div>';
    }

    html += '<div class="target-block"><h4>Ojo con…</h4><p>' + esc(c.gotcha) + '</p>' +
      '<div class="dialog-actions" style="margin-top:10px">' +
      (c.model !== 'manual'
        ? '<button class="btn primary small" type="button" data-target-cross="' + c.id + '">Abrir en la calculadora →</button>'
        : '<button class="btn primary small" type="button" data-target-dialog="' + c.id + '">Ver ficha completa</button>') +
      '</div></div>';

    $('#target-content').innerHTML = html;
  }

  function loadRecipe(aId, bId) {
    const a = colorById[aId];
    const b = colorById[bId];
    if (!a || !b) return;
    state.parents.A.geno = G.genotypeFor(a, 'M');
    state.parents.B.geno = G.genotypeFor(b, 'F');
    state.parents.A.baseColorId = a.id;
    state.parents.B.baseColorId = b.id;
    state.f1Undo = null;
    renderParentCard('A');
    renderParentCard('B');
    updateCrossResults();
    setTab('cruzar', { push: true, focus: true });
  }

  /* ------------------------------------------------------------------ *
   *  PLUMAJE — variantes: rizada (frizzle) y satin (pluma lisa)
   * ------------------------------------------------------------------ */
  const plumageById = {};
  D.plumage.types.forEach((t) => { plumageById[t.id] = t; });
  function plumageType(id) { return plumageById[id] || D.plumage.types[0]; }

  function plumageSVG(kind) {
    if (kind === 'rizada') {
      return '<svg viewBox="0 0 260 200" role="img" aria-label="Ilustración esquemática de plumas sedosas rizadas">' +
        '<defs><linearGradient id="plGradR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf3ea"/><stop offset="1" stop-color="#ecd9c8"/></linearGradient></defs>' +
        '<rect width="260" height="200" rx="18" fill="url(#plGradR)"/>' +
        '<g fill="none" stroke="#6f2646" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M130 176 C 128 152 132 132 130 104"/>' +
          '<path d="M130 152 C 104 156 82 146 74 128 C 92 126 106 128 116 138 C 122 144 118 154 108 150"/>' +
          '<path d="M130 124 C 102 124 78 110 72 90 C 92 90 108 96 118 108 C 124 116 118 126 108 122"/>' +
          '<path d="M130 98 C 108 96 90 82 88 62 C 104 62 118 72 124 84 C 128 92 122 98 114 94"/>' +
          '<path d="M130 152 C 156 156 178 146 186 128 C 168 126 154 128 144 138 C 138 144 142 154 152 150"/>' +
          '<path d="M130 124 C 158 124 182 110 188 90 C 168 90 152 96 142 108 C 136 116 142 126 152 122"/>' +
          '<path d="M130 98 C 152 96 170 82 172 62 C 156 62 142 72 136 84 C 132 92 138 98 146 94"/>' +
        '</g>' +
        '<g fill="none" stroke="#b57716" stroke-width="3" stroke-linecap="round" opacity=".55">' +
          '<path d="M112 166 C 120 162 140 162 148 166"/>' +
        '</g>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 260 200" role="img" aria-label="Ilustración esquemática de una pluma lisa y brillante">' +
      '<defs>' +
        '<linearGradient id="plGradS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdf4e4"/><stop offset="1" stop-color="#ecd7b8"/></linearGradient>' +
        '<linearGradient id="plGradF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset=".5" stop-color="#f4e7d3"/><stop offset="1" stop-color="#d9c09c"/></linearGradient>' +
      '</defs>' +
      '<rect width="260" height="200" rx="18" fill="url(#plGradS)"/>' +
      '<path d="M130 22 C 172 58 176 118 132 172 C 88 120 90 60 130 22 Z" fill="url(#plGradF)" stroke="#8b6a45" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M130 30 L 130 166" stroke="#8b6a45" stroke-width="3" stroke-linecap="round"/>' +
      '<g stroke="#b3916a" stroke-width="2" stroke-linecap="round" opacity=".65">' +
        '<path d="M130 62 L 106 78"/><path d="M130 62 L 154 78"/>' +
        '<path d="M130 86 L 96 108"/><path d="M130 86 L 164 108"/>' +
        '<path d="M130 112 L 101 132"/><path d="M130 112 L 159 132"/>' +
        '<path d="M130 136 L 110 152"/><path d="M130 136 L 150 152"/>' +
      '</g>' +
      '<path d="M116 56 C 106 76 104 98 110 118" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M196 46 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#b57716" opacity=".65"/>' +
      '</svg>';
  }

  function renderPlumageCards() {
    const host = $('#plumage-cards');
    if (!host) return;
    host.innerHTML = D.plumage.cards.map((c) =>
      '<article class="plumage-card plumage-card--' + c.kind + '">' +
        '<div class="plumage-figure">' + plumageSVG(c.kind) + '<span class="plumage-fig-tag">Ilustración esquemática</span></div>' +
        '<div class="plumage-body">' +
          '<p class="alias">' + esc(c.alias) + '</p>' +
          '<h3>' + esc(c.name) + '</h3>' +
          '<div class="badges">' + badgesHTML(c) + '</div>' +
          '<p class="plumage-tagline">' + esc(c.tagline) + '</p>' +
          '<div class="geno-box"><span>Genotipo</span><code>' + esc(c.geno) + '</code></div>' +
          '<p class="plumage-desc">' + esc(c.description) + '</p>' +
          '<h4>Cómo se consigue</h4><ul class="howto">' + c.howTo.map((h) => '<li>' + esc(h) + '</li>').join('') + '</ul>' +
          '<div class="callout warn"><strong>Ojo con…</strong> ' + esc(c.gotcha) + '</div>' +
        '</div>' +
      '</article>'
    ).join('');
    const note = $('#plumage-photo-note');
    if (note) note.textContent = D.plumage.note;
  }

  function buildPlumageParents() {
    ['A', 'B'].forEach((p) => {
      const card = $('.parent-card[data-plumage-parent="' + p + '"]');
      if (!card) return;
      const opts = D.plumage.types.map((t) => '<option value="' + t.id + '">' + esc(t.label) + '</option>').join('');
      card.innerHTML =
        '<div class="parent-head">' +
          '<span class="sex-badge"><span class="sex-ico">' + (p === 'A' ? '♂' : '♀') + '</span>' + (p === 'A' ? 'Gallo · padre' : 'Gallina · madre') + '</span>' +
          '<span class="swatch md" id="pl-sw-' + p + '" aria-hidden="true"></span>' +
        '</div>' +
        '<label class="field-label" for="plumage-' + p + '">Plumaje</label>' +
        '<select class="select" id="plumage-' + p + '">' + opts + '</select>' +
        '<h3 class="parent-pheno" id="pl-pheno-' + p + '"></h3>' +
        '<p class="parent-geno" id="pl-geno-' + p + '"></p>';
    });
    syncPlumageParents();
  }

  function updatePlumageParentSummary(p) {
    const t = plumageType(state['plumage' + p]);
    const sw = $('#pl-sw-' + p);
    if (sw) sw.style.background = G.PLUMAGE_SW[t.swatch] || '#e9dfd2';
    const ph = $('#pl-pheno-' + p);
    if (ph) ph.textContent = t.name;
    const g = $('#pl-geno-' + p);
    if (g) g.innerHTML = '<span class="geno">' + esc(t.H[0] + '/' + t.H[1] + ' · ' + G.fmtPlumPair(t.F, 'F')) + '</span>' +
      '<span class="carrier-line">' + esc(t.desc) + '</span>';
  }

  function syncPlumageParents() {
    ['A', 'B'].forEach((p) => {
      const sel = $('#plumage-' + p);
      if (sel) sel.value = state['plumage' + p];
      updatePlumageParentSummary(p);
    });
  }

  function plumageRowsHTML(list) {
    return list.map((r) => {
      const vars = r.genos.length === 1
        ? '<span class="geno-label">Genotipo:</span> <span class="geno">' + esc(r.genos[0].label) + '</span>'
        : '<div class="variants"><span class="geno-label">Genotipos posibles:</span>' +
          r.genos.map((g) => '<span class="variant-row"><span class="geno">' + esc(g.label) + '</span><span class="variant-pct">' + fmtPct(g.p) + '</span></span>').join('') +
          '</div>';
      return '<div class="result-row">' + swatchHTML(G.PLUMAGE_SW[r.swatchKey] || '#e9dfd2', 'md') +
        '<div class="result-main">' +
          '<div class="result-top"><strong>' + esc(r.name) + '</strong><span class="pct">' + fmtPct(r.p) + '</span></div>' +
          '<div class="bar"><span style="width:' + (r.p * 100).toFixed(2) + '%"></span></div>' +
          '<div class="result-meta">' + vars + '</div>' +
        '</div></div>';
    }).join('');
  }

  function renderPlumageResults() {
    const host = $('#plumage-result');
    if (!host || !G.plumageCross) return;
    const ta = plumageType(state.plumageA);
    const tb = plumageType(state.plumageB);
    const res = G.plumageCross(ta, tb);
    let html = '<div class="result-head">' +
      '<h3 class="result-title">' + esc(ta.name) + ' <span class="x">♂</span> <span class="x">×</span> ' + esc(tb.name) + ' <span class="x">♀</span></h3>' +
      '<p class="result-sub">Plumaje de la descendencia · genes H y F, autosómicos e independientes del color</p></div>';
    const warns = [];
    if (ta.id === 'doble' || tb.id === 'doble') {
      warns.push('Uno de los progenitores es <b>doble rizada (F/F)</b>: tiene plumas frágiles y no se recomienda para cría. Con una sedosa normal (f⁺/f⁺) toda la descendencia sale rizada F/f⁺.');
    }
    const doubleF1 = res.f1.find((r) => r.id === 'doble' || r.id === 'satin-doble');
    if (doubleF1 && ta.id !== 'doble' && tb.id !== 'doble') {
      warns.push('Este cruce da un <b>' + fmtPct(doubleF1.p) + ' de doble rizada (F/F)</b>: rizado extremo con plumas frágiles. Para evitar dobles rizadas, cruza la rizada (F/f⁺) con una sedosa normal (f⁺/f⁺).');
    }
    if (warns.length) html += warns.map((w) => '<div class="callout warn" style="margin:0 0 12px">' + w + '</div>').join('');
    html += '<div class="result-list">' + plumageRowsHTML(res.f1) + '</div>';
    const f1note = res.uniform ? 'La F1 es uniforme: todos los pollitos salen con el mismo plumaje y genotipo.' : 'La F1 no es uniforme: hay varios plumajes posibles.';
    html += '<div class="result-foot"><p>' + f1note + ' Para la F2 se cruzan los F1 entre sí (media de la población F1 emparejada al azar).</p>' +
      '<button class="btn ' + (state.plumageF2 ? 'ghost' : 'primary') + '" type="button" id="plumage-f2-btn" aria-expanded="' + (state.plumageF2 ? 'true' : 'false') + '" aria-controls="plumage-f2">' +
      (state.plumageF2 ? 'Ocultar F2' : 'Ver F2 (F1 × F1) →') + '</button></div>';
    if (state.plumageF2) {
      html += '<div class="plumage-f2" id="plumage-f2"><h4>F2 · cruzando los F1 entre sí</h4>' +
        '<p class="recipes-note">Media de la población F1 emparejada al azar (frecuencias alélicas medias de los F1); si la F1 es uniforme coincide con cruzar la F1 consigo misma.</p>' +
        '<div class="result-list">' + plumageRowsHTML(res.f2) + '</div></div>';
    }
    host.innerHTML = html;
    const live = $('#plumage-live');
    if (live) {
      live.textContent = ta.name + ' por ' + tb.name + ': ' + res.f1.map((r) => r.name + ' ' + fmtPct(r.p)).join(', ') + '.';
    }
  }

  /* ------------------------------------------------------------------ *
   *  REGISTRO — razas, capas/variantes y obtención; calculadora de huevos
   * ------------------------------------------------------------------ */
  const REG_FACTS = { origen: 'Origen', uso: 'Uso', huevo: 'Huevo', peso: 'Peso' };
  const REG_COVERS = {
    'huevo-azul': { bg: 'linear-gradient(135deg, #eef6f7, #d3e8eb)', egg: 'radial-gradient(circle at 35% 30%, #eefafb 0%, #b9dfe5 55%, #7fb7c0 100%)', label: 'Huevo azul' },
    'huevo-verde': { bg: 'linear-gradient(135deg, #f3f7e9, #dfe9c8)', egg: 'radial-gradient(circle at 35% 30%, #eef5dc 0%, #c3d79b 55%, #94ad65 100%)', label: 'Huevo verde' },
    'huevo-oliva': { bg: 'linear-gradient(135deg, #f4f3e4, #dfe0c2)', egg: 'radial-gradient(circle at 35% 30%, #f0efd8 0%, #c4c793 55%, #989c62 100%)', label: 'Huevo oliva' },
    'huevo-marron': { bg: 'linear-gradient(135deg, #f8efe5, #ecd9c4)', egg: 'radial-gradient(circle at 35% 30%, #b67647 0%, #8c522c 55%, #5c3118 100%)', label: 'Marans' },
    'huevo-crema': { bg: 'linear-gradient(135deg, #faf5ec, #efe2cd)', egg: 'radial-gradient(circle at 35% 30%, #fffaf2 0%, #ecd9bd 55%, #d2b78f 100%)', label: 'Campera eco' },
    'huevo-doble': { bg: 'linear-gradient(135deg, #faf5ec, #f0e0c8)', egg: 'radial-gradient(circle at 44% 58%, #f2b93b 0 11%, transparent 12%), radial-gradient(circle at 60% 55%, #f2b93b 0 10%, transparent 11%), radial-gradient(circle at 35% 30%, #fbf2e2 0%, #ead9bf 60%, #d6bd98 100%)', label: 'Doble yema' },
    'pluma-azul': { bg: 'linear-gradient(135deg, #eff2f7, #d8dfea)', egg: 'linear-gradient(135deg, #d5deeb 0%, #93a5c0 55%, #63723f 140%)', label: 'Biblue' },
    'carne': { bg: 'linear-gradient(135deg, #faf1e7, #ecd9c4)', egg: 'radial-gradient(circle at 35% 30%, #fdf3e6 0%, #e7c6a1 55%, #c79b72 100%)', label: 'Koloriel' },
    'moteado-blanco': { bg: 'linear-gradient(135deg, #f7f5f0, #e9e2d9)', egg: 'radial-gradient(circle at 30% 36%, #1c1a1f 0 7%, transparent 7.8%), radial-gradient(circle at 66% 30%, #1c1a1f 0 5%, transparent 5.8%), radial-gradient(circle at 62% 64%, #1c1a1f 0 8%, transparent 8.8%), radial-gradient(circle at 36% 70%, #1c1a1f 0 6%, transparent 6.8%), radial-gradient(circle at 35% 30%, #fffdf8 0%, #f2ecdf 60%, #e0d6c6 100%)', label: 'Zombie' },
  };
  function registryPhotos(e) { return imagesFor(e.imgKey || e.id); }
  function registryCoverHTML(e) {
    const photos = registryPhotos(e);
    if (photos.length) return imgTag(photos[0], { sizes: '(max-width: 560px) 92vw, (max-width: 1180px) 45vw, 270px' });
    if (e.svg) return plumageSVG(e.svg);
    const c = REG_COVERS[e.cover] || REG_COVERS['huevo-crema'];
    return '<div class="reg-cover" style="background:' + c.bg + '"><span class="reg-egg" style="background:' + c.egg + '" aria-hidden="true"></span><span class="reg-cover-label">' + esc(e.coverLabel || c.label) + '</span></div>';
  }
  function registryCardHTML(e) {
    const facts = e.facts || {};
    return '<article class="color-card reg-card">' +
      '<div class="card-media"><div class="reg-card-photo" data-registry-open="' + e.id + '">' + registryCoverHTML(e) + '</div></div>' +
      '<div class="card-body">' +
        '<div class="badges">' + badgesHTML(e) + '</div>' +
        '<h3 class="card-title"><button type="button" class="title-btn" data-registry-open="' + e.id + '">' + esc(e.name) + '</button></h3>' +
        '<p class="color-alias reg-aliases">' + esc(e.aliases) + '</p>' +
        '<p class="tagline">' + esc(e.tagline) + '</p>' +
        '<div class="reg-chips">' +
          (facts.huevo ? '<span class="reg-chip"><b>Huevo</b> ' + esc(facts.huevo) + '</span>' : '') +
          (facts.uso ? '<span class="reg-chip"><b>Uso</b> ' + esc(facts.uso) + '</span>' : '') +
        '</div>' +
        '<div class="card-actions">' +
          '<button class="link-btn solid" type="button" data-registry-open="' + e.id + '">Ver ficha y obtención →</button>' +
          (e.avicola ? '<a class="link-btn" href="' + esc(e.avicola.url) + '" target="_blank" rel="noopener noreferrer">Avícola Premium ↗<span class="sr-only"> (se abre en una pestaña nueva)</span></a>' : '') +
        '</div>' +
      '</div></article>';
  }
  function renderRegistryFilters() {
    const host = $('#registry-filters');
    if (!host) return;
    if (host.children.length) {
      $$('[data-reg-filter]', host).forEach((b) => {
        const on = b.dataset.regFilter === state.registryFilter;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      return;
    }
    const counts = { todos: (D.registry || []).length };
    (D.registry || []).forEach((e) => { counts[e.group] = (counts[e.group] || 0) + 1; });
    host.innerHTML = (D.registryGroups || []).map((g) =>
      '<button type="button" class="chip' + (state.registryFilter === g.id ? ' is-active' : '') + '" data-reg-filter="' + g.id + '" aria-pressed="' + (state.registryFilter === g.id) + '">' + esc(g.label) + ' <span class="chip-count">' + (counts[g.id] || 0) + '</span></button>'
    ).join('');
  }
  function registrySearchBlob(e) {
    const f = e.facts || {};
    return norm([
      e.name, e.aliases, e.tagline, e.description, (e.badges || []).join(' '), (e.howTo || []).join(' '),
      Object.keys(f).map((k) => f[k]).join(' '), e.gotcha || '', (e.variants || []).join(' '),
    ].join(' '));
  }
  function renderRegistryGrid() {
    const host = $('#registry-grid');
    if (!host) return;
    const q = norm(state.registrySearch.trim());
    const list = (D.registry || []).filter((e) => {
      if (state.registryFilter !== 'todos' && e.group !== state.registryFilter) return false;
      return !q || registrySearchBlob(e).includes(q);
    });
    if (!list.length) {
      const gLabel = (D.registryGroups.find((g) => g.id === state.registryFilter) || {}).label || 'Todas';
      const bits = [];
      if (state.registryFilter !== 'todos') bits.push('del grupo «' + esc(gLabel) + '»');
      if (state.registrySearch.trim()) bits.push('que coincidan con «' + esc(state.registrySearch.trim()) + '»');
      host.innerHTML = '<div class="callout soft empty-state"><p>No hay fichas ' + (bits.join(' ') || 'con esos criterios') +
        '. Prueba con otros términos' + (state.registryFilter !== 'todos' ? ' o quita el filtro' : '') + '.</p>' +
        '<button type="button" class="btn ghost small" data-reg-clear>Limpiar filtros y búsqueda</button></div>';
      return;
    }
    const regLive = $('#registry-live');
    if (regLive) regLive.textContent = list.length + (list.length === 1 ? ' ficha mostrada.' : ' fichas mostradas.');
    if (state.registryFilter === 'todos' && !q) {
      host.innerHTML = (D.registryGroups || []).filter((g) => g.id !== 'todos').map((g) => {
        const items = list.filter((e) => e.group === g.id);
        if (!items.length) return '';
        return '<section class="group-block" aria-label="' + esc(g.label) + '"><div class="group-head"><h3 class="group-title">' + esc(g.label) + '</h3>' +
          '<span class="group-count">' + items.length + (items.length === 1 ? ' ficha' : ' fichas') + '</span></div>' +
          '<div class="color-grid">' + items.map(registryCardHTML).join('') + '</div></section>';
      }).join('');
    } else {
      host.innerHTML = '<div class="color-grid">' + list.map(registryCardHTML).join('') + '</div>';
    }
  }
  function registryMediaHTML(e) {
    const photos = registryPhotos(e);
    if (photos.length) {
      const main = photos[0];
      let html = '<figure class="dialog-photo"><div class="dialog-photo-main" id="reg-photo-main">' + imgTag(main, { sizes: '(max-width: 700px) 92vw, 640px', eager: true }) + '</div>' +
        '<figcaption id="reg-photo-credit" aria-live="polite">' + photoCaption(main) + '</figcaption>';
      if (photos.length > 1) {
        html += '<div class="dialog-thumbs" role="group" aria-label="Más fotos">' + photos.map((p, i) =>
          '<button type="button" class="dialog-thumb' + (i === 0 ? ' is-active' : '') + '" data-reg-photo="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="Ver foto ' + (i + 1) + ' de ' + photos.length + '" title="' + esc(p.alt || p.credit || '') + '"><img src="' + esc(p.thumb || p.src) + '" alt="" loading="lazy" decoding="async"></button>'
        ).join('') + '</div>';
      }
      html += '</figure>';
      return html;
    }
    return '<div class="reg-dialog-cover">' + registryCoverHTML(e) + '</div>';
  }
  function registryDialogHTML(e) {
    const facts = e.facts || {};
    let html = '<div class="dialog-top reg-dialog-top"><div><p class="alias">' + esc(e.aliases) + '</p><h3 id="registry-title">' + esc(e.name) + '</h3>' +
      '<div class="badges">' + badgesHTML(e) + '</div></div></div>' +
      registryMediaHTML(e) +
      '<p class="dialog-desc">' + esc(e.description) + '</p>' +
      '<dl class="reg-facts">' + Object.keys(REG_FACTS).filter((k) => facts[k]).map((k) =>
        '<div><dt>' + REG_FACTS[k] + '</dt><dd>' + esc(facts[k]) + '</dd></div>'
      ).join('') + '</dl>' +
      '<h4>Cómo obtenerla / criarla</h4><ul class="howto">' + (e.howTo || []).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>';
    if (e.variants && e.variants.length) {
      html += '<div class="callout soft"><strong>Variedades y variantes:</strong> ' + e.variants.map(esc).join(' · ') + '</div>';
    }
    if (e.gotcha) html += '<div class="callout warn"><strong>Ojo con…</strong> ' + esc(e.gotcha) + '</div>';
    if (e.avicola) {
      html += '<div class="reg-shop"><div><strong>Disponible en Avícola Premium</strong>' +
        '<span>' + esc(e.avicola.label) + ' · ' + esc(e.avicola.price) + ' · ' + esc(e.avicola.detail) + '</span>' +
        '<small>' + esc((D.registryRef || {}).note || '') + '</small></div>' +
        '<a class="btn primary small" href="' + esc(e.avicola.url) + '" target="_blank" rel="noopener noreferrer">Ver en Avícola Premium ↗<span class="sr-only"> (se abre en una pestaña nueva)</span></a></div>';
    }
    if (e.links && e.links.length) {
      html += '<div class="dialog-actions">' + e.links.map((l) =>
        l.tab === 'registro-egg'
          ? '<button type="button" class="btn ghost small" data-scroll-egg>Ir a la calculadora de huevos ↓</button>'
          : '<button type="button" class="btn ghost small" data-goto-tab="' + esc(l.tab) + '">' + esc(l.label) + '</button>'
      ).join('') + '</div>';
    }
    html += '<div class="dialog-actions"><button type="button" class="btn ghost small" data-reg-close>Cerrar</button></div>';
    return html;
  }
  function openRegistryEntry(id, opts) {
    const e = registryById[id];
    if (!e || !regDialog) return;
    opts = opts || {};
    state.registryOpenId = id;
    regDialogBody.innerHTML = registryDialogHTML(e);
    if (!regDialog.open) regDialog.showModal();
    const inner = $('.dialog-inner', regDialog);
    if (inner) inner.scrollTop = 0;
    if (!opts.keepUrl) syncUrl('push');
  }

  /* --- Calculadora de huevos de color --- */
  function eggType(id) { return (D.eggTypes || []).find((t) => t.id === id) || D.eggTypes[0]; }
  function brownLabel(b) { return b <= 0 ? 'ninguno' : b < 1 ? 'bajo' : b < 2 ? 'medio' : b < 2.8 ? 'alto' : 'muy alto'; }
  function eggGradient(hasBlue, brown) {
    if (hasBlue) {
      if (brown < 0.35) return 'radial-gradient(circle at 35% 30%, #e9f5f6 0%, #b7dce2 55%, #7fb6bf 100%)';
      if (brown < 1.15) return 'radial-gradient(circle at 35% 30%, #edf4e2 0%, #c3d6a4 55%, #97b179 100%)';
      if (brown < 2.0) return 'radial-gradient(circle at 35% 30%, #eef2dd 0%, #c8d2a0 55%, #9ca86c 100%)';
      if (brown < 2.65) return 'radial-gradient(circle at 35% 30%, #efeed6 0%, #c5c691 55%, #999b62 100%)';
      return 'radial-gradient(circle at 35% 30%, #e9e5c4 0%, #b4b17a 55%, #83814f 100%)';
    }
    if (brown < 0.35) return 'radial-gradient(circle at 35% 30%, #fffdf8 0%, #f3ede2 55%, #e1d7c7 100%)';
    if (brown < 1.15) return 'radial-gradient(circle at 35% 30%, #f7e6cf 0%, #e5c6a0 55%, #cfa77d 100%)';
    if (brown < 2.0) return 'radial-gradient(circle at 35% 30%, #efd0ad 0%, #d6a678 55%, #b88354 100%)';
    if (brown < 2.65) return 'radial-gradient(circle at 35% 30%, #c98f5f 0%, #a4683f 55%, #7d4a29 100%)';
    return 'radial-gradient(circle at 35% 30%, #9a5f3b 0%, #6e3f24 55%, #4a2815 100%)';
  }
  function updateEggSummary() {
    ['A', 'B'].forEach((p) => {
      const t = eggType(state['egg' + p]);
      const hasBlue = t.O.includes('O');
      const sw = $('#egg-sw-' + p);
      if (sw) sw.style.background = eggGradient(hasBlue, t.brown);
      const el = $('#egg-sum-' + p);
      if (el) el.innerHTML = '<span class="geno">O: ' + esc(t.O.join('/')) + '</span><span class="carrier-line">Marrón de referencia: ' + esc(brownLabel(t.brown)) + '</span>';
    });
  }
  function renderEggResults() {
    const host = $('#egg-result');
    if (!host || !G.eggCross) return;
    const ta = eggType(state.eggA), tb = eggType(state.eggB);
    const res = G.eggCross(ta, tb);
    const fmtBand = (arr) => {
      const [a, m, b] = arr;
      return a === b ? esc(a) : esc(a) + ' → ' + esc(b) + ' <small>(media: ' + esc(m) + ')</small>';
    };
    let html = '<div class="result-head"><h3 class="result-title">' + esc(ta.name) + ' <span class="x">×</span> ' + esc(tb.name) + '</h3>' +
      '<p class="result-sub">Base azul (gen O): herencia mendeliana exacta · tono marrón: aproximación poligénica</p></div><div class="result-list">';
    if (res.blueP > 0) {
      html += '<div class="result-row">' + swatchHTML(eggGradient(true, res.avgBrown), 'md') +
        '<div class="result-main"><div class="result-top"><strong>Con base azul (O/_)</strong><span class="pct">' + fmtPct(res.blueP) + '</span></div>' +
        '<div class="bar"><span style="width:' + (res.blueP * 100).toFixed(2) + '%"></span></div>' +
        '<div class="result-meta"><span class="sex-note">Tono esperado: ' + fmtBand(res.blue) + '</span></div></div></div>';
    }
    if (res.nonBlueP > 0) {
      html += '<div class="result-row">' + swatchHTML(eggGradient(false, res.avgBrown), 'md') +
        '<div class="result-main"><div class="result-top"><strong>Sin base azul (o/o)</strong><span class="pct">' + fmtPct(res.nonBlueP) + '</span></div>' +
        '<div class="bar"><span style="width:' + (res.nonBlueP * 100).toFixed(2) + '%"></span></div>' +
        '<div class="result-meta"><span class="sex-note">Tono esperado: ' + fmtBand(res.nonBlue) + '</span></div></div></div>';
    }
    html += '</div><div class="result-foot"><p><span class="geno-label">Genotipos en el gen O:</span> ' +
      res.geno.map((g) => '<span class="geno">' + esc(g.label) + '</span> ' + fmtPct(g.p)).join(' · ') + '</p></div>' +
      '<div class="callout soft" style="margin-top:12px">' + esc((D.eggGuide && D.eggGuide.note) || '') + '</div>';
    host.innerHTML = html;
    const live = $('#egg-live');
    if (live) live.textContent = ta.name + ' por ' + tb.name + ': base azul ' + fmtPct(res.blueP) + ', sin base azul ' + fmtPct(res.nonBlueP) + '.';
  }
  function buildEggCalc() {
    const selA = $('#egg-A'), selB = $('#egg-B');
    if (!selA || !selB || !D.eggTypes) return;
    const opts = D.eggTypes.map((t) => '<option value="' + t.id + '">' + esc(t.name) + '</option>').join('');
    selA.innerHTML = opts;
    selB.innerHTML = opts;
    selA.value = state.eggA;
    selB.value = state.eggB;
    updateEggSummary();
    renderEggResults();
  }

  /* ------------------------------------------------------------------ *
   *  GUÍA
   * ------------------------------------------------------------------ */
  function creditsSectionHTML() {
    const groups = [];
    const byKey = {};
    const owners = D.colors.map((c) => ({ label: c.name, id: c.id }))
      .concat((D.registry || []).map((e) => ({ label: e.name, id: e.imgKey || e.id })));
    owners.forEach((o) => {
      imagesFor(o.id).forEach((im) => {
        const key = im.src;
        if (!byKey[key]) {
          byKey[key] = { im, colors: [] };
          groups.push(byKey[key]);
        }
        if (!byKey[key].colors.includes(o.label)) byKey[key].colors.push(o.label);
      });
    });
    if (!groups.length) return '';
    const items = groups.map((g) => {
      const im = g.im;
      return '<div class="credit-item">' +
        '<img src="' + esc(im.thumb || im.src) + '" alt="" loading="lazy" decoding="async">' +
        '<div class="credit-text"><strong>' + esc(g.colors.join(' · ')) + '</strong>' +
        '<span>' + creditHTML(im) + '</span>' +
        (im.note ? '<span class="credit-note">' + esc(im.note) + '</span>' : '') +
        '</div></div>';
    }).join('');
    return '<article class="guide-card wide" id="creditos"><h3>Créditos de las fotos</h3>' +
      '<p>Todas las fotos de ejemplo son de gallinas y huevos reales y se publican bajo licencias libres que permiten su reutilización con atribución. Cada imagen enlaza a su ficha original y a su licencia. Las fotos son ilustrativas: el tono exacto de un color o de un huevo varía con la línea, la edad, la muda, la alimentación y la luz.</p>' +
      '<div class="credit-list">' + items + '</div></article>';
  }

  function renderGuide() {
    const gd = D.guide;
    const white = gd.white;
    const paint = gd.paint;
    const sl = gd.sexLinked;

    const whiteRows = white.rows.map((row, i) => {
      if (i === 0) {
        return '<tr><th>' + esc(row[0]) + '</th><th class="recessive">' + esc(row[1]) + '</th><th class="dominant">' + esc(row[2]) + '</th></tr>';
      }
      return '<tr><td>' + esc(row[0]) + '</td><td class="recessive">' + esc(row[1]) + '</td><td class="dominant">' + esc(row[2]) + '</td></tr>';
    }).join('');

    const lookalikes = [
      { id: 'paint', text: 'Manchas negras sobre blanco. Hipótesis principal: blanco dominante I/i⁺.' },
      { id: 'splash', text: 'Manchas azul-grisáceas (Bl/Bl).' },
      { id: 'moteado', text: 'Puntas blancas sobre negro (mo/mo); tiende a crecer con las mudas.' },
      { id: 'cuco', text: 'Rayas transversales alternas (gen B).' },
      { id: 'azul', text: 'Azul uniforme (Bl/bl⁺), sin manchas.' },
    ].map((x) => {
      const c = colorById[x.id];
      const ph = phenoOf(c, 'M');
      const im = imageFor(x.id);
      const media = im
        ? '<button type="button" class="lookalike-media" data-guide-color="' + x.id + '" aria-label="Ver ficha de ' + esc(c.name) + '">' +
            imgTag(im, { sizes: '220px' }) + '</button>'
        : '<div class="lookalike-media lookalike-media--swatch">' + swatchHTML(ph.swatch, '') + '</div>';
      return '<div class="lookalike">' + media + '<strong>' + esc(c.name) + '</strong><span>' + esc(x.text) + '</span></div>';
    }).join('');

    const genesRows = D.loci.concat(D.plumageLoci || []).map((l) =>
      '<tr><td><code>' + esc(l.key) + '</code></td><td>' + (l.type === 'z' ? 'Z · ligado al sexo' : 'Autosómico') + '</td><td>' + esc(l.summary) + '</td></tr>'
    ).join('');
    const extraChips = gd.extraGenes.map((g) => '<span class="gene-chip"><b>' + esc(g.symbol) + '</b> — ' + esc(g.effect) + '</span>').join('');

    const glossaryHTML = (gd.glossary || []).map((g) =>
      '<div><dt>' + esc(g[0]) + '</dt><dd>' + esc(g[1]) + '</dd></div>'
    ).join('');

    const sourcesHTML = D.sources.map((s) =>
      '<div class="source-item">' + extLink(s.url, esc(s.label)) + '<span class="note">' + esc(s.note) + '</span></div>'
    ).join('');

    $('#guide-content').innerHTML = '<div class="guide-grid">' +

      '<article class="guide-card" id="guia-lectura"><h3>Cómo leer las fórmulas</h3><ul class="clean">' +
        gd.reading.map((x) => '<li>' + x + '</li>').join('') +
      '</ul><div class="callout soft"><strong>Atajo de esta web:</strong> si un gen no cambia el color, no aparece en la fórmula (salvo E, que siempre se muestra). Un negro puro es simplemente <code>E/E</code>.</div></article>' +

      '<article class="guide-card span2" id="guia-blanco"><h3>' + white.title + '</h3><p>' + white.intro + '</p>' +
        '<div class="table-scroll" tabindex="0" role="region" aria-label="Comparativa entre blanco recesivo y blanco dominante"><table class="compare-table white-table"><colgroup><col style="width:20%"><col style="width:39%"><col style="width:41%"></colgroup><tbody>' + whiteRows + '</tbody></table></div>' +
        '<div class="callout soft">' + white.note + '</div></article>' +

      '<article class="guide-card wide" id="guia-paint"><h3>' + paint.title + '</h3><p>' + paint.intro + '</p>' +
        '<div class="guide-grid" style="gap:14px;margin-top:12px">' +
          paint.sections.map((sec) =>
            '<div><h4>' + sec.heading + '</h4><ul class="clean">' + sec.items.map((x) => '<li>' + x + '</li>').join('') + '</ul></div>'
          ).join('') +
        '</div>' +
        '<div class="callout warn">' + paint.note + '</div>' +
        '<h4>Parecidos que no son lo mismo</h4><div class="lookalike-grid">' + lookalikes + '</div>' +
      '</article>' +

      '<article class="guide-card" id="guia-sexo"><h3>' + sl.title + '</h3><ul class="clean">' +
        sl.items.map((x) => '<li>' + x + '</li>').join('') +
      '</ul></article>' +

      '<article class="guide-card span2" id="guia-genes"><h3>Los genes de la sedosa</h3>' +
        '<div class="table-scroll" tabindex="0" role="region" aria-label="Tabla de genes de la sedosa"><table class="compare-table genes-table"><thead><tr><th>Gen</th><th>Herencia</th><th>Qué hace</th></tr></thead><tbody>' + genesRows + '</tbody></table></div>' +
        '<h4>Modificadores de colores complejos</h4><div class="gene-chip-list">' + extraChips + '</div>' +
        '<div class="callout soft">' + gd.extraNote + '</div></article>' +

      '<article class="guide-card wide" id="guia-plumaje"><h3>' + D.plumage.guide.title + '</h3><p>' + D.plumage.guide.intro + '</p>' +
        '<div class="guide-grid" style="gap:14px;margin-top:12px">' +
          D.plumage.guide.sections.map((sec) =>
            '<div><h4>' + sec.heading + '</h4><ul class="clean">' + sec.items.map((x) => '<li>' + x + '</li>').join('') + '</ul></div>'
          ).join('') +
        '</div>' +
        '<div class="callout soft">' + D.plumage.guide.note + ' <button type="button" class="link-btn solid" data-goto-tab="plumaje">Abrir la calculadora de plumaje →</button></div>' +
      '</article>' +

      '<article class="guide-card wide" id="guia-huevos"><h3>' + D.eggGuide.title + '</h3><p>' + D.eggGuide.intro + '</p><ul class="clean">' +
        D.eggGuide.bullets.map((x) => '<li>' + x + '</li>').join('') +
      '</ul><div class="callout soft">' + D.eggGuide.note + ' <a class="link-btn solid" href="#registro">Ir al registro y a la calculadora →</a></div></article>' +

      '<article class="guide-card wide" id="guia-glosario"><h3>Glosario rápido</h3><dl class="glossary">' + glossaryHTML + '</dl></article>' +

      '<article class="guide-card wide" id="guia-fuentes"><h3>Fuentes y lecturas</h3><div class="source-list">' + sourcesHTML + '</div></article>' +
      creditsSectionHTML() +

      '</div>';
  }

  /* ------------------------------------------------------------------ *
   *  Eventos e inicio
   * ------------------------------------------------------------------ */
  function setParentToColor(id) {
    const c = colorById[id];
    if (!c || c.model === 'manual') return;
    state.parents.A.geno = G.genotypeFor(c, 'M');
    state.parents.A.baseColorId = id;
    state.f1Undo = null;
    renderParentCard('A');
    updateCrossResults();
  }

  function setTarget(id) {
    if (!colorById[id]) return;
    state.target = id;
    state.recipesAll = false;
    renderTargetPicker();
    renderTarget();
  }

  function bind() {
    // Navegación nivel 1: Sedosa · Registro · Genética 101
    $('#tabs').addEventListener('click', (e) => {
      const b = e.target.closest('.tab');
      if (b) goPrimary(b.dataset.primary);
    });
    $('#tabs').addEventListener('keydown', (e) => {
      const cur = PRIMARY_OF[state.tab];
      const idx = PRIMARY.indexOf(cur);
      let ni = null;
      if (e.key === 'ArrowRight') ni = (idx + 1) % PRIMARY.length;
      else if (e.key === 'ArrowLeft') ni = (idx - 1 + PRIMARY.length) % PRIMARY.length;
      else if (e.key === 'Home') ni = 0;
      else if (e.key === 'End') ni = PRIMARY.length - 1;
      if (ni === null) return;
      e.preventDefault();
      goPrimary(PRIMARY[ni], { focus: true, primaryFocus: true });
    });
    // Navegación nivel 2: herramientas de la sedosa
    const subtabsNav = $('#subtabs');
    if (subtabsNav) {
      subtabsNav.addEventListener('click', (e) => {
        const b = e.target.closest('.subtab');
        if (b) setTab(b.dataset.tab, { push: true });
      });
      subtabsNav.addEventListener('keydown', (e) => {
        const idx = SUBTABS.indexOf(state.tab);
        let ni = null;
        if (e.key === 'ArrowRight') ni = (idx + 1) % SUBTABS.length;
        else if (e.key === 'ArrowLeft') ni = (idx - 1 + SUBTABS.length) % SUBTABS.length;
        else if (e.key === 'Home') ni = 0;
        else if (e.key === 'End') ni = SUBTABS.length - 1;
        if (ni === null) return;
        e.preventDefault();
        setTab(SUBTABS[ni], { push: true, focus: true });
      });
    }
    window.addEventListener('popstate', applyLocation);
    window.addEventListener('hashchange', applyLocation);
    document.addEventListener('click', (e) => {
      const g = e.target.closest('[data-goto-tab]');
      if (!g) return;
      if (regDialog && regDialog.open) { state.registryOpenId = null; regDialog.close(); }
      setTab(g.dataset.gotoTab, { push: true, focus: true });
    });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-scroll-egg]');
      if (!b) return;
      if (regDialog && regDialog.open) {
        state.registryOpenId = null;
        regDialog.close();
        syncUrl('replace');
      }
      const egg = $('#egg-calc');
      if (!egg) return;
      egg.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      const h = egg.querySelector('h3');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    });

    const footerCredits = $('#footer-credits');
    if (footerCredits) {
      footerCredits.addEventListener('click', (e) => {
        e.preventDefault();
        setTab('guia', { keepScroll: true, push: true });
        const target = $('#creditos') || $('#guide-content .source-list') || $('#guide-content');
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        if (target && target.focus) target.focus({ preventScroll: true });
      });
    }

    // Filtros y búsqueda
    $('#color-filters').addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter]');
      if (!b) return;
      state.filter = b.dataset.filter;
      renderFilters();
      renderGrid();
    });
    $('#color-search').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderGrid();
    });

    // Rejilla de colores
    $('#color-grid').addEventListener('click', (e) => {
      if (e.target.closest('[data-clear-filters]')) {
        state.filter = 'todos';
        state.search = '';
        const input = $('#color-search');
        if (input) input.value = '';
        renderFilters();
        renderGrid();
        if (input) input.focus();
        return;
      }
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      if (action === 'open') openDialog(id);
      else if (action === 'cross') {
        setParentToColor(id);
        setTab('cruzar', { push: true, focus: true });
      } else if (action === 'target') {
        setTarget(id);
        setTab('conseguir', { push: true, focus: true });
      }
    });

    // Guía: fotos clicables
    $('#guide-content').addEventListener('click', (e) => {
      const g = e.target.closest('[data-guide-color]');
      if (g) openDialog(g.dataset.guideColor);
    });

    // Diálogo
    $('#dialog-close').addEventListener('click', closeDialog);
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeDialog();
      const thumb = e.target.closest('[data-dialog-photo]');
      if (thumb && state.dialogColor) {
        const photos = imagesFor(state.dialogColor);
        const im = photos[Number(thumb.dataset.dialogPhoto)];
        if (im) {
          const main = $('#dialog-photo-main');
          const cred = $('#dialog-photo-credit');
          if (main) main.innerHTML = imgTag(im, { sizes: '(max-width: 700px) 92vw, 640px', eager: true });
          if (cred) cred.innerHTML = photoCaption(im);
          $$('.dialog-thumb', dialog).forEach((b) => {
            const on = b === thumb;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
        }
        return;
      }
      const btn = e.target.closest('[data-dialog-action]');
      if (!btn) return;
      const action = btn.dataset.dialogAction;
      const id = btn.dataset.id;
      if (action === 'close') closeDialog();
      else if (action === 'cross') {
        closeDialog();
        setParentToColor(id);
        setTab('cruzar', { push: true, focus: true });
      } else if (action === 'target') {
        closeDialog();
        setTarget(id);
        setTab('conseguir', { push: true, focus: true });
      }
    });

    // Padres
    const parents = $('#parents');
    parents.addEventListener('change', onParentChange);
    parents.addEventListener('click', onParentClick);
    $('#swap-parents').addEventListener('click', swapParentsUI);

    // Resultado del cruce
    $('#cross-result').addEventListener('click', (e) => {
      if (e.target.closest('#f1-btn')) crossF1();
      else if (e.target.closest('#undo-f1-btn')) undoF1();
    });

    // Plumaje: selects de progenitores y F2
    const plParents = $('#plumage-parents');
    if (plParents) {
      plParents.addEventListener('change', (e) => {
        const sel = e.target.closest('select[id^="plumage-"]');
        if (!sel) return;
        const p = sel.id === 'plumage-A' ? 'A' : 'B';
        state['plumage' + p] = sel.value;
        state.plumageF2 = false;
        updatePlumageParentSummary(p);
        renderPlumageResults();
        syncUrl('replace');
      });
    }
    const plResult = $('#plumage-result');
    if (plResult) {
      plResult.addEventListener('click', (e) => {
        if (!e.target.closest('#plumage-f2-btn')) return;
        state.plumageF2 = !state.plumageF2;
        renderPlumageResults();
        const b = $('#plumage-f2-btn');
        if (b) b.focus({ preventScroll: true });
      });
    }

    // Registro de gallinas
    const regFilters = $('#registry-filters');
    if (regFilters) {
      regFilters.addEventListener('click', (e) => {
        const b = e.target.closest('[data-reg-filter]');
        if (!b) return;
        state.registryFilter = b.dataset.regFilter;
        renderRegistryFilters();
        renderRegistryGrid();
      });
    }
    const regSearch = $('#registry-search');
    if (regSearch) {
      regSearch.addEventListener('input', (e) => {
        state.registrySearch = e.target.value;
        renderRegistryGrid();
      });
    }
    const regGrid = $('#registry-grid');
    if (regGrid) {
      regGrid.addEventListener('click', (e) => {
        if (e.target.closest('[data-reg-clear]')) {
          state.registryFilter = 'todos';
          state.registrySearch = '';
          const input = $('#registry-search');
          if (input) { input.value = ''; input.focus(); }
          renderRegistryFilters();
          renderRegistryGrid();
          return;
        }
        if (e.target.closest('a[href]')) return;
        const btn = e.target.closest('[data-registry-open]');
        if (btn) openRegistryEntry(btn.dataset.registryOpen);
      });
    }
    if (regDialog) {
      const regClose = $('#registry-dialog-close');
      if (regClose) regClose.addEventListener('click', () => regDialog.close());
      regDialog.addEventListener('click', (e) => {
        if (e.target === regDialog) { regDialog.close(); return; }
        if (e.target.closest('[data-reg-close]')) { regDialog.close(); return; }
        const thumb = e.target.closest('[data-reg-photo]');
        if (thumb && state.registryOpenId) {
          const entry = registryById[state.registryOpenId];
          const photos = registryPhotos(entry);
          const im = photos[Number(thumb.dataset.regPhoto)];
          if (im) {
            const main = $('#reg-photo-main');
            const cred = $('#reg-photo-credit');
            if (main) main.innerHTML = imgTag(im, { sizes: '(max-width: 700px) 92vw, 640px', eager: true });
            if (cred) cred.innerHTML = photoCaption(im);
            $$('.dialog-thumb', regDialog).forEach((b) => {
              const on = b === thumb;
              b.classList.toggle('is-active', on);
              b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
          }
          return;
        }
      });
      regDialog.addEventListener('close', () => {
        if (state.registryOpenId) {
          state.registryOpenId = null;
          syncUrl('replace');
        }
      });
    }
    // Índice de la guía
    const toc = $('#guide-toc');
    if (toc) {
      toc.addEventListener('click', (e) => {
        const b = e.target.closest('[data-guide-jump]');
        if (!b) return;
        const el = document.getElementById(b.dataset.guideJump);
        if (!el) return;
        el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        const h = el.querySelector('h3');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      });
    }
    // Volver arriba
    const toTop = $('#to-top');
    if (toTop) {
      const onScroll = () => { toTop.hidden = window.scrollY < 700; };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: scrollBehavior() }));
    }

    const eggA = $('#egg-A'), eggB = $('#egg-B');
    if (eggA && eggB) {
      const onEggChange = () => {
        state.eggA = eggA.value;
        state.eggB = eggB.value;
        updateEggSummary();
        renderEggResults();
      };
      eggA.addEventListener('change', onEggChange);
      eggB.addEventListener('change', onEggChange);
    }

    // Objetivo
    $('#target-picker').addEventListener('click', (e) => {
      const b = e.target.closest('[data-target]');
      if (!b) return;
      setTarget(b.dataset.target);
      syncUrl('push');
    });
    $('#target-content').addEventListener('click', (e) => {
      const load = e.target.closest('[data-load-a]');
      if (load) { loadRecipe(load.dataset.loadA, load.dataset.loadB); return; }
      if (e.target.closest('#more-recipes')) {
        state.recipesAll = !state.recipesAll;
        renderTarget();
        const mb = $('#more-recipes');
        if (mb) mb.focus({ preventScroll: true });
        return;
      }
      const open = e.target.closest('[data-target-cross]');
      if (open) {
        setParentToColor(open.dataset.targetCross);
        setTab('cruzar', { push: true, focus: true });
        return;
      }
      const dlg = e.target.closest('[data-target-dialog]');
      if (dlg) openDialog(dlg.dataset.targetDialog);
    });
  }

  function renderHeroStats() {
    const host = $('#hero-stats');
    if (!host) return;
    const imgs = window.SILKIE_IMAGES || {};
    const photoCount = Object.values(imgs).reduce((n, v) => n + (Array.isArray(v) ? v.length : 1), 0);
    const items = [
      [D.colors.length, 'capas de sedosa'],
      [D.registry.length, 'fichas de registro'],
      [photoCount, 'fotos'],
      [D.sources.length, 'fuentes'],
    ];
    host.innerHTML = items.map(([n, l]) => '<li><strong>' + n + '</strong> ' + l + '</li>').join('');
  }

  function init() {
    const loc = parseHash(location.hash);
    state.tab = loc.tab;
    if (loc.target) state.target = loc.target;
    if (loc.a && loc.b) {
      state.parents.A = { geno: G.genotypeFor(colorById[loc.a], 'M'), baseColorId: loc.a };
      state.parents.B = { geno: G.genotypeFor(colorById[loc.b], 'F'), baseColorId: loc.b };
    }
    if (loc.pA) state.plumageA = loc.pA;
    if (loc.pB) state.plumageB = loc.pB;
    if (loc.rid) state.registryOpenId = loc.rid;
    renderFilters();
    renderGrid();
    renderParentCard('A');
    renderParentCard('B');
    updateCrossResults();
    renderTargetPicker();
    renderTarget();
    renderGuide();
    renderPlumageCards();
    buildPlumageParents();
    renderPlumageResults();
    renderRegistryFilters();
    renderRegistryGrid();
    buildEggCalc();
    renderHeroStats();
    bind();
    setTab(loc.tab, { keepScroll: true, keepUrl: true });
    if (loc.rid) openRegistryEntry(loc.rid, { keepUrl: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
