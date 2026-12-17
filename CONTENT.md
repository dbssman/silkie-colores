# Cómo añadir y modificar contenido

La web no tiene build ni dependencias: es HTML + CSS + JavaScript clásico. Todo el contenido editable vive en `content/`, separado por tipo, y la interfaz (`app.js`) lo lee solo. No hace falta tocar `app.js` para añadir colores, variantes, razas o fotos.

## Mapa rápido

| Quiero… | Archivo | Qué editar |
|---|---|---|
| Añadir/editar una **capa (color) de la sedosa** | `content/capas.js` | `data.colors` (+ `data.groups`, `data.alleles`, `data.loci` si es un gen nuevo) |
| Añadir/editar una **variante de plumaje** (rizada, satin…) | `content/variantes.js` | `data.plumage.types`, `data.plumage.cards`, `data.plumage.guide` |
| Añadir/editar una **raza, tipo o variante** del registro (olive egger, holandesa, etc.) | `content/razas.js` | `data.registry`, `data.registryGroups`, `data.eggTypes` |
| Cambiar **fotos** o créditos | `content/fotos.json` (y `node tools/fotos.mjs build`) | manifiesto de fotos |
| Editar la **guía, glosario o fuentes** | `content/guia.js` | `data.guide`, `data.sources` |
| Cambiar **textos de interfaz, pestañas o estilos** | `index.html`, `app.js`, `styles.css` | — |
| Validar todo antes de publicar | `node tools/validate.mjs` | — |

`data.js` solo ensambla los módulos de `content/` en `window.SILKIE_DATA` (y `module.exports` en Node para los tests). No se edita para añadir contenido.

---

## 1. Añadir una capa (color) de la sedosa

Edita `content/capas.js` y añade un objeto a `data.colors`:

```js
{
  id: 'mi-color', name: 'Mi color', alias: 'Nombre alemán · Inglés',
  group: 'patron',                    // debe existir en data.groups
  model: 'modeled',                   // 'modeled' (calculable) o 'manual' (cualitativo)
  badges: ['Recesivo', 'mo/mo'],
  genotype: { Mo: ['mo', 'mo'] },     // parcial sobre la base negra (ver abajo)
  tagline: 'Una línea.',
  description: 'Descripción para la ficha.',
  howTo: ['Cruce 1…', 'Cruce 2…'],
  gotcha: 'Aviso importante.',
},
```

- **Genotipo parcial:** solo los loci que se apartan de la base negra (base: `C⁺/C⁺`, `i⁺/i⁺`, `E/E`, `bl⁺/bl⁺`, `Lav⁺/Lav⁺`, `Mo⁺/Mo⁺`, `b⁺/b⁺`, `Ch⁺/Ch⁺`, `s⁺/s⁺`). En loci Z (`B`, `Choc`, `S`) se guarda el par del **gallo**; la gallina usa el primer alelo + `W`.
- **Si el color es `modeled`**, `classify()` de `genetics.js` debe devolver como `id` exactamente ese `id`. Si tu color sale de una combinación nueva (otro gen, otro patrón), añade la regla en `classify()` y su(s) alelo(s) en `data.alleles`, `data.loci` y `data.defaultAllele`. Después ejecuta `node tools/validate.mjs`: comprueba que cada color modelado se clasifica con su propio id y que los cruces suman 100 %.
- **`model: 'manual'`** es para colores poligénicos/cualitativos (como buff o rojo): necesitas `genotype: null` y `genotypeText: '…'`; no se calculan cruces.
- Para el **color de ejemplo de la tarjeta** no hay que tocar CSS: sale del clasificador (`genetics.js` → `SW`); si añades un fenotipo nuevo, añade también su gradiente en `SW` dentro de `genetics.js`.
- Añade la foto (opcional) con `tools/fotos.mjs` usando el mismo `id`.
- `caveat: 'paint'` en el objeto activa el aviso de «genética no confirmada» (reservado para paint).

