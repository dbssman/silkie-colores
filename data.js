/*
 * Silkie Colores — datos de la guía
 * Genotipos parciales: solo se indican los loci que se apartan de la base negra.
 * En los loci ligados al sexo (B, Choc, S) el par guardado es el del gallo (ZZ);
 * para la gallina se usa el primer alelo + W.
 */
(function (root) {
  const DATA = {};

  DATA.alleles = {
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

  DATA.loci = [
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

  DATA.defaultAllele = { C: 'C', I: 'i', E: 'E', Bl: 'bl', Lav: 'Lav', Mo: 'Mo', B: 'b', Choc: 'Ch', S: 's' };

  DATA.groups = [
    { id: 'todos', label: 'Todos' },
    { id: 'base', label: 'Base' },
    { id: 'blanco', label: 'Blancos' },
    { id: 'dilucion', label: 'Diluciones' },
    { id: 'patron', label: 'Patrones' },
    { id: 'perdiz', label: 'Perdiz' },
    { id: 'combo', label: 'Combinados' },
    { id: 'complejo', label: 'Complejos' },
  ];

  DATA.colors = [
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
  DATA.guide = {
    reading: [
      'Cada gen se escribe con dos alelos separados por «/»: uno del padre y otro de la madre. Ejemplo: <b>E/E</b> (negro), <b>Bl/bl⁺</b> (azul), <b>c/c</b> (blanco recesivo).',
      'El superíndice <b>+</b> marca el alelo silvestre (wildtype) o «normal» (el que no cambia el color). Las mayúsculas suelen ser dominantes; las minúsculas, recesivas.',
      'En los genes ligados al sexo (Z), el macho es <b>ZZ</b> (dos alelos) y la hembra es <b>ZW</b> (un solo alelo Z, el W no lleva información). Por eso escribimos <b>ch/W</b> o <b>B/W</b> en hembras.',
      '<b>Portador</b> = lleva un alelo recesivo que no se ve (p. ej. un negro Lav⁺/lav). <b>F1</b> = hijos del primer cruce; <b>F2</b> = hijos de cruzar F1 entre sí.',
      'Las probabilidades son las de cada huevo y se combinan multiplicando las de cada gen independiente. Con pocos pollitos la realidad puede alejarse mucho de los porcentajes.',
    ],
    white: {
      title: 'Blanco: ¿dominante o recesivo?',
      intro: 'A la vista son idénticos, pero se heredan de forma opuesta. El blanco estándar de exposición es <b>recesivo (c/c)</b>; el blanco dominante (<b>I</b>, gen PMEL17) aparece sobre todo en líneas de paint y en líneas cruzadas con Leghorn.',
      rows: [
        ['Genotipo', 'c/c (recesivo)', 'I/I (dominante)'],
        ['Fenotipo', 'Blanco puro', 'Blanco puro'],
        ['Blanco × blanco', '100 % blanco', '100 % blanco'],
        ['Blanco × negro', '100 % negros portadores de blanco (C⁺/c)', 'Si el blanco es I/I: 100 % I/i⁺, paint (blancos con manchas negras)'],
        ['Blanco × blanco (I/i⁺ × I/i⁺)', '—', '25 % I/I blanco, 50 % I/i⁺ paint, 25 % negro'],
        ['Qué lo delata', 'Cruce de prueba con negro: salen crías de color', 'Cruce de prueba con negro: salen blancas o con manchas'],
      ],
      note: 'El blanco recesivo tapa cualquier patrón (azul, gris perla, moteado, perdiz…): un blanco puede ser portador oculto de casi todo. El blanco dominante en heterocigosis (I/i⁺) apenas afecta al rojo (pueden asomar tonos rojizos, patrón «pyle») y es el genotipo que se selecciona como paint sobre base negra; en homocigosis I/I el blanco es casi total. Un solo pollito no basta para concluir un cruce de prueba: hacen falta varios descendientes.',
    },
    paint: {
      title: 'Dálmata / Paint: qué se sabe hoy',
      intro: 'El patrón paint (blanco con manchas negras) figura en el estándar del club alemán (SV) como <i>weiß-schwarzgefleckt</i> y en la columna alemana del directorio europeo (EE 2026); la ABA estadounidense reconoce el Paint barbado desde 2018. No hay estudios genéticos publicados sobre él; la hipótesis más aceptada hoy lo explica como <b>blanco dominante heterocigoto (I/i⁺)</b> sobre base negra.',
      sections: [
        {
          heading: 'La hipótesis principal: I/i⁺ sobre base negra',
          items: [
            'El gen del blanco dominante (<b>I</b>, PMEL17) en heterocigosis no elimina todo el pigmento negro: deja plumas o manchas negras sobre blanco. En una sedosa negra (E/E) con I/i⁺, la pluma sedosa convierte esas «fugas» en manchas más redondeadas: es el patrón que se selecciona como paint (en otras razas, el patrón equivalente se llama <i>Erminette</i>).',
            'Con ese modelo: blanco dominante I/I × negro i⁺/i⁺ → 100 % I/i⁺ (paint); paint × paint ≈ 50 % paint, 25 % blanco dominante I/I y 25 % negro; paint × negro ≈ 50 / 50.',
            'La propia autora del modelo, Sigrid van Dort, describía así los paints en 2022: «sedosas negras heterocigotas para el blanco dominante», y atribuye al gen I los agujeros de pigmento. Los criadores de EE. UU. lo resumen igual: paint = negro + un alelo I.',
          ],
        },
        {
          heading: 'Lo que se observa en los criaderos (van Dort, 2012–2014)',
          items: [
            '<b>Paint × paint</b> produce sobre todo paints de manchas pequeñas, algunos negros («black paint», a veces con plumas blancas) y de vez en cuando blancos casi sin manchas («few-spot»). No es un 50/25/25 exacto: la expresión de I/i⁺ es muy variable.',
            '<b>Paint × negro</b> se usa para mejorar tipo, alas y melanización; al mejorar la melanización suelen crecer las manchas.',
            '<b>Paint × blanco recesivo</b> de línea negra/plateada da paints de blanco más limpio y menos agujeros de pigmento.',
            'Los <b>agujeros de pigmento</b> (piel rosada, puntas de dedos e iris con zonas claras) son típicos de las líneas paint (también de negros procedentes de paint). Se pueden reducir seleccionando piel muy negra y sin agujeros.',
            'El <b>azul</b> en líneas paint produce «splash-paint» y manchas sucias: mejor evitarlo y no usar para cría los paints con aspecto de splash.',
          ],
        },
        {
          heading: 'Historia: del alelo hipotético Iᴾ a I/i⁺',
          items: [
            'En 2012 van Dort propuso que el paint era un alelo del locus del blanco dominante con dominancia incompleta (una hipótesis parecida al azul o al appaloosa), porque las líneas holandesas tenían White Leghorn en el pedigrí. Un cruce paint × perdiz no dio pyle, lo que parecía contradecir la explicación simple I/i⁺.',
            'En 2014 matizó que los paints de EE. UU. tienen un origen distinto del holandés y que la causa seguía siendo desconocida; en 2022 ya describe los paints como I/i⁺. Las versiones anteriores de esta web usaban el alelo hipotético Iᴾ; ahora el modelo usa directamente I/i⁺, que es la hipótesis con más apoyo.',
          ],
        },
      ],
      note: 'Sin estudio genético publicado, todo esto es un modelo de trabajo: úsalo como guía y anota tus propios resultados. El «few-spot» (casi blanco) no encaja como homocigoto distinto: van Dort observó que «se hereda como un paint normal», así que aquí se trata como un extremo fenotípico del paint y no se calcula.',
    },
    sexLinked: {
      title: 'Reglas de los genes ligados al sexo (Z)',
      items: [
        'En aves, el macho es <b>ZZ</b> y la hembra <b>ZW</b>. El padre siempre da un Z a cada hijo; la madre da Z o W (y eso decide el sexo).',
        'Por tanto, <b>las hijas heredan su único Z del padre</b> y lo expresan siempre, sea dominante o recesivo. La gallina nunca pasa un gen ligado al sexo a sus hijas (les da W), pero sí puede pasárselo a sus hijos varones, que reciben además el Z del padre.',
        'Ejemplo chocolate: un gallo chocolate (ch/ch) × gallina normal da <b>todas las hijas chocolate</b> y <b>todos los hijos portadores</b>. Al revés (gallo normal × gallina chocolate) no sale ningún chocolate.',
        'Ejemplo cuco: un gallo cuco (B/B) × gallina normal da <b>todas las crías cuco</b>; una gallina cuco × gallo normal da <b>50 % cuco</b> (solo los hijos varones, B/b⁺) y 50 % no cuco (las hijas).',
        'Ejemplo plata (S): gallo perdiz plateada × gallina perdiz → todo plateado; gallo perdiz × gallina plateada → hijos varones plateados (S/s⁺) e hijas doradas (s⁺/W).',
        'B, Choc y S están en el mismo cromosoma Z (genes CDKN2A, TYRP1 y SLC45A2). Esta web los calcula como independientes (buena aproximación si no combinas varios rasgos Z a la vez; si lo haces, la realidad puede desviarse por ligamiento).',
      ],
    },
    extraGenes: [
      { symbol: 'Co · Columbian', effect: 'Restringe el negro a cola/cuello y aclara el patrón; base de buff y de muchos patrones columbian (p. ej. buff columbian).' },
      { symbol: 'Db · Darkbrown', effect: 'Restringe el negro (sobre todo en machos) y colabora en buff, perdiz y patrones.' },
      { symbol: 'Mh · Mahogany', effect: 'Intensifica el dorado hacia rojo cobrizo; colabora en el rojo junto con intensificadores del rojo (rojo autosómico) y selección.' },
      { symbol: 'Pg · Pattern', effect: 'Ordena el pigmento en ribetes concéntricos (ribeteado/perdiz).' },
      { symbol: 'Ml · Melanotic', effect: 'Extiende y desplaza el negro a los bordes de la pluma (ribetes, jaspeado, mille fleur).' },
    ],
    extraNote: 'Estos genes modificadores (Co, Db, Mh, Pg, Ml), junto con la selección, construyen los colores complejos (buff, rojo, mille fleur…). No se calculan genotipo a genotipo en esta web: las fichas de esos colores son guías cualitativas.',
  };

  DATA.guide.glossary = [
    ['Genotipo / fenotipo', 'Conjunto de alelos que lleva un ave / aspecto que muestra (el color que se ve).'],
    ['Locus, alelo', 'Locus: lugar que ocupa un gen en el cromosoma. Alelo: cada versión de ese gen (p. ej. I o i⁺).'],
    ['Homocigoto / heterocigoto', 'Dos alelos iguales (E/E) / dos alelos distintos (E/eᵇ) para el mismo gen.'],
    ['Dominante / recesivo', 'El alelo que se expresa ya en heterocigosis / el que solo se ve en homocigosis (o con un solo Z en hembras).'],
    ['Portador', 'Ave que lleva un alelo recesivo oculto: no lo muestra, pero puede transmitirlo.'],
    ['F1 / F2', 'F1: hijos de un cruce. F2: hijos de cruzar los F1 entre sí.'],
    ['Ligado al sexo (Z)', 'Gen situado en el cromosoma Z. En aves el macho es ZZ y la hembra ZW: las hijas heredan su único Z del padre.'],
    ['Epistasis', 'Un gen tapa el efecto de otro. Ejemplo: c/c (blanco recesivo) oculta cualquier patrón.'],
    ['Pyle', 'Plumas de color salmón que asoman en el pecho de aves de base silvestre cuando actúa el blanco dominante en heterocigosis.'],
    ['Punteado (stippling)', 'Motas finas de pigmento oscuro en la pluma; típicas del pecho de la perdiz.'],
    ['Columbian', 'Patrón que restringe el negro a cuello y cola y aclara el resto; base del buff y de muchos patrones.'],
    ['Erminette', 'Patrón de plumas claras con motas oscuras típico de otras razas; es el equivalente del paint (I/i⁺) fuera de las sedosas.'],
    ['Agujeros de pigmento', 'Zonas sin melanina en piel, patas o iris; típicos (no exclusivos) del paint, cuco y moteado.'],
    ['Melanizador', 'Gen que extiende o concentra el negro (p. ej. Ml, melanotic).'],
    ['Hookless (h)', 'Gen recesivo del plumaje sedoso (PDSS2, cromosoma 3): h/h = plumaje sedoso; H/h y H/H = pluma lisa.'],
    ['Frizzle (F)', 'Gen de la pluma rizada (KRT75), autosómico de dominancia incompleta: F/f⁺ = rizada; F/F = doble rizada; f⁺/f⁺ = normal.'],
    ['Satin', 'Nombre de criadores para una sedosa de pluma lisa (H/_), sin plumaje sedoso; no es un color ni una raza reconocida.'],
    ['Doble rizada (F/F)', 'Homocigoto frizzle: rizado extremo con plumas frágiles y peor fertilidad; no se recomienda para cría.'],
  ];

  DATA.sources = [
    { label: 'Wikipedia · Solid white (chicken plumage)', url: 'https://en.wikipedia.org/wiki/Solid_white_(chicken_plumage)', note: 'Blanco dominante I y recesivo c; cita a Somes (1981) para la sedosa blanca como recesiva.' },
    { label: 'Wikipedia · Lavender (chicken plumage)', url: 'https://en.wikipedia.org/wiki/Lavender_(chicken_plumage)', note: 'Gen lav recesivo: reduce eumelanina y feomelanina (gris perla / lavanda).' },
    { label: 'Wikipedia · List of chicken colours', url: 'https://en.wikipedia.org/wiki/List_of_chicken_colours', note: 'Nombres estándar de colores y patrones (splash, moteado, chocolate…).' },
    { label: 'Wikipedia · Silkie (chicken breed)', url: 'https://en.wikipedia.org/wiki/Silkie_(chicken_breed)', note: 'Rasgos generales de la raza (plumón sedoso, polidactilia, piel negra). Sus recuentos de colores están desfasados: no usarlos.' },
    { label: 'Wikipedia (DE) · Vererbung von Farbe und Zeichnung beim Haushuhn', url: 'https://de.wikipedia.org/wiki/Vererbung_von_Farbe_und_Zeichnung_beim_Haushuhn', note: 'Fuente secundaria de apoyo: su serie del locus E está desfasada.' },
    { label: 'S. van Dort · Witch-hunt on pigment holes in Paint Silkies (2012)', url: 'https://www.chickencolours.com/wp-content/uploads/2019/12/Pigment-holes-Paint-Silkies.pdf', note: 'Agujeros de pigmento, primera hipótesis sobre el paint (alelo del blanco dominante), cuco y piel.' },
    { label: 'S. van Dort · Paint Silkies: learn from USA breeders (2014)', url: 'https://www.chickencolours.com/wp-content/uploads/2019/12/Translation-Dutch-paint-articleX.pdf', note: 'Experiencias de cría: paint × paint, paint × negro, paint × blanco recesivo, black paints, few-spot, azul en paint.' },
    { label: 'S. van Dort · Sex-linked dilution & barred/cuckoo (2022)', url: 'https://www.chickencolours.com/wp-content/uploads/2022/09/Sex-linked-dilute-barred-cuckoo.pdf', note: 'Revisión de genes ligados al Z y su expresión en sedosas (B, id+).' },
    { label: 'S. van Dort · Dominant white off-colour (2022)', url: 'https://www.chickencolours.com/wp-content/uploads/2022/11/Website-Dominant-white-champagne-off-colour.pdf', note: 'Efectos de I en heterocigosis y homocigosis; fugas de color en sedosas I/i⁺ (paint).' },
    { label: 'S. van Dort · The explanation of mottled (2022)', url: 'https://www.chickencolours.com/wp-content/uploads/2022/10/Explanation-of-mottled.pdf', note: 'Gen EDNRB2; el moteado no es un «gris por edad»: depende de la expresión génica y de las mudas.' },
    { label: 'S. van Dort · On wildtype Asiatic partridge (2022)', url: 'https://www.chickencolours.com/wp-content/uploads/2022/09/eb-Asiatic-wildtype-partridge.pdf', note: 'Base eᵇ (perdiz) frente a e⁺ y herencia ligada al sexo del gen S (plata).' },
    { label: 'S. van Dort · On id+, B and Fm (2024)', url: 'https://www.chickencolours.com/wp-content/uploads/2024/05/B-id-Fm-freckles.pdf', note: 'Cómo B (cuco) bloquea id+ y explica la piel clara y la cresta roja de las sedosas cuco.' },
    { label: 'S. van Dort · Seven ways to make buff (2025)', url: 'https://www.chickencolours.com/wp-content/uploads/2025/02/7-x-buff-vDort-7-2-25.pdf', note: 'Las siete rutas del buff; en sedosas, buffs de base perdiz (gold) o mixtos eᵇ/eᵂʰ.' },
    { label: 'S. van Dort · Chocoholics', url: 'https://www.chickencolours.com/wp-content/uploads/2019/12/Chocoholics-ENG.pdf', note: 'Chocolate recesivo ligado al sexo (choc): genotipos y herencia.' },
    { label: 'S. van Dort · Sweet chickens are white (2014)', url: 'https://www.chickencolours.com/wp-content/uploads/2019/12/Sweet-chickens-are-white.pdf', note: 'PMEL17: blanco dominante I/I e I/i⁺, dun (Iᴰ) y smoky.' },
    { label: 'S. van Dort · Índice de artículos (chickencolours.com)', url: 'https://www.chickencolours.com/index.php/articles/', note: 'Recopilación de artículos de genética de colores y sedosas.' },
    { label: 'Kippenjungle · Genetics of chicken colours (Henk Meijers)', url: 'https://kippenjungle.nl/basisEN.htm', note: 'Bases de genética de colores: locus E, diluyentes, blanco dominante, moteado, chocolate, tabla de combinaciones.' },
    { label: 'Kippenjungle · Chicken Calculator', url: 'https://kippenjungle.nl/kruising.html', note: 'Calculadora de referencia usada para contrastar genotipos y fenotipos.' },
    { label: 'Chicken Color Standards · Chicken Colour Genetics', url: 'https://chickencolorstandards.com/chicken-colour-genetics.html', note: 'Serie del locus E, herencia ligada al sexo, moteado, chocolate y mille fleur.' },
    { label: 'Chicken Color Standards · Sex-Linked Colour Genes', url: 'https://chickencolorstandards.com/sex-linked-traits.html', note: 'B (CDKN2A), S (SLC45A2) y Choc (TYRP1) en el cromosoma Z.' },
    { label: 'Sonderverein Seidenhühner · Estándar de la raza (SV)', url: 'https://www.sv-silkiespolands.de/betreute-rassen/seidenh%C3%BChner/', note: '12 Farbenschläge, incluidos weiß-schwarzgefleckt y schokoladenbraun; excepciones de piel/cara para chocolates, cucos y blancos con manchas.' },
    { label: 'Entente Européenne · Verzeichnis R&F Grosshühner 2026', url: 'https://entente-ee.eu/wp-content/uploads/EE-Verzeichnis-RF-Grosshuhner-2026.xlsx', note: 'Directorio europeo 2026: Alemania/Luxemburgo 12 colores grandes; España 10 (azul, leonada, cuco, gris perla, roja, negra, gris plateada, splash, blanca, dorada oscura).' },
    { label: 'Entente Européenne · Verzeichnis R&F Zwerghühner 2026', url: 'https://entente-ee.eu/wp-content/uploads/EE-Verzeichnis-RF-Zwerghuhner-2026-1.xlsx', note: 'Directorio europeo 2026 de enanos: España 7 (azul, amarillo, gris perla, negro, plata aperdizado, blanco, aperdizado).' },
    { label: 'BDRG · Rassen- und Farbenschläge-Verzeichnis 2024', url: 'https://bdrg.de/media/docs/Satzung_11_KA_Rassen-_und_Farbenschlaege-Verzeichnis_2024.pdf', note: 'Listado oficial alemán 2024: 11 colores grandes (con schokoladenbraun, sin weiß-schwarzgefleckt) y 8 enanos.' },
    { label: 'American Poultry Association · Accepted Breeds & Varieties', url: 'https://www.amerpoultryassn.com/accepted_breeds_varieties.php', note: 'APA: 8 colores barbados (incluye Self Blue y Gray = perdiz plateada) y 6 sin barba; sin Paint.' },
    { label: 'American Bantam Association · Active Breed & Variety List (2021)', url: 'https://www.bantamclub.com/s/Active-Breed-Variety-list-March-2021.pdf', note: 'ABA: incluye Silkie Paint (Bearded), aceptada en enero de 2018.' },
    { label: 'Li et al. (2019) · TYRP1 y el color chocolate', url: 'https://doi.org/10.1111/pcmr.12753', note: 'Mutación missense ligada al Z que diluye la eumelanina (chocolate).' },
    { label: 'Li et al. (2026) · EDNRB2 y el moteado', url: 'https://doi.org/10.1002/age.70168', note: 'Heterogeneidad genética del moteado: varias mutaciones en EDNRB2.' },
    { label: 'Cluckin · The Paint Silkie (fuente de criadores)', url: 'https://cluckin.net/the-paint-silkie.html', note: 'Evidencia secundaria: paint = I/i⁺ sobre base negra; patrón Erminette E/E Ml/Ml I/i⁺; paint × paint 50/25/25.' },
    { label: 'BackYard Chickens · Recessive and dominant white in Silkies (2025)', url: 'https://www.backyardchickens.com/threads/recessive-and-dominant-white-in-silkies.1680261/', note: 'Evidencia secundaria de criadores sobre blanco recesivo y dominante en sedosas.' },
    { label: 'S. van Dort · On silkied, the simple molecular story (2022)', url: 'https://www.chickencolours.com/wp-content/uploads/2022/10/SILKIED-the-molecular-story-1.pdf', note: 'Plumaje sedoso recesivo (h, hookless) por mutación cis-reguladora de PDSS2: h/h sedoso, H/h y H/H liso; plumón igual en todos los pollitos.' },
    { label: 'S. van Dort · Frizzle and ingrown beard hairs (2013–2022)', url: 'https://www.chickencolours.com/wp-content/uploads/2022/11/Frizzle-and-ingrown-beard-hairs-2.pdf', note: 'F autosómico de dominancia incompleta (KRT75); efectos del F/F (plumas frágiles, metabolismo, fertilidad); plumón normal en pollitos rizados.' },
    { label: 'Feng et al. (2014) · PDSS2 y el plumaje sedoso', url: 'https://doi.org/10.1371/journal.pgen.1004576', note: 'Mutación cis-reguladora de PDSS2 (cromosoma 3): h/h = plumaje sedoso; H/h y H/H = pluma lisa.' },
    { label: 'Ng et al. (2012) · KRT75 y la pluma rizada (frizzle)', url: 'https://doi.org/10.1371/journal.pgen.1002748', note: 'Deleción de 69 pb en KRT75 causa el frizzle: F es de dominancia incompleta; F/F tiene plumas quebradizas.' },
    { label: 'Wikipedia · Frizzle (chicken plumage)', url: 'https://en.wikipedia.org/wiki/Frizzle_(chicken_plumage)', note: 'El frizzle no es una raza sino un tipo de plumaje; en sedosas se llama a veces «Sizzle»; gen KRT75.' },
    { label: 'Wikipedia · Frizzle (chicken breed)', url: 'https://en.wikipedia.org/wiki/Frizzle_(chicken_breed)', note: 'La raza Frizzle europea no es la sedosa rizada; F/f⁺ × F/f⁺ da 1:2:1 (normal : rizada : sobre-rizada).' },
  ];

  /* ====================================================================== *
   *  VARIANTES DE PLUMAJE: rizada (frizzle) y satin (pluma lisa)
   *  Genes autosómicos independientes del color y del sexo:
   *  H (hookless/PDSS2, recesivo): h/h = plumaje sedoso; H/_ = pluma lisa.
   *  F (frizzle/KRT75, dominancia incompleta): f/f normal; F/f rizada; F/F doble rizada.
   * ====================================================================== */
  DATA.plumageLoci = [
    { key: 'H', name: 'H · Plumaje sedoso (hookless / PDSS2)', type: 'auto', summary: 'Recesivo: h/h = plumaje sedoso (silkie); H/h y H/H = pluma lisa (aspecto satin). H/h porta h sin mostrarlo.' },
    { key: 'F', name: 'F · Rizado / Frizzle (KRT75)', type: 'auto', summary: 'Dominancia incompleta: f⁺/f⁺ normal · F/f⁺ rizada · F/F doble rizada (rizado extremo, plumas frágiles y peor fertilidad).' },
  ];

  DATA.plumage = {
    types: [
      { id: 'sedosa', name: 'Sedosa normal', label: 'Sedosa normal (h/h · f⁺/f⁺)', desc: 'Plumaje sedoso típico, sin frizzle.', badges: ['h/h', 'f⁺/f⁺'], H: ['h', 'h'], F: ['f', 'f'], swatch: 'sedosa' },
      { id: 'rizada', name: 'Sedosa rizada', label: 'Sedosa rizada (h/h · F/f⁺)', desc: 'Plumaje sedoso + frizzle en heterocigosis (recomendada).', badges: ['Frizzle · «Sizzle»', 'F/f⁺'], H: ['h', 'h'], F: ['F', 'f'], swatch: 'rizada' },
      { id: 'doble', name: 'Doble rizada', label: 'Doble rizada (h/h · F/F) ⚠', desc: 'F/F: rizado extremo, plumas frágiles; no recomendada para cría.', badges: ['F/F', 'No recomendada'], H: ['h', 'h'], F: ['F', 'F'], swatch: 'doble' },
      { id: 'satin', name: 'Satin', label: 'Satin (H/H · f⁺/f⁺)', desc: 'Sedosa de pluma lisa, sin plumaje sedoso.', badges: ['Pluma lisa', 'H/H'], H: ['H', 'H'], F: ['f', 'f'], swatch: 'satin' },
      { id: 'satin-portadora', name: 'Satin portadora', label: 'Satin portadora de sedosa (H/h · f⁺/f⁺)', desc: 'Pluma lisa, pero transmite el alelo h (plumaje sedoso).', badges: ['Pluma lisa', 'H/h · porta h'], H: ['H', 'h'], F: ['f', 'f'], swatch: 'satin' },
      { id: 'satin-rizada', name: 'Satin rizada', label: 'Satin rizada (H/H · F/f⁺)', desc: 'Pluma lisa + frizzle; variante poco común.', badges: ['Pluma lisa + frizzle', 'F/f⁺'], H: ['H', 'H'], F: ['F', 'f'], swatch: 'satin-rizada' },
    ],
    cards: [
      {
        id: 'rizada', kind: 'rizada',
        name: 'Sedosa rizada', alias: 'Frizzle Silkie · Sizzle · Frisada',
        badges: ['Variante de plumaje', 'Frizzle F/f⁺', 'No es un color'],
        geno: 'h/h · F/f⁺',
        tagline: 'Plumaje sedoso + gen frizzle en heterocigosis: plumas rizadas hacia fuera.',
        description: 'No es una raza ni un color: es una sedosa con el gen frizzle (F, KRT75) en heterocigosis. El plumón de pollito es normal y el rizado aparece con las primeras plumas de verdad; como la sedosa ya tiene plumaje sedoso (h/h), el resultado se ve más blando y despeinado que en otras razas. En inglés se le llama a veces «Sizzle» (Silkie + Frizzle).',
        howTo: [
          'Rizada (F/f⁺) × sedosa normal (f⁺/f⁺) → 50 % rizadas (F/f⁺) y 50 % normales (f⁺/f⁺). Es el cruce recomendado: basta una dosis de F.',
          'Rizada × rizada → 25 % normal, 50 % rizada y 25 % doble rizada (F/F); no conviene, porque F/F tiene plumas frágiles y problemas asociados.',
          'El color es independiente: puedes tener negra, azul, paint, perdiz… rizada. Combínalo con la calculadora de colores.',
          'Selecciona siempre por tipo y plumaje (cuerpo redondeado, cresta, cinco dedos) además del rizo; el frizzle no debe servir para tapar defectos de tipo.',
        ],
        gotcha: 'El frizzle es de dominancia incompleta y tiene efectos pleiotrópicos: F/F (doble rizada) tiene rizado extremo, plumas que se rompen con facilidad, metabolismo acelerado, menos grasa, madurez sexual más lenta y menor fertilidad. Evita emparejar dos rizadas. Además el frizzle cambia la estructura de la pluma y puede alterar cómo se ven los patrones (paint, cuco, moteado). No está reconocida como variedad de sedosa en EE, APA, PCGB ni ABA: los estándares exigen plumaje sedoso.',
      },
      {
        id: 'satin', kind: 'satin',
        name: 'Sedosa satin', alias: 'Satin Silkie · Pluma lisa · Satinada',
        badges: ['Variante de plumaje', 'Pluma lisa (H/_)', 'No es un color'],
        geno: 'H/H o H/h · f⁺/f⁺',
        tagline: 'Una sedosa sin plumaje sedoso: plumas lisas y brillantes, con el dibujo mucho más marcado.',
        description: 'Tampoco es una raza ni un color: es una sedosa (piel negra, cresta, cinco dedos, cuerpo redondeado) que no expresa el plumaje sedoso. El plumaje sedoso es recesivo (hookless, h; gen PDSS2): h/h = sedosa normal; H/h y H/H = pluma lisa, y a simple vista H/h y H/H son iguales (H/h transmite h sin mostrarlo). Las líneas satin suelen partir de cruzar una sedosa con otra raza de pluma lisa y volver a sedosa mediante retrocruces, seleccionando el tipo sedosa con pluma lisa.',
        howTo: [
          'Satin H/H × satin H/H → 100 % pluma lisa (satin).',
          'Satin H/h × satin H/h → 75 % pluma lisa (1/3 H/H y 2/3 H/h) y 25 % sedosa h/h. Por eso dos satin que parecen iguales pueden dar sedosas de plumón.',
          'Satin H/H × sedosa normal h/h → 100 % pluma lisa H/h: aspecto satin, todos portadores de sedosa. F1 × F1 → 25 % sedosa h/h, 50 % H/h y 25 % H/H.',
          'El plumaje no cambia el color: una satin negra × sedosa negra da crías negras; solo cambia el tipo de pluma.',
        ],
        gotcha: 'Los estándares de la sedosa exigen plumaje sedoso: una sedosa de pluma lisa no se presenta como sedosa en exposición, y «satin silkie» no es una variedad reconocida por la EE, APA, PCGB ni ABA (el «Gray» de la APA es un color, la perdiz plateada, no un plumaje). El término «satin» es de criadores y describe la pluma lisa brillante; a veces se usa de forma imprecisa para cruces con brillo.',
      },
    ],
    guide: {
      title: 'Plumaje: rizada y satin',
      intro: 'El color y el plumaje se heredan por separado. La sedosa de exposición es h/h (plumaje sedoso recesivo, gen hookless/PDSS2) y f⁺/f⁺ (sin frizzle). Las dos variantes más conocidas son la rizada (frizzle) y la satin (pluma lisa).',
      sections: [
        {
          heading: 'Rizada (frizzle): F, KRT75',
          items: [
            'El gen frizzle F es autosómico de dominancia incompleta: F/f⁺ = rizada; F/F = doble rizada (rizado extremo, plumas frágiles y más problemas); f⁺/f⁺ = normal. Procede de una mutación en KRT75 (queratina) que afecta al raquis de la pluma.',
            'En las sedosas se combina con h/h: el plumaje sigue siendo sedoso, pero rizado. En inglés se le llama a veces «Sizzle».',
            'Cría recomendada: rizada F/f⁺ × normal f⁺/f⁺ → 50 % rizadas y 50 % normales. Rizada × rizada → 25 % doble rizada F/F, que no debe usarse para cría.',
            'Es una variante de plumaje, no una raza: la «Frizzle breed» europea es otra cosa (pluma rizada sobre plumaje normal y cresta simple). Tampoco es un color: el frizzle puede aparecer sobre cualquier color.',
          ],
        },
        {
          heading: 'Satin: pluma lisa en una sedosa (H/_)',
          items: [
            'El plumaje sedoso es recesivo (h, hookless; PDSS2): h/h = plumaje sedoso; H/h y H/H = pluma lisa, indistinguibles a la vista (H/h porta h).',
            'Una «satin silkie» es una sedosa H/_ : conserva piel negra, cresta, cinco dedos y tipo sedosa, pero tiene plumas lisas y brillantes, y los patrones de color se ven más marcados.',
            'Satin H/H × satin H/H → 100 % pluma lisa; satin H/h × satin H/h → 75 % pluma lisa y 25 % sedosas h/h. Satin H/H × sedosa h/h → 100 % pluma lisa H/h portadora; su F2 da 25 % sedosas h/h.',
            'Tampoco es una raza ni un color reconocidos: es una variante de plumaje de criadores. No confundir con el color «Gray» de la APA (= perdiz plateada) ni con «satin» como simple brillo.',
          ],
        },
      ],
      note: 'El color y el plumaje se heredan de forma independiente (genes en cromosomas distintos): la calculadora de plumaje se usa aparte de la calculadora de colores y los porcentajes se multiplican si combinas ambos rasgos. Como siempre, con pocos pollitos la realidad puede alejarse mucho de los porcentajes.',
    },
    note: 'No se han encontrado fotos libres verificadas de sedosas rizadas ni satin para publicar aquí: las ilustraciones son esquemáticas (no son fotos). Si tienes una foto propia con licencia libre, se puede añadir.',
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
  else root.SILKIE_DATA = DATA;
})(typeof self !== 'undefined' ? self : this);
