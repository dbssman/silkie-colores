# Colores de sedosas · Cheat sheet de cría

Pequeña web interactiva (sin dependencias, funciona offline) para consultar y calcular los colores de la **gallina sedosa (Silkie)**: explora las capas, cruza dos colores y descubre qué cruzar para conseguir el que quieres.

## Cómo abrirla

- **Lo más rápido:** abre `index.html` en el navegador (doble clic). Todo funciona en local, sin servidor ni internet.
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
| **Colores** | 18 fichas: negro, blanco recesivo, blanco dominante, blanco con motas, azul, splash, perlgrau, chocolate, cuco, moteado, paint/dálmata, paint pocas manchas, perdiz, perdiz plateada, mauve, buff, rojo y mille fleur. Cada una con genotipo, herencia, cómo se consigue y avisos. |
| **Cruzar** | Calculadora gallo ♂ × gallina ♀: probabilidades por huevo, genotipos más probables, portadores ocultos, notas por sexo (genes Z), desglose gen a gen y botón **«Cruzar la F1 entre sí»** para ver la F2. |
| **Conseguir un color** | Eliges el color objetivo y ves las parejas que lo producen (ordenadas «a lo criador»: mismo color × mismo color, luego con colores básicos, luego el resto), con honestidad sobre los colores complejos y el paint. |
| **Genética 101** | Cómo leer las fórmulas, blanco dominante vs recesivo, dálmata/paint (lo que se sabe y lo que no), reglas de los genes ligados al sexo (Z), tabla de genes y fuentes. |

### Detalles útiles de la calculadora

- Los progenitores se eligen del catálogo de colores modelados o con **«Editar genotipo (avanzado)»**: puedes marcar portadores ocultos (p. ej. un negro `Lav⁺/lav`, `Mo⁺/mo`, `C⁺/c`, etc.).
- **Ligados al sexo (Z):** el gallo es `ZZ` y la gallina `ZW`. La calculadora lo tiene en cuenta (por ejemplo, gallo chocolate × gallina negra → todas las hijas chocolate y todos los hijos portadores).
- **F1 → F2:** el botón «Cruzar la F1 entre sí» carga el hijo típico y la hija típica como nuevos progenitores.
- **Recetas:** el botón «Abrir en calculadora» carga cualquier pareja de la pestaña «Conseguir un color» directamente en la calculadora.

## Modelo genético (y sus límites)

Loci modelados:

| Locus | Herencia | Efecto |
|---|---|---|
| `C` | Autosómico; `C⁺` > `c` | `c/c` = blanco recesivo (epistático, tapa todo) |
| `I` (PMEL17) | Autosómico; `I` > `Iᴾ` > `i⁺` | `I/I` blanco dominante; `I/i⁺` blanco con motas; `Iᴾ/i⁺` paint y `Iᴾ/Iᴾ` pocas manchas (**modelo aproximado**, ver abajo); `i⁺/i⁺` normal |
| `E` | Autosómico; `E` > `eᵂʰ` > `eᵇ` | `E` negro extendido · `eᵂʰ` trigueño/wheaten · `eᵇ` perdiz/partridge |
| `Bl` | Autosómico; dominancia incompleta | `Bl/bl⁺` azul · `Bl/Bl` splash · `bl⁺/bl⁺` normal |
| `Lav` | Autosómico recesivo | `lav/lav` perlgrau/lavanda |
| `Mo` | Autosómico recesivo | `mo/mo` moteado (puntas blancas) |
| `B` | Z, dominante | cuco/barrado; además quita la piel negra de la sedosa (cresta roja) |
| `Choc` | Z, recesivo | chocolate (`ch/ch` machos, `ch/W` hembras) |
| `S` | Z, dominante | plata (`S` cambia dorado → plata; perdiz plateada) |

**Límites importantes**