## 2. Añadir una variante de plumaje

En `content/variantes.js`:

1. Añade el tipo a `data.plumage.types` con su genotipo (`H`: `['H','H'] | ['H','h'] | ['h','h']`; `F`: `['F','F'] | ['F','f'] | ['f','f']`) y su `swatch`.
2. Añade una ficha a `data.plumage.cards` (campos: `id`, `kind`, `name`, `alias`, `badges`, `geno`, `tagline`, `description`, `howTo`, `gotcha`).
3. La calculadora de plumaje (`genetics.js` → `plumageCross`) ya combina los loci H y F de cualquier tipo que añadas; solo hay que añadir el dibujo SVG en `plumageSVG()` (`app.js`) si quieres una ilustración propia.
4. Si cambias el nombre de un tipo existente, revisa los `id` usados en `data.plumage.cards` y en `genetics.js`.

## 3. Añadir una raza, tipo o variante al Registro

Edita `content/razas.js` y añade un objeto a `data.registry`. Esquema completo:

```js
{
  id: 'mi-raza',                       // único; también clave de sus fotos
  name: 'Mi raza',
  aliases: 'Alias · Otros nombres',
  group: 'razas',                      // 'huevos' | 'razas' | 'camperas' | 'ornamento' (ver data.registryGroups)
  badges: ['Raza pura', 'Huevo blanco'],
  tagline: 'Una frase que resume la gallina.',
  facts: {                             // cualquier subconjunto de origen/uso/huevo/peso
    origen: 'País / año', uso: 'Puesta u ornamento', huevo: 'Color', peso: '≈ 2 kg',
  },
  description: 'Descripción para la ficha.',
  howTo: ['Cómo conseguirla o criarla (comprarla, cruces, selección)…'],
  variants: ['Variedad 1', 'Variedad 2'],   // opcional
  gotcha: 'Aviso / error frecuente.',
  avicola: {                           // opcional: si está en Avícola Premium
    label: 'Nombre en la tienda', url: 'https://avicolapremium.es/producto/…',
    price: '7,95 €', detail: '1 semana sin sexar · Gallinas de raza',
  },
  links: [{ tab: 'colores', label: 'Ver colores de sedosa →' }],  // opcional; o {tab:'registro-egg', label:'…'}
  // Portada (elige una):
  //  - foto: automática si hay fotos con este id en images.js (o imgKey: 'blanco' para reutilizar otras)
  //  - svg: 'rizada' | 'satin' para las ilustraciones de plumaje
  //  - cover: 'huevo-azul' | 'huevo-verde' | 'huevo-oliva' | 'huevo-marron' | 'huevo-crema' | 'huevo-doble' | 'pluma-azul' | 'carne' | 'moteado-blanco'
},
```

- **Grupos:** se muestran como chips con recuento y, al ver «Todas», como secciones con título (el orden es el de `data.registryGroups`); se definen en `data.registryGroups`. El buscador del Registro indexa automáticamente nombre, alias, descripción, badges, howTo, facts, variantes y avisos.
- **Fotos:** se asocian por `id` (ver sección 4). Si hay varias, la ficha muestra la primera y una galería con miniaturas.
- **Enlaces internos:** `links` admite cualquier pestaña (`colores`, `cruzar`, `conseguir`, `plumaje`, `registro`, `guia`) y `registro-egg` (hace scroll a la calculadora de huevos).
- **Calculadora de huevos:** los tipos de progenitor están en `data.eggTypes` (`O`: alelos `'O' | 'o'`; `brown`: intensidad 0–3). El motor `eggCross()` está en `genetics.js`; los textos de la guía de huevos, en `data.eggGuide`.
- **Referencia del catálogo:** `data.registryRef` guarda la fuente, fecha de revisión y aviso legal que se muestra con los productos de Avícola Premium.
- Después de añadir una ficha: `node tools/validate.mjs`.

