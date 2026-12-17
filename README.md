# Registro de gallinas · Colores, capas y variantes

Web interactiva, estática y sin dependencias para criadores de gallinas: explora los **colores (capas) y cruces de la sedosa (Silkie)**, sus **variantes de plumaje** (rizada y satin) y un **registro de otras gallinas y cómo obtenerlas** (olive egger, holandesa enana, araucana, marans, etc.), con una **calculadora de huevos de color**. Preparada para añadir razas, capas, variantes y fotos de forma sencilla (ver [`CONTENT.md`](CONTENT.md)).

## Enlaces

- **GitHub Pages (principal):** https://dbssman.github.io/silkie-colores/
- **Railway (espejo opcional):** https://web-production-987caf8f.up.railway.app/
- **Repositorio:** https://github.com/dbssman/silkie-colores

> El despliegue principal es **GitHub Pages** (se actualiza solo con cada push a `main`). El proyecto de Railway existe en el workspace privado del propietario (`Dennis R. Bosmans's Projects`, usuario `dbssman`); es solo un espejo opcional y se puede eliminar si no se usa (ver «Despliegue»).

## Cómo abrirla en local

- **Lo más rápido:** abre `index.html` en el navegador (doble clic). Todo funciona sin servidor y sin internet.
- **Con servidor local** (recomendado si editas contenido):

  ```bash
  cd silkie-colores
  python3 -m http.server 8123
  # abre http://127.0.0.1:8123/
  ```

No usa frameworks, ni CDN, ni fuentes externas: solo HTML, CSS y JavaScript clásico.

## Qué incluye

La navegación tiene **dos niveles**: arriba **Sedosa · Registro · Genética 101**, y dentro de **Sedosa** las herramientas **Colores · Cruzar colores · Conseguir un color · Plumaje**. Los enlaces profundos (`#colores`, `#cruzar/…`, `#plumaje/…`, `#registro/…`, `#guia`) siguen funcionando igual.

| Sección | Para qué sirve |
|---|---|
| **Sedosa › Colores** | 17 fichas de capas/colores de la sedosa, con foto de ejemplo (cuando existe una foto libre verificada) o muestra de color: negro, blanco recesivo, blanco dominante, azul, splash, gris perla (perlgrau), chocolate, cuco, moteado, paint/dálmata, paint few-spot, perdiz, perdiz plateada, mauve, buff, rojo y mille fleur. |
| **Sedosa › Cruzar colores** | Calculadora gallo ♂ × gallina ♀ para los colores de la sedosa: probabilidades por huevo, genotipos posibles con su porcentaje y portadores, notas por sexo (genes Z), desglose gen a gen, F1 → F2 con deshacer y edición avanzada del genotipo. |
| **Sedosa › Conseguir un color** | Eliges el color objetivo y ves las parejas que lo producen (ordenadas con criterio de criador), con probabilidad, «≈ N huevos para 90 %», portadores y guía cuando no hay parejas directas. |
| **Sedosa › Plumaje** | Variantes de plumaje de la sedosa: **rizada** (frizzle, `F`, KRT75, dominancia incompleta) y **satin** (pluma lisa, `H/_`, con el plumaje sedoso recesivo `h`/PDSS2). Fichas, avisos (doble rizada `F/F`) y calculadora de plumaje (F1 + F2). |
| **Registro** | 18 fichas de otras gallinas/tipos agrupadas en **Huevos de color**, **Razas puras**, **Camperas e híbridos** y **Ornamento y variantes**, con buscador, filtros con recuento, datos, descripción, **cómo obtenerla / criarla**, variantes, avisos, enlace a la ficha original de **Avícola Premium** cuando existe y fotos. Incluye **calculadora de huevos de color** (base azul `O` + intensidad de marrón). |
| **Genética 101** | Cómo leer las fórmulas, blanco dominante vs recesivo, paint, genes ligados al sexo, plumaje, huevos de color, tabla de genes, modificadores, glosario, **48 fuentes** y créditos de las fotos. |

### Detalles útiles de la interfaz

