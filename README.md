# Colores de sedosas · Guía rápida de cría

Web interactiva (sin dependencias, funciona offline) para consultar y calcular los colores de la **gallina sedosa (Silkie)** y sus **variantes de plumaje (rizada y satin)**: explora las capas con fotos reales, cruza dos colores, descubre qué cruzar para conseguir el que quieres y calcula la herencia del plumaje.

## Enlaces

- **Railway (principal):** https://web-production-987caf8f.up.railway.app/
- **GitHub Pages (espejo):** https://dbssman.github.io/silkie-colores/
- **Repositorio:** https://github.com/dbssman/silkie-colores

## Cómo abrirla en local

- **Lo más rápido:** abre `index.html` en el navegador (doble clic). Todo funciona sin servidor y sin internet.
- **Con servidor local** (opcional, útil si editas archivos):

  ```bash
  cd silkie-colores
  python3 -m http.server 8123
  # abre http://127.0.0.1:8123/
  ```

No usa frameworks, ni CDN, ni fuentes externas: solo HTML, CSS y JavaScript clásico.

## Qué incluye

| Pestaña | Para qué sirve |
|---|---|
| **Colores** | 17 fichas con foto de ejemplo (cuando existe una foto libre verificada) o muestra de color: negro, blanco recesivo, blanco dominante, azul, splash, gris perla (perlgrau), chocolate, cuco, moteado, paint/dálmata, paint few-spot, perdiz, perdiz plateada, mauve, buff, rojo y mille fleur. Cada una con genotipo, herencia, cómo se consigue y avisos. |
| **Cruzar** | Calculadora gallo ♂ × gallina ♀: probabilidades por huevo, genotipos posibles con su porcentaje y portadores, notas por sexo (genes Z), desglose gen a gen, botón **«Cruzar la F1 entre sí»** para ver la F2 con opción de deshacer, y edición avanzada del genotipo de cada progenitor. |
| **Conseguir un color** | Eliges el color objetivo y ves las parejas que lo producen (ordenadas con criterio de criador: mismo color, colores básicos, resto), con probabilidad, «≈ N huevos para 90 %», portadores de los otros resultados y guía cuando no hay parejas directas. |
| **Plumaje** | Variantes que no son colores: **sedosa rizada** (frizzle, gen `F`, KRT75, dominancia incompleta) y **sedosa satin** (pluma lisa en una sedosa, gen recesivo `h`/PDSS2; `H/_` = lisa). Incluye fichas con genética, cruces recomendados y avisos (doble rizada `F/F`), y una **calculadora de plumaje** propia (6 tipos de progenitor, F1, aviso de dobles rizadas y F2). |
| **Genética 101** | Cómo leer las fórmulas, blanco dominante vs recesivo, dálmata/paint (qué se sabe y qué no), reglas de los genes ligados al sexo (Z), plumaje (rizada y satin), tabla de genes (color + plumaje), modificadores, glosario, 36 fuentes y créditos de las fotos. |

### Detalles útiles

- **Enlaces profundos:** `#cruzar/chocolate/negro` abre directamente ese cruce; `#conseguir/paint` abre el objetivo paint; `#plumaje/rizada/satin` abre la calculadora de plumaje con esos progenitores; los botones «Atrás/Adelante» del navegador recorren pestañas, objetivos y plumaje.
- **Ligados al sexo (Z):** el gallo es `ZZ` y la gallina `ZW`. La calculadora lo tiene en cuenta (p. ej. gallo chocolate × gallina negra → todas las hijas chocolate y todos los hijos portadores; gallina cuco × gallo negro → 50 % cuco, solo hijos varones).
- **F1 → F2:** el botón «Cruzar la F1 entre sí» carga el hijo típico y la hija típica como nuevos progenitores; aparece una barra para volver a los padres anteriores. Si la F1 no es uniforme, se indica.
- **Genotipos posibles:** cuando un fenotipo agrupa varios genotipos (p. ej. «Negro 75 %» en una F2), se listan todos con su porcentaje y sus portadores.
- **Accesibilidad:** pestañas con navegación por flechas/Inicio/Fin, foco gestionado tras cambiar de pestaña, contraste AA, objetivos táctiles amplios, soporte de `prefers-reduced-motion`.

## Modelo genético (y sus límites)

