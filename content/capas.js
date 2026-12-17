/* content/capas.js — Capas (colores) de la sedosa: alelos, loci, grupos y fichas de color.
   Para añadir o modificar un color, edita DATA.colors (aquí: data.colors). Ver CONTENT.md. */
(function (root) {
  const data = {};

  data.alleles = {
    C:    { C:  { label: 'C⁺' }, c:  { label: 'c' } },
    I:    { I:  { label: 'I' },  i:  { label: 'i⁺' } },
    E:    { E:  { label: 'E' },  eWh:{ label: 'eᵂʰ' }, eb:{ label: 'eᵇ' } },
    Bl:   { Bl: { label: 'Bl' }, bl: { label: 'bl⁺' } },
    Lav:  { Lav:{ label: 'Lav⁺' }, lav:{ label: 'lav' } },
    Mo:   { Mo: { label: 'Mo⁺' }, mo: { label: 'mo' } },
    B:    { B:  { label: 'B' },  b:  { label: 'b⁺' } },
    Choc: { Ch: { label: 'Ch⁺' }, ch: { label: 'ch' } },
    S:    { S:  { label: 'S' },  s:  { label: 's⁺' } },
  };

  data.loci = [
    { key: 'C', name: 'C · Color', short: 'C · Color', type: 'auto', summary: 'C⁺ permite pigmento; c/c = blanco recesivo (lo tapa todo).', alleles: ['C', 'c'] },
    { key: 'I', name: 'I · Inhibidor (PMEL17)', short: 'I · Inhibidor', type: 'auto', summary: 'I/I blanco dominante · I/i⁺ paint (blanco con manchas negras, hipótesis principal) · i⁺/i⁺ normal.', alleles: ['I', 'i'] },
    { key: 'E', name: 'E · Extensión del negro', short: 'E · Extensión', type: 'auto', summary: 'E (negro extendido) > Eᴿ (birchen) > eᵂʰ (trigueño/wheaten) > e⁺ (silvestre/duckwing) > eᵇ (perdiz/partridge). Aquí solo se modelan E, eᵂʰ y eᵇ.', alleles: ['E', 'eWh', 'eb'] },
    { key: 'Bl', name: 'Bl · Azul', short: 'Bl · Azul', type: 'auto', summary: 'Dominancia incompleta: Bl/bl⁺ azul · Bl/Bl splash · bl⁺/bl⁺ normal.', alleles: ['Bl', 'bl'] },
    { key: 'Lav', name: 'Lav · Perlgrau (lavanda)', short: 'Lav · Perlgrau', type: 'auto', summary: 'Recesivo: lav/lav diluye negro → gris azulado y dorado → crema.', alleles: ['Lav', 'lav'] },
    { key: 'Mo', name: 'Mo · Moteado', short: 'Mo · Moteado', type: 'auto', summary: 'Recesivo: mo/mo pone puntas blancas; tiende a acentuarse con las mudas según línea e individuo.', alleles: ['Mo', 'mo'] },
    { key: 'B', name: 'B · Cuco / Barrado (Z)', short: 'B · Cuco (Z)', type: 'z', summary: 'Dominante ligado al sexo: B = barrado; en sedosas quita la piel negra (cresta roja).', alleles: ['B', 'b'] },
    { key: 'Choc', name: 'Choc · Chocolate (Z)', short: 'Choc', type: 'z', summary: 'Recesivo ligado al sexo: machos ch/ch, hembras ch/W.', alleles: ['Ch', 'ch'] },
    { key: 'S', name: 'S · Plata (Z)', short: 'S · Plata (Z)', type: 'z', summary: 'Dominante ligado al sexo: S cambia el dorado por plata (perdiz plateada).', alleles: ['S', 's'] },
  ];

  data.defaultAllele = { C: 'C', I: 'i', E: 'E', Bl: 'bl', Lav: 'Lav', Mo: 'Mo', B: 'b', Choc: 'Ch', S: 's' };

  data.groups = [
    { id: 'todos', label: 'Todos' },
    { id: 'base', label: 'Base' },
    { id: 'blanco', label: 'Blancos' },
    { id: 'dilucion', label: 'Diluciones' },
    { id: 'patron', label: 'Patrones' },
    { id: 'perdiz', label: 'Perdiz' },
    { id: 'combo', label: 'Combinados' },
    { id: 'complejo', label: 'Complejos' },
  ];

  data.colors = [
    /* ---------------------------------------------------------------- BASE */
    {
      id: 'negro', name: 'Negro', alias: 'Schwarz · Black', group: 'base', model: 'modeled',
      badges: ['Base dominante', 'E/E'],
      genotype: {},
      tagline: 'La base de casi todo: E/E (extended black) + melanizadores.',
      description: 'Plumaje negro sólido con brillo verdoso. Genéticamente es la base «extended black» (E/E) más melanizadores. Debajo de blanco, azul, perlgrau, chocolate, cuco, moteado o paint casi siempre hay una base negra.',
      howTo: [
        'Negro × negro (líneas puras) → 100 % negros.',
        'Negro × blanco recesivo → 100 % crías de color (negras), todas C⁺/c portadoras de blanco.',
        'Negro × azul → 50 % azul / 50 % negro.',
        'Negro × perdiz → F1 negros (E/eᵇ) portadores; F1 × F1 → 25 % perdiz.',
        'Un negro puede llevar ocultos c, lav, mo, eᵇ o eᵂʰ: no se ven, pero aparecen en la descendencia.',
      ],
      gotcha: 'El negro es el color «comodín» para portar genes recesivos. Un negro portador de lav o mo cruzado con otro portador da perlgrau o moteado.',
    },

    /* -------------------------------------------------------------- BLANCOS */
    {
      id: 'blanco', name: 'Blanco recesivo', alias: 'Weiß · Recessive white', group: 'blanco', model: 'modeled',
      badges: ['Recesivo', 'Epistático', 'c/c'],
      genotype: { C: ['c', 'c'] },
      tagline: 'c/c: el blanco típico de la sedosa. Tapa todo el patrón.',
      description: 'La mayoría de las sedosas blancas son blanco recesivo: c/c bloquea la formación de pigmento en la pluma. El ave puede ser genéticamente negra, azul, perdiz… debajo; simplemente no se ve.',
      howTo: [
        'Blanco × blanco (ambos c/c) → 100 % blanco.',
        'Blanco (c/c) × color (C⁺/C⁺) → 100 % crías de color, todas C⁺/c portadoras de blanco.',
        'Blanco × negro → 100 % negros portadores de blanco (C⁺/c).',
        'Cruce de prueba con negro: si salen crías de color → blanco recesivo; si salen blancas o con motas → blanco dominante.',
      ],
      gotcha: 'El blanco recesivo es epistático: oculta azul, perlgrau, moteado, perdiz… Un blanco puede ser portador de casi cualquier cosa.',
    },
    {
      id: 'blanco-dom', name: 'Blanco dominante', alias: 'Dominant white · I/I', group: 'blanco', model: 'modeled',
      badges: ['Dominante', 'I/I', 'PMEL17'],
      genotype: { I: ['I', 'I'] },
      tagline: 'I/I: blanco por inhibición dominante del pigmento (gen PMEL17).',
      description: 'Gen I (inhibidor del negro, PMEL17). En homocigosis I/I el plumaje es blanco (o casi blanco): inhibe el negro y atenúa mucho el rojo, aunque no siempre lo elimina del todo. En heterocigosis I/i⁺ solo inhibe el negro: quedan plumas o motas negras sobre blanco, y el rojo apenas se altera.',
      howTo: [
        'Blanco dominante (I/I) × blanco dominante → 100 % blanco dominante.',
        'Blanco dominante (I/I) × negro → 100 % I/i⁺: paint (blancos con manchas negras).',
        'I/i⁺ × I/i⁺ → 25 % I/I blanco, 50 % I/i⁺ paint, 25 % negro.',
        'Cruce de prueba con negro puro (C⁺/C⁺ i⁺/i⁺): si salen crías blancas o con manchas → dominante; si salen de color → recesivo. Hacen falta varios pollitos para concluir.',
      ],
      gotcha: 'A la vista es igual que el blanco recesivo. En sedosas, el blanco de exposición es recesivo (c/c) y el dominante (I) aparece sobre todo en líneas de paint y en líneas cruzadas con Leghorn. El «blanco con motas» I/i⁺ es el mismo genotipo que, seleccionado sobre base negra en sedosas, se exhibe como paint.',
    },

    /* ----------------------------------------------------------- DILUCIONES */
    {
      id: 'azul', name: 'Azul', alias: 'Blau · Blue', group: 'dilucion', model: 'modeled',
      badges: ['Dominante incompleto', 'Bl/bl⁺'],
      genotype: { Bl: ['Bl', 'bl'] },
      tagline: 'Bl/bl⁺: el negro diluido a gris azulado.',
      description: 'El azul es el heterocigoto del gen Bl (incompleto dominante): Bl/bl⁺ es azul; Bl/Bl es splash; bl⁺/bl⁺ es la base sin diluir. No es recesivo, así que no hay «portadores» de azul: quien tiene un Bl ya se ve azul (o splash, si tiene dos).',
      howTo: [
        'Azul × azul → 25 % negro, 50 % azul, 25 % splash.',
        'Azul × negro → 50 % azul, 50 % negro.',
        'Azul × splash → 50 % azul, 50 % splash.',
        'Splash × negro → 100 % azul.',
        'Azul × blanco recesivo (base negra) → 50 % azul, 50 % negro; todos C⁺/c portadores de blanco.',
      ],
      gotcha: 'Dos azules nunca dan 100 % azules. El azul tiende a «ensuciarse» con óxido o plumas negras con la edad.',
    },
    {
      id: 'splash', name: 'Splash', alias: 'Splash · Bl/Bl', group: 'dilucion', model: 'modeled',
      badges: ['Dominante incompleto', 'Bl/Bl'],
      genotype: { Bl: ['Bl', 'Bl'] },
      tagline: 'Bl/Bl: blanco con manchas azul-grisáceas.',
      description: 'Forma homocigota del azul. El splash es blanco/gris muy claro con manchas azuladas de bordes irregulares. No confundir con paint/dálmata (manchas negras) ni con moteado (puntas blancas).',
      howTo: [
        'Splash × splash → 100 % splash.',
        'Azul × azul → 25 % splash.',
        'Azul × splash → 50 % splash, 50 % azul.',
        'Splash × negro → 100 % azul.',
      ],
      gotcha: 'El splash es el único color de esta familia que se fija en un cruce (splash × splash). Si metes azul en una línea paint aparecen «splash-paint» que no sirven para paint.',
    },
    {
      id: 'perlgrau', name: 'Gris perla (Perlgrau)', alias: 'Perlgrau · Lavanda · Lavender · Self blue (APA)', group: 'dilucion', model: 'modeled',
      badges: ['Recesivo', 'lav/lav'],
      genotype: { Lav: ['lav', 'lav'] },
      tagline: 'lav/lav: dilución recesiva que aclara negro y rojo.',
      description: 'También llamado lavanda o self blue (en la APA, Self Blue; ojo: el «Gray» de la APA es la perdiz plateada, no el gris perla). El gen recesivo lav aclara el negro a gris azulado pálido y el dorado a crema/isabel. Es recesivo: solo se ve en homocigosis lav/lav.',
      howTo: [
        'Gris perla × gris perla → 100 % gris perla.',
        'Gris perla × negro (no portador) → 100 % negros, todos portadores Lav⁺/lav.',
        'Portador × portador → 25 % gris perla.',
        'Gris perla × negro portador → 50 % gris perla.',
        'Si no tienes dos portadores, cría F1 negros portadores y crúzalos entre sí.',
      ],
      gotcha: 'El portador no se distingue a simple vista del negro. No confundir con azul: el azul es dominante incompleto (Bl) y se ve ya en heterocigosis; el gris perla es recesivo (lav/lav). En la APA, «Gray» no es lavanda sino perdiz plateada.',
    },
    {
      id: 'chocolate', name: 'Chocolate', alias: 'Schokoladenbraun · Chocolate · Bronze', group: 'dilucion', model: 'modeled',
      badges: ['Recesivo', 'Ligado al sexo (Z)', 'ch'],
      genotype: { Choc: ['ch', 'ch'] },
      tagline: 'Gen recesivo ligado al sexo (Z): ch.',
      description: 'Marrón chocolate uniforme; en la sedosa chocolate el estándar alemán pide cara, cresta y barbillas marrón oscuro y exceptúa la piel del negro azulado habitual. El gen ch está en el cromosoma Z y es recesivo: los machos necesitan dos dosis (ch/ch); las hembras, una sola (ch/W) porque solo tienen un Z.',
      howTo: [
        'Chocolate × chocolate → 100 % chocolate.',
        'Gallo chocolate × gallina normal → TODAS las hijas son chocolate (50 % de la descendencia); los hijos salen negros portadores (Ch⁺/ch).',
        'Gallo normal × gallina chocolate → ningún hijo chocolate: los machos son portadores Ch⁺/ch y las hembras normales.',
        'Gallo chocolate × gallina portadora Ch⁺/ch → 50 % chocolate en machos y 50 % en hembras.',
      ],
      gotcha: 'Por ir en Z, el chocolate se transmite «al revés» que en los genes autosómicos: las hijas lo heredan siempre del padre. No confundir con el alelo dun (Iᴰ) del locus del blanco dominante, que da un marrón oscuro en heterocigosis y khaki en homocigosis en otras razas.',
    },

    /* ------------------------------------------------------------- PATRONES */
    {
      id: 'cuco', name: 'Cuco', alias: 'gesperbert · Cuckoo · Barrado', group: 'patron', model: 'modeled',
      badges: ['Dominante', 'Ligado al sexo (Z)', 'B'],
      genotype: { B: ['B', 'B'] },
      tagline: 'Gen B, dominante ligado al sexo (Z): barrado transversal.',
      description: 'Barrado transversal claro-oscuro («cuckoo»). B es dominante y está en el Z: gallo B/B = cuco claro, B/b⁺ = cuco oscuro; gallina B/W = cuco. Además, en la sedosa B inhibe la pigmentación negra de piel y cresta: las cuco tienen cresta roja, patas color carne y piel clara (con tinte azulado), por eso el estándar se lo permite.',
      howTo: [
        'Gallo cuco (B/B) × gallina no cuco → 100 % cuco: hijos B/b⁺ (cuco oscuro) e hijas B/W (cuco).',
        'Gallina cuco × gallo no cuco → 50 % cuco: los hijos varones heredan su B (B/b⁺) y salen cuco; las hijas heredan el Z del padre (sin B) y no son cuco.',
        'Cuco × cuco (gallo B/B × gallina B/W) → 100 % cuco. Con un gallo cuco oscuro (B/b⁺) × gallina cuco salen ~75 % cuco: todos los hijos y la mitad de las hijas.',
        'Cuco oscuro (gallo B/b⁺) × gallina no cuco → 50 % cuco, 50 % no cuco en ambos sexos.',
      ],
      gotcha: 'La dirección del cruce importa: el gen B de la gallina pasa a sus hijos varones, pero no a sus hijas (que heredan el Z del padre). Las cuco no tienen la piel negra típica de la sedosa; es genética, no un defecto.',
    },
    {
      id: 'moteado', name: 'Moteado', alias: 'Getupft · Mottled', group: 'patron', model: 'modeled',
      badges: ['Recesivo', 'mo/mo'],
      genotype: { Mo: ['mo', 'mo'] },
      tagline: 'mo/mo: puntas blancas que tienden a extenderse con las mudas.',
      description: 'El gen recesivo mo (EDNRB2; se conocen varias mutaciones en el mismo locus) interrumpe temporalmente el pigmento en la punta de cada pluma: salen plumas negras con punta blanca. El moteado no es un «gris por edad»: su extensión depende de la línea, del individuo y de las mudas. Existe en base negra, azul o perdiz (mille fleur).',
      howTo: [
        'Moteado × moteado → 100 % moteado.',
        'Moteado × negro (no portador) → 100 % negros portadores Mo⁺/mo.',
        'Portador × portador → 25 % moteado.',
        'Moteado × portador → 50 % moteado.',
      ],
      gotcha: 'El moteado suele ser poco llamativo en los primeros plumajes y hacerse más extenso con las mudas, aunque no en todos los individuos. Los portadores Mo⁺/mo no muestran moteado de adultos, aunque algunos criadores describen un leve «falso moteado» juvenil en pollitos que desaparece al mudar (observación de criadores, no un rasgo fiable). No confundir con paint: el moteado es recesivo y da puntas blancas; el paint da manchas negras sobre blanco.',
    },
    {
      id: 'paint', name: 'Paint · Dálmata', alias: 'Weiß-schwarzgefleckt · Paint · Dálmata', group: 'patron', model: 'modeled', caveat: 'paint',
      badges: ['Genética no confirmada', 'Hipótesis I/i⁺', 'ABA 2018 · SV'],
      genotype: { I: ['I', 'i'] },
      tagline: 'Blanco con manchas negras. La hipótesis principal lo explica como blanco dominante heterocigoto (I/i⁺) sobre base negra.',
      description: 'Reconocido por la ABA estadounidense (variedad barbada, 2018) como Paint; figura en el estándar del club alemán (SV) y en la columna alemana del directorio europeo (EE 2026) como weiß-schwarzgefleckt, aunque el listado del BDRG 2024 no lo incluye. «Dálmata» es el nombre coloquial. Es blanco con manchas negras bien delimitadas, repartidas por el cuerpo. No es splash (manchas azuladas) ni moteado (puntas blancas).',
      howTo: [
        'Paint × paint → la mayoría paints de manchas pequeñas + algunos negros («black paint», a veces con alguna pluma blanca) + de vez en cuando algún blanco casi sin manchas («few-spot»).',
        'Paint × negro → paints y negros; se usa para mejorar tipo, alas y melanización (piel y patas más negras).',
        'Paint × blanco recesivo de línea negra/plateada → paints de blanco más limpio y menos agujeros de pigmento (siempre que el blanco no aporte defectos).',
        'Para manchas más grandes: «black paint» de buena calidad × paint, o seleccionar los paints con manchas más grandes.',
        'Evitar cruzar con azul: produce splash-paint y manchas sucias; no usar para cría los paints con aspecto de splash.',
      ],
      gotcha: 'Los paints suelen tener «agujeros de pigmento»: motas rosadas en piel y puntas de dedos, e iris con zonas claras (también aparecen en negros procedentes de paint). Forman parte del patrón y se pueden reducir seleccionando piel muy negra y sin agujeros. No hay estudios genéticos publicados: la hipótesis más aceptada hoy (van Dort, 2022; criadores de EE. UU.) es que el paint es un blanco dominante heterocigoto (I/i⁺) sobre base negra, con expresión muy variable; paint × paint daría ≈ 50 % paint, 25 % negros y 25 % blancos, no un 25 % de «few-spot».',
    },
    {
      id: 'paint-few', name: 'Paint few-spot', alias: 'Pocas manchas · Solid white paint', group: 'patron', model: 'manual', caveat: 'paint',
      genotype: null,
      genotypeText: 'I/i⁺ (probable) — extremo de expresión del paint',
      badges: ['Genética no confirmada', 'Orientativo', 'Sin cálculo'],
      tagline: 'Paint casi blanco, con una o muy pocas plumas negras; extremo fenotípico del complejo paint.',
      description: 'Los criadores lo llaman «solid white paint» o «few-spot» (por analogía con la raza Appaloosa). Es un paint casi totalmente blanco, con una o muy pocas plumas negras. Si el paint es I/i⁺, el few-spot sería un extremo de expresión de ese mismo genotipo, no un homocigoto distinto: van Dort (2014) observó que «se hereda como un paint normal».',
      howTo: [
        'No hay proporciones fiables: se hereda como un paint extremo, no como un homocigoto distinto.',
        'Aparece de vez en cuando en cruces paint × paint (junto a paints normales y negros) y se obtiene seleccionando los paints con menos manchas.',
        'Para acercarte a él, parte de paints de buena calidad y selecciona los ejemplares casi blancos con alguna pluma negra.',
      ],
      gotcha: 'Fenotipo extremo y poco frecuente del complejo paint; su genética exacta no está estudiada. No lo calculamos con proporciones porque el modelo I/i⁺ no predice un «few-spot» homocigoto.',
    },

    /* ---------------------------------------------------------------- PERDIZ */
    {
      id: 'perdiz', name: 'Perdiz', alias: 'Wildfarbig · Partridge · Dorada oscura · Aperdizado', group: 'perdiz', model: 'modeled',
      badges: ['Recesivo en E', 'eᵇ/eᵇ'],
      genotype: { E: ['eb', 'eb'] },
      tagline: 'eᵇ/eᵇ: base «partridge» dorada, con punteado negro (stippling).',
      description: 'Base perdiz (eᵇ/eᵇ; el estándar alemán lo llama wildfarbig, nombre de fenotipo que en otras razas puede corresponder a e⁺). La gallina muestra el pecho oscuro con manchas negras en vez de salmón; el gallo es de tipo silvestre (wildtype) con más jaspeado. En sedosas, la descripción del estándar (pecho oscuro con manchas y cuerpo con «Rieselung») encaja con eᵇ/eᵇ más melanizadores y genes de patrón (Pg, Ml, Db, Co) y selección.',
      howTo: [
        'Perdiz × perdiz → 100 % perdiz (si son puros).',
        'Negro × perdiz → F1 negros E/eᵇ portadores; F1 × F1 → 25 % perdiz, 50 % negros portadores, 25 % negros.',
        'Perdiz × perdiz plateada → depende del sexo: gallo perdiz × gallina plateada → 50 % perdiz plateada (hijos varones) y 50 % perdiz dorada (hijas); gallo plateado × gallina perdiz → 100 % perdiz plateada.',
      ],
      gotcha: 'eᵇ es recesivo frente a E (negro), Eᴿ (birchen), eᵂʰ (trigueño) y e⁺ (silvestre), por eso los F1 de negro × perdiz son negros. El patrón exacto de la perdiz sedosa no es de un solo gen: es una base + modificadores.',
    },
    {
      id: 'perdiz-plata', name: 'Perdiz plateada', alias: 'Silber-wildfarbig · Silver partridge · Gris plateada · Plata aperdizado', group: 'perdiz', model: 'modeled',
      badges: ['Recesivo en E', 'eᵇ/eᵇ + S', 'Ligado al sexo (Z)'],
      genotype: { E: ['eb', 'eb'], S: ['S', 'S'] },
      tagline: 'eᵇ/eᵇ + S: perdiz con el dorado cambiado a plata.',
      description: 'Igual que la perdiz, pero el gen dominante S (silver), ligado al sexo (Z), cambia el dorado por blanco/plata. En el estándar alemán: silber-wildfarbig. Ojo con la APA: su variedad «Gray» es precisamente la perdiz plateada, no el gris perla.',
      howTo: [
        'Gallo perdiz plateada × gallina perdiz → 100 % perdiz plateada (S pasa a todos: hijos S/s⁺, hijas S/W).',
        'Gallo perdiz × gallina perdiz plateada → 50 % perdiz plateada (los hijos varones heredan S de la madre) y 50 % perdiz dorada (las hijas).',
        'Perdiz plateada × perdiz plateada → 100 % perdiz plateada.',
      ],
      gotcha: 'El gen S de la gallina pasa a sus hijos varones, no a sus hijas (que heredan el Z del padre). Por eso la dirección del cruce decide cuánto plateado sale.',
    },

    /* ------------------------------------------------------------- COMBINADOS */
    {
      id: 'mauve', name: 'Mauve', alias: 'Azul + chocolate · Malva', group: 'combo', model: 'modeled',
      badges: ['Combinación', 'Bl/bl⁺ + ch'],
      genotype: { Bl: ['Bl', 'bl'], Choc: ['ch', 'ch'] },
      tagline: 'Azul (Bl/bl⁺) + chocolate (ch/ch o ch/W): tono malva grisáceo.',
      description: 'Combinación de la dilución azul y el chocolate ligado al sexo: un tono malva-grisáceo. No está reconocida en los estándares principales (EE, APA, ABA, BDRG, PCGB): es un color de criadores, y aparece al combinar líneas azules y chocolates.',
      howTo: [
        'Mauve × mauve → 25 % chocolate, 50 % mauve, 25 % splash chocolate (modelo).',
        'Azul × chocolate: el resultado depende del sexo de los padres y de qué portadores haya; lo más fácil es partir de mauve o de un azul portador de chocolate.',
        'Para conseguir un macho mauve hace falta que la madre sea chocolate (ch/W) y el padre sea chocolate o portador (ch/ch o Ch⁺/ch), y que además se herede el gen azul (Bl) en dosis única.',
      ],
      gotcha: 'Depende de dos genes (Bl y choc) y del sexo; los porcentajes varían mucho según la dirección del cruce. No confundir «mauve» con «dun» (Iᴰ), que es otro gen.',
    },

    /* -------------------------------------------------------------- COMPLEJOS */
    {
      id: 'buff', name: 'Buff · Gelb', alias: 'Gelb · Buff · Leonada · Amarillo', group: 'complejo', model: 'manual',
      genotype: null,
      genotypeText: 'eᵂʰ/eᵂʰ · Co/Co · Db/Db (una vía) — o eᵇ/eᵇ · Db/Db · Co/Co · Pg/Pg («gold» británico) — o eᵇ/eᵂʰ · Db/Db · Co/Co',
      badges: ['Complejo', 'Orientativo'],
      tagline: 'Amarillo trigo uniforme; color de selección, con varias rutas genéticas.',
      description: 'No hay un único genotipo del buff/gelb: van Dort (2025) describe siete rutas distintas. La ruta trigueña (eᵂʰ con Db y Co, a veces con diluyentes o blanco dominante) da buffs claros; en sedosas muchos buffs y el «gold» británico son de base perdiz (eᵇ/eᵇ + Db + Co + Pg) o mixtos eᵇ/eᵂʰ, entre otras razones porque eᵂʰ inhibe la melanización de la piel (id⁺) y deja patas y cara más claras. Los mejores buff se obtienen seleccionando líneas puras.',
      howTo: [
        'Buff × buff de línea pura → buff.',
        'Negro × buff → F1 negros portadores (E/eᵂʰ o E/eᵇ según la línea); en F2 puede aparecer buff/trigueño tras segregar e, Co, Db, Pg y las diluciones, en proporción baja y variable (p. ej. ≈ 1/64 si hay que recuperar tres loci).',
        'En la práctica el buff se mejora cruzándolo con buff de calidad; usar negro solo para corregir defectos concretos (alas, tipo) y volver a buff.',
      ],
      gotcha: 'No hay proporciones fiables: el fenotipo buff tiene varias rutas y no está explicado del todo. La calculadora no lo incluye; esta ficha es una guía cualitativa.',
    },
    {
      id: 'rojo', name: 'Rojo', alias: 'Rot · Red · Roja', group: 'complejo', model: 'manual',
      genotype: null,
      genotypeText: 'eᵂʰ/eᵂʰ (o eᵂʰ/eᵇ) · Mh/Mh + rojo autosómico (Ar)/intensificadores + Co/Db (aprox., orientativo)',
      badges: ['Complejo', 'Orientativo'],
      tagline: 'Rojo intenso uniforme (Rot en el estándar alemán).',
      description: 'El rojo de exposición no es un genotipo único: a Mh (que intensifica el dorado hacia rojo cobrizo) se suman intensificadores del rojo (rojo autosómico), Co/Db y una fuerte selección de tono y bajo nivel de negro. La base suele ser trigueña (eᵂʰ) o mixta eᵂʰ/eᵇ.',
      howTo: [
        'Rojo × rojo de línea pura → rojo.',
        'Negro × rojo → F1 negros; F2 con gran variación (rojos, trigueños, negros): hay que seleccionar y volver a cruzar con rojo.',
        'Cruzar con buff/trigueño aclara el rojo; usar solo para mejorar tipo.',
      ],
      gotcha: 'Poligénico y dependiente de la línea; proporciones solo orientativas.',
    },
    {
      id: 'mille-fleur', name: 'Mille fleur', alias: 'Mille fleur · Color de proyecto', group: 'complejo', model: 'manual',
      genotype: null,
      genotypeText: 'eᵇ/eᵇ · mo/mo · Db/Db · Pg/Pg · Ml/Ml (modelo clásico, aprox.)',
      badges: ['Complejo', 'Orientativo', 'En desarrollo'],
      tagline: 'Perdiz + moteado + genes de patrón: color de proyecto, poligénico.',
      description: 'El mille fleur combina una base perdiz (eᵇ/eᵇ) con moteado recesivo (mo/mo) y genes de patrón (en el modelo clásico, Db, Pg y Ml) que ordenan las motas en tres zonas: dorado, media luna negra y punta blanca. A veces se le llama «calicó» de forma imprecisa: «calicó» se usa a menudo para patrones blancos manchados aleatorios y no es exactamente lo mismo. En sedosas es una variedad en desarrollo (color de proyecto): no la reconocen la EE, la APA, la ABA, la BDRG ni la PCGB.',
      howTo: [
        'Se trabaja a partir de perdiz moteada o cruzando perdiz × moteado y recriando. Si el moteado es también de base perdiz (eᵇ/eᵇ · mo/mo): perdiz × moteado → F1 perdiz portador de mo (Mo⁺/mo), y F1 × F1 → 1/4 de perdiz moteada (mo/mo) antes de afinar con los modificadores.',
        'Si el moteado viene de una línea negra (E/E · mo/mo), la F1 es negra (E/eᵇ · Mo⁺/mo) y en F2 solo ≈ 1/16 sale perdiz moteada (1/4 eᵇ/eᵇ × 1/4 mo/mo), sin contar los modificadores de patrón.',
        'Seleccionar las plumas con mota bien definida y patrón regular; el resultado es muy variable.',
      ],
      gotcha: 'Es el ejemplo claro de color poligénico: la calculadora automática no lo cubre. Trabaja con líneas ya establecidas si quieres resultados rápidos.',
    },
  ];

  /* ------------------------------------------------------------ Guía (texto) */

  if (typeof module === 'object' && module.exports) module.exports = data;
  else {
    root.SILKIE_CONTENT = root.SILKIE_CONTENT || {};
    root.SILKIE_CONTENT.capas = data;
  }
})(typeof self !== 'undefined' ? self : this);
