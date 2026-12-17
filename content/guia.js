/* content/guia.js — Textos de la guía, glosario y fuentes.
   Edita data.guide y data.sources aquí. Ver CONTENT.md. */
(function (root) {
  const data = {};

  data.guide = {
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

  data.guide.glossary = [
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

  data.sources = [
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
    { label: 'Wikipedia · Easter egger / Olive egger', url: 'https://en.wikipedia.org/wiki/Easter_egger', note: 'Híbridos de huevo azul × marrón; no son razas reconocidas; nombre americano «Easter egger»; huevos azules, marrones o verdosos.' },
    { label: 'Wikipedia · Araucana', url: 'https://en.wikipedia.org/wiki/Araucana', note: 'Raza chilena de huevo azul; O dominante (Punnett 1933); variedades y tipos; penachos y falta de cola ligados a alelos letales.' },
    { label: 'Wikipedia · Marans', url: 'https://en.wikipedia.org/wiki/Marans', note: 'Raza francesa de doble propósito, huevos marrón muy oscuro; 10 colores en el estándar francés, 14 en la EE.' },
    { label: 'Wikipedia · Ameraucana', url: 'https://en.wikipedia.org/wiki/Ameraucana', note: 'Raza estadounidense de huevo azul derivada de la Araucana (años 1970); barba, orejeras y cola completa.' },
    { label: 'Wikipedia · Dutch Bantam', url: 'https://en.wikipedia.org/wiki/Dutch_Bantam', note: 'Holandesa enana (Hollandse Kriel): true bantam, 400–550 g, huevo blanco/crema, 29 variedades en el club neerlandés HKC, 13 en Reino Unido.' },
    { label: 'Wikipedia · Ayam Cemani', url: 'https://en.wikipedia.org/wiki/Ayam_Cemani', note: 'Raza indonesia hiperpigmentada por fibromelanosis dominante (Fm); huevos de cáscara clara.' },
    { label: 'Wikipedia · Castellana Negra', url: 'https://en.wikipedia.org/wiki/Castellana_Negra', note: 'Raza española antigua, rústica, de huevo blanco; casi desaparecida tras la llegada de las ponedoras industriales.' },
    { label: 'Wikipedia · Sussex chicken', url: 'https://en.wikipedia.org/wiki/Sussex_chicken', note: 'Raza inglesa de doble propósito; 8 colores reconocidos; huevos marrón claro.' },
    { label: 'Punnett (1933) · The blue egg', url: 'https://doi.org/10.1007/BF02981757', note: 'El gen del huevo azul (oocyan) es dominante; combinado con marrón da verdes y olivas.' },
    { label: 'Wragg et al. (2013) · EAV-HP y el huevo azul', url: 'https://doi.org/10.1371/journal.pone.0071393', note: 'Inserción retroviral EAV-HP asociada al fenotipo de huevo azul en la gallina mapuche.' },
    { label: 'Somes y Pabilonia (1981) · Penachos auriculares letales en Araucana', url: 'https://doi.org/10.1093/oxfordjournals.jhered.a109439', note: 'El penacho auricular de la Araucana es letal en homocigosis; por eso no todos los pollitos lo muestran.' },
    { label: 'Avícola Premium · catálogo de aves (referencia del registro)', url: 'https://avicolapremium.es/', note: 'Catálogo revisado el 17/12/2026 (15 aves: gallinas de raza, camperas y pollos camperos). Precios y disponibilidad pueden cambiar; esta web no está afiliada.' },
  ];

  if (typeof module === 'object' && module.exports) module.exports = data;
  else {
    root.SILKIE_CONTENT = root.SILKIE_CONTENT || {};
    root.SILKIE_CONTENT.guia = data;
  }
})(typeof self !== 'undefined' ? self : this);
