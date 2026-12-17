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
    I:    { I:  { label: 'I' },  P:  { label: 'Iᴾ' }, i: { label: 'i⁺' } },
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
    { key: 'I', name: 'I · Inhibidor (PMEL17)', short: 'I · Inhibidor', type: 'auto', summary: 'I/I blanco dominante · I/i⁺ blanco con motas · Iᴾ/i⁺ paint (modelo) · i⁺/i⁺ normal.', alleles: ['I', 'P', 'i'] },
    { key: 'E', name: 'E · Extensión del negro', short: 'E · Extensión', type: 'auto', summary: 'E (negro extendido) > eᵂʰ (trigueño/wheaten) > eᵇ (perdiz/partridge).', alleles: ['E', 'eWh', 'eb'] },
    { key: 'Bl', name: 'Bl · Azul', short: 'Bl · Azul', type: 'auto', summary: 'Dominancia incompleta: Bl/bl⁺ azul · Bl/Bl splash · bl⁺/bl⁺ normal.', alleles: ['Bl', 'bl'] },
    { key: 'Lav', name: 'Lav · Perlgrau (lavanda)', short: 'Lav · Perlgrau', type: 'auto', summary: 'Recesivo: lav/lav diluye negro → gris azulado y dorado → crema.', alleles: ['Lav', 'lav'] },
    { key: 'Mo', name: 'Mo · Moteado', short: 'Mo · Moteado', type: 'auto', summary: 'Recesivo: mo/mo pone puntas blancas; se acentúa con las mudas.', alleles: ['Mo', 'mo'] },
    { key: 'B', name: 'B · Cuco / Barrado (Z)', short: 'B · Cuco (Z)', type: 'z', summary: 'Dominante ligado al sexo: B = barrado; en sedosas quita la piel negra (cresta roja).', alleles: ['B', 'b'] },
    { key: 'Choc', name: 'Choc · Chocolate (Z)', short: 'Choc · Chocolate', type: 'z', summary: 'Recesivo ligado al sexo: machos ch/ch, hembras ch/W.', alleles: ['Ch', 'ch'] },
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
      description: 'Gen I (inhibidor del negro, PMEL17). En homocigosis I/I el plumaje es blanco sólido (también inhibe el pigmento rojo). En heterocigosis I/i⁺ solo inhibe el negro: quedan plumas o motas negras sobre blanco.',
      howTo: [
        'Blanco dominante (I/I) × blanco dominante → 100 % blanco dominante.',
        'Blanco dominante (I/I) × negro → 100 % I/i⁺: blancos con motas negras (modelo clásico).',
        'I/i⁺ × I/i⁺ → 25 % I/I blanco, 50 % I/i⁺ con motas, 25 % negro.',
        'Cruce de prueba con negro: si salen crías blancas o con motas → dominante; si salen de color → recesivo.',
      ],
      gotcha: 'A la vista es igual que el blanco recesivo. En sedosas el blanco de exposición suele ser recesivo (c/c); el dominante aparece en líneas con sangre Leghorn. El «blanco con motas» I/i⁺ se parece al paint, pero no es la misma cosa.',
    },
    {
      id: 'blanco-motas', name: 'Blanco con motas', alias: 'I/i⁺ · heterocigoto dominante', group: 'blanco', model: 'modeled',
      badges: ['Dominante (heterocigoto)', 'I/i⁺', 'No estándar'],
      genotype: { I: ['I', 'i'] },
      tagline: 'I/i⁺: heterocigoto del blanco dominante. No es una variedad estándar.',
      description: 'Resultado clásico de cruzar blanco dominante (I/I) con negro: blanco con motas o plumas negras dispersas. El gen I no suprime el rojo, así que en bases con rojo pueden asomar tonos rojizos.',
      howTo: [
        'I/i⁺ × I/i⁺ → 25 % blanco dominante, 50 % blanco con motas, 25 % negro.',
        'I/i⁺ × negro → 50 % blanco con motas, 50 % negro.',
        'Si buscas un patrón tipo dálmata, selecciona los ejemplares con motas más definidas… pero el paint auténtico probablemente no es este gen.',
      ],
      gotcha: 'Se parece al paint/dálmata, pero su herencia es la del blanco dominante. Si tu objetivo es paint, no uses este cruce como sustituto.',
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
      id: 'perlgrau', name: 'Perlgrau', alias: 'Lavanda · Lavender · Self blue', group: 'dilucion', model: 'modeled',
      badges: ['Recesivo', 'lav/lav'],
      genotype: { Lav: ['lav', 'lav'] },
      tagline: 'lav/lav: dilución recesiva que aclara negro y rojo.',
      description: 'También llamado lavanda o self blue. El gen recesivo lav aclara el negro a gris azulado pálido y el dorado a crema/isabel. Es recesivo: solo se ve en homocigosis lav/lav.',
      howTo: [
        'Perlgrau × perlgrau → 100 % perlgrau.',
        'Perlgrau × negro (no portador) → 100 % negros, todos portadores Lav⁺/lav.',
        'Portador × portador → 25 % perlgrau.',
        'Perlgrau × negro portador → 50 % perlgrau.',
        'Sin dos portadores: cría F1 negros portadores y crúzalos entre sí.',
      ],
      gotcha: 'El portador no se distingue a simple vista del negro. No confundir con azul: el azul es dominante incompleto (Bl) y se ve ya en heterocigosis; el perlgrau es recesivo (lav/lav).',
    },
    {
      id: 'chocolate', name: 'Chocolate', alias: 'Schokoladenbraun · Chocolate · Bronze', group: 'dilucion', model: 'modeled',
      badges: ['Recesivo', 'Ligado al sexo (Z)', 'ch'],
      genotype: { Choc: ['ch', 'ch'] },
      tagline: 'Gen recesivo ligado al sexo (Z): ch.',
      description: 'Marrón chocolate uniforme; en la sedosa chocolate el estándar alemán admite piel y cara parduzcas en lugar del negro azulado habitual. El gen ch está en el cromosoma Z y es recesivo: los machos necesitan dos dosis (ch/ch); las hembras, una sola (ch/W) porque solo tienen un Z.',
      howTo: [
        'Chocolate × chocolate → 100 % chocolate.',
        'Gallo chocolate × gallina normal → TODAS las hijas son chocolate (50 % de la descendencia); los hijos salen negros portadores (Ch⁺/ch).',
        'Gallo normal × gallina chocolate → ningún hijo chocolate: los machos son portadores Ch⁺/ch y las hembras normales.',
        'Gallo chocolate × gallina portadora Ch⁺/ch → 50 % chocolate en machos y 50 % en hembras.',
      ],
      gotcha: 'Por ir en Z, el chocolate se transmite «al revés» que en los genes autosómicos: las hijas lo heredan siempre del padre. No confundir con el alelo dun (Iᴰ) del locus blanco dominante, que da un chocolate grisáceo en otras razas.',
    },

    /* ------------------------------------------------------------- PATRONES */
    {
      id: 'cuco', name: 'Cuco', alias: 'gesperbert · Cuckoo · Barrado', group: 'patron', model: 'modeled',
      badges: ['Dominante', 'Ligado al sexo (Z)', 'B'],
      genotype: { B: ['B', 'B'] },
      tagline: 'Gen B, dominante ligado al sexo (Z): barrado transversal.',
      description: 'Barrado transversal claro-oscuro («cuckoo»). B es dominante y está en el Z: gallo B/B = cuco claro, B/b⁺ = cuco oscuro; gallina B/W = cuco. Además, en la sedosa B inhibe la pigmentación negra de piel y cresta: las cuco tienen cresta roja y piel clara, por eso el estándar se lo permite.',
      howTo: [
        'Gallo cuco (B/B) × gallina no cuco → 100 % cuco: hijos B/b⁺ (cuco oscuro) e hijas B/W (cuco).',
        'Gallina cuco × gallo no cuco → 50 % cuco: los hijos varones heredan su B (B/b⁺) y salen cuco; las hijas heredan el Z del padre (sin B) y no son cuco.',
        'Cuco × cuco → 100 % cuco.',
        'Cuco oscuro (gallo B/b⁺) × gallina no cuco → 50 % cuco, 50 % no cuco en ambos sexos.',
      ],
      gotcha: 'La dirección del cruce importa: el gen B de la gallina pasa a sus hijos varones, pero no a sus hijas (que heredan el Z del padre). Las cuco no tienen la piel negra típica de la sedosa; es genética, no un defecto.',
    },
    {
      id: 'moteado', name: 'Moteado', alias: 'Getupft · Mottled', group: 'patron', model: 'modeled',
      badges: ['Recesivo', 'mo/mo'],
      genotype: { Mo: ['mo', 'mo'] },
      tagline: 'mo/mo: puntas blancas que crecen con las mudas.',
      description: 'El gen recesivo mo (EDNRB2) interrumpe temporalmente el pigmento en la punta de cada pluma: salen plumas negras con punta blanca. Con las mudas el moteado se hace más blanco y extenso. Existe en base negra, azul o perdiz (mille fleur).',
      howTo: [
        'Moteado × moteado → 100 % moteado.',
        'Moteado × negro (no portador) → 100 % negros portadores Mo⁺/mo.',
        'Portador × portador → 25 % moteado.',
        'Moteado × portador → 50 % moteado.',
      ],
      gotcha: 'Los jóvenes casi no muestran moteado; algunos portadores Mo⁺/mo pueden mostrar un moteado tenue de jóvenes que desaparece tras la muda (no los descartes hasta el plumaje adulto). No confundir con paint: el moteado es recesivo y da puntas blancas; el paint da manchas negras sobre blanco.',
    },
    {
      id: 'paint', name: 'Paint · Dálmata', alias: 'Weiß-schwarzgefleckt · Paint · Dálmata', group: 'patron', model: 'modeled', caveat: 'paint',
      badges: ['Genética no resuelta', 'Modelo aprox.', 'Iᴾ/i⁺'],
      genotype: { I: ['P', 'i'] },
      tagline: 'Blanco con manchas negras. Variedad incluida en el estándar alemán; su gen sigue sin identificarse.',
      description: 'Reconocida en el estándar alemán como weiß-schwarzgefleckt y muy popular en EE. UU. como Paint; «dálmata» es el nombre coloquial. Es blanco con manchas negras bien delimitadas, repartidas por el cuerpo. No es splash (manchas azuladas) ni moteado (puntas blancas).',
      howTo: [
        'Paint × paint → la mayoría paints de manchas pequeñas + algunos negros («black paint», a veces con alguna pluma blanca) + algún blanco casi sin manchas («few-spot»).',
        'Paint × negro → paints y negros; se usa para mejorar tipo, alas y melanización (piel y patas más negras).',
        'Paint × blanco recesivo de línea negra/plateada → paints de blanco más limpio y menos agujeros de pigmento (siempre que el blanco no aporte defectos).',
        'Para manchas más grandes: «black paint» de buena calidad × paint, o seleccionar los paints más manchados.',
        'Evitar cruzar con azul: produce splash-paint y patrones sucios.',
      ],
      gotcha: 'Los paints suelen tener «agujeros de pigmento»: motas rosadas en piel y puntas de dedos, e iris con zonas claras. Forman parte del patrón y se pueden reducir seleccionando (piel muy negra, sin agujeros). La herencia exacta no está resuelta: los porcentajes de la calculadora son un modelo simplificado.',
    },
    {
      id: 'paint-few', name: 'Paint few-spot', alias: 'Pocas manchas · Solid white paint', group: 'patron', model: 'modeled', caveat: 'paint',
      badges: ['Genética no resuelta', 'Modelo aprox.', 'Iᴾ/Iᴾ'],
      genotype: { I: ['P', 'P'] },
      tagline: 'Paint homocigoto en el modelo: casi blanco, con una mancha mínima.',
      description: 'Los criadores lo llaman «solid white paint» o «few-spot» (por analogía con la raza Appaloosa). Es un paint casi totalmente blanco, con una o muy pocas plumas negras. En el modelo de dominancia incompleta sería Iᴾ/Iᴾ.',
      howTo: [
        'Paint × paint ≈ 25 % few-spot (modelo).',
        'Few-spot × paint ≈ 50 % paint / 50 % few-spot (modelo).',
        'Su herencia observada «es como la de un paint normal» según van Dort: tómalo como orientación, no como regla.',
      ],
      gotcha: 'No hay datos suficientes para proporciones fiables; es un fenotipo extremo del complejo paint.',
    },

    /* ---------------------------------------------------------------- PERDIZ */
    {
      id: 'perdiz', name: 'Perdiz', alias: 'Wildfarbig · Partridge', group: 'perdiz', model: 'modeled',
      badges: ['Recesivo en E', 'eᵇ/eᵇ'],
      genotype: { E: ['eb', 'eb'] },
      tagline: 'eᵇ/eᵇ: base «partridge» dorada, con punteado negro (stippling).',
      description: 'Base perdiz (eᵇ/eᵇ, antes partridge/brown): la gallina muestra el pecho moteado de negro en vez de salmón; el gallo es tipo silvestre (wildtype) con más jaspeado. En sedosas el estándar alemán lo llama wildfarbig; el patrón fino (ribetes, jaspeado) depende de Pg, Ml, Co y de la selección.',
      howTo: [
        'Perdiz × perdiz → 100 % perdiz (si son puros).',
        'Negro × perdiz → F1 negros E/eᵇ portadores; F1 × F1 → 25 % perdiz, 50 % negros portadores, 25 % negros.',
        'Perdiz × perdiz plateada → depende del sexo: gallo perdiz × gallina plateada → 50 % perdiz plateada (hijos varones) y 50 % perdiz dorada (hijas); gallo plateado × gallina perdiz → 100 % perdiz plateada.',
      ],
      gotcha: 'eᵇ es recesivo frente a E (negro) y eᵂʰ (trigueño), por eso los F1 de negro × perdiz son negros. El patrón exacto de la perdiz sedosa no es de un solo gen: es una base + modificadores.',
    },
    {
      id: 'perdiz-plata', name: 'Perdiz plateada', alias: 'Silber-wildfarbig · Silver partridge', group: 'perdiz', model: 'modeled',
      badges: ['Recesivo en E', 'eᵇ/eᵇ + S', 'Ligado al sexo (Z)'],
      genotype: { E: ['eb', 'eb'], S: ['S', 'S'] },
      tagline: 'eᵇ/eᵇ + S: perdiz con el dorado cambiado a plata.',
      description: 'Igual que la perdiz, pero el gen dominante S (silver), ligado al sexo (Z), cambia el dorado por blanco/plata. En el estándar alemán: silber-wildfarbig.',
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
      description: 'Combinación de la dilución azul y el chocolate ligado al sexo: un tono malva-grisáceo. No es una variedad reconocida en todos los estándares; aparece al combinar líneas azules y chocolates.',
      howTo: [
        'Mauve × mauve → 25 % chocolate, 50 % mauve, 25 % splash chocolate (modelo).',
        'Azul × chocolate: el resultado depende del sexo de los padres y de qué portadores haya; lo más fácil es partir de mauve o de un azul portador de chocolate.',
        'Para conseguir un macho mauve hace falta que la madre sea chocolate (ch/W) y el padre sea chocolate o portador (ch/ch o Ch⁺/ch), y que además se herede el gen azul (Bl) en dosis única.',
      ],
      gotcha: 'Depende de dos genes (Bl y choc) y del sexo; los porcentajes varían mucho según la dirección del cruce. No confundir «mauve» con «dun» (Iᴰ), que es otro gen.',
    },

    /* -------------------------------------------------------------- COMPLEJOS */
    {
      id: 'buff', name: 'Buff · Gelb', alias: 'Gelb · Buff · Amarillo', group: 'complejo', model: 'manual',
      genotype: null,
      genotypeText: 'eᵂʰ/eᵂʰ · Co/Co · Db/Db (± dilución)',
      badges: ['Complejo', 'Orientativo'],
      tagline: 'Amarillo trigo uniforme; color de selección, no de un solo gen.',
      description: 'El buff/gelb de la sedosa se construye sobre la base trigueña (eᵂʰ) con Columbian (Co) y Darkbrown (Db), más factores de dilución que aún no están del todo identificados. Los mejores buff se obtienen seleccionando líneas puras.',
      howTo: [
        'Buff × buff de línea pura → buff.',
        'Negro × buff → F1 negros (E/eᵂʰ) portadores; en F2 puede aparecer buff/trigueño tras segregar Co, Db y las diluciones, en proporción baja y variable.',
        'En la práctica el buff se mejora cruzándolo con buff de calidad; usar negro solo para corregir defectos concretos (alas, tipo) y volver a buff.',
      ],
      gotcha: 'No hay proporciones fiables: el fenotipo buff no está explicado del todo. La calculadora no lo incluye; esta ficha es una guía cualitativa.',
    },
    {
      id: 'rojo', name: 'Rojo', alias: 'Rot · Red', group: 'complejo', model: 'manual',
      genotype: null,
      genotypeText: 'eᵂʰ/eᵂʰ · Co/Co · Db/Db · Mh/Mh (+ melanizadores)',
      badges: ['Complejo', 'Orientativo'],
      tagline: 'Rojo intenso uniforme (Rot en el estándar alemán).',
      description: 'Base trigueña (eᵂʰ) con Columbian, Darkbrown y Mahogany (Mh) para intensificar el rojo, más selección de tono. Cuanto más puro el rojo, menos negro tolerado.',
      howTo: [
        'Rojo × rojo de línea pura → rojo.',
        'Negro × rojo → F1 negros; F2 con gran variación (rojos, trigueños, negros): hay que seleccionar y volver a cruzar con rojo.',
        'Cruzar con buff/trigueño aclara el rojo; usar solo para mejorar tipo.',
      ],
      gotcha: 'Poligénico y dependiente de la línea; proporciones solo orientativas.',
    },
    {
      id: 'mille-fleur', name: 'Mille fleur · Calicó', alias: 'Mille fleur · Calicó', group: 'complejo', model: 'manual',
      genotype: null,
      genotypeText: 'eᵇ/eᵇ · mo/mo + Pg/Ml/Co (aprox.)',
      badges: ['Complejo', 'Orientativo', 'En desarrollo'],
      tagline: 'Perdiz + moteado + genes de patrón: variedad en desarrollo, poligénica.',
      description: 'El mille fleur (o calicó en algunas líneas) combina una base perdiz con moteado recesivo (mo/mo) y genes de patrón (Pg, Ml, Co) que ordenan las motas. En sedosas es una variedad en desarrollo, no reconocida en todos los estándares.',
      howTo: [
        'Se trabaja a partir de perdiz moteada o cruzando perdiz × moteado y recriando: perdiz (eᵇ/eᵇ) × moteado (E/E, mo/mo) → F1 negros E/eᵇ Mo⁺/mo (portadores de perdiz y de moteado).',
        'F1 × F1 → 1/16 del total son eᵇ/eᵇ mo/mo (perdiz moteada), antes de contar los modificadores de patrón.',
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
      'Las probabilidades son las de cada huevo, sumando todos los genes de forma independiente. Con pocos pollitos la realidad puede alejarse mucho de los porcentajes.',
    ],
    white: {
      title: 'Blanco: ¿dominante o recesivo?',
      intro: 'A la vista son idénticos, pero se heredan de forma opuesta. La sedosa blanca de exposición suele ser <b>recesiva (c/c)</b>; el blanco dominante (<b>I</b>, gen PMEL17) aparece en líneas con sangre Leghorn.',
      rows: [
        ['Genotipo', 'c/c (recesivo)', 'I/I (dominante)'],
        ['Fenotipo', 'Blanco puro', 'Blanco puro'],
        ['Blanco × blanco', '100 % blanco', '100 % blanco'],
        ['Blanco × negro', '100 % negros de color (C⁺/c), portadores de blanco recesivo', 'Si el blanco es I/I: 100 % I/i⁺, blancos con motas negras'],
        ['Blanco × blanco (I/i⁺ × I/i⁺)', '—', '25 % I/I blanco, 50 % I/i⁺ con motas, 25 % negro'],
        ['Qué lo delata', 'Cruce de prueba con negro: salen crías de color', 'Cruce de prueba con negro: salen blancas o con motas'],
      ],
      note: 'El blanco recesivo tapa cualquier patrón (azul, perlgrau, moteado, perdiz…): un blanco puede ser portador oculto de casi todo. El blanco dominante en heterocigosis (I/i⁺) solo inhibe el negro y deja motas; no inhibe el rojo. Un solo pollito no basta para concluir un cruce de prueba: hacen falta varios descendientes.',
    },
    paint: {
      title: 'Dálmata / Paint: lo que dice la ciencia',
      intro: 'El patrón paint (blanco con manchas negras) está reconocido en el estándar alemán como <i>weiß-schwarzgefleckt</i> y es muy popular en EE. UU. como <i>Paint</i>. Su gen exacto <b>no está identificado</b>; lo que sigue mezcla observaciones de criadores y el modelo que usa esta web.',
      sections: [
        {
          heading: 'El modelo clásico (el que usa la calculadora)',
          items: [
            'En esta web lo llamamos <b>Iᴾ</b>: se supone un alelo del locus del blanco dominante con dominancia incompleta. <b>Iᴾ/i⁺</b> = paint; <b>Iᴾ/Iᴾ</b> = casi blanco («few-spot»); <b>i⁺/i⁺</b> = base normal.',
            'Con ese modelo: paint × paint ≈ 50 % paint, 25 % negro, 25 % pocas manchas; paint × negro ≈ 50 / 50; paint × blanco recesivo ≈ 50 % paint / 50 % negro.',
            'El otro modelo clásico es el blanco dominante heterocigoto (<b>I/i⁺</b>): negro × blanco dominante I/I daría 100 % I/i⁺, blancos con motas negras. Es la explicación «de libro» de por qué un blanco dominante puede dar hijos con motas.',
          ],
        },
        {
          heading: 'Lo que se observa en los criaderos (van Dort, 2012–2014)',
          items: [
            '<b>Paint × paint</b> produce sobre todo paints de manchas pequeñas, algunos negros («black paint», a veces con plumas blancas) y blancos casi sin manchas («few-spot»). No es un 50/25/25 limpio.',
            '<b>Paint × negro</b> usado para mejorar tipo, alas y melanización: se obtienen paints y negros, y las manchas suelen crecer al mejorar la melanización.',
            '<b>Paint × blanco recesivo</b> de línea negra/plateada: blancos más limpios y menos «agujeros de pigmento».',
            'Los <b>agujeros de pigmento</b> (piel rosada, puntas de dedos e iris con zonas claras) son típicos del complejo paint; se pueden reducir seleccionando piel muy negra y sin agujeros.',
            'El <b>azul</b> en líneas paint produce «splash-paint» y manchas sucias: mejor evitarlo (y no usar para cría los paints con aspecto de splash).',
            'La investigadora Sigrid van Dort cree que el paint es probablemente un alelo del blanco dominante (las líneas de EE. UU. y Holanda vienen de cruces con White Leghorn) y que se comporta como un dominante incompleto, pero un cruce paint × perdiz no dio pyle (plumas de color salmón en el pecho), así que la explicación simple I/i⁺ es dudosa. La conclusión honesta: <b>usa el modelo como guía y anota tus propios resultados</b>.',
          ],
        },
      ],
      note: 'Esta web distingue «Paint» (Iᴾ/i⁺, modelo) de «Blanco con motas» (I/i⁺, heterocigoto del blanco dominante): se parecen, pero la calculadora los trata como cosas distintas.',
    },
    sexLinked: {
      title: 'Reglas de los genes ligados al sexo (Z)',
      items: [
        'En aves, el macho es <b>ZZ</b> y la hembra <b>ZW</b>. El padre siempre da un Z a cada hijo; la madre da Z o W (y eso decide el sexo).',
        'Por tanto, <b>las hijas heredan su único Z del padre</b> y lo expresan siempre, sea dominante o recesivo. La gallina nunca pasa un gen ligado al sexo a sus hijas (les da W), pero sí puede pasárselo a sus hijos varones, que reciben además el Z del padre.',
        'Ejemplo chocolate: un gallo chocolate (ch/ch) × gallina normal da <b>todas las hijas chocolate</b> y <b>todos los hijos portadores</b>. Al revés (gallo normal × gallina chocolate) no sale ningún chocolate.',
        'Ejemplo cuco: un gallo cuco (B/B) × gallina normal da <b>todas las crías cuco</b>; una gallina cuco × gallo normal da <b>50 % cuco</b> (solo los hijos varones, B/b⁺) y 50 % no cuco (las hijas).',
        'Ejemplo plata (S): gallo perdiz plateada × gallina perdiz → todo plateado; gallo perdiz × gallina plateada → hijos varones plateados (S/s⁺) e hijas doradas (s⁺/W).',
        'B, Choc y S están en el mismo cromosoma Z. Esta web los calcula como independientes (buena aproximación si no combinas varios rasgos Z a la vez; si lo haces, la realidad puede desviarse por ligamiento).',
      ],
    },
    extraGenes: [
      { symbol: 'Co · Columbian', effect: 'Restringe el negro a cola/cuello y aclara el patrón; base de buff y de muchos patrones columbian (p. ej. buff columbian).' },
      { symbol: 'Db · Darkbrown', effect: 'Restringe el negro (sobre todo en machos) y colabora en buff, perdiz y patrones.' },
      { symbol: 'Mh · Mahogany', effect: 'Intensifica el dorado hacia rojo (base del rojo).' },
      { symbol: 'Pg · Pattern', effect: 'Ordena el pigmento en ribetes concéntricos (ribeteado/perdiz).' },
      { symbol: 'Ml · Melanotic', effect: 'Extiende y desplaza el negro a los bordes de la pluma (ribetes, jaspeado).' },
    ],
    extraNote: 'Estos genes modificadores (Co, Db, Mh, Pg, Ml), junto con la selección, construyen los colores complejos (buff, rojo, perdiz fina, mille fleur). No se calculan genotipo a genotipo en esta web: las fichas de esos colores son guías cualitativas.',
  };

  DATA.sources = [
    { label: 'Wikipedia · Solid white (chicken plumage)', url: 'https://en.wikipedia.org/wiki/Solid_white_(chicken_plumage)', note: 'Blanco dominante I y recesivo c; cita a Somes (1981) para la sedosa blanca como recesiva.' },
    { label: 'Wikipedia · Silkie (chicken breed)', url: 'https://en.wikipedia.org/wiki/Silkie_(chicken_breed)', note: 'Variedades de color admitidas y características de la raza.' },
    { label: 'Wikipedia · List of chicken colours', url: 'https://en.wikipedia.org/wiki/List_of_chicken_colours', note: 'Nombres estándar de colores y patrones (splash, moteado, chocolate…).' },
    { label: 'S. van Dort · Witch-hunt on pigment holes in Paint Silkies (2012)', url: 'https://www.chickencolours.com/wp-content/uploads/2019/12/Pigment-holes-Paint-Silkies.pdf', note: 'Agujeros de pigmento, herencia no resuelta del paint, hipótesis del alelo del blanco dominante, Cuco y piel.' },
    { label: 'S. van Dort · Paint Silkies: learn from USA breeders (2014)', url: 'https://www.chickencolours.com/wp-content/uploads/2019/12/Translation-Dutch-paint-articleX.pdf', note: 'Experiencias de cría: paint × paint, paint × negro, paint × blanco recesivo, black paints, few-spot, azul en paint.' },
    { label: 'S. van Dort · The explanation of mottled', url: 'https://www.chickencolours.com/wp-content/uploads/2022/10/Explanation-of-mottled.pdf', note: 'Gen EDNRB2, cómo funciona el moteado y por qué se acentúa con la edad.' },
    { label: 'S. van Dort · Sweet chickens are white (2014)', url: 'https://www.chickencolours.com/wp-content/uploads/2019/12/Sweet-chickens-are-white.pdf', note: 'PMEL17: blanco dominante I/I e I/i⁺, dun y smoky.' },
    { label: 'S. van Dort · On wildtype Asiatic partridge', url: 'https://www.chickencolours.com/wp-content/uploads/2022/09/eb-Asiatic-wildtype-partridge.pdf', note: 'Base eᵇ (perdiz) y gen S (plata).' },
    { label: 'Kippenjungle · Genetics of chicken colours (Henk Meijers)', url: 'https://kippenjungle.nl/basisEN.htm', note: 'Bases de genética de colores: locus E, diluyentes, blanco dominante, moteado, chocolate, tabla de combinaciones.' },
    { label: 'Kippenjungle · Chicken Calculator', url: 'https://kippenjungle.nl/kruising.html', note: 'Calculadora de referencia usada para contrastar genotipos y fenotipos (blues, locus E, chocolate, barrado, etc.).' },
    { label: 'Sonderverein Seidenhühner · Estándar de la raza (DE)', url: 'https://www.sv-silkiespolands.de/betreute-rassen/seidenh%C3%BChner/', note: 'Lista alemana de colores reconocidos: incluye weiß-schwarzgefleckt, gesperbert (cresta roja), schokoladenbraun (piel parda).' },
    { label: 'Wikipedia (DE) · Vererbung von Farbe und Zeichnung beim Haushuhn', url: 'https://de.wikipedia.org/wiki/Vererbung_von_Farbe_und_Zeichnung_beim_Haushuhn', note: 'Resumen de genes: E, Co, Db, Pg, Ml, Mh, B, Choc, I, Bl, Mo, C, Lav.' },
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
  else root.SILKIE_DATA = DATA;
})(typeof self !== 'undefined' ? self : this);