- **Cabecera:** resumen dinámico (capas de sedosa · fichas de registro · fotos · fuentes) y pestañas principales con subtítulo; en móvil las herramientas de Sedosa se reparten en dos filas.
- **Colores:** filtros con recuento, buscador y rejilla fluida. **Registro:** buscador, filtros con recuento y secciones con título por grupo cuando ves «Todas».
- **Guía con índice:** los botones superiores de Genética 101 saltan a cada bloque (fórmulas, blanco, paint, sexo, genes, plumaje, huevos, glosario, fuentes, créditos).
- **Volver arriba:** botón flotante «↑» tras 700 px de scroll.
- **Enlaces profundos:** `#cruzar/chocolate/negro`, `#conseguir/paint`, `#plumaje/rizada/satin`, `#registro/olive-egger`, `#guia`.

### Registro: qué hay y de dónde sale

- **Referencia de catálogo:** [Avícola Premium](https://avicolapremium.es/) (revisado el **17/12/2026** mediante su API pública de tienda: 15 aves en ese momento — Gallinas de raza, Gallinas camperas y Pollos camperos). Su web indica un pedido mínimo de 10 unidades variadas de la categoría Aves. Los precios y la disponibilidad pueden cambiar; esta web **no está afiliada**.
- **Fichas disponibles (18):**
  - *Huevos de color:* Oliver egger (Olive Egger), Campera blue max, Campera green max, Campera doble yema.
  - *Razas puras:* Araucana, Castellana negra, Ayam Cemani, Holandesa enana (Dutch Bantam), Marans, Ameraucana, Sedosa de Japón (Silkie).
  - *Camperas e híbridos:* Biblue, Sussex campera, Campera eco, Koloriel (campero de carne).
  - *Ornamento y variantes:* Silkie satin, Silkie freezer, Zombie.
- **«Holandesa»:** no aparecía en el catálogo online de Avícola Premium en la fecha de revisión. Se incluye igualmente la **Holandesa enana (Dutch Bantam / Hollandse Kriel)** como raza pura documentada (y se avisa de la posible confusión con «Hollands Hoen»/Hamburguesa y otras razas neerlandesas).
- **Productos «Silkie satin» y «Silkie freezer»:** son los nombres comerciales de Avícola Premium. Por su imagen, «Silkie freezer» parece una sedosa rizada (frizzle); «Silkie satin» muestra una sedosa blanca de plumaje sedoso, por lo que la ficha avisa de que el nombre comercial no siempre coincide con la definición genética de satin (`H/_`).
- **Marans y Ameraucana** no están en el catálogo actual de Avícola Premium; se incluyen como razas base para entender cómo se obtiene un olive egger (marrón oscuro × huevo azul).
- **Zombie** aparece en el catálogo del vendedor sin descripción: la ficha lo indica y no inventa datos.

## Arquitectura de contenido (fácil de ampliar)

El contenido está separado de la interfaz en módulos pequeños dentro de `content/`:

| Archivo | Contenido |
|---|---|
| `content/capas.js` | Capas/colores de la sedosa: `alleles`, `loci`, `defaultAllele`, `groups`, `colors` |
| `content/variantes.js` | Plumaje: `plumageLoci`, `plumage.types`, `plumage.cards`, `plumage.guide` |
| `content/razas.js` | Registro: `registryRef`, `registryGroups`, `registry` (fichas), `eggTypes`, `eggGuide` |
| `content/guia.js` | Guía, glosario (`guide`) y fuentes (`sources`) |
| `content/fotos.json` | Manifiesto de fotos (origen, alt, autor, licencia, crédito) |
| `data.js` | **Ensamblador** (no se edita para añadir contenido): une `content/*` en `SILKIE_DATA` |
| `images.js` | **Generado** por `tools/fotos.mjs`; lo carga la web |
| `tools/fotos.mjs` | Añadir/redimensionar fotos (400/640/1200 px) y regenerar `images.js` |
| `tools/validate.mjs` | Validación de estructura, ids, cruces, fotos y licencias |
| `CONTENT.md` | **Guía paso a paso** para añadir capas, variantes, razas, fuentes y fotos |

**Añadir cosas nuevas:**

- **Una capa (color) de sedosa:** añade un objeto a `data.colors` en `content/capas.js` (y su regla en `classify()` de `genetics.js` si es un fenotipo nuevo).
- **Una variante de plumaje:** añade el tipo a `content/variantes.js`; la calculadora `plumageCross()` ya combina H y F para cualquier tipo.
- **Otra gallina / raza / variante:** añade una ficha a `data.registry` en `content/razas.js` (esquema en `CONTENT.md`). Portada automática: foto (si existe para su `id`), ilustración SVG o gradiente.
- **Una foto:** `node tools/fotos.mjs add --id <id> --file <archivo> --alt "…" --author "…" --license "…" --license-url "…" --page "…"` → redimensiona, actualiza `content/fotos.json`, regenera `images.js` y el crédito aparece solo en la ficha y en la sección de créditos.
- **Validar:** `node tools/validate.mjs`.

Detalles completos y ejemplos en [`CONTENT.md`](CONTENT.md).

## Modelo genético (y sus límites)

| Locus | Herencia | Efecto |
|---|---|---|
| `C` | Autosómico; `C⁺` > `c` | `c/c` = blanco recesivo (epistático, tapa todo) |
| `I` (PMEL17) | Autosómico; `I` > `i⁺` | `I/I` blanco dominante; `I/i⁺` paint (hipótesis principal); `i⁺/i⁺` normal |
| `E` | `E` > `Eᴿ` > `eᵂʰ` > `e⁺` > `eᵇ` | Solo se modelan `E`, `eᵂʰ` y `eᵇ` |
| `Bl` | Autosómico; dominancia incompleta | `Bl/bl⁺` azul · `Bl/Bl` splash |
| `Lav` | Autosómico recesivo | `lav/lav` gris perla / lavanda (APA: Self Blue) |
| `Mo` | Autosómico recesivo | `mo/mo` moteado (EDNRB2) |
| `B` | Z, dominante | cuco/barrado (CDKN2A); quita la piel negra de la sedosa (cresta roja) |
| `Choc` | Z, recesivo | chocolate (TYRP1): `ch/ch` machos, `ch/W` hembras |
| `S` | Z, dominante | plata (SLC45A2): dorado → plata (perdiz plateada) |
| `H` (PDSS2) | Autosómico recesivo | **Plumaje:** `h/h` = sedoso; `H/h` y `H/H` = pluma lisa (satin); `H/h` porta `h` |
| `F` (KRT75) | Autosómico, dominancia incompleta | **Frizzle:** `F/f⁺` rizada; `F/F` doble rizada; `f⁺/f⁺` normal |

**Huevos de color:** el gen `O` (oocyan) es autosómico dominante (O/O y O/o = base azul; o/o no). El marrón es poligénico (protoporfirina) y se aproxima en la calculadora por la media de los progenitores; verde = azul + poco marrón; oliva = azul + marrón oscuro. La calculadora de huevos es **orientativa** en el tono (el gen O sí es mendeliano exacto).

**Límites importantes**

- Las proporciones de color son probabilidades mendelianas **por huevo**, con loci independientes; con pocos pollitos la realidad puede alejarse mucho. `B`, `Choc` y `S` están en el mismo cromosoma Z y se calculan como independientes.
- **Paint / dálmata:** sin estudios genéticos publicados; se usa la hipótesis principal `I/i⁺` sobre base negra, con porcentajes orientativos. El few-spot es cualitativo.
- **Buff, rojo y mille fleur:** poligénicos; fichas cualitativas, no se calculan.
- **Plumaje:** `H` y `F` son autosómicos e independientes del color y del sexo; la calculadora de plumaje va aparte de la de colores (si combinas ambos rasgos, multiplica probabilidades). No cruzar dos rizadas (`F/f⁺ × F/f⁺` → 25 % doble rizada `F/F`).
- El **Registro** documenta razas/tipos, su obtención y cruces de huevos; no calcula colores de otras razas.

## Fotos y licencias

- **43 fotos en 24 ids**, todas de **Wikimedia Commons** (una selección inicial de Cuco vino de Flickr y se descartó por dudosa) con licencias **CC0, dominio público, CC BY 1.0/2.0/3.0/4.0 o CC BY-SA 2.0/3.0/4.0**:
  - **20 fotos para 12 colores de sedosa**: negro ×2, blanco recesivo ×2, blanco dominante, azul ×2, splash, gris perla ×2, cuco, chocolate, paint, perdiz ×2, buff ×3 y rojo ×2. La foto de **chocolate** procede de un archivo titulado solo «silkie» cuyo plumaje marrón uniforme encaja con chocolate; la nota de la ficha avisa de que la variedad no está verificada en origen.
  - **23 fotos para 12 fichas del Registro**: Oliver egger ×3 (huevos oliva + gallina tipo Easter egger + huevos oliva/marrón/verde), Marans ×4 (gallina cuco, Marans negra-cobriza, grupo de cuco y huevos), Holandesa enana ×3, Ayam Cemani ×2, Sussex campera ×2 (Light y Speckled), Ameraucana ×2, Campera blue max ×2 (huevos azules ilustrativos), Campera green max (huevos verdes ilustrativos), Campera doble yema (huevo de doble yema ilustrativo), Koloriel (pollos de carne ilustrativos), Araucana (huevos) y Castellana negra. La ficha de Sedosa de Japón reutiliza la foto del blanco recesivo (`imgKey`).
- Cada foto se muestra con su crédito y licencia enlazada en la ficha y en **Genética 101 → Créditos de las fotos**; las obras derivadas de CC BY-SA llevan nota y mantienen la licencia. Las versiones de `assets/img/` están redimensionadas a 400/640/1200 px con `tools/fotos.mjs` (calidad 74/72/70).
- **Fotos ilustrativas marcadas como tales** (en `alt` y en la nota de la ficha): huevos azules/verdes y doble yema para las camperas de Avícola Premium, y pollos de carne para Koloriel; no son las estirpes comerciales exactas. No se usan las imágenes con copyright de la tienda de Avícola Premium.
- **Portadas sin foto** (muestra de color CSS o ilustración SVG etiquetada): colores sin foto libre verificada (moteado, perdiz plateada, mauve, paint few-spot, mille fleur) y fichas del registro sin foto verificada (biblue, campera eco, Zombie); Silkie satin y Silkie freezer usan las ilustraciones SVG de plumaje.
- Las fotos son ilustrativas: el tono exacto varía con la línea, la edad, la muda, la alimentación y la luz.

## Estructura de archivos

```
silkie-colores/
├── index.html                  estructura, metadatos y pestañas
├── styles.css                  estilos (responsive, sin dependencias)
├── content/
│   ├── capas.js                capas/colores de la sedosa (alleles, loci, colors…)
│   ├── variantes.js            plumaje (rizada/satin): tipos, fichas y guía
│   ├── razas.js                registro de gallinas, huevos de color y su guía
│   ├── guia.js                 guía, glosario y fuentes
│   └── fotos.json              manifiesto de fotos (autor, licencia, alt…)
├── data.js                     ensamblador de content/* → SILKIE_DATA
├── images.js                   GENERADO por tools/fotos.mjs
├── genetics.js                 motor puro: color, plumageCross, eggCross, swatches
├── app.js                      interfaz (rejilla, calculadoras, registro, URL/historial)
├── assets/img/*.jpg            fotos optimizadas (400 / 640 / 1200 px)
├── assets/og-image.jpg         imagen para compartir
├── tools/
│   ├── fotos.mjs               añadir/redimensionar fotos y regenerar images.js
│   └── validate.mjs            validación de contenido, cruces, fotos y licencias
├── CONTENT.md                  guía para añadir capas, variantes, razas y fotos
├── Dockerfile                  imagen nginx:alpine (para Railway, opcional)
├── nginx/default.conf.template configuración nginx
├── .nojekyll                   evita Jekyll en GitHub Pages
├── .gitignore / .dockerignore  excluyen research/ y archivos de trabajo
└── README.md
```

Los informes internos de revisión (fact-check, UX, fotos) están en `research/` y **no** se publican (excluidos por `.gitignore` y `.dockerignore`).

## Despliegue

- **GitHub Pages (principal):** sirve la rama `main` en la raíz; se reconstruye automáticamente con cada push. URL: https://dbssman.github.io/silkie-colores/. `og:url` y `og:image` apuntan aquí.
- **Railway (opcional):** proyecto `silkie-colores`, servicio `web`, construido con el `Dockerfile` (nginx:alpine). Verificado que pertenece a la cuenta/workspace **privado** del propietario (usuario `dbssman`, workspace `Dennis R. Bosmans's Projects`). Si un push a `main` no relanza el despliegue, hay que lanzar un redeploy (`latestCommit`) o reconectar la fuente; o simplemente dejar de usarlo: **GitHub Pages es suficiente** para este sitio.
- Los recursos CSS/JS llevan `?v=20261218c` para romper la caché al actualizar.

## Verificación realizada (diciembre de 2026)

- **`node tools/validate.mjs`:**
  - Capas de sedosa: 17 (13 modeladas + 4 manuales); **169 cruces** de color (13 × 13) suman 100 % y las variantes de genotipo suman su fenotipo; cada color modelado se clasifica con su propio id.
  - Plumaje: 6 tipos; **36 cruces** (6 × 6) suman 100 % en F1 y F2.
  - Huevos de color: 7 tipos; **49 cruces** (7 × 7) suman 100 % en base azul / no azul.
  - Registro: 18 fichas, 5 grupos, 48 fuentes, 18 términos de glosario; todas las fotos referenciadas existen y usan licencias válidas.
- **Navegador:** probado en escritorio y móvil (390 px sin desbordes): navegación en dos niveles (Sedosa con 4 subpestañas · Registro · Genética 101), filtros y buscadores, fichas y galerías (2–4 fotos), deep links (`#registro/olive-egger`, `#registro/holandesa-enana`, `#plumaje/rizada/satin`), índice de la guía, calculadoras de plumaje y huevos y sin errores de consola. Todas las fotos cargan (0 rotas).
- **Fact-check:** revisión de textos de fichas, guía y fuentes contra estándares (SV, BDRG 2024, EE 2026, APA, ABA), artículos de S. van Dort (2012–2025), kippenjungle, Chicken Color Standards, literatura (PMEL17, EDNRB2, TYRP1, SLC45A2, CDKN2A, PDSS2, KRT75, oocyan/EAV-HP) y páginas de Avícola Premium.

## Fuentes principales

- Wikipedia · [Solid white (chicken plumage)](https://en.wikipedia.org/wiki/Solid_white_(chicken_plumage)) · [Lavender (chicken plumage)](https://en.wikipedia.org/wiki/Lavender_(chicken_plumage)) · [List of chicken colours](https://en.wikipedia.org/wiki/List_of_chicken_colours).
- Sigrid van Dort (chickencolours.com): [Pigment holes in Paint Silkies](https://www.chickencolours.com/wp-content/uploads/2019/12/Pigment-holes-Paint-Silkies.pdf) · [Paint Silkies: USA breeders](https://www.chickencolours.com/wp-content/uploads/2019/12/Translation-Dutch-paint-articleX.pdf) · [Sex-linked dilution & barred/cuckoo](https://www.chickencolours.com/wp-content/uploads/2022/09/Sex-linked-dilute-barred-cuckoo.pdf) · [Dominant white off-colour](https://www.chickencolours.com/wp-content/uploads/2022/11/Website-Dominant-white-champagne-off-colour.pdf) · [Explanation of mottled](https://www.chickencolours.com/wp-content/uploads/2022/10/Explanation-of-mottled.pdf) · [eb Asiatic partridge](https://www.chickencolours.com/wp-content/uploads/2022/09/eb-Asiatic-wildtype-partridge.pdf) · [On id+, B and Fm](https://www.chickencolours.com/wp-content/uploads/2024/05/B-id-Fm-freckles.pdf) · [Seven ways to make buff](https://www.chickencolours.com/wp-content/uploads/2025/02/7-x-buff-vDort-7-2-25.pdf) · [Chocoholics](https://www.chickencolours.com/wp-content/uploads/2019/12/Chocoholics-ENG.pdf) · [Sweet chickens are white](https://www.chickencolours.com/wp-content/uploads/2019/12/Sweet-chickens-are-white.pdf) · [On silkied](https://www.chickencolours.com/wp-content/uploads/2022/10/SILKIED-the-molecular-story-1.pdf) · [Frizzle and ingrown beard hairs](https://www.chickencolours.com/wp-content/uploads/2022/11/Frizzle-and-ingrown-beard-hairs-2.pdf).
- Kippenjungle (Henk Meijers) · [Genetics of chicken colours](https://kippenjungle.nl/basisEN.htm) · [Chicken Calculator](https://kippenjungle.nl/kruising.html).
- Chicken Color Standards · [Chicken Colour Genetics](https://chickencolorstandards.com/chicken-colour-genetics.html) · [Sex-Linked Colour Genes](https://chickencolorstandards.com/sex-linked-traits.html).
- Estándares: [SV Seidenhühner](https://www.sv-silkiespolands.de/betreute-rassen/seidenh%C3%BChner/) · [EE-Verzeichnis 2026 (grandes)](https://entente-ee.eu/wp-content/uploads/EE-Verzeichnis-RF-Grosshuhner-2026.xlsx) · [EE-Verzeichnis 2026 (enanos)](https://entente-ee.eu/wp-content/uploads/EE-Verzeichnis-RF-Zwerghuhner-2026-1.xlsx) · [BDRG 2024](https://bdrg.de/media/docs/Satzung_11_KA_Rassen-_und_Farbenschlaege-Verzeichnis_2024.pdf) · [APA Accepted](https://www.amerpoultryassn.com/accepted_breeds_varieties.php) · [ABA Active List 2021](https://www.bantamclub.com/s/Active-Breed-Variety-list-March-2021.pdf).
- Artículos: Li et al. (2019) [TYRP1 y chocolate](https://doi.org/10.1111/pcmr.12753) · Li et al. (2026) [EDNRB2 y moteado](https://doi.org/10.1002/age.70168) · Feng et al. (2014) [PDSS2 y plumaje sedoso](https://doi.org/10.1371/journal.pgen.1004576) · Ng et al. (2012) [KRT75 y frizzle](https://doi.org/10.1371/journal.pgen.1002748) · Punnett (1933) [The blue egg](https://doi.org/10.1007/BF02981757) · Wragg et al. (2013) [EAV-HP y el huevo azul](https://doi.org/10.1371/journal.pone.0071393) · Somes y Pabilonia (1981) [penachos auriculares letales en Araucana](https://doi.org/10.1093/oxfordjournals.jhered.a109439).
- Registro: Wikipedia · [Easter egger / Olive egger](https://en.wikipedia.org/wiki/Easter_egger) · [Araucana](https://en.wikipedia.org/wiki/Araucana) · [Marans](https://en.wikipedia.org/wiki/Marans) · [Ameraucana](https://en.wikipedia.org/wiki/Ameraucana) · [Dutch Bantam](https://en.wikipedia.org/wiki/Dutch_Bantam) · [Ayam Cemani](https://en.wikipedia.org/wiki/Ayam_Cemani) · [Castellana Negra](https://en.wikipedia.org/wiki/Castellana_Negra) · [Sussex chicken](https://en.wikipedia.org/wiki/Sussex_chicken) · [Avícola Premium (catálogo de referencia)](https://avicolapremium.es/).

> Herramienta educativa. No sustituye a un libro de genética ni a la observación de tus propias líneas: anota los cruces y los resultados reales.
