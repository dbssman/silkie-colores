#!/usr/bin/env node
/*
 * tools/validate.mjs — valida el contenido y los cálculos antes de publicar.
 * Uso: node tools/validate.mjs
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const D = require(path.join(ROOT, 'data.js'));
const G = require(path.join(ROOT, 'genetics.js'));

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

function check(cond, msg) { if (!cond) err(msg); }
function uniq(list, label) {
  const seen = new Set();
  for (const id of list) {
    if (seen.has(id)) err(`${label}: id duplicado «${id}»`);
    seen.add(id);
  }
}

/* ---------- estructura general ---------- */
for (const k of ['alleles', 'loci', 'defaultAllele', 'groups', 'colors', 'guide', 'sources',
  'plumageLoci', 'plumage', 'registryGroups', 'registry', 'eggTypes', 'eggGuide']) {
  check(D[k] !== undefined, `Falta la clave data.${k} en data.js / content/`);
}

/* ---------- capas (colores de la sedosa) ---------- */
uniq(D.colors.map((c) => c.id), 'capas (colors)');
const groupIds = new Set(D.groups.map((g) => g.id));
for (const c of D.colors) {
  for (const k of ['id', 'name', 'alias', 'group', 'model', 'badges', 'tagline', 'description', 'howTo', 'gotcha']) {
    check(c[k] !== undefined && c[k] !== null && c[k] !== '', `Color ${c.id}: falta «${k}»`);
  }
  check(groupIds.has(c.group), `Color ${c.id}: grupo desconocido «${c.group}»`);
  check(Array.isArray(c.badges) && Array.isArray(c.howTo), `Color ${c.id}: badges/howTo deben ser arrays`);
  if (c.model === 'modeled') {
    check(c.genotype && typeof c.genotype === 'object', `Color ${c.id}: modelo sin genotype`);
    const pm = G.classify(G.genotypeFor(c, 'M'));
    const pf = G.classify(G.genotypeFor(c, 'F'));
    check(pm.id === c.id && pf.id === c.id, `Color ${c.id}: classify() devuelve «${pm.id}/${pf.id}»; revisa genetics.js o el genotipo`);
  } else if (c.model === 'manual') {
    check(!!c.genotypeText, `Color ${c.id}: manual sin genotypeText`);
  } else {
    err(`Color ${c.id}: model desconocido «${c.model}»`);
  }
}
const modeled = D.colors.filter((c) => c.model === 'modeled');
let colorCrosses = 0;
for (const a of modeled) for (const b of modeled) {
  const r = G.analyzeCross(G.genotypeFor(a, 'M'), G.genotypeFor(b, 'F'));
  const sum = r.list.reduce((s, x) => s + x.overall, 0);
  if (Math.abs(sum - 1) > 1e-9) err(`Cruce ${a.id} × ${b.id}: suma ${sum}`);
  for (const x of r.list) {
    if (!x.variants || !x.variants.length) err(`Cruce ${a.id} × ${b.id}: resultado sin variantes de genotipo`);
    else {
      const vs = x.variants.reduce((s, v) => s + v.p, 0);
      if (Math.abs(vs - x.overall) > 1e-9) err(`Cruce ${a.id} × ${b.id} → ${x.name}: variantes no suman el fenotipo`);
    }
  }
  colorCrosses++;
}

/* ---------- plumaje ---------- */
uniq(D.plumage.types.map((t) => t.id), 'plumaje (types)');
let plumageCrosses = 0;
for (const a of D.plumage.types) for (const b of D.plumage.types) {
  check(a.H && a.H.length === 2 && a.F && a.F.length === 2, `Plumaje ${a.id}: genotipo H/F incompleto`);
  const r = G.plumageCross(a, b);
  for (const l of [r.f1, r.f2]) {
    const s = l.reduce((x, y) => x + y.p, 0);
    if (Math.abs(s - 1) > 1e-9) err(`Plumaje ${a.id} × ${b.id}: suma ${s}`);
  }
  plumageCrosses++;
}
for (const c of D.plumage.cards || []) {
  for (const k of ['id', 'name', 'tagline', 'description', 'howTo', 'gotcha', 'geno']) {
    check(c[k] !== undefined && c[k] !== '', `Plumaje card ${c.id || '?'}: falta «${k}»`);
  }
}

/* ---------- huevos de color ---------- */
uniq(D.eggTypes.map((t) => t.id), 'huevos (eggTypes)');
let eggCrosses = 0;
for (const a of D.eggTypes) {
  check(a.O && a.O.length === 2 && typeof a.brown === 'number', `Huevo ${a.id}: O/brown inválidos`);
  for (const b of D.eggTypes) {
    const r = G.eggCross(a, b);
    if (Math.abs(r.blueP + r.nonBlueP - 1) > 1e-9) err(`Huevo ${a.id} × ${b.id}: suma ≠ 1`);
    eggCrosses++;
  }
}