| Locus | Herencia | Efecto |
|---|---|---|
| `C` | Autosómico; `C⁺` > `c` | `c/c` = blanco recesivo (epistático, tapa todo) |
| `I` (PMEL17) | Autosómico; `I` > `i⁺` | `I/I` blanco dominante; `I/i⁺` paint (blanco con manchas negras, **hipótesis principal**); `i⁺/i⁺` normal |
| `E` | Autosómico; `E` > `Eᴿ` > `eᵂʰ` > `e⁺` > `eᵇ` | En la web solo se modelan `E` (negro extendido), `eᵂʰ` (trigueño/wheaten) y `eᵇ` (perdiz/partridge) |
| `Bl` | Autosómico; dominancia incompleta | `Bl/bl⁺` azul · `Bl/Bl` splash · `bl⁺/bl⁺` normal |
| `Lav` | Autosómico recesivo | `lav/lav` gris perla / lavanda (APA: Self Blue) |
| `Mo` | Autosómico recesivo | `mo/mo` moteado (EDNRB2; varias mutaciones conocidas) |
| `B` | Z, dominante | cuco/barrado (CDKN2A); además quita la piel negra de la sedosa (cresta roja) |
| `Choc` | Z, recesivo | chocolate (TYRP1): `ch/ch` machos, `ch/W` hembras |
| `S` | Z, dominante | plata (SLC45A2): cambia dorado → plata (perdiz plateada) |
| `H` (PDSS2) | Autosómico recesivo | **Plumaje:** `h/h` = plumaje sedoso (sedosa normal); `H/h` y `H/H` = pluma lisa (aspecto satin); `H/h` porta `h` |
| `F` (KRT75) | Autosómico, dominancia incompleta | **Frizzle:** `F/f⁺` = rizada; `F/F` = doble rizada (rizado extremo, plumas frágiles); `f⁺/f⁺` = normal |

**Límites importantes**

- Las proporciones son probabilidades mendelianas **por huevo**, suponiendo loci independientes. Con pocos pollitos la realidad puede alejarse mucho.
- `B`, `Choc` y `S` están en el mismo cromosoma Z: aquí se calculan como independientes (buena aproximación salvo que combines varios rasgos Z a la vez).
- **Paint / dálmata:** no hay estudios genéticos publicados. La hipótesis más aceptada hoy (van Dort, 2022; criadores de EE. UU.) lo explica como **blanco dominante heterocigoto `I/i⁺` sobre base negra**, con expresión muy variable; por eso la calculadora usa `I/i⁺` (paint × paint ≈ 50 % paint, 25 % blanco dominante, 25 % negro; negro × blanco dominante `I/I` → 100 % paint). Son porcentajes orientativos: en la práctica paint × paint da a menudo manchas pequeñas, algunos «black paints» y pocos «few-spot». El **few-spot** no se calcula (se trata como extremo fenotípico del paint).
- **Buff, rojo y mille fleur** son colores poligénicos (locus `E` + `Co`, `Db`, `Mh`, `Pg`, `Ml`, rojo autosómico y selección): aparecen como fichas cualitativas, no se calculan con probabilidades. El buff tiene varias rutas (van Dort, 2025) y en sedosas es frecuente la base perdiz (`eᵇ/eᵇ`) o mixta `eᵇ/eᵂʰ`.
- El patrón fino de la perdiz (ribetes, jaspeado) también depende de modificadores y selección; la web modela la base `eᵇ/eᵇ` + `S`.
- **Plumaje (rizada y satin):** se hereda con genes autosómicos independientes del color (el frizzle `F`/KRT75 es de dominancia incompleta; el plumaje sedoso `h`/PDSS2 es recesivo). La calculadora de plumaje va aparte de la de colores; si combinas ambos rasgos, multiplica las probabilidades. No emparejes dos rizadas (`F/f⁺ × F/f⁺` da 25 % doble rizada `F/F`, con plumas frágiles y peor fertilidad). «Satin» es el término de criadores para una sedosa de pluma lisa (`H/_`): no es una raza ni un color, y no está reconocida por EE, APA, PCGB ni ABA (igual que la rizada). El F2 de plumaje se calcula como media de la población F1 emparejada al azar (frecuencias alélicas medias de los F1).

## Fotos y licencias

