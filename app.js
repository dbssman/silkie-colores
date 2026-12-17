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

  const MANUAL_SW = {
    buff: 'radial-gradient(circle at 32% 26%, #f4dfae 0%, #e3c07d 55%, #c79c57 100%)',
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
    const d = typeof digits === 'number' ? digits : 1;
    const rounded = Number(v.toFixed(d));
    if (Math.abs(rounded - Math.round(rounded)) < 0.05) return Math.round(rounded) + ' %';
    return rounded.toFixed(d).replace('.', ',') + ' %';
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
  function imagesFor(id) {
    const v = IMAGES[id];
    if (!v) return [];
    return Array.isArray(v) ? v : [v];
  }
  function imageFor(id) { return imagesFor(id)[0] || null; }
  function imgTag(im, opts) {
    const o = opts || {};
    const cls = o.cls ? ' class="' + esc(o.cls) + '"' : '';
    const sizes = o.sizes ? ' sizes="' + esc(o.sizes) + '"' : '';
    const srcset = im.srcset ? ' srcset="' + esc(im.srcset) + '"' : '';
    const pos = im.position && im.position !== '50% 50%' ? ' style="object-position:' + esc(im.position) + '"' : '';
    return '<img' + cls + ' src="' + esc(im.src) + '"' + srcset + sizes + pos + ' alt="' + esc(im.alt || '') + '" loading="lazy" decoding="async">';
  }
  function creditHTML(im) {
    const parts = [];
    if (im.author) {
      parts.push(im.pageUrl ? '<a href="' + esc(im.pageUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(im.author) + '</a>' : esc(im.author));
    }
    if (im.license) {
      parts.push(im.licenseUrl ? '<a href="' + esc(im.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(im.license) + '</a>' : esc(im.license));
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
    const eps = 0.0005;
    const hasM = r.pM > eps;
    const hasF = r.pF > eps;
    if (hasM && !hasF) return { type: 'M' };
    if (hasF && !hasM) return { type: 'F' };
    if (hasM && hasF && Math.abs(r.pM - r.pF) > 0.001) return { type: 'split' };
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
    return '<span class="carrier">porta: ' + esc(list.join(' · ')) + '</span>';
  }
  function genoBlockHTML(r) {
    const hasM = !!r.bestM;
    const hasF = !!r.bestF;
    const cM = r.carrM || [];
    const cF = r.carrF || [];
    const multi = r.multiM || r.multiF;
    const split = hasM && hasF && r.genoM !== r.genoF;
    const label = multi
      ? (split ? 'Genotipos más probables:' : 'Genotipo más probable:')
      : (split ? 'Genotipos:' : 'Genotipo:');
    const lab = '<span class="geno-label">' + label + '</span> ';
    if (hasM && hasF) {
      if (r.genoM === r.genoF) {
        const all = Array.from(new Set(cM.concat(cF)));
        return lab + '<span class="geno">' + esc(r.genoM) + '</span>' + carrierBadges(all);
      }
      return lab + '<span class="geno">♂ ' + esc(r.genoM) + '</span>' + carrierBadges(cM) +
             ' <span class="geno">♀ ' + esc(r.genoF) + '</span>' + carrierBadges(cF);
    }
    if (hasM) return lab + '<span class="geno">♂ ' + esc(r.genoM) + '</span>' + carrierBadges(cM);
    return lab + '<span class="geno">♀ ' + esc(r.genoF) + '</span>' + carrierBadges(cF);
  }

  /* ------------------------------------------------------------------ *
   *  Pestañas
   * ------------------------------------------------------------------ */
  const TABS = ['colores', 'cruzar', 'conseguir', 'guia'];
  function setTab(tab, opts) {
    if (!TABS.includes(tab)) tab = 'colores';
    state.tab = tab;
    $$('.tab').forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('.panel').forEach((p) => {
      const on = p.id === 'panel-' + tab;
      p.classList.toggle('is-active', on);
      p.hidden = !on;
    });
    if (location.hash !== '#' + tab) {
      try { history.replaceState(null, '', '#' + tab); } catch (e) { /* file:// puede fallar en algunos navegadores */ }
    }
    if (!opts || !opts.keepScroll) window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ *
   *  COLORES — rejilla, filtros, ficha
   * ------------------------------------------------------------------ */
  function renderFilters() {
    $('#color-filters').innerHTML = D.groups.map((g) =>
      '<button type="button" class="chip' + (state.filter === g.id ? ' is-active' : '') + '" data-filter="' + g.id + '">' + esc(g.label) + '</button>'
    ).join('');
  }

  function cardHTML(c) {
    const ph = phenoOf(c, 'M');
    const im = imageFor(c.id);
    const actions = c.model === 'manual'
      ? '<button class="link-btn solid" type="button" data-action="open" data-id="' + c.id + '">Ver ficha</button>' +
        '<button class="link-btn" type="button" data-action="target" data-id="' + c.id + '">¿Cómo se consigue?</button>'
      : '<button class="link-btn solid" type="button" data-action="cross" data-id="' + c.id + '">Cruzar →</button>' +
        '<button class="link-btn" type="button" data-action="target" data-id="' + c.id + '">¿Cómo se consigue?</button>' +
        '<button class="link-btn" type="button" data-action="open" data-id="' + c.id + '">Ficha</button>';
    const cover = im
      ? '<button type="button" class="card-photo" data-action="open" data-id="' + c.id + '" aria-label="Ver ficha de ' + esc(c.name) + '" title="' + esc(im.credit || '') + '">' +
          imgTag(im, { sizes: '(max-width: 560px) 92vw, (max-width: 1180px) 45vw, 270px' }) +
        '</button>'
      : '<div class="card-cover" aria-hidden="true">' + swatchHTML(ph.swatch, 'xl') + '</div>';
    return '<article class="color-card">' +
      '<div class="card-media">' + cover + '</div>' +
      '<div class="card-body">' +
        '<div class="card-top">' + swatchHTML(ph.swatch, 'md') +
          '<div><button type="button" class="title-btn" data-action="open" data-id="' + c.id + '">' + esc(c.name) + '</button>' +
          '<p class="color-alias">' + esc(c.alias) + '</p></div>' +
        '</div>' +
        '<div class="badges">' + badgesHTML(c) + '</div>' +
        '<p class="tagline">' + esc(c.tagline) + '</p>' +
        '<div class="card-geno">' + esc(colorGenoText(c)) + '</div>' +
        '<div class="card-actions">' + actions + '</div>' +
      '</div>' +
    '</article>';
  }

  function renderGrid() {
    const q = norm(state.search.trim());
    const list = D.colors.filter((c) => {
      if (state.filter !== 'todos' && c.group !== state.filter) return false;
      if (!q) return true;
      return norm([c.name, c.alias, c.tagline, c.id, c.genotypeText || ''].join(' ')).includes(q);
    });
    const grid = $('#color-grid');
    if (!list.length) {
      grid.innerHTML = '<div class="callout soft" style="grid-column:1/-1;margin-top:0">No hay colores que coincidan con la búsqueda. Prueba con «azul», «paint», «perdiz»…</div>';
      return;
    }
    grid.innerHTML = list.map(cardHTML).join('');
  }

  const dialog = $('#color-dialog');
  const dialogBody = $('#dialog-body');
  function dialogPhotoHTML(id) {
    const photos = imagesFor(id);
    if (!photos.length) return '';
    const main = photos[0];
    let html = '<figure class="dialog-photo">' +
      '<div class="dialog-photo-main" id="dialog-photo-main">' + imgTag(main, { sizes: '(max-width: 700px) 92vw, 640px' }) + '</div>' +
      '<figcaption id="dialog-photo-credit">' + creditHTML(main) + '</figcaption>';
    if (photos.length > 1) {
      html += '<div class="dialog-thumbs" role="group" aria-label="Más fotos de ejemplo">' +
        photos.map((p, i) =>
          '<button type="button" class="dialog-thumb' + (i === 0 ? ' is-active' : '') + '" data-dialog-photo="' + i + '" aria-label="Ver foto ' + (i + 1) + ' de ' + (photos.length) + '" title="' + esc(p.alt || p.credit || '') + '">' +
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
      html += '<div class="callout warn"><strong>Color complejo.</strong> No se calcula con proporciones exactas en esta web: la ficha es una guía cualitativa basada en los genes conocidos y la selección.</div>';
    }
    if (c.caveat === 'paint') {
      html += '<div class="callout warn"><strong>Genética no resuelta.</strong> El gen del paint no está identificado; el genotipo mostrado (Iᴾ/i⁺) y los porcentajes son un modelo simplificado. Lee «Dálmata / Paint» en Genética 101.</div>';
    }
    html += '<h4>Cómo conseguirlo</h4><ul class="howto">' + c.howTo.map((h) => '<li>' + esc(h) + '</li>').join('') + '</ul>' +
      '<div class="callout warn"><strong>Ojo con…</strong> ' + esc(c.gotcha) + '</div>' +
      '<div class="dialog-actions">';
    if (c.model !== 'manual') {
      html += '<button class="btn primary small" type="button" data-dialog-action="cross" data-id="' + c.id + '">Cruzar en la calculadora →</button>';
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
    html += '<option value="__custom"' + (!matched ? ' selected' : '') + '>Personalizado (genotipo editado)</option>';
    return html;
  }

  function locusRowHTML(p, locus, g, sex) {
    const pair = g[locus.key];
    function selHTML(slot) {
      const val = pair[slot];
      const opts = locus.alleles.map((a) =>
        '<option value="' + a + '"' + (a === val ? ' selected' : '') + '>' + esc(D.alleles[locus.key][a].label) + '</option>'
      ).join('');
      return '<select data-parent="' + p + '" data-locus="' + locus.key + '" data-slot="' + slot + '" aria-label="' + esc(locus.name) + ', alelo ' + (slot + 1) + '">' + opts + '</select>';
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
      if (base) {
        reset.hidden = false;
        reset.textContent = 'Restablecer al genotipo de «' + base.name + '»';
      } else {
        reset.hidden = true;
      }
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

    if (res.hasPaintParent) {
      html += '<div class="callout warn" style="margin:0 0 12px"><strong>Modelo simplificado.</strong> El gen del paint no está identificado: estos porcentajes son orientativos. En la práctica, paint × paint da sobre todo paints de manchas pequeñas, algunos negros y pocos «few-spot»; consulta la ficha de Paint.</div>';
    }

    html += '<div class="result-list">' + res.list.map(resultRowHTML).join('') + '</div>';

    const f1m = G.fmtGenotype(res.f1.rooster);
    const f1f = G.fmtGenotype(res.f1.hen);
    html += '<div class="result-foot">' +
      '<p>F1 típica: ♂ <code>' + esc(f1m) + '</code> × ♀ <code>' + esc(f1f) + '</code>. Cría esos hijos entre sí para ver la F2.</p>' +
      '<button class="btn primary" type="button" id="f1-btn">Cruzar la F1 entre sí →</button>' +
      '</div>';

    $('#cross-result').innerHTML = html;
    $('#cross-detail').innerHTML = detailHTML(pa, pb);
  }

  function useInCross(id, which) {
    const c = colorById[id];
    if (!c || c.model === 'manual') return;
    const p = which || 'A';
    state.parents[p].geno = G.genotypeFor(c, sexOfParent(p));
    state.parents[p].baseColorId = c.id;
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
    renderParentEditor(p);
    syncParentMeta(p);
    updateCrossResults();
  }

  function swapParentsUI() {
    const swapped = G.swapParents(state.parents.A.geno, state.parents.B.geno);
    state.parents.A.geno = swapped[0];
    state.parents.B.geno = swapped[1];
    const ma = G.findColorForGenotype(swapped[0]);
    const mb = G.findColorForGenotype(swapped[1]);
    state.parents.A.baseColorId = ma ? ma.id : null;
    state.parents.B.baseColorId = mb ? mb.id : null;
    renderParentCard('A');
    renderParentCard('B');
    updateCrossResults();
  }

  function crossF1() {
    const res = G.analyzeCross(state.parents.A.geno, state.parents.B.geno);
    if (!res.f1.rooster || !res.f1.hen) return;
    state.parents.A.geno = G.clone(res.f1.rooster);
    state.parents.B.geno = G.clone(res.f1.hen);
    const ma = G.findColorForGenotype(state.parents.A.geno);
    const mb = G.findColorForGenotype(state.parents.B.geno);
    state.parents.A.baseColorId = ma ? ma.id : null;
    state.parents.B.baseColorId = mb ? mb.id : null;
    renderParentCard('A');
    renderParentCard('B');
    updateCrossResults();
    const parentsEl = $('#parents');
    if (parentsEl) parentsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        // «Paint pocas manchas» es un fenotipo extremo y raro: no lo usamos como
        // progenitor recomendado salvo que sea justo el objetivo.
        if (targetId !== 'paint-few' && (a.id === 'paint-few' || b.id === 'paint-few')) continue;
        const res = G.analyzeCross(G.genotypeFor(a, 'M'), G.genotypeFor(b, 'F'));
        const hit = res.list.find((r) => r.id === targetId);
        if (!hit) continue;
        const others = res.list
          .filter((r) => r.id !== targetId)
          .map((r) => {
            const si = sexInfo(r);
            return {
              name: r.name,
              p: r.overall,
              only: si && si.type === 'M' ? 'M' : si && si.type === 'F' ? 'F' : null,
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
    const result = unique;
    recipeCache[targetId] = result;
    return result;
  }

  function renderTargetPicker() {
    $('#target-picker').innerHTML = D.colors.map((c) => {
      const ph = phenoOf(c, 'M');
      return '<button type="button" class="target-chip' + (state.target === c.id ? ' is-active' : '') + '" data-target="' + c.id + '" aria-pressed="' + (state.target === c.id) + '">' +
        swatchHTML(ph.swatch, '') + '<span>' + esc(c.name) + '</span>' +
        (c.model === 'manual' ? '<span class="mini-tag">complejo</span>' : '') + '</button>';
    }).join('');
  }

  function recipeHTML(rec) {
    const pa = phenoOf(rec.a, 'M');
    const pb = phenoOf(rec.b, 'F');
    const othersText = rec.others.length
      ? 'También salen: ' + rec.others.map((o) =>
          fmtPct(o.p) + ' ' + esc(o.name) + (o.only === 'M' ? ' (♂)' : o.only === 'F' ? ' (♀)' : '')
        ).join(' · ')
      : 'Es el único resultado posible.';
    return '<div class="recipe">' +
      '<div class="recipe-parents">' +
        '<span class="mini-parent">' + swatchHTML(pa.swatch, '') + '<span class="sex">♂</span> ' + esc(rec.a.name) + '</span>' +
        '<span class="recipe-x">×</span>' +
        '<span class="mini-parent">' + swatchHTML(pb.swatch, '') + '<span class="sex">♀</span> ' + esc(rec.b.name) + '</span>' +
      '</div>' +
      '<div class="recipe-body">' +
        '<div class="recipe-bar"><span style="width:' + (rec.hit.overall * 100).toFixed(2) + '%"></span></div>' +
        '<div class="recipe-meta"><strong>' + fmtPct(rec.hit.overall) + '</strong>' + sexNoteHTML(rec.hit) + '</div>' +
        '<div class="recipe-others">' + othersText + '</div>' +
      '</div>' +
      '<button class="btn ghost small recipe-load" type="button" data-load-a="' + rec.a.id + '" data-load-b="' + rec.b.id + '">Abrir en calculadora →</button>' +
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
      html += '<div class="callout warn" style="margin:0 0 14px"><strong>Genética no resuelta.</strong> El gen del paint no está identificado y no hay proporciones fiables. Los cruces de abajo salen del modelo simplificado (Iᴾ/i⁺) y de la experiencia de criadores recogida en la ficha: úsalos como orientación.</div>';
    }

    html += '<div class="target-block"><h4>Cómo se consigue</h4>' +
      '<ul class="howto">' + c.howTo.map((h) => '<li>' + esc(h) + '</li>').join('') + '</ul></div>';

    if (c.model !== 'manual') {
      const recipes = recipesFor(c.id);
      const LIMIT = 8;
      const shown = state.recipesAll ? recipes : recipes.slice(0, LIMIT);
      html += '<div class="target-block"><h4>Parejas que lo producen <small>según el modelo · ordenadas por probabilidad</small></h4>';
      if (!recipes.length) {
        html += '<p>Ninguna pareja del catálogo lo produce directamente. Sigue los pasos de arriba para llegar por portadores.</p>';
      } else {
        html += '<div class="recipes">' + shown.map(recipeHTML).join('') + '</div>';
        if (recipes.length > LIMIT) {
          html += '<button class="more-btn" type="button" id="more-recipes">' +
            (state.recipesAll ? 'Ver solo las 8 mejores' : 'Ver las ' + recipes.length + ' parejas') + '</button>';
        }
        if (recipes.length <= 2) {
          html += '<div class="callout soft"><strong>¿Pocas parejas directas?</strong> Es lo normal en colores recesivos (perlgrau, moteado, blanco recesivo) o en el paint: si no tienes dos ejemplares, crea portadores (F1) y crúzalos entre sí. Puedes simularlo aquí: carga una pareja, pulsa «Cruzar la F1 entre sí» y verás la F2.</div>';
        }
        html += '<p style="margin:12px 0 0;font-size:12.5px;color:var(--muted)">En genes ligados al sexo (chocolate, cuco, plata) el sexo de cada progenitor cambia el resultado: por eso algunas parejas solo dan el color en machos o en hembras. En el resto, intercambiar ♂ y ♀ da lo mismo.</p>';
      }
      html += '</div>';
    }

    html += '<div class="target-block"><h4>Ojo con…</h4><p>' + esc(c.gotcha) + '</p>' +
      '<div class="dialog-actions" style="margin-top:10px">' +
      (c.model !== 'manual' ? '<button class="btn primary small" type="button" data-target-cross="' + c.id + '">Abrir en la calculadora →</button>' : '') +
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
    renderParentCard('A');
    renderParentCard('B');
    updateCrossResults();
    setTab('cruzar');
  }

  /* ------------------------------------------------------------------ *
   *  GUÍA
   * ------------------------------------------------------------------ */
  function creditsSectionHTML() {
    const groups = [];
    const byKey = {};
    D.colors.forEach((c) => {
      imagesFor(c.id).forEach((im) => {
        const key = im.src;
        if (!byKey[key]) {
          byKey[key] = { im, colors: [] };
          groups.push(byKey[key]);
        }
        byKey[key].colors.push(c.name);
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
      '<p>Todas las fotos de ejemplo son de gallinas sedosas reales y se publican bajo licencias libres que permiten su reutilización con atribución. Cada imagen enlaza a su ficha original y a su licencia. Las fotos son ilustrativas: el tono exacto de un color varía con la línea, la edad, la muda y la luz.</p>' +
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
      { id: 'paint', text: 'Manchas negras sobre blanco. Gen no identificado.' },
      { id: 'splash', text: 'Manchas azul-grisáceas (Bl/Bl).' },
      { id: 'moteado', text: 'Puntas blancas sobre negro (mo/mo); crece con las mudas.' },
      { id: 'cuco', text: 'Rayas transversales alternas (gen B).' },
      { id: 'blanco-motas', text: 'I/i⁺: motas por el blanco dominante; no es paint.' },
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

    const genesRows = D.loci.map((l) =>
      '<tr><td><code>' + esc(l.key) + '</code></td><td>' + (l.type === 'z' ? 'Z · ligado al sexo' : 'Autosómico') + '</td><td>' + esc(l.summary) + '</td></tr>'
    ).join('');
    const extraChips = gd.extraGenes.map((g) => '<span class="gene-chip"><b>' + esc(g.symbol) + '</b> — ' + esc(g.effect) + '</span>').join('');

    const sourcesHTML = D.sources.map((s) =>
      '<div class="source-item"><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a><span class="note">' + esc(s.note) + '</span></div>'
    ).join('');

    $('#guide-content').innerHTML = '<div class="guide-grid">' +

      '<article class="guide-card"><h3>Cómo leer las fórmulas</h3><ul class="clean">' +
        gd.reading.map((x) => '<li>' + x + '</li>').join('') +
      '</ul><div class="callout soft"><strong>Atajo de esta web:</strong> si un gen no cambia el color, no aparece en la fórmula (salvo E, que siempre se muestra). Un negro puro es simplemente <code>E/E</code>.</div></article>' +

      '<article class="guide-card span2"><h3>' + white.title + '</h3><p>' + white.intro + '</p>' +
        '<div class="table-scroll"><table class="compare-table white-table"><colgroup><col style="width:20%"><col style="width:39%"><col style="width:41%"></colgroup><tbody>' + whiteRows + '</tbody></table></div>' +
        '<div class="callout soft">' + white.note + '</div></article>' +

      '<article class="guide-card wide"><h3>' + paint.title + '</h3><p>' + paint.intro + '</p>' +
        '<div class="guide-grid" style="gap:14px;margin-top:12px">' +
          paint.sections.map((sec) =>
            '<div><h4>' + sec.heading + '</h4><ul class="clean">' + sec.items.map((x) => '<li>' + x + '</li>').join('') + '</ul></div>'
          ).join('') +
        '</div>' +
        '<div class="callout warn">' + paint.note + '</div>' +
        '<h4>Parecidos que no son lo mismo</h4><div class="lookalike-grid">' + lookalikes + '</div>' +
      '</article>' +

      '<article class="guide-card"><h3>' + sl.title + '</h3><ul class="clean">' +
        sl.items.map((x) => '<li>' + x + '</li>').join('') +
      '</ul></article>' +

      '<article class="guide-card"><h3>Los genes de la sedosa</h3>' +
        '<div class="table-scroll"><table class="compare-table"><thead><tr><th>Gen</th><th>Herencia</th><th>Qué hace</th></tr></thead><tbody>' + genesRows + '</tbody></table></div>' +
        '<h4>Modificadores de colores complejos</h4><div class="gene-chip-list">' + extraChips + '</div>' +
        '<div class="callout soft">' + gd.extraNote + '</div></article>' +

      '<article class="guide-card wide"><h3>Fuentes y lecturas</h3><div class="source-list">' + sourcesHTML + '</div></article>' +
      creditsSectionHTML() +

      '</div>';
  }

  /* ------------------------------------------------------------------ *
   *  Eventos e inicio
   * ------------------------------------------------------------------ */
  function bind() {
    // Pestañas
    $('#tabs').addEventListener('click', (e) => {
      const b = e.target.closest('.tab');
      if (b) setTab(b.dataset.tab);
    });
    window.addEventListener('hashchange', () => {
      const h = (location.hash || '').replace('#', '');
      if (TABS.includes(h) && h !== state.tab) setTab(h);
    });
    const footerCredits = $('#footer-credits');
    if (footerCredits) {
      footerCredits.addEventListener('click', (e) => {
        e.preventDefault();
        setTab('guia', { keepScroll: true });
        const target = $('#creditos');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      if (action === 'open') openDialog(id);
      else if (action === 'cross') {
        state.parents.A.geno = G.genotypeFor(colorById[id], 'M');
        state.parents.A.baseColorId = id;
        renderParentCard('A');
        updateCrossResults();
        setTab('cruzar');
      } else if (action === 'target') {
        state.target = id;
        state.recipesAll = false;
        renderTargetPicker();
        renderTarget();
        setTab('conseguir');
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
          if (main) main.innerHTML = imgTag(im, { sizes: '(max-width: 700px) 92vw, 640px' });
          if (cred) cred.innerHTML = creditHTML(im);
          $$('.dialog-thumb', dialog).forEach((b) => b.classList.toggle('is-active', b === thumb));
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
        state.parents.A.geno = G.genotypeFor(colorById[id], 'M');
        state.parents.A.baseColorId = id;
        renderParentCard('A');
        updateCrossResults();
        setTab('cruzar');
      } else if (action === 'target') {
        closeDialog();
        state.target = id;
        state.recipesAll = false;
        renderTargetPicker();
        renderTarget();
        setTab('conseguir');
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
    });

    // Objetivo
    $('#target-picker').addEventListener('click', (e) => {
      const b = e.target.closest('[data-target]');
      if (!b) return;
      state.target = b.dataset.target;
      state.recipesAll = false;
      renderTargetPicker();
      renderTarget();
    });
    $('#target-content').addEventListener('click', (e) => {
      const load = e.target.closest('[data-load-a]');
      if (load) { loadRecipe(load.dataset.loadA, load.dataset.loadB); return; }
      if (e.target.closest('#more-recipes')) {
        state.recipesAll = !state.recipesAll;
        renderTarget();
        return;
      }
      const open = e.target.closest('[data-target-cross]');
      if (open) {
        const id = open.dataset.targetCross;
        state.parents.A.geno = G.genotypeFor(colorById[id], 'M');
        state.parents.A.baseColorId = id;
        renderParentCard('A');
        updateCrossResults();
        setTab('cruzar');
      }
    });
  }

  function init() {
    renderFilters();
    renderGrid();
    renderParentCard('A');
    renderParentCard('B');
    updateCrossResults();
    renderTargetPicker();
    renderTarget();
    renderGuide();
    bind();

    const hash = (location.hash || '').replace('#', '');
    setTab(TABS.includes(hash) ? hash : 'colores', { keepScroll: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