### Nota: ¿y una genética de colores para otra raza?

El motor de colores (`genetics.js` + `content/capas.js`) está hecho para la sedosa (su mapa de loci y fenotipos). El Registro cubre fichas, obtención, fotografías y cruces de huevos; si algún día quieres una calculadora de colores completa para otra raza, lo natural es añadir un módulo de genética por raza (p. ej. `genetics-<raza>.js`) y una pestaña que lo use, reutilizando el mismo patrón de `content/`.

## 4. Añadir o cambiar fotos

Las fotos se gestionan con **`content/fotos.json`** + **`tools/fotos.mjs`** (necesita macOS por `sips` para redimensionar; el sitio final ya lleva las imágenes procesadas).

Añadir una foto (la redimensiona a 400/640/1200 px en `assets/img/` y regenera `images.js`):

```bash
node tools/fotos.mjs add \
  --id mi-raza \
  --file ~/fotos/mi-raza.jpg \
  --alt "Descripción de la foto para accesibilidad" \
  --author "Nombre del autor" \
  --license "CC BY-SA 4.0" \
  --license-url "https://creativecommons.org/licenses/by-sa/4.0/" \
  --page "https://commons.wikimedia.org/wiki/File:…" \
  --source "Wikimedia Commons" \
  --position "50% 45%" \
  --note "Redimensionada para la web (obra derivada, misma licencia)"
```

- `--id` es el `id` de la capa, variante o ficha del registro. Puedes añadir **varias fotos al mismo id**: se numeran solas (`id-1-…`, `id-2-…`) y la ficha muestra galería.
- `--position` controla el encuadre (`object-position`, p. ej. `"50% 30%"` para que no corte la cabeza); por defecto `"50% 50%"`.
- Otros comandos: `node tools/fotos.mjs list` (ver cuántas fotos hay por id) y `node tools/fotos.mjs build` (regenerar `images.js` y los derivados).
- **Licencias:** usa solo CC0, dominio público, CC BY o CC BY-SA (con enlace a la licencia). Las fotos con NC/ND o «todos los derechos reservados» no se pueden usar. El crédito se muestra automáticamente en la ficha y en **Genética 101 → Créditos de las fotos**; no hace falta escribirlo a mano.
- **Si no tienes foto**, no pasa nada: las tarjetas muestran una portada generada por CSS o una ilustración SVG (p. ej. plumajes). Puedes añadir la foto más tarde y sustituirá a la portada automáticamente.
- `images.js` es **generado** por la herramienta; no lo edites a mano salvo que sepas lo que haces (la app también acepta entradas mínimas `{ src, alt, author, license, licenseUrl, pageUrl, source }`).

## 5. Guía, glosario y fuentes

En `content/guia.js`:

- `data.guide`: textos de la guía (`reading`, `white`, `paint`, `sexLinked`, `extraGenes`, `extraNote`, `glossary`).
- `data.sources`: lista de `{ label, url, note }`; se muestra en **Genética 101 → Fuentes y lecturas**.
- El glosario es una lista de pares `['Término', 'Definición']`.
- Los textos de la guía de huevos están en `content/razas.js` (`data.eggGuide`).

## 6. Validar y publicar

```bash
node tools/validate.mjs      # estructura, ids, cruces (color, plumaje, huevos), fotos y licencias
# abrir index.html o http://127.0.0.1:8123 (python3 -m http.server 8123)
git add -A && git commit -m "…" && git push origin main   # GitHub Pages se reconstruye solo
```

- **GitHub Pages (principal):** https://dbssman.github.io/silkie-colores/ — se actualiza con cada push a `main`.
- **Railway (opcional):** el proyecto `silkie-colores` existe en el workspace privado de Railway del propietario; si se usa, hay que lanzar un redeploy tras el push (ver README).
- Al cambiar CSS/JS, sube el número de versión `?v=…` de `index.html` para romper la caché.