- **13 fotos para 11 colores** (negro, blanco recesivo, blanco dominante, azul, splash, gris perla, cuco, paint, perdiz, buff y rojo), todas de **Wikimedia Commons** con licencias **CC BY 2.0 / CC BY-SA 3.0 / CC BY-SA 4.0**.
- Cada foto muestra autor, licencia enlazada, ficha original y nota de redimensionado en la ficha del color y en **Genética 101 → Créditos de las fotos**.
- Las versiones de `assets/img/` están redimensionadas (400 / 640 / 1200 px). Las obras derivadas de fotos CC BY-SA se mantienen bajo la misma licencia y así se indica.
- **Sin foto libre verificada** (se muestra una muestra de color generada por CSS, etiquetada «Muestra de color»): chocolate liso (solo se halló chocolate cuco, que no se usa para no confundir), moteado, perdiz plateada, mauve, paint few-spot y mille fleur.
- **Variantes de plumaje:** tampoco se hallaron fotos libres verificadas de sedosas rizadas ni satin; en su lugar hay **ilustraciones SVG esquemáticas** etiquetadas como tales (no son fotos).
- Las fotos son ilustrativas: el tono exacto de un color varía con la línea, la edad, la muda y la luz.

## Estructura de archivos

```
silkie-colores/
├── index.html                  estructura, metadatos y pestañas
├── styles.css                  estilos (responsive, sin dependencias)
├── data.js                     colores, genotipos canónicos, textos, guía, plumaje, glosario y fuentes
├── images.js                   fotos usadas por color con créditos y licencias
├── assets/img/*.jpg            fotos optimizadas (400 / 640 / 1200 px)
├── assets/og-image.jpg         imagen para compartir en redes
├── genetics.js                 motor puro (cruce de color, clasificación, swatches, plumageCross para plumaje)
├── app.js                      interfaz: rejilla, calculadora, objetivos, guía, URL/historial
├── Dockerfile                  imagen nginx:alpine para Railway
├── nginx/default.conf.template configuración de nginx (puerto dinámico, gzip, cabeceras)
├── .nojekyll                   evita el procesado Jekyll en GitHub Pages
├── .gitignore / .dockerignore  excluyen research/ y archivos de trabajo
└── README.md
```

Los informes internos de revisión (fact-check, UX y búsqueda de fotos) están en `research/` y **no** se publican (excluidos por `.gitignore` y `.dockerignore`).

Para añadir o cambiar un color, edita `data.js` (`DATA.colors`). Los genotipos se guardan como parciales sobre la base negra; en los loci Z el par es el del gallo (`['B','B']`, `['ch','ch']`, `['S','S']`…) y para la gallina se usa el primer alelo + `W`. Para añadir fotos, edita `images.js` (o regenera desde un manifiesto como se hizo en la revisión).

## Despliegue

- **Railway:** proyecto `silkie-colores`, servicio `web`, construido desde este repositorio de GitHub con el `Dockerfile` (nginx:alpine). Dominio generado: `web-production-987caf8f.up.railway.app`. Si un push a `main` no relanza el despliegue, reconecta la fuente con `connect-service-source` o lanza un redeploy desde el panel de Railway.
- **GitHub Pages:** sirve la rama `main` en la raíz; se reconstruye automáticamente con cada push.
- Los recursos CSS/JS llevan `?v=20261217b` para romper la caché al actualizar.

## Verificación realizada (diciembre de 2026)

- **Fact-check:** revisión de todos los textos de fichas, guía y fuentes contra estándares (SV, BDRG 2024, EE 2026, APA, ABA), artículos de S. van Dort (2012–2025), kippenjungle, Chicken Color Standards y literatura (PMEL17, EDNRB2, TYRP1, SLC45A2, CDKN2A). Correcciones aplicadas: paint unificado como `I/i⁺`, reconocimientos y alias oficiales españoles (gris perla, dorada oscura/aperdizado, gris plateada/plata aperdizado, leonada), rutas del buff, mille fleur, cuco × cuco `B/B`, serie E, moteado, fuentes y glosario.
- **Motor genético:** los 169 cruces del catálogo modelado (13 × 13) suman 100 %; todos los colores modelados son alcanzables; ejemplos ligados al sexo (chocolate, cuco, perdiz/plata) verificados con cálculo ZW. Los 36 cruces de plumaje (6 × 6) suman 100 % en F1 y F2; casos comprobados: rizada × normal → 50/50; rizada × rizada → 25 % doble rizada; satin × sedosa → 100 % H/h portadores; satin H/h × H/h → 75 % lisa / 25 % sedosa.
- **UX/accesibilidad:** revisión completa aplicada (foco, teclado, contraste, ARIA, deep links e historial, variantes de genotipo, deshacer F1, cruces personalizados plegados, objetivos táctiles, carril de objetivos en móvil).
- **Fotos:** cada candidata se abrió y comprobó visualmente (raza sedosa y color); solo se usan licencias CC0/PD/CC BY/CC BY-SA.

## Fuentes principales