/* ---------- registro de razas ---------- */
uniq(D.registry.map((e) => e.id), 'registro (registry)');
const regGroupIds = new Set(D.registryGroups.map((g) => g.id));
const tabIds = ['colores', 'cruzar', 'conseguir', 'plumaje', 'registro', 'guia'];
for (const e of D.registry) {
  for (const k of ['id', 'name', 'aliases', 'group', 'badges', 'tagline', 'facts', 'description', 'howTo', 'gotcha']) {
    check(e[k] !== undefined && e[k] !== '', `Registro ${e.id || '?'}: falta «${k}»`);
  }
  check(regGroupIds.has(e.group), `Registro ${e.id}: grupo desconocido «${e.group}»`);
  check(Array.isArray(e.howTo) && e.howTo.length > 0, `Registro ${e.id}: howTo vacío`);
  check(Array.isArray(e.badges), `Registro ${e.id}: badges debe ser array`);
  if (e.avicola) {
    check(/^https:\/\/avicolapremium\.es\//.test(e.avicola.url || ''), `Registro ${e.id}: URL de Avícola Premium inesperada`);
    check(!!e.avicola.price, `Registro ${e.id}: falta precio en avicola`);
  }
  for (const l of e.links || []) {
    check(l.tab === 'registro-egg' || tabIds.includes(l.tab), `Registro ${e.id}: enlace a pestaña desconocida «${l.tab}»`);
  }
  if (e.svg) check(['satin', 'rizada'].includes(e.svg), `Registro ${e.id}: svg desconocido «${e.svg}»`);
}

/* ---------- fuentes ---------- */
for (const s of D.sources) {
  check(s.label && /^https?:\/\//.test(s.url || ''), `Fuente inválida: ${JSON.stringify(s).slice(0, 80)}`);
}

/* ---------- fotos (images.js + content/fotos.json) ---------- */
let IMG = {};
try {
  const code = fs.readFileSync(path.join(ROOT, 'images.js'), 'utf8');
  const win = {};
  new Function('window', code)(win);
  IMG = win.SILKIE_IMAGES || {};
} catch (e) { err('No se pudo leer images.js: ' + e.message); }
const allowed = /^(CC0|CC BY(?:-SA)? \d\.\d|Public domain|Dominio público)$/i;
const fileExists = (rel) => fs.existsSync(path.join(ROOT, rel));
let photoCount = 0;
for (const [id, arr] of Object.entries(IMG)) {
  (Array.isArray(arr) ? arr : [arr]).forEach((im, i) => {
    photoCount++;
    for (const k of ['src', 'alt', 'author', 'license']) {
      if (!im[k]) err(`Foto ${id}[${i}]: falta «${k}»`);
    }
    if (!fileExists(im.src)) err(`Foto ${id}[${i}]: no existe ${im.src}`);
    if (im.thumb && !fileExists(im.thumb)) err(`Foto ${id}[${i}]: no existe ${im.thumb}`);
    if (im.srcset) {
      for (const part of im.srcset.split(',')) {
        const f = part.trim().split(' ')[0];
        if (!fileExists(f)) err(`Foto ${id}[${i}]: no existe ${f} (srcset)`);
      }
    }
    if (im.license && !allowed.test(im.license)) warn(`Foto ${id}[${i}]: licencia no estándar «${im.license}» (revisa que permita reutilización)`);
  });
}
try {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'fotos.json'), 'utf8'));
  const ids = new Set((manifest.fotos || []).map((f) => f.id));
  for (const f of manifest.fotos || []) {
    for (const k of ['id', 'alt', 'author', 'license']) if (!f[k]) err(`content/fotos.json: entrada sin «${k}» (id ${f.id || '?'})`);
  }
  for (const c of D.colors) if (IMG[c.id]) check(ids.has(c.id), `content/fotos.json no contiene las fotos de «${c.id}»`);
} catch (e) { warn('No se pudo leer content/fotos.json: ' + e.message); }

/* ---------- resumen ---------- */
console.log('=== Validación del contenido ===');
console.log(`Capas de sedosa: ${D.colors.length} (${modeled.length} modeladas, ${D.colors.length - modeled.length} manuales) · cruces comprobados: ${colorCrosses}`);
console.log(`Plumaje: ${D.plumage.types.length} tipos · cruces comprobados: ${plumageCrosses}`);
console.log(`Huevos de color: ${D.eggTypes.length} tipos · cruces comprobados: ${eggCrosses}`);
console.log(`Registro: ${D.registry.length} fichas en ${D.registryGroups.length} grupos · fuentes: ${D.sources.length} · glosario: ${D.guide.glossary.length}`);
console.log(`Fotos: ${photoCount} archivos lógicos en ${Object.keys(IMG).length} ids (${Object.keys(IMG).filter((id) => D.registry.some((e) => e.id === id)).length} del registro)`);
if (warnings.length) { console.log('\nAvisos:'); warnings.forEach((w) => console.log('  ⚠ ' + w)); }
if (errors.length) { console.error('\nERRORES (' + errors.length + '):'); errors.forEach((x) => console.error('  ✗ ' + x)); process.exit(1); }
console.log('\n✓ Todo correcto.');
