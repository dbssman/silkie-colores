/*
 * Silkie Colores — motor de genética (modelo simplificado)
 * Funciones puras: no toca el DOM. Sirve en navegador (window.SILKIE_GENETICS) y en Node.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./data.js'));
  else root.SILKIE_GENETICS = factory(root.SILKIE_DATA);
})(typeof self !== 'undefined' ? self : this, function (DATA) {
  const AUTO = ['C', 'I', 'E', 'Bl', 'Lav', 'Mo'];
  const Z = ['B', 'Choc', 'S'];
  const ALL = ['C', 'I', 'E', 'Bl', 'Lav', 'Mo', 'B', 'Choc', 'S'];

  const RANK = {
    C: { C: 2, c: 1 },
    I: { I: 2, i: 1 },
    E: { E: 3, eWh: 2, eb: 1 },
    Bl: { Bl: 2, bl: 1 },
    Lav: { Lav: 2, lav: 1 },
    Mo: { Mo: 2, mo: 1 },
    B: { B: 2, b: 1, W: 0 },
    Choc: { Ch: 2, ch: 1, W: 0 },
    S: { S: 2, s: 1, W: 0 },
  };

  /* ------------------------------------------------------------------ *
   *  Swatches (CSS de fondo para cada fenotipo)
   * ------------------------------------------------------------------ */
  const WHITE_BASE = 'radial-gradient(circle at 32% 26%, #fffdf8 0%, #f5f0e4 62%, #e7dfcf 100%)';
  const MOTTLE_DOTS = [
    'radial-gradient(circle at 22% 26%, #f7f3ea 0 6%, transparent 6.8%)',
    'radial-gradient(circle at 48% 20%, #f7f3ea 0 4.6%, transparent 5.4%)',
    'radial-gradient(circle at 72% 30%, #f7f3ea 0 6%, transparent 6.8%)',
    'radial-gradient(circle at 32% 50%, #f7f3ea 0 5%, transparent 5.8%)',
    'radial-gradient(circle at 62% 54%, #f7f3ea 0 6%, transparent 6.8%)',
    'radial-gradient(circle at 82% 62%, #f7f3ea 0 4%, transparent 4.8%)',
    'radial-gradient(circle at 24% 76%, #f7f3ea 0 6%, transparent 6.8%)',
    'radial-gradient(circle at 52% 82%, #f7f3ea 0 5%, transparent 5.8%)',
    'radial-gradient(circle at 76% 82%, #f7f3ea 0 5.5%, transparent 6.3%)',
  ];
  function mottledOver(base) {
    return MOTTLE_DOTS.concat([base]).join(', ');
  }
  function stippleOver(base) {
    return [
      'radial-gradient(circle at 1.5px 1.5px, rgba(28,19,13,.88) 0 1.1px, transparent 1.7px) 0 0 / 7px 7px',
      'radial-gradient(circle at 5px 5px, rgba(28,19,13,.68) 0 1.1px, transparent 1.7px) 0 0 / 7px 7px',
      base,
    ].join(', ');
  }

  const SW = {
    blanco: WHITE_BASE,
    blancoDom: 'radial-gradient(circle at 32% 26%, #ffffff 0%, #faf9f4 60%, #ece9df 100%)',
    blancoMotas: [
      'radial-gradient(circle at 28% 32%, #1a181d 0 4%, transparent 4.8%)',
      'radial-gradient(circle at 66% 24%, #1a181d 0 2.8%, transparent 3.6%)',
      'radial-gradient(circle at 60% 68%, #1a181d 0 4.2%, transparent 5%)',
      'radial-gradient(circle at 26% 72%, #1a181d 0 3%, transparent 3.8%)',
      'radial-gradient(circle at 80% 50%, #1a181d 0 2.4%, transparent 3.2%)',
      WHITE_BASE,
    ].join(', '),
    negro: 'radial-gradient(circle at 32% 26%, #3b3842 0%, #201e24 48%, #121115 100%)',
    azul: 'radial-gradient(circle at 32% 26%, #8b9fbe 0%, #5f7393 50%, #465873 100%)',
    splash: [
      'radial-gradient(circle at 24% 28%, #93a2b8 0 17%, transparent 18%)',
      'radial-gradient(circle at 68% 20%, #a0aec2 0 12%, transparent 13%)',
      'radial-gradient(circle at 76% 66%, #8d9cb4 0 20%, transparent 21%)',
      'radial-gradient(circle at 30% 74%, #9aa9bf 0 15%, transparent 16%)',
      'radial-gradient(circle at 50% 46%, #eef0f3 0%, #e2e6eb 100%)',
    ].join(', '),
    perlgrau: 'radial-gradient(circle at 32% 26%, #d3cddd 0%, #b6aec5 52%, #9c93b1 100%)',
    chocolate: 'radial-gradient(circle at 32% 26%, #86573d 0%, #633e2a 52%, #452a1c 100%)',
    cuco: 'repeating-linear-gradient(102deg, #1f1e25 0 5px, #d9dde2 5px 10px)',
    moteado: mottledOver('radial-gradient(circle at 32% 26%, #34313b 0%, #1d1b22 50%, #121116 100%)'),
    paint: [
      'radial-gradient(circle at 26% 30%, #17161b 0 13%, transparent 13.8%)',
      'radial-gradient(circle at 70% 22%, #17161b 0 9%, transparent 9.8%)',
      'radial-gradient(circle at 74% 66%, #17161b 0 15%, transparent 15.8%)',
      'radial-gradient(circle at 32% 74%, #17161b 0 10%, transparent 10.8%)',
      'radial-gradient(circle at 52% 48%, #17161b 0 6%, transparent 6.8%)',
      'radial-gradient(circle at 84% 44%, #17161b 0 4%, transparent 4.8%)',
      'radial-gradient(circle at 32% 26%, #fffdf7 0%, #f5f0e6 62%, #e7dfd0 100%)',
    ].join(', '),
    paintFew: [
      'radial-gradient(circle at 62% 58%, #17161b 0 7%, transparent 7.8%)',
      'radial-gradient(circle at 32% 26%, #fffdf7 0%, #f5f0e6 62%, #e7dfd0 100%)',
    ].join(', '),
    perdiz: stippleOver('radial-gradient(circle at 32% 26%, #bd8a5d 0%, #9c6d41 55%, #7c5430 100%)'),
    perdizPlata: stippleOver('radial-gradient(circle at 32% 26%, #dcd8d1 0%, #c4bfb7 55%, #a8a299 100%)'),
    perdizAzul: stippleOver('radial-gradient(circle at 32% 26%, #8b9fbe 0%, #5f7393 55%, #465873 100%)'),
    perdizPlataAzul: stippleOver('radial-gradient(circle at 32% 26%, #c3ccda 0%, #a3aec1 55%, #8793a8 100%)'),
    perdizCuco: 'repeating-linear-gradient(102deg, #7c5430 0 5px, #d9c3a8 5px 10px)',
    perdizPlataCuco: 'repeating-linear-gradient(102deg, #8f8a82 0 5px, #e6e2dc 5px 10px)',
    mauve: 'radial-gradient(circle at 32% 26%, #ad939b 0%, #8a6f79 52%, #6a535d 100%)',
    azulCuco: 'repeating-linear-gradient(102deg, #46566f 0 5px, #dfe3e8 5px 10px)',
    azulMoteado: mottledOver('radial-gradient(circle at 32% 26%, #8b9fbe 0%, #5f7393 50%, #465873 100%)'),
    perlgrauCuco: 'repeating-linear-gradient(102deg, #9c93b1 0 5px, #ece8f2 5px 10px)',
    trigueno: 'radial-gradient(circle at 32% 26%, #ecd0a4 0%, #d6b27f 55%, #b98f5c 100%)',
    triguenoAzul: stippleOver('radial-gradient(circle at 32% 26%, #d3dbe7 0%, #b7c2d4 55%, #9aa7bc 100%)'),
    splashChoco: [
      'radial-gradient(circle at 26% 30%, #6a4634 0 16%, transparent 17%)',
      'radial-gradient(circle at 72% 62%, #6a4634 0 18%, transparent 19%)',
      'radial-gradient(circle at 50% 46%, #f4efe8 0%, #e9e2d8 100%)',
    ].join(', '),
  };

  /* ------------------------------------------------------------------ *
   *  Utilidades de genotipo
   * ------------------------------------------------------------------ */
  function clone(g) {
    const out = {};
    for (const l of ALL) out[l] = g[l].slice();
    return out;
  }
  function fullGenotype(partial) {
    const g = {};
    for (const l of ALL) g[l] = [DATA.defaultAllele[l], DATA.defaultAllele[l]];
    if (partial) {
      for (const k in partial) g[k] = partial[k].slice();
    }
    return g;
  }
  function genotypeFor(color, sex) {
    const g = fullGenotype(color.genotype);
    if (sex === 'F') {
      for (const l of Z) g[l] = [g[l][0], 'W'];
    }
    return g;
  }
  function isHen(g) {
    return Z.some((l) => g[l].includes('W'));
  }
  function sexOf(g) {
    return isHen(g) ? 'F' : 'M';
  }
  function sortPair(locus, pair) {
    return pair.slice().sort((a, b) => RANK[locus][b] - RANK[locus][a]);
  }
  function sameGenotype(a, b) {
    if (isHen(a) !== isHen(b)) return false;
    for (const l of ALL) {
      const x = sortPair(l, a[l]).join('|');
      const y = sortPair(l, b[l]).join('|');
      if (x !== y) return false;
    }
    return true;
  }
  function findColorForGenotype(g) {
    const sex = sexOf(g);
    for (const c of DATA.colors) {
      if (c.model !== 'modeled') continue;
      if (sameGenotype(g, genotypeFor(c, sex))) return c;
    }
    return null;
  }
  function swapParents(rooster, hen) {
    // devuelve [nuevoGallo, nuevaGallina]
    const newRooster = fullGenotype({});
    const newHen = fullGenotype({});
    for (const l of AUTO) {
      newRooster[l] = hen[l].slice();
      newHen[l] = rooster[l].slice();
    }
    for (const l of Z) {
      const h = hen[l].filter((a) => a !== 'W')[0] || DATA.defaultAllele[l];
      newRooster[l] = [h, h];
      newHen[l] = [rooster[l][0], 'W'];
    }
    return [newRooster, newHen];
  }

  /* ------------------------------------------------------------------ *
   *  Cruce por locus
   * ------------------------------------------------------------------ */
  function crossPair(p1, p2) {
    const counts = new Map();
    for (const a of p1) for (const b of p2) {
      const k = [a, b].slice().sort().join('|');
      counts.set(k, (counts.get(k) || 0) + 1);
    }
    return Array.from(counts, ([k, c]) => ({ pair: k.split('|'), p: c / 4 }));
  }
  function crossZ(fatherPair, motherPair) {
    const m = motherPair.filter((a) => a !== 'W')[0];
    const sons = new Map();
    const daughters = new Map();
    const zs = fatherPair.filter((a) => a !== 'W');
    for (const f of zs) {
      const sk = [f, m].slice().sort().join('|');
      sons.set(sk, (sons.get(sk) || 0) + 1);
      const dk = [f, 'W'].join('|');
      daughters.set(dk, (daughters.get(dk) || 0) + 1);
    }
    return {
      M: Array.from(sons, ([k, c]) => ({ pair: k.split('|'), p: c / zs.length })),
      F: Array.from(daughters, ([k, c]) => ({ pair: k.split('|'), p: c / zs.length })),
    };
  }

  /* ------------------------------------------------------------------ *
   *  Clasificación genotipo → fenotipo
   * ------------------------------------------------------------------ */
  function mk(id, name, swatch) {
    return { id, name, swatch };
  }

  function classify(g) {
    /* --- C: blanco recesivo -------------------------------------- */
    if (g.C[0] === 'c' && g.C[1] === 'c') return mk('blanco', 'Blanco recesivo', SW.blanco);

    /* --- E: familia de base y rasgos ----------------------------- */
    const eRank = { E: 3, eWh: 2, eb: 1 };
    const eTop = eRank[g.E[0]] >= eRank[g.E[1]] ? g.E[0] : g.E[1];
    const family = eTop === 'E' ? 'black' : eTop === 'eWh' ? 'wheaten' : 'partridge';

    const lav = g.Lav[0] === 'lav' && g.Lav[1] === 'lav';
    const mo = g.Mo[0] === 'mo' && g.Mo[1] === 'mo';
    const nBl = g.Bl.filter((a) => a === 'Bl').length;
    const blue = nBl === 1;
    const splash = nBl === 2;
    const choc = (() => {
      if (g.Choc.includes('W')) return g.Choc[0] === 'ch';
      return g.Choc[0] === 'ch' && g.Choc[1] === 'ch';
    })();
    const barred = g.B.includes('B');
    const silver = g.S.includes('S');

    /* --- I: blanco dominante / paint (I/i⁺) ---------------------- */
    const nI = g.I.filter((a) => a === 'I').length;
    if (nI === 2) return mk('blanco-dom', 'Blanco dominante', SW.blancoDom);
    if (nI === 1) {
      let id = 'paint';
      let name = 'Paint · Dálmata (I/i⁺)';
      let sw = SW.paint;
      if (family !== 'black') return mk('paint-clara', 'Paint sobre base clara (I/i⁺)', sw);
      if (lav) { id += '+lav'; name = 'Paint perlgrau'; }
      else if (splash) { id += '+splash'; name = 'Splash-paint'; sw = SW.splash; }
      else if (blue) { id += '+azul'; name = 'Paint azulado'; sw = SW.azul; }
      if (mo) { id += '+mo'; name += ' moteado'; sw = mottledOver(sw); }
      if (barred) { id += '+cuco'; name += ' cuco'; }
      if (choc) { id += '+choc'; name += ' chocolate'; }
      return mk(id, name, sw);
    }

    /* --- Perdiz (eᵇ/eᵇ) ------------------------------------------ */
    if (family === 'partridge') {
      let id = silver ? 'perdiz-plata' : 'perdiz';
      let name = silver ? 'Perdiz plateada' : 'Perdiz';
      let sw = silver ? SW.perdizPlata : SW.perdiz;
      if (lav) { id += '-perlgrau'; name += ' perlgrau'; sw = SW.perlgrau; }
      if (blue) {
        id += '-azul'; name += ' azul';
        sw = silver ? SW.perdizPlataAzul : SW.perdizAzul;
      } else if (splash) {
        id += '-splash'; name += ' splash'; sw = SW.splash;
      }
      if (mo) { id += '-moteada'; name += ' moteada'; sw = mottledOver(sw); }
      if (barred) {
        id += '-cuca'; name += ' cuca';
        sw = silver ? SW.perdizPlataCuco : SW.perdizCuco;
      }
      if (choc) { id += '-chocolate'; name += ' chocolate'; }
      return mk(id, name, sw);
    }

    /* --- Trigueño (eᵂʰ) ------------------------------------------ */
    if (family === 'wheaten') {
      let id = 'trigueno';
      let name = 'Trigueño (wheaten)';
      let sw = SW.trigueno;
      if (lav) { id += '-perlgrau'; name += ' perlgrau'; sw = SW.perlgrau; }
      if (blue) { id += '-azul'; name += ' azul'; sw = SW.triguenoAzul; }
      else if (splash) { id += '-splash'; name += ' splash'; sw = SW.splash; }
      if (mo) { id += '-moteado'; name += ' moteado'; sw = mottledOver(sw); }
      if (barred) { id += '-cuco'; name += ' cuco'; sw = SW.cuco; }
      if (choc) { id += '-chocolate'; name += ' chocolate'; sw = SW.chocolate; }
      return mk(id, name, sw);
    }

    /* --- Base negra ---------------------------------------------- */
    if (lav) {
      let id = 'perlgrau';
      let name = 'Gris perla (Perlgrau)';
      let sw = SW.perlgrau;
      if (mo) { id += '-moteado'; name += ' moteado'; sw = mottledOver(SW.perlgrau); }
      if (barred) { id += '-cuco'; name += ' cuco'; sw = SW.perlgrauCuco; }
      return mk(id, name, sw);
    }
    if (splash) {
      if (choc) return mk('splash-chocolate', 'Splash chocolate', SW.splashChoco);
      return mk('splash', 'Splash', SW.splash);
    }
    if (blue) {
      let id, name, sw;
      if (choc) { id = 'mauve'; name = 'Mauve (azul + chocolate)'; sw = SW.mauve; }
      else if (barred) { id = 'azul-cuco'; name = 'Azul cuco'; sw = SW.azulCuco; }
      else { id = 'azul'; name = 'Azul'; sw = SW.azul; }
      if (mo) { id += '-moteado'; name += ' moteado'; sw = mottledOver(sw); }
      if (barred && choc) { id += '-cuco'; name += ' cuco'; sw = SW.azulCuco; }
      return mk(id, name, sw);
    }

    let id, name, sw;
    if (choc && barred) { id = 'chocolate-cuco'; name = 'Chocolate cuco'; sw = SW.cuco; }
    else if (choc) { id = 'chocolate'; name = 'Chocolate'; sw = SW.chocolate; }
    else if (barred) { id = 'cuco'; name = 'Cuco (barrado)'; sw = SW.cuco; }
    else if (mo) { id = 'moteado'; name = 'Moteado'; sw = SW.moteado; }
    else { id = 'negro'; name = 'Negro'; sw = SW.negro; }
    if (mo && id !== 'moteado') { id += '-moteado'; name += ' moteado'; sw = mottledOver(sw); }
    return mk(id, name, sw);
  }

  /* ------------------------------------------------------------------ *
   *  Formato de genotipos y portadores
   * ------------------------------------------------------------------ */
  function labelOf(locus, allele) {
    if (allele === 'W') return 'W';
    return DATA.alleles[locus][allele].label;
  }
  function pairLabel(locus, pair) {
    const sorted = sortPair(locus, pair);
    return sorted.map((a) => labelOf(locus, a)).join('/');
  }
  function isInformative(locus, pair) {
    if (locus === 'E') return true;
    const def = DATA.defaultAllele[locus];
    if (locus === 'C') return pair.includes('c');
    const nonW = pair.filter((a) => a !== 'W');
    return nonW.some((a) => a !== def);
  }
  function fmtGenotype(g) {
    const parts = [];
    for (const l of ALL) {
      if (isInformative(l, g[l])) parts.push(pairLabel(l, g[l]));
    }
    return parts.join(' · ');
  }
  function carriersOf(g) {
    const notes = [];
    if (g.C.includes('c') && !(g.C[0] === 'c' && g.C[1] === 'c')) notes.push('blanco recesivo (c)');
    if (g.E.includes('eb') && !(g.E[0] === 'eb' && g.E[1] === 'eb')) notes.push('perdiz (eᵇ)');
    if (g.E.includes('eWh') && g.E.includes('E')) notes.push('trigueño (eᵂʰ)');
    if (g.Lav.includes('lav') && !(g.Lav[0] === 'lav' && g.Lav[1] === 'lav')) notes.push('perlgrau (lav)');
    if (g.Mo.includes('mo') && !(g.Mo[0] === 'mo' && g.Mo[1] === 'mo')) notes.push('moteado (mo)');
    if (!g.Choc.includes('W') && g.Choc.includes('ch') && g.Choc.includes('Ch')) notes.push('chocolate (ch)');
    return notes;
  }

  /* ------------------------------------------------------------------ *
   *  Análisis de un cruce (gallo × gallina)
   * ------------------------------------------------------------------ */
  const cache = new Map();
  function keyOf(pa, pb) {
    return ALL.map((l) => sortPair(l, pa[l]).join('|')).join(',') + '#' +
           ALL.map((l) => sortPair(l, pb[l]).join('|')).join(',');
  }

  function analyzeCross(pa, pb) {
    const key = keyOf(pa, pb);
    if (cache.has(key)) return cache.get(key);

    // Estados autosómicos
    let auto = [{ g: {}, p: 1 }];
    for (const locus of AUTO) {
      const dist = crossPair(pa[locus], pb[locus]);
      const next = [];
      for (const s of auto) for (const d of dist) {
        const g = Object.assign({}, s.g);
        g[locus] = sortPair(locus, d.pair);
        next.push({ g, p: s.p * d.p });
      }
      auto = next;
    }
    // Añadir loci Z por sexo
    const states = { M: [], F: [] };
    for (const sex of ['M', 'F']) {
      let z = [{ g: {}, p: 1 }];
      for (const locus of Z) {
        const fakeMother = pb[locus];
        const dist = crossZ(pa[locus], fakeMother)[sex];
        const next = [];
        for (const s of z) for (const d of dist) {
          const g = Object.assign({}, s.g);
          g[locus] = d.pair.includes('W') ? d.pair : sortPair(locus, d.pair);
          next.push({ g, p: s.p * d.p });
        }
        z = next;
      }
      for (const a of auto) for (const s of z) {
        states[sex].push({ g: Object.assign({}, a.g, s.g), p: a.p * s.p });
      }
    }

    // Agregar por fenotipo y sexo
    const agg = { M: new Map(), F: new Map() };
    for (const sex of ['M', 'F']) {
      for (const st of states[sex]) {
        const ph = classify(st.g);
        let rec = agg[sex].get(ph.id);
        if (!rec) rec = { id: ph.id, name: ph.name, swatch: ph.swatch, prob: 0, best: null, bestP: -1, variants: new Map() };
        rec.prob += st.p;
        if (st.p > rec.bestP) { rec.bestP = st.p; rec.best = st.g; }
        const vk = fmtGenotype(st.g);
        let vrec = rec.variants.get(vk);
        if (!vrec) { vrec = { p: 0, carriers: carriersOf(st.g) }; rec.variants.set(vk, vrec); }
        vrec.p += st.p;
        agg[sex].set(ph.id, rec);
      }
    }

    const ids = new Set([...agg.M.keys(), ...agg.F.keys()]);
    const list = [];
    for (const id of ids) {
      const m = agg.M.get(id);
      const f = agg.F.get(id);
      const sample = m || f;
      const pm = m ? m.prob : 0;
      const pf = f ? f.prob : 0;
      const carrM = m ? carriersOf(m.best) : [];
      const carrF = f ? carriersOf(f.best) : [];
      // Variantes de genotipo combinando ambos sexos (probabilidad global por huevo)
      const vmap = new Map();
      const addVars = (rec) => {
        if (!rec) return;
        for (const [label, v] of rec.variants) {
          const key = label + '|' + v.carriers.join(',');
          let cur = vmap.get(key);
          if (!cur) { cur = { label, carriers: v.carriers.slice(), p: 0 }; vmap.set(key, cur); }
          cur.p += 0.5 * v.p;
        }
      };
      addVars(m); addVars(f);
      const variants = Array.from(vmap.values()).sort((a, b) => b.p - a.p || a.label.localeCompare(b.label, 'es'));
      list.push({
        id,
        name: sample.name,
        swatch: sample.swatch,
        overall: 0.5 * pm + 0.5 * pf,
        pM: pm,
        pF: pf,
        bestM: m ? m.best : null,
        bestF: f ? f.best : null,
        genoM: m ? fmtGenotype(m.best) : null,
        genoF: f ? fmtGenotype(f.best) : null,
        multiM: m ? m.variants.size > 1 : false,
        multiF: f ? f.variants.size > 1 : false,
        variants,
        carrM,
        carrF,
      });
    }
    list.sort((a, b) => b.overall - a.overall || a.name.localeCompare(b.name, 'es'));

    // F1 típico: el genotipo más probable en hijos y en hijas
    let topM = null, topF = null;
    for (const rec of agg.M.values()) if (!topM || rec.prob > topM.prob) topM = rec;
    for (const rec of agg.F.values()) if (!topF || rec.prob > topF.prob) topF = rec;

    const result = {
      list,
      f1: {
        rooster: topM ? topM.best : null,
        hen: topF ? topF.best : null,
        uniform: list.length === 1 && list[0].overall > 0.999999,
      },
      hasPaintParent: [pa, pb].some((g) => g.I.filter((x) => x === 'I').length === 1),
    };
    cache.set(key, result);
    return result;
  }

  function locusBreakdown(pa, pb) {
    const rows = [];
    for (const locus of AUTO) {
      const dist = crossPair(pa[locus], pb[locus]);
      if (dist.length > 1) {
        rows.push({
          locus, type: 'auto', id: locus,
          outcomes: dist
            .map((d) => ({ label: pairLabel(locus, d.pair), p: d.p }))
            .sort((a, b) => b.p - a.p),
        });
      }
    }
    for (const locus of Z) {
      const involved = [pa[locus], pb[locus]].some((pair) =>
        pair.some((a) => a !== 'W' && a !== DATA.defaultAllele[locus])
      );
      const d = crossZ(pa[locus], pb[locus]);
      if (involved) {
        rows.push({
          locus, type: 'z', id: locus,
          sons: d.M.map((x) => ({ label: pairLabel(locus, x.pair), p: x.p })).sort((a, b) => b.p - a.p),
          daughters: d.F.map((x) => ({ label: pairLabel(locus, x.pair), p: x.p })).sort((a, b) => b.p - a.p),
        });
      }
    }
    return rows;
  }

  /* ------------------------------------------------------------------ *
   *  Plumaje: H (plumaje sedoso, recesivo) y F (frizzle, incompleto)
   *  Genes autosómicos independientes del color y del sexo.
   * ------------------------------------------------------------------ */
  const PLUMAGE_SW = {
    sedosa: 'radial-gradient(circle at 34% 28%, #fffdf8 0%, #f4eee2 55%, #e0d4c1 100%)',
    rizada: 'repeating-radial-gradient(circle at 50% 46%, #f7efe2 0 4px, #d8c0a5 4px 8px)',
    doble: 'repeating-radial-gradient(circle at 50% 46%, #ead9c2 0 3px, #ad8f6f 3px 6px)',
    satin: 'linear-gradient(135deg, #fffaf0 0%, #f0e1c9 48%, #d2b690 100%)',
    'satin-rizada': 'linear-gradient(135deg, #fffaf0 0%, #eeddc2 48%, #ccae86 100%)',
    'satin-doble': 'linear-gradient(135deg, #ead6bd 0%, #cbb08c 60%, #a3835f 100%)',
  };
  function fmtPlumPair(pair, locus) {
    const lbl = locus === 'H' ? { H: 'H', h: 'h' } : { F: 'F', f: 'f⁺' };
    return pair.map((a) => lbl[a]).join('/');
  }
  function plumagePhenotype(g) {
    const smooth = g.H.includes('H');
    const nF = g.F.filter((a) => a === 'F').length;
    if (smooth) {
      if (nF === 0) return { id: 'satin', name: 'Pluma lisa (satin)', swatchKey: 'satin' };
      if (nF === 1) return { id: 'satin-rizada', name: 'Satin rizada', swatchKey: 'satin-rizada' };
      return { id: 'satin-doble', name: 'Satin doble rizada', swatchKey: 'satin-doble' };
    }
    if (nF === 0) return { id: 'sedosa', name: 'Sedosa normal', swatchKey: 'sedosa' };
    if (nF === 1) return { id: 'rizada', name: 'Sedosa rizada (Frizzle)', swatchKey: 'rizada' };
    return { id: 'doble', name: 'Doble rizada (F/F)', swatchKey: 'doble' };
  }
  function plumageCross(ta, tb) {
    const rankH = { H: 2, h: 1 };
    const rankF = { F: 2, f: 1 };
    const sortH = (p) => p.slice().sort((a, b) => rankH[b] - rankH[a]);
    const sortF = (p) => p.slice().sort((a, b) => rankF[b] - rankF[a]);
    const distLocus = (pa, pb, sortFn) => {
      const m = new Map();
      for (const a of pa) for (const b of pb) {
        const k = sortFn([a, b]).join('');
        m.set(k, (m.get(k) || 0) + 0.25);
      }
      return m;
    };
    const dH = distLocus(ta.H, tb.H, sortH);
    const dF = distLocus(ta.F, tb.F, sortF);
    const f1raw = [];
    for (const [hk, hp] of dH) for (const [fk, fp] of dF) f1raw.push({ H: hk.split(''), F: fk.split(''), p: hp * fp });

    function aggregate(raw) {
      const map = new Map();
      for (const g of raw) {
        const ph = plumagePhenotype(g);
        let rec = map.get(ph.id);
        if (!rec) { rec = { id: ph.id, name: ph.name, swatchKey: ph.swatchKey, p: 0, genos: new Map() }; map.set(ph.id, rec); }
        rec.p += g.p;
        const label = fmtPlumPair(g.H, 'H') + ' · ' + fmtPlumPair(g.F, 'F');
        rec.genos.set(label, (rec.genos.get(label) || 0) + g.p);
      }
      return Array.from(map.values())
        .sort((a, b) => b.p - a.p || a.name.localeCompare(b.name, 'es'))
        .map((r) => ({
          id: r.id, name: r.name, swatchKey: r.swatchKey, p: r.p,
          genos: Array.from(r.genos, ([label, p]) => ({ label, p })).sort((a, b) => b.p - a.p || a.label.localeCompare(b.label, 'es')),
        }));
    }

    const f1 = aggregate(f1raw);
    /* F2: cruce aleatorio de la población F1 (frecuencias alélicas medias de los F1) */
    const alleleFreq = (raw, locus) => {
      const fr = {};
      for (const g of raw) for (const a of g[locus]) fr[a] = (fr[a] || 0) + g.p * 0.5;
      return fr;
    };
    const randLocus = (freq, sortFn) => {
      const alleles = Object.keys(freq);
      const out = new Map();
      for (let i = 0; i < alleles.length; i++) for (let j = i; j < alleles.length; j++) {
        const a = alleles[i], b = alleles[j];
        const p = i === j ? freq[a] * freq[a] : 2 * freq[a] * freq[b];
        if (p <= 0) continue;
        const k = sortFn([a, b]).join('');
        out.set(k, (out.get(k) || 0) + p);
      }
      return out;
    };
    const fH2 = randLocus(alleleFreq(f1raw, 'H'), sortH);
    const fF2 = randLocus(alleleFreq(f1raw, 'F'), sortF);
    const f2raw = [];
    for (const [hk, hp] of fH2) for (const [fk, fp] of fF2) f2raw.push({ H: hk.split(''), F: fk.split(''), p: hp * fp });
    const f2 = aggregate(f2raw);
    const uniform = f1.length === 1 && f1[0].p > 0.999999;
    return { f1, f2, uniform };
  }

  /* ------------------------------------------------------------------ *
   *  Huevos de color: base azul O (oocyan, dominante autosómico) y
   *  "marrón" como intensidad poligénica aproximada (0 = nada, 3 = muy oscuro).
   *  Modelo orientativo: el gen O es mendeliano exacto; el marrón es aproximado.
   * ------------------------------------------------------------------ */
  function eggCross(ta, tb) {
    const combos = new Map();
    const genoMap = new Map();
    for (const a of ta.O) for (const b of tb.O) {
      const hasO = a === 'O' || b === 'O';
      combos.set(hasO, (combos.get(hasO) || 0) + 0.25);
      const nO = (a === 'O' ? 1 : 0) + (b === 'O' ? 1 : 0);
      const key = nO === 2 ? 'O/O' : nO === 1 ? 'O/o' : 'o/o';
      genoMap.set(key, (genoMap.get(key) || 0) + 0.25);
    }
    const blueP = combos.get(true) || 0;
    const nonBlueP = combos.get(false) || 0;
    const geno = Array.from(genoMap, ([label, p]) => ({ label, p })).sort((a, b) => b.p - a.p || a.label.localeCompare(b.label));
    const avgBrown = (ta.brown + tb.brown) / 2;
    const lo = Math.max(0, avgBrown - 0.8);
    const hi = avgBrown <= 0 ? 0 : Math.min(3, avgBrown + 0.8);
    function tone(hasBlue, intensity) {
      if (hasBlue) {
        if (intensity < 0.35) return 'Azul';
        if (intensity < 1.15) return 'Verde azulado';
        if (intensity < 2.0) return 'Verde';
        if (intensity < 2.65) return 'Verde oliva';
        return 'Oliva oscuro';
      }
      if (intensity < 0.35) return 'Blanco / crema';
      if (intensity < 1.15) return 'Marrón claro';
      if (intensity < 2.0) return 'Marrón medio';
      if (intensity < 2.65) return 'Marrón oscuro';
      return 'Marrón muy oscuro';
    }
    const band = (hasBlue) => [tone(hasBlue, lo), tone(hasBlue, avgBrown), tone(hasBlue, hi)];
    return { blueP, nonBlueP, geno, avgBrown, brownRange: [lo, hi], blue: band(true), nonBlue: band(false) };
  }

  return {
    AUTO, Z, ALL, RANK, SW, PLUMAGE_SW, plumagePhenotype, plumageCross, fmtPlumPair, eggCross,
    clone, fullGenotype, genotypeFor, isHen, sexOf, sameGenotype, findColorForGenotype, swapParents,
    classify, pairLabel, fmtGenotype, carriersOf, labelOf,
    analyzeCross, locusBreakdown,
  };
});
