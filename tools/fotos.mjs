#!/usr/bin/env node
/*
 * tools/fotos.mjs — construye assets/img e images.js a partir de content/fotos.json
 *
 * Uso:
 *   node tools/fotos.mjs build
 *   node tools/fotos.mjs list
 *   node tools/fotos.mjs add --id paint --file ~/foto.jpg --alt "..." --author "Nombre" \
 *        --license "CC BY-SA 4.0" --license-url "https://creativecommons.org/licenses/by-sa/4.0/" \
 *        --page "https://commons.wikimedia.org/wiki/File:..." --source "Wikimedia Commons" \
 *        --position "50% 45%" --note "Redimensionada para la web"
 *
 * Requiere macOS (sips) para redimensionar imágenes nuevas. Si el archivo original ya no está,
 * se conservan los archivos ya generados en assets/img.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST = path.join(ROOT, 'content', 'fotos.json');
const OUT_DIR = path.join(ROOT, 'assets', 'img');
const OUT_JS = path.join(ROOT, 'images.js');
const SIZES = [400, 640, 1200];
const QUALITY = { 1200: 74, 640: 72, 400: 70 };

function readManifest() {
  return JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
}
function hasSips() {
  try { execFileSync('sips', ['--version'], { stdio: 'ignore' }); return true; } catch { return false; }
}
function dims(file) {
  const out = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', file], { encoding: 'utf8' });
  const w = Number((out.match(/pixelWidth:\s*(\d+)/) || [])[1]);
  const h = Number((out.match(/pixelHeight:\s*(\d+)/) || [])[1]);
  return { w, h };
}
function resize(src, dst, maxDim, quality) {
  const { w, h } = dims(src);
  const args = ['-s', 'format', 'jpeg', '-s', 'formatOptions', String(quality)];
  if (Math.max(w, h) > maxDim) args.push('-Z', String(maxDim));
  args.push(src, '--out', dst);
  execFileSync('sips', args, { stdio: 'ignore' });
}
function js(v) { return JSON.stringify(v); }

function build() {
  const manifest = readManifest();
  const list = manifest.fotos || [];
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const perId = {};
  const out = {};
  let processed = 0, skipped = 0;
  const sips = hasSips();
  for (const e of list) {
    if (!e.id || !e.alt) { console.warn('Aviso: foto sin id o sin alt, se omite:', e); continue; }
    perId[e.id] = (perId[e.id] || 0) + 1;
    const base = e.id + '-' + perId[e.id];
    const f1200 = path.join(OUT_DIR, base + '-1200.jpg');
    const f640 = path.join(OUT_DIR, base + '-640.jpg');
    const f400 = path.join(OUT_DIR, base + '-400.jpg');
    const src = e.file ? (path.isAbsolute(e.file) ? e.file : path.join(ROOT, e.file)) : null;
    const allExist = [f1200, f640, f400].every((f) => fs.existsSync(f));
    if (src && fs.existsSync(src)) {
      if (!sips) throw new Error('Se necesita macOS (sips) para procesar imágenes nuevas.');
      resize(src, f1200, 1200, QUALITY[1200]);
      resize(f1200, f640, 640, QUALITY[640]);
      resize(f1200, f400, 400, QUALITY[400]);
      processed++;
    } else if (allExist) {
      skipped++; // ya procesada antes; se conserva
    } else {
      console.warn('Aviso: falta el archivo', e.file, 'y no existen los derivados de', base, '— se omite.');
      continue;
    }
    const entry = {
      src: 'assets/img/' + base + '-1200.jpg',
      srcset: `assets/img/${base}-400.jpg 400w, assets/img/${base}-640.jpg 640w, assets/img/${base}-1200.jpg 1200w`,
      thumb: 'assets/img/' + base + '-400.jpg',
      alt: e.alt,
      author: e.author || 'No indicado',
      license: e.license || 'No indicada',
      licenseUrl: e.licenseUrl || '',
      pageUrl: e.pageUrl || '',
      source: e.source || 'Wikimedia Commons',
      credit: 'Foto: ' + (e.author || 'No indicado') + ' · ' + (e.license || 'No indicada') + ' · ' + (e.source || 'Wikimedia Commons'),
    };
    if (e.note) entry.note = e.note;
    if (e.position && e.position !== '50% 50%') entry.position = e.position;
    (out[e.id] = out[e.id] || []).push(entry);
  }
  const lines = ['/* images.js — GENERADO por tools/fotos.mjs a partir de content/fotos.json. No editar a mano. */', 'window.SILKIE_IMAGES = {'];
  for (const [id, arr] of Object.entries(out)) {
    lines.push('  ' + js(id) + ': [');
    for (const im of arr) lines.push('    ' + js(im) + ',');
    lines.push('  ],');
  }
  lines.push('};');
  fs.writeFileSync(OUT_JS, lines.join('\n') + '\n', 'utf8');
  console.log(`images.js actualizado: ${Object.keys(out).length} ids, ${list.length} fotos (${processed} procesadas, ${skipped} ya existían).`);
}

function add() {
  const args = process.argv.slice(3);
  const opt = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('--')) { opt[args[i].slice(2)] = args[i + 1]; i++; }
  }
  const req = ['id', 'file', 'alt', 'author', 'license'];
  for (const r of req) if (!opt[r]) { console.error('Falta --' + r); process.exit(1); }
  const manifest = readManifest();
  const srcAbs = path.isAbsolute(opt.file) ? opt.file : path.resolve(process.cwd(), opt.file);
  if (!fs.existsSync(srcAbs)) { console.error('No existe el archivo:', srcAbs); process.exit(1); }
  let file = srcAbs;
  const rel = path.relative(ROOT, srcAbs);
  if (!rel.startsWith('..') && !path.isAbsolute(rel)) file = rel;
  const entry = {
    id: opt.id, file, alt: opt.alt, author: opt.author, license: opt.license,
    licenseUrl: opt['license-url'] || '', source: opt.source || 'Wikimedia Commons',
    pageUrl: opt.page || opt.pageUrl || '', position: opt.position || '50% 50%', note: opt.note || '',
  };
  manifest.fotos.push(entry);
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + '\n', 'utf8');
  console.log('Añadida al manifiesto:', opt.id, '←', path.basename(file));
  build();
}

function list() {
  const manifest = readManifest();
  const byId = {};
  (manifest.fotos || []).forEach((e) => { byId[e.id] = (byId[e.id] || 0) + 1; });
  for (const [id, n] of Object.entries(byId)) console.log(String(n).padStart(2), id);
  console.log('Total:', manifest.fotos.length, 'fotos en', Object.keys(byId).length, 'ids');
}

const cmd = process.argv[2] || 'build';
if (cmd === 'build') build();
else if (cmd === 'add') add();
else if (cmd === 'list') list();
else { console.error('Uso: node tools/fotos.mjs [build|add|list]'); process.exit(1); }