- Wikipedia · [Solid white (chicken plumage)](https://en.wikipedia.org/wiki/Solid_white_(chicken_plumage)) · [Lavender (chicken plumage)](https://en.wikipedia.org/wiki/Lavender_(chicken_plumage)) · [List of chicken colours](https://en.wikipedia.org/wiki/List_of_chicken_colours).
- Sigrid van Dort (chickencolours.com): [Pigment holes in Paint Silkies (2012)](https://www.chickencolours.com/wp-content/uploads/2019/12/Pigment-holes-Paint-Silkies.pdf) · [Paint Silkies: USA breeders (2014)](https://www.chickencolours.com/wp-content/uploads/2019/12/Translation-Dutch-paint-articleX.pdf) · [Sex-linked dilution & barred/cuckoo (2022)](https://www.chickencolours.com/wp-content/uploads/2022/09/Sex-linked-dilute-barred-cuckoo.pdf) · [Dominant white off-colour (2022)](https://www.chickencolours.com/wp-content/uploads/2022/11/Website-Dominant-white-champagne-off-colour.pdf) · [Explanation of mottled (2022)](https://www.chickencolours.com/wp-content/uploads/2022/10/Explanation-of-mottled.pdf) · [eb Asiatic partridge (2022)](https://www.chickencolours.com/wp-content/uploads/2022/09/eb-Asiatic-wildtype-partridge.pdf) · [On id+, B and Fm (2024)](https://www.chickencolours.com/wp-content/uploads/2024/05/B-id-Fm-freckles.pdf) · [Seven ways to make buff (2025)](https://www.chickencolours.com/wp-content/uploads/2025/02/7-x-buff-vDort-7-2-25.pdf) · [Chocoholics](https://www.chickencolours.com/wp-content/uploads/2019/12/Chocoholics-ENG.pdf) · [Sweet chickens are white (2014)](https://www.chickencolours.com/wp-content/uploads/2019/12/Sweet-chickens-are-white.pdf).
- Kippenjungle (Henk Meijers) · [Genetics of chicken colours](https://kippenjungle.nl/basisEN.htm) · [Chicken Calculator](https://kippenjungle.nl/kruising.html).
- Chicken Color Standards · [Chicken Colour Genetics](https://chickencolorstandards.com/chicken-colour-genetics.html) · [Sex-Linked Colour Genes](https://chickencolorstandards.com/sex-linked-traits.html).
- Estándares: [SV Seidenhühner](https://www.sv-silkiespolands.de/betreute-rassen/seidenh%C3%BChner/) · [EE-Verzeichnis 2026 (grandes)](https://entente-ee.eu/wp-content/uploads/EE-Verzeichnis-RF-Grosshuhner-2026.xlsx) · [EE-Verzeichnis 2026 (enanos)](https://entente-ee.eu/wp-content/uploads/EE-Verzeichnis-RF-Zwerghuhner-2026-1.xlsx) · [BDRG 2024](https://bdrg.de/media/docs/Satzung_11_KA_Rassen-_und_Farbenschlaege-Verzeichnis_2024.pdf) · [APA Accepted](https://www.amerpoultryassn.com/accepted_breeds_varieties.php) · [ABA Active List 2021](https://www.bantamclub.com/s/Active-Breed-Variety-list-March-2021.pdf).
- Artículos: Li et al. (2019) [TYRP1 y chocolate](https://doi.org/10.1111/pcmr.12753) · Li et al. (2026) [EDNRB2 y moteado](https://doi.org/10.1002/age.70168) · Feng et al. (2014) [PDSS2 y plumaje sedoso](https://doi.org/10.1371/journal.pgen.1004576) · Ng et al. (2012) [KRT75 y frizzle](https://doi.org/10.1371/journal.pgen.1002748).
- Plumaje: S. van Dort · [On silkied, the simple molecular story](https://www.chickencolours.com/wp-content/uploads/2022/10/SILKIED-the-molecular-story-1.pdf) · [Frizzle and ingrown beard hairs](https://www.chickencolours.com/wp-content/uploads/2022/11/Frizzle-and-ingrown-beard-hairs-2.pdf) · Wikipedia · [Frizzle (chicken plumage)](https://en.wikipedia.org/wiki/Frizzle_(chicken_plumage)) · [Frizzle (chicken breed)](https://en.wikipedia.org/wiki/Frizzle_(chicken_breed)).

> Herramienta educativa. No sustituye a un libro de genética ni a la observación de tus propias líneas: anota los cruces y los resultados reales.