- Las proporciones son probabilidades mendelianas **por huevo**, suponiendo loci independientes. Con pocos pollitos la realidad puede alejarse mucho.
- `B`, `Choc` y `S` están en realidad en el mismo cromosoma Z: aquí se calculan como independientes (buena aproximación salvo que combines varios rasgos Z a la vez).
- **Paint / dálmata:** el gen no está identificado. La web usa un modelo simplificado (alelo `Iᴾ` con dominancia incompleta) y lo marca con avisos; las proporciones de paint son orientativas. La ficha y «Genética 101» recogen la experiencia de criadores (van Dort, 2012–2014).
- **Buff, rojo y mille fleur** son colores poligénicos (loci `E` + `Co`, `Db`, `Mh`, `Pg`, `Ml` y selección): aparecen como fichas cualitativas, no se calculan con probabilidades.
- La genética de la perdiz fina (ribetes, jaspeado) también depende de modificadores y selección; la web modela la base `eᵇ/eᵇ` + `S`.

## Archivos

```
silkie-colores/
├── index.html   estructura y pestañas
├── styles.css   estilos (responsive, sin dependencias)
├── data.js      colores, genotipos canónicos, textos y fuentes
├── genetics.js  motor puro (cruce, clasificación genotipo → fenotipo, swatches)
├── app.js       interfaz: rejilla, calculadora, objetivos, guía
└── README.md
```

Para añadir o cambiar un color, edita `data.js` (`DATA.colors`). Los genotipos se guardan como parciales sobre la base negra; en los loci Z el par es el del gallo (`['B','B']`, `['ch','ch']`, `['S','S']`…) y para la gallina se usa el primer alelo + `W`.

## Fuentes principales

- Wikipedia · [Solid white (chicken plumage)](https://en.wikipedia.org/wiki/Solid_white_(chicken_plumage)) — blanco dominante `I` y recesivo `c`; cita a Somes (1981) para la sedosa blanca como recesiva.
- Wikipedia · [Silkie (chicken breed)](https://en.wikipedia.org/wiki/Silkie_(chicken_breed)) y [List of chicken colours](https://en.wikipedia.org/wiki/List_of_chicken_colours).
- Sigrid van Dort (chickencolours.com):
  - [Witch-hunt on pigment holes in Paint Silkies (2012)](https://www.chickencolours.com/wp-content/uploads/2019/12/Pigment-holes-Paint-Silkies.pdf)
  - [Paint Silkies: learn from USA breeders (2014)](https://www.chickencolours.com/wp-content/uploads/2019/12/Translation-Dutch-paint-articleX.pdf)
  - [The explanation of mottled](https://www.chickencolours.com/wp-content/uploads/2022/10/Explanation-of-mottled.pdf)
  - [Sweet chickens are white (2014)](https://www.chickencolours.com/wp-content/uploads/2019/12/Sweet-chickens-are-white.pdf)
  - [On ‘wildtype’ Asiatic partridge](https://www.chickencolours.com/wp-content/uploads/2022/09/eb-Asiatic-wildtype-partridge.pdf)
- Kippenjungle (Henk Meijers) · [Genetics of chicken colours](https://kippenjungle.nl/basisEN.htm) y [Chicken Calculator](https://kippenjungle.nl/kruising.html) — usados para contrastar genotipos/fenotipos (locus E, diluyentes, chocolate, barrado, etc.).
- Sonderverein der Züchter der Seidenhühner und Zwerg-Haubenhühner · [estándar de la raza](https://www.sv-silkiespolands.de/betreute-rassen/seidenh%C3%BChner/) — colores reconocidos en Alemania, como `weiß-schwarzgefleckt`, `gesperbert` (cresta roja) y `schokoladenbraun`.
- Wikipedia (DE) · [Vererbung von Farbe und Zeichnung beim Haushuhn](https://de.wikipedia.org/wiki/Vererbung_von_Farbe_und_Zeichnung_beim_Haushuhn).

> Herramienta educativa. No sustituye a un libro de genética ni a la observación de tus propias líneas: anota los cruces y los resultados reales.
