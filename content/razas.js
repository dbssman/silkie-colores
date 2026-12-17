/* content/razas.js — Registro de otras gallinas y cómo obtenerlas, y calculadora de huevos de color.
 * Añadir una gallina = añadir un objeto al array data.registry (ver CONTENT.md).
 * Campos: id, name, aliases, group, badges[], tagline, facts{}, description, howTo[],
 *         variants[], gotcha, avicola{}, links[], cover | svg | imgKey.
 * La foto se referencia por convención: si hay una imagen con el mismo id en images.js se usa sola.
 */
(function (root) {
  const data = {};

  data.registryRef = {
    source: 'Avícola Premium',
    url: 'https://avicolapremium.es/',
    checked: '17 de diciembre de 2026',
    note: 'Catálogo de aves revisado en avicolapremium.es (15 aves en ese momento: Gallinas de raza, Gallinas camperas y Pollos camperos). Precios y disponibilidad pueden cambiar; su web indica un pedido mínimo de 10 unidades variadas de la categoría Aves. Esta ficha no es una web afiliada. «Holandesa» no aparecía en su catálogo online en esa fecha.',
  };

  data.registryGroups = [
    { id: 'todos', label: 'Todas' },
    { id: 'huevos', label: 'Huevos de color' },
    { id: 'razas', label: 'Razas puras' },
    { id: 'camperas', label: 'Camperas e híbridos' },
    { id: 'ornamento', label: 'Ornamento y variantes' },
  ];

  data.registry = [
    /* ------------------------------------------------------------ HUEVOS DE COLOR */
    {
      id: 'olive-egger',
      name: 'Oliver egger (Olive Egger)',
      aliases: 'Olive Egger · «Oliver egger» en Avícola Premium · Ponedora de huevo oliva',
      group: 'huevos',
      badges: ['Huevo oliva', 'Cruce / tipo funcional', 'No es raza pura'],
      tagline: 'Gallinas que ponen huevos verde oliva: un tipo de cruce, no una raza fija.',
      facts: {
        origen: 'Cruce moderno (EE. UU. / Europa) de líneas de huevo azul × huevo marrón oscuro',
        uso: 'Puesta de huevos de color · doble propósito ligero',
        huevo: 'Verde oliva (tono variable)',
        peso: 'Variable según cruce (≈ 2–3 kg)',
      },
      description: 'La olive egger (en Avícola Premium: «Oliver egger») es una gallina que pone huevos verde oliva. No es una raza reconocida ni un estándar fijo: es un tipo de cruce que combina la base genética del huevo azul (gen O, dominante) con la del huevo marrón oscuro (pigmento marrón, poligénico). Cuanto más oscuro es el marrón sobre una cáscara azul, más oscuro y «oliva» sale el huevo. Son aves robustas, de temperamento amigable y plumaje muy variado.',
      howTo: [
        'Cruce clásico F1: una ponedora de huevo azul (Araucana, Ameraucana, Cream Legbar…) × una de huevo marrón muy oscuro (Marans, Welsummer, Barnevelder…), en cualquier dirección. Si la línea azul es homocigota O/O, toda la F1 hereda O y pone huevo oliva; si es heterocigota O/o, solo la mitad hereda la base azul y el resto pone marrón.',
        'Para un oliva más oscuro: parte de Marans de huevo muy oscuro (o Welsummer / Penedesenca) y de una línea azul limpia; selecciona las hijas de huevo más oliva y retrocrúzalas con el marrón oscuro.',
        'Olive egger × olive egger: aparecen de todo (oliva, verde, azul, marrón e incluso claro si se pierde el azul). No es un cruce fijo.',
        'No necesitas raza pura: puedes comprarlas ya criadas (Avícola Premium las lista como «Oliver egger») o producir tus propias F1 con las razas base (ver Marans y Araucana / Ameraucana en este registro).',
      ],
      variants: ['Plumaje muy variable: negro, perdiz, azul, cuello claro… Algunas son barbadas o con penacho por herencia de la línea azul.'],
      gotcha: 'No es una raza reconocida por la APA/ABA ni por los estándares europeos; el tono del huevo depende del cruce y de cada gallina. El huevo azul es dominante y autosómico (O, oocyan), pero el marrón es poligénico: no se puede predecir el tono exacto. Usa la calculadora de huevos de esta pestaña para orientarte.',
      avicola: { label: 'Oliver egger', url: 'https://avicolapremium.es/producto/oliver-egger/', price: '7,95 €', detail: '1 semana sin sexar · Gallinas de raza' },
      links: [{ tab: 'registro-egg', label: 'Abrir calculadora de huevos ↓' }],
    },
    {
      id: 'campera-blue-max',
      name: 'Campera blue max',
      aliases: 'Blue egger campera · Ponedora de huevo azul',
      group: 'huevos',
      badges: ['Huevo azul', 'Gallina campera', 'Disponible en Avícola Premium'],
      tagline: 'Campera ponedora de huevos azules, activa y con buena adaptación al aire libre.',
      facts: {
        origen: 'Estirpe campera comercial seleccionada de línea azul',
        uso: 'Puesta · campera',
        huevo: 'Azul',
        peso: 'Medio',
      },
      description: 'Gallina campera seleccionada para poner huevos de cáscara azul, valorados por su originalidad. Activa, resistente y con buena adaptación a la cría al aire libre; buen comportamiento de puesta y huevo de tamaño medio. La cáscara azul se debe al gen O (oocyan), dominante y autosómico, procedente de líneas Araucana/Ameraucana.',
      howTo: [
        'Compra directa como hembra sexada de 1 semana en Avícola Premium.',
        'Para criar tu propia línea azul: usa un gallo de línea azul (Araucana/Ameraucana) sobre gallinas camperas rústicas; las hijas heredarán el gen O (todas si el gallo es O/O; la mitad si es O/o).',
        'No confundas el azul del huevo (gen O) con el azul de la pluma (gen Bl): son genes distintos.',
      ],
      gotcha: 'No es una raza estándar: es una estirpe campera comercial. El huevo azul no es «más sano»: cambia el pigmento de la cáscara (biliverdina), no la yema.',
      avicola: { label: 'Campera blue max', url: 'https://avicolapremium.es/producto/campera-blue-max/', price: '5,95 €', detail: 'Hembra sexada de 1 semana · Gallinas camperas' },
      cover: 'huevo-azul',
    },
    {
      id: 'campera-green-max',
      name: 'Campera green max',
      aliases: 'Green egger campera · Ponedora de huevo verde',
      group: 'huevos',
      badges: ['Huevo verde', 'Gallina campera', 'Disponible en Avícola Premium'],
      tagline: 'Campera de huevos verdes: base azul (O) + una capa ligera de pigmento marrón.',
      facts: {
        origen: 'Estirpe campera comercial (base azul + marrón ligero)',
        uso: 'Puesta · campera',
        huevo: 'Verde',
        peso: 'Medio',
      },
      description: 'Campera ponedora de huevos de color verde, activa, resistente y de huevo medio. El verde es un huevo azul (gen O) con una capa ligera de pigmento marrón por encima: verde y oliva son el mismo continuo, con más o menos marrón.',
      howTo: [
        'Compra directa (hembra sexada de 1 semana) en Avícola Premium.',
        'Para producir tú mismo huevos verdes: cruza una línea azul (Araucana/Ameraucana, O) con una ponedora de huevo marrón claro; las hijas con O pondrán verde. Si usas un marrón muy oscuro (Marans), el resultado se acerca más al oliva.',
      ],
      gotcha: 'No es raza estándar. El verde/oliva depende de modificadores marrones poligénicos: dos gallinas del mismo cruce pueden dar tonos distintos.',
      avicola: { label: 'Campera green max', url: 'https://avicolapremium.es/producto/campera-green-max/', price: '5,95 €', detail: 'Hembra sexada de 1 semana · Gallinas camperas' },
      cover: 'huevo-verde',
    },
    {
      id: 'campera-doble-yema',
      name: 'Campera doble yema',
      aliases: 'Doble yema · Campera de doble yema',
      group: 'huevos',
      badges: ['Doble yema', 'Gallina campera', 'Rasgo de puesta'],
      tagline: 'Campera seleccionada por su tendencia a poner huevos de doble yema.',
      facts: {
        origen: 'Selección de ponedoras camperas',
        uso: 'Puesta',
        huevo: 'Marrón, a menudo de doble yema',
        peso: 'Medio',
      },
      description: 'Variedad campera de Avícola Premium seleccionada por su tendencia a poner huevos de doble yema (dos yemas en un solo huevo). El doble yema es un rasgo de puesta: aparece más al inicio de la puesta y en líneas seleccionadas, y también influyen la luz y la alimentación. No es una raza ni un color.',
      howTo: [
        'Compra directa en Avícola Premium (hembra sexada de 1 semana).',
        'Si crías tú: selecciona hijas de gallinas que pongan doble yema con frecuencia (heredabilidad moderada) y empieza la puesta con buena luz y alimentación equilibrada.',
      ],
      gotcha: 'El doble yema es ocasional incluso en las mejores líneas y suele bajar con la edad de la gallina; los huevos de doble yema son grandes. No es una raza y la ficha de Avícola Premium no incluye descripción del vendedor.',
      avicola: { label: 'Campera doble yema', url: 'https://avicolapremium.es/producto/campera-doble-yema/', price: '4,95 €', detail: 'Hembra sexada de 1 semana · Gallinas camperas' },
      cover: 'huevo-doble',
    },

    /* ------------------------------------------------------------ RAZAS PURAS */
    {
      id: 'araucana',
      name: 'Araucana',
      aliases: 'Gallina Mapuche · Araucana · Ponedora de huevo azul',
      group: 'razas',
      badges: ['Raza pura', 'Huevo azul/verdoso', 'Chile'],
      tagline: 'Raza chilena de huevo azul; base del huevo azul y de las olive eggers.',
      facts: {
        origen: 'Chile (pueblo mapuche)',
        uso: 'Puesta (≈ 250 huevos/año) · ornamental',
        huevo: 'Azul o verde',
        peso: 'Grande 2,2–3,2 kg · enana 0,7–0,85 kg',
      },
      description: 'Raza rústica de tamaño mediano y cuerpo compacto, cresta tipo guisante y buena adaptación a distintos climas. Pone huevos azul-verdosos y es una de las pocas razas con huevo azul: su gen O (oocyan) es dominante y autosómico. Existen tipos con penachos en las orejas y sin cola (tipo EE. UU., rasgos asociados a alelos letales en homocigosis) y tipos con cola y barba (tipo británico/europeo). La EE reconoce 20 variedades de color; la APA reconoce 5 en aves grandes y añade buff en enanas.',
      howTo: [
        'Compra directa en Avícola Premium (1 semana sin sexar).',
        'Cría en pureza: araucana × araucana. Para dar huevo azul a otras camperas, usa un gallo araucana sobre gallinas marrones: la descendencia con O pondrá verde/oliva si las madres son marrón oscuro.',
        'En el tipo americano, evita emparejar ejemplares con penachos auriculares o sin cola si no conoces su genética: penachos y ausencia de cola están ligados a alelos letales en homocigosis.',
      ],
      variants: ['Veinte variedades reconocidas por la EE; cinco reconocidas por la APA en aves grandes (negro, pecho negro rojo, duckwing plateado, duckwing dorado y blanco) más buff en enanas.'],
      gotcha: '«Araucana» no es lo mismo que «Ameraucana» ni que las Easter/Olive eggers híbridas, aunque se vendan con nombres parecidos. La ficha de Avícola Premium muestra una gallina con cola y sin penachos (tipo europeo).',
      avicola: { label: 'Araucana', url: 'https://avicolapremium.es/producto/araucana/', price: '7,95 €', detail: '1 semana sin sexar · Gallinas de raza' },
    },
    {
      id: 'castellana-negra',
      name: 'Castellana negra',
      aliases: 'Gallina Castellana Negra · Negro español',
      group: 'razas',
      badges: ['Raza española', 'Huevo blanco', 'En peligro'],
      tagline: 'Raza española antigua, rústica y ponedora de huevos blancos.',
      facts: {
        origen: 'España (Castilla)',
        uso: 'Puesta · doble propósito ligero',
        huevo: 'Blanco',
        peso: '≈ 2–2,5 kg',
      },
      description: 'Una de las razas más antiguas de España: plumaje negro con reflejos verdosos, cresta sencilla y buena puesta de huevos blancos grandes. Rústica, ligera, activa y resistente a climas extremos; formó parte del patrimonio avícola español y casi desapareció con la llegada de las ponedoras industriales.',
      howTo: [
        'Compra directa en Avícola Premium (1 semana sin sexar).',
        'Cría en pureza (castellana × castellana) seleccionando puesta, cresta y plumaje; o usa gallos castellana para aportar rusticidad y huevo blanco a tus camperas.',
        'Si te interesa conservar la raza, busca criadores y asociaciones de razas autóctonas españolas.',
      ],
      gotcha: 'No es una ponedora industrial: produce menos que una híbrida, pero es más rústica y longeva. Su huevo es blanco, no marrón.',
      avicola: { label: 'Castellana negra', url: 'https://avicolapremium.es/producto/castellana-negra/', price: '4,95 €', detail: '1 semana sin sexar · Gallinas de raza' },
    },
    {
      id: 'ayam-cemeni',
      name: 'Ayam Cemani',
      aliases: 'Ayam Cemani · Gallina negra de Indonesia',
      group: 'razas',
      badges: ['Raza pura', 'Hiperpigmentación (Fm)', 'Indonesia'],
      tagline: 'Raza indonesia totalmente negra por fibromelanosis: plumas, piel, huesos y órganos.',
      facts: {
        origen: 'Indonesia',
        uso: 'Ornamento · colección',
        huevo: 'Crema o rosa pálido (no negro)',
        peso: '≈ 1,5–2,5 kg',
      },
      description: 'Raza rara de Indonesia famosa por su hiperpigmentación total: un gen dominante de fibromelanosis (Fm) hace que plumas, piel, carne, huesos y órganos internos sean negros. Pone huevos de cáscara clara (crema o rosa pálido), no negros. Es un ave de colección y exposición, más lenta de crecer que una ponedora comercial.',
      howTo: [
        'Compra directa en Avícola Premium (1 semana sin sexar).',
        'Cría en pureza (cemeni × cemani) para fijar el color negro; la fibromelanosis es dominante, así que los cruces con otras razas suelen conservar piel oscura en F1, pero pierden el tipo.',
        'Selecciona tamaño, cresta y plumaje, y evita la consanguinidad.',
      ],
      gotcha: 'La piel negra es genética (fibromelanosis), no una enfermedad, y los huevos no son negros. No confundir con la sedosa: la sedosa tiene pluma sedosa, cresta de mora y cinco dedos; la cemani tiene pluma normal y cuatro dedos.',
      avicola: { label: 'Ayam cemani', url: 'https://avicolapremium.es/producto/ayam-cemani/', price: '9,95 €', detail: '1 semana sin sexar · Gallinas de raza' },
    },
    {
      id: 'holandesa-enana',
      name: 'Holandesa enana (Dutch Bantam)',
      aliases: 'Hollandse Kriel · Dutch Bantam · Holandesa de exposición',
      group: 'razas',
      badges: ['True bantam', 'Raza pura', 'Países Bajos', 'No está en Avícola Premium'],
      tagline: 'Raza enana auténtica de los Países Bajos: diminuta, vivaz, gran ponedora de huevos pequeños y con decenas de variedades de color.',
      facts: {
        origen: 'Países Bajos',
        uso: 'Exposición · puesta (≈ 160 huevos/año)',
        huevo: 'Blanco o crema, pequeño',
        peso: 'Gallo 500–550 g · gallina 400–450 g',
      },
      description: 'La holandesa enana (Hollandse Kriel / Dutch Bantam) es una true bantam: no procede de miniaturizar una raza grande. Diminuta (gallo ≤ 550 g, gallina ≤ 450 g), vivaz y buena voladora; cresta sencilla de 5 puntas, orejillas blancas y tarsos azul pizarra. Es una buena ponedora de huevos pequeños y buena clueca. La asociación holandesa (HKC) reconoce 29 variedades de color, con la perdiz (patrijs) como tipo original; el estándar británico reconoce 13 y la APA incluyó la raza en 1992 (inicialmente en dos colores, con otros añadidos después).',
      howTo: [
        'No aparece ahora mismo en el catálogo online de Avícola Premium (revisado el 17/12/2026): búscala en criadores especializados, en clubes de la raza (Hollandse Krielenfokkers Club en Países Bajos, Dutch Bantam Club en Reino Unido) o en ferias de avicultura de raza.',
        'Cría en pureza (holandesa enana × holandesa enana) seleccionando tamaño pequeño; no la cruces con razas grandes si quieres mantener el tipo enano.',
        'Empieza por las variedades clásicas (perdiz o perdiz plateada); el resto de colores se trabajan con los genes de color habituales (ver Genética 101).',
      ],
      variants: ['Perdiz (patrijs)', 'Perdiz plateada', 'Azul', 'Cuco', 'Trigueña / crema', 'Blanca', 'Negra', '… hasta 29 variedades reconocidas por el HKC neerlandés y 13 por el estándar británico.'],
      gotcha: 'En Avícola Premium no se encontró ningún producto «holandesa» el 17/12/2026. Ojo con el nombre: «Hollands Hoen» es la raza grande Hamburguesa/Hamburg, y otras razas neerlandesas son Barnevelder, Welsummer, Lakenvelder o Azul de Holanda Septentrional. Si buscabas una de esas, dilo.',
    },
    {
      id: 'marans',
      name: 'Marans',
      aliases: 'Poule de Marans · Huevo marrón oscuro',
      group: 'razas',
      badges: ['Raza pura', 'Huevo marrón chocolate', 'Francia'],
      tagline: 'Raza francesa de doble propósito famosa por sus huevos marrón chocolate.',
      facts: {
        origen: 'Francia (Marans, Charente-Maritime)',
        uso: 'Doble propósito (carne y huevo)',
        huevo: 'Marrón muy oscuro (caoba a chocolate)',
        peso: 'Gallo 3,5–4 kg · gallina 2,5–3 kg',
      },
      description: 'Raza francesa de doble propósito con huevos marrón muy oscuro (de caoba a chocolate), solo comparable a la Penedesenca. El estándar francés reconoce 10 colores en aves grandes (blanco, trigueño, cuco plateado o dorado, negro, negro cobre, plata negro, azul cobre, buff cola negra y columbian) y la EE 14; la versión británica no tiene plumas en las patas. Es la pareja clásica de las líneas azules para obtener olive eggers.',
      howTo: [
        'Compra reproductores a criadores de la raza o líneas de Marans con huevo oscuro (no está en el catálogo actual de Avícola Premium).',
        'Cría en pureza y selecciona los huevos más oscuros: el tono marrón es poligénico y se puede intensificar con selección; el interior del huevo no cambia.',
        'Para olive eggers: Marans (marrón oscuro) × Araucana/Ameraucana (azul) → F1 con base azul y marrón intenso → huevo oliva.',
      ],
      gotcha: 'No todas las Marans ponen huevo igual de oscuro: el tono varía con la línea, la edad y la alimentación. El marrón oscuro es pigmento (protoporfirina) depositado en la cáscara, no un gen único.',
      cover: 'huevo-marron',
    },
    {
      id: 'ameraucana',
      name: 'Ameraucana',
      aliases: 'Ameraucana · Ponedora de huevo azul (EE. UU.)',
      group: 'razas',
      badges: ['Raza pura', 'Huevo azul', 'Estados Unidos'],
      tagline: 'Raza estadounidense de huevo azul, con barba y orejeras, creada a partir de la Araucana.',
      facts: {
        origen: 'Estados Unidos (años 1970)',
        uso: 'Puesta (huevo azul) · exposición',
        huevo: 'Azul',
        peso: '≈ 2–3 kg',
      },
      description: 'Desarrollada en EE. UU. en los años 1970 a partir de Araucanas chilenas, buscando conservar el gen del huevo azul (O) y eliminar los alelos letales de los penachos y la falta de cola. Tiene cresta tipo guisante, barba y orejeras, cola completa y plumaje normal. La APA la reconoce desde 1984 en varias variedades (negro, azul, azul trigueño, rojo marrón, buff, plateado, trigueño y blanco).',
      howTo: [
        'Compra en criadores especializados (no está en el catálogo actual de Avícola Premium).',
        'Cría en pureza (ameraucana × ameraucana) para mantener huevo azul y tipo; o usa gallos ameraucana sobre camperas marrones para producir olive/verde.',
        'No la confundas con la Araucana (penachos y sin cola) ni con las Easter eggers híbridas que se venden como «americana».',
      ],
      gotcha: 'El nombre se confunde a menudo: «Americana» se usa a veces para híbridos Easter egger no reconocidos. El huevo azul es la cáscara, no la yema.',
    },

    /* ------------------------------------------------------------ CAMPERAS E HÍBRIDOS */
    {
      id: 'biblue',
      name: 'Biblue',
      aliases: 'Biblue campera · Plumaje azulado',
      group: 'camperas',
      badges: ['Gallina campera', 'Plumaje azulado', 'Disponible en Avícola Premium'],
      tagline: 'Campera rústica de plumaje azulado, buena adaptación al aire libre y constitución robusta.',
      facts: {
        origen: 'Variedad campera comercial',
        uso: 'Campera · doble propósito ligero',
        huevo: 'Marrón (según línea)',
        peso: 'Medio',
      },
      description: 'Gallina campera apreciada por su rusticidad, buen desarrollo corporal y plumaje azulado. No confundas el azul de la pluma (gen Bl, dominancia incompleta) con el azul del huevo (gen O): son genes distintos.',
      howTo: [
        'Compra directa en Avícola Premium (hembra sexada de 1 semana).',
        'Si quieres reproducir el plumaje azul: azul × negra → 50 % azul; azul × azul → 50 % azul, 25 % negro y 25 % splash (como en la pestaña Colores de sedosas).',
      ],
      gotcha: 'Variedad comercial sin ficha completa del vendedor (descripción breve). No es una raza estándar.',
      avicola: { label: 'biblue', url: 'https://avicolapremium.es/producto/biblue/', price: '4,95 €', detail: 'Hembra sexada de 1 semana · Gallinas camperas' },
      cover: 'pluma-azul',
    },
    {
      id: 'sussex-campera',
      name: 'Sussex campera',
      aliases: 'Sussex campera · Selección campera de la raza Sussex',
      group: 'camperas',
      badges: ['Gallina campera', 'Huevo marrón', 'Selección de Sussex'],
      tagline: 'Variedad campera seleccionada de la Sussex: rústica, productiva y de huevo marrón.',
      facts: {
        origen: 'Selección campera de la raza Sussex (Inglaterra)',
        uso: 'Doble propósito · campera',
        huevo: 'Marrón claro',
        peso: '≈ 2,5–3,5 kg',
      },
      description: 'Variedad seleccionada por su buen rendimiento productivo y su excelente adaptación a la cría campera, con buena capacidad de puesta y huevos de cáscara marrón. La raza Sussex inglesa es de doble propósito y reconoce 8 colores (claro/light, moteado/speckled, etc.).',
      howTo: [
        'Compra directa en Avícola Premium (hembra sexada de 1 semana).',
        'Si te interesa la raza pura Sussex (exposición o conservación), busca líneas de criador; la «Sussex campera» es una selección comercial.',
      ],
      gotcha: 'No es la Sussex de exposición: es una estirpe productiva campera. El huevo es marrón claro. La foto de la ficha es de la variedad Light Sussex de la raza.',
      avicola: { label: 'Sussex campera', url: 'https://avicolapremium.es/producto/sussex-campera/', price: '4,95 €', detail: 'Hembra sexada de 1 semana · Gallinas camperas' },
    },
    {
      id: 'campera-eco',
      name: 'Campera eco',
      aliases: 'Campera eco · La gallina de toda la vida',
      group: 'camperas',
      badges: ['Gallina campera', 'Rústica', 'Disponible en Avícola Premium'],
      tagline: 'Campera rústica de ritmo natural: menos puesta que una híbrida, pero longeva y resistente.',
      facts: {
        origen: 'Selección campera comercial (estirpe rústica)',
        uso: 'Doble propósito · campera',
        huevo: 'Marrón / crema (según línea)',
        peso: 'Medio',
      },
      description: 'Gallina campera criada con estándares de bienestar animal y orientada a la longevidad y la rusticidad más que a la puesta máxima: es la «gallina de antes», de ritmo biológico natural. Buena salud, carne y huevos de buena calidad con menor huella ambiental. Ideal para corrales domésticos y sistemas extensivos.',
      howTo: [
        'Compra directa en Avícola Premium (hembra sexada de 1 semana).',
        'Cría en campero con espacio, pienso equilibrado y acceso al campo; no necesita luz artificial intensiva.',
        'Para mantener el tipo, selecciona hijas de las gallinas más longevas y rústicas; evita cruces con líneas industriales de alta puesta.',
      ],
      gotcha: 'No es una raza oficial ni una ponedora de récord: produce menos huevos al año que una híbrida, pero suele vivir más años. La ficha del vendedor no da peso, color de huevo ni origen concretos.',
      avicola: { label: 'Campera eco', url: 'https://avicolapremium.es/producto/campera-eco/', price: '4,95 €', detail: 'Hembra sexada de 1 semana · Gallinas camperas' },
      cover: 'huevo-crema',
    },
    {
      id: 'koloriel',
      name: 'Koloriel (campero de carne)',
      aliases: 'Campero Koloriel · Pollo campero de carne',
      group: 'camperas',
      badges: ['Carne', 'Híbrido', 'Macho'],
      tagline: 'Híbrido de carne de crecimiento rápido y gran tamaño para cría campera.',
      facts: {
        origen: 'Híbrido (India, según el vendedor)',
        uso: 'Carne',
        huevo: '— (se cría por carne)',
        peso: '≈ 5–8 kg según alimentación y manejo',
      },
      description: 'Pollo campero híbrido criado por su carne, de crecimiento rápido, buena musculatura y gran tamaño (puede alcanzar 5–8 kg según alimentación y condiciones de cría). Rústico y adaptable a la cría al aire libre, con carne de campero.',
      howTo: [
        'Compra directa en Avícola Premium: se vende como macho de 1 semana (en híbridos de carne las hembras suelen tener otro uso).',
        'No es para reproducir: los híbridos comerciales no mantienen el rendimiento de los padres en la descendencia; cada tanda se compra.',
        'Engorde campero: pienso de crecimiento y acceso a campo; ajusta el sacrificio al peso que quieras (5–8 kg es la referencia del vendedor; suele faenarse antes).',
      ],
      gotcha: 'Híbrido comercial: no es raza pura ni un reproductor estable. Los pesos de 5–8 kg son la referencia del vendedor y dependen de alimentación y genética.',
      avicola: { label: 'Campero koloriel (macho)', url: 'https://avicolapremium.es/producto/campero-koloriel-macho/', price: '3,45 €', detail: 'Macho de 1 semana · Pollos camperos' },
      cover: 'carne',
    },

    /* ------------------------------------------------------------ ORNAMENTO Y VARIANTES */
    {
      id: 'sedosa-japon',
      name: 'Sedosa de Japón (Silkie)',
      aliases: 'Silkie · Gallina sedosa · Gallina de seda',
      group: 'razas',
      badges: ['Raza pura', 'Ornamento', 'Herramientas propias en esta web'],
      tagline: 'La gallina sedosa clásica: plumaje tipo plumón, piel negra, cinco dedos, penacho y carácter dócil.',
      facts: {
        origen: 'China / Asia (antigua; en Europa desde el siglo XIII–XVI)',
        uso: 'Ornamento · incubación · compañía',
        huevo: 'Crema o rosado pálido',
        peso: '≈ 1–1,5 kg',
      },
      description: 'Raza ornamental inconfundible: plumaje sin ganchos (sedoso, como plumón), piel, carne y huesos negruzcos, orejillas turquesa, cinco dedos y un penacho de plumas. Dócil, buena clueca y muy usada para incubar huevos de otras aves. Es la protagonista de las pestañas Colores, Cruzar, Conseguir y Plumaje de esta web.',
      howTo: [
        'Compra directa en Avícola Premium (1 semana sin sexar).',
        'Para colores, genotipos y cruces usa las pestañas Colores, Cruzar y Conseguir; para plumaje (satin/rizada), la pestaña Plumaje.',
        'Cría en pureza (sedosa × sedosa); vigila plumaje y piel en climas húmedos (el plumaje sedoso no es impermeable).',
      ],
      gotcha: 'Es una raza ornamental: no esperes gran puesta (≈ 100 huevos/año y mucha tendencia a cluear). «Sedosa de Japón» y «Silkie» son la misma raza; los nombres comerciales varían.',
      avicola: { label: 'Sedosa de Japón', url: 'https://avicolapremium.es/producto/sedosa-de-japon-2/', price: '7,95 €', detail: '1 semana sin sexar · Gallinas de raza' },
      imgKey: 'blanco',
      links: [{ tab: 'colores', label: 'Ver colores de sedosa →' }, { tab: 'plumaje', label: 'Ver variantes de plumaje →' }],
    },
    {
      id: 'silkie-satin',
      name: 'Silkie satin (Avícola Premium)',
      aliases: 'Satin silkie · Variante de plumaje · Producto de Avícola Premium',
      group: 'ornamento',
      badges: ['Variante de plumaje', 'Pluma lisa (H/_)', 'Producto de Avícola Premium'],
      tagline: 'La denominación «satin» del catálogo; la sedosa satin verdadera tiene pluma lisa (H/_).',
      facts: {
        origen: 'Variante de plumaje de la sedosa (ver pestaña Plumaje)',
        uso: 'Ornamento',
        huevo: 'Crema o rosado pálido',
        peso: '≈ 1–1,5 kg',
      },
      description: 'Avícola Premium lista «Silkie satin» como gallina de raza (1 semana sin sexar). En genética de la sedosa, «satin» designa una sedosa con plumaje liso (alelos H/_, sin plumaje sedoso h/h): piel negra, cresta y cinco dedos, pero plumas lisas y brillantes. La foto del producto muestra una sedosa blanca de plumaje sedoso, así que conviene confirmar con el vendedor qué tipo de pluma tendrán las aves.',
      howTo: [
        'Compra directa en Avícola Premium (1 semana sin sexar).',
        'Antes de comprar, pregunta al vendedor si sus «satin» son H/_ (pluma lisa) o sedosas de plumaje normal con otro nombre comercial.',
        'Para genética y cruces de pluma lisa, usa la calculadora de la pestaña Plumaje (Satin H/H, H/h…).',
      ],
      gotcha: 'El nombre comercial «satin» no está regulado: no siempre coincide con la sedosa satin genética (H/_). La foto del catálogo muestra una sedosa blanca de plumaje sedoso.',
      avicola: { label: 'Silkie satin', url: 'https://avicolapremium.es/producto/silkie-satin/', price: '7,95 €', detail: '1 semana sin sexar · Gallinas de raza' },
      svg: 'satin',
      links: [{ tab: 'plumaje', label: 'Entender satin y rizada →' }],
    },
    {
      id: 'silkie-freezer',
      name: 'Silkie freezer (Avícola Premium)',
      aliases: 'Sedosa rizada (frizzle) · Nombre comercial «Silkie freezer»',
      group: 'ornamento',
      badges: ['Variante de plumaje', 'Frizzle F/f⁺', 'Producto de Avícola Premium'],
      tagline: 'El producto «Silkie freezer» de Avícola Premium: por la foto, una sedosa rizada (frizzle).',
      facts: {
        origen: 'Variante de plumaje de la sedosa (ver pestaña Plumaje)',
        uso: 'Ornamento',
        huevo: 'Crema o rosado pálido',
        peso: '≈ 1–1,5 kg',
      },
      description: 'Avícola Premium lista «Silkie freezer» como gallina de raza (1 semana sin sexar); su foto muestra sedosas de plumaje rizado color trigueño, con plumas rizadas hacia fuera. En genética, una sedosa rizada (frizzle silkie, a veces «Sizzle») lleva el gen frizzle F en heterocigosis (F/f⁺) además del plumaje sedoso (h/h). «Freezer» parece un nombre comercial (¿de «frizzy»?); no es un término estándar.',
      howTo: [
        'Compra directa en Avícola Premium (1 semana sin sexar).',
        'Pregunta al vendedor si son F/f⁺ (rizadas) y si evitan cruzar dos rizadas.',
        'Para cruces, usa la calculadora de plumaje: rizada F/f⁺ × normal f⁺/f⁺ → 50 % rizadas; evita rizada × rizada (25 % dobles rizadas F/F).',
      ],
      gotcha: '«Silkie freezer» no es un nombre técnico: por la foto parece una sedosa rizada (frizzle). No cruces dos rizadas: la doble rizada F/F tiene plumas frágiles y peor fertilidad.',
      avicola: { label: 'Silkie freezer', url: 'https://avicolapremium.es/producto/silkie-freezer/', price: '7,95 €', detail: '1 semana sin sexar · Gallinas de raza' },
      svg: 'rizada',
      links: [{ tab: 'plumaje', label: 'Ver genética de rizada y satin →' }],
    },
    {
      id: 'zombie',
      name: 'Zombie (Avícola Premium)',
      aliases: 'Zombie · Producto de Avícola Premium',
      group: 'ornamento',
      badges: ['Ornamento', 'Producto de Avícola Premium', 'Sin ficha del vendedor'],
      tagline: 'Producto ornamental del catálogo sin descripción del vendedor; por la foto, ave blanca con penacho y manchas negras.',
      facts: {
        origen: 'No indicado por el vendedor',
        uso: 'Ornamento (probable)',
        huevo: 'No indicado',
        peso: 'No indicado',
      },
      description: 'Avícola Premium lista «Zombie» dentro de Gallinas de raza, pero su ficha no incluye descripción. Por la imagen del producto es un ave blanca con penacho y manchas negras, de aspecto ornamental; no es una raza reconocida ni aparece en los estándares habituales. Pregunta al vendedor por origen, tipo y color de huevo antes de comprar.',
      howTo: [
        'Compra directa en Avícola Premium (1 semana sin sexar, 7,95 €).',
        'Pide información al vendedor: no hay ficha técnica publicada.',
        'Si buscas una raza reconocida, mejor elige una de las documentadas en este registro.',
      ],
      gotcha: 'Información muy limitada: «Zombie» es un nombre comercial y no identifica una raza ni una genética concreta. No lo uses para cruces serios sin saber qué es.',
      avicola: { label: 'Zombie', url: 'https://avicolapremium.es/producto/zombie/', price: '7,95 €', detail: '1 semana sin sexar · Gallinas de raza' },
      cover: 'moteado-blanco',
    },
  ];

  /* ------------------------------------------------------------ CALCULADORA DE HUEVOS DE COLOR
   * Modelo orientativo: O (oocyan) dominante autosómico para la base azul + "marrón" como
   * intensidad poligénica aproximada (0 = sin marrón, 3 = marrón muy oscuro).
   */
  data.eggTypes = [
    { id: 'blanco', name: 'Blanco / crema claro', O: ['o', 'o'], brown: 0 },
    { id: 'marron-claro', name: 'Marrón claro', O: ['o', 'o'], brown: 1 },
    { id: 'marron-oscuro', name: 'Marrón oscuro (Marans)', O: ['o', 'o'], brown: 3 },
    { id: 'azul-het', name: 'Azul (O/o) — línea azul común', O: ['O', 'o'], brown: 0 },
    { id: 'azul-fijo', name: 'Azul fijo (O/O) — homocigoto', O: ['O', 'O'], brown: 0 },
    { id: 'verde', name: 'Verde (azul + poco marrón)', O: ['O', 'o'], brown: 1.5 },
    { id: 'oliva', name: 'Oliva (azul + marrón oscuro)', O: ['O', 'o'], brown: 3 },
  ];

  data.eggGuide = {
    title: 'Huevos de color: azul, verde y oliva',
    intro: 'El color de la cáscara sale de dos sistemas independientes: el pigmento azul (biliverdina, gen O dominante) y el pigmento marrón (protoporfirina, poligénico). Entenderlos explica de dónde salen los huevos azules, verdes y las olive eggers.',
    bullets: [
      '<b>Azul (O, oocyan):</b> gen autosómico dominante. O/O y O/o ponen cáscara con base azul; o/o no. Punnett lo demostró en 1933 y se asocia a una inserción retroviral (EAV-HP) junto a SLCO1B3. Es independiente del color de la pluma.',
      '<b>Marrón:</b> pigmento protoporfirina IX depositado sobre la cáscara, controlado por muchos genes (poligénico) y muy seleccionable: va de crema a marrón chocolate (Marans, Penedesenca). No hay un único «gen del marrón».',
      '<b>Blanco/crema:</b> sin base azul y con poco o ningún marrón.',
      '<b>Verde y oliva:</b> base azul (O) + marrón encima. Poco marrón = verde claro o verde azulado; marrón intenso = verde oliva u oliva oscuro. Cuanto más oscuro el marrón, más oscuro el oliva.',
      '<b>Olive egger:</b> cruce de una ponedora azul (Araucana, Ameraucana, Cream Legbar…) con una de huevo marrón muy oscuro (Marans, Welsummer, Barnevelder…). Si la línea azul es O/O, toda la F1 hereda base azul y el marrón de la otra parte → huevos oliva; si es O/o, solo la mitad de la F1 tendrá base azul (la otra mitad pondrá marrón).',
      '<b>No es una raza fija:</b> olive egger × olive egger segrega mucho (oliva, verde, azul, marrón…). Para fijar un buen oliva se retrocruza con el marrón oscuro y se seleccionan las mejores ponedoras.',
    ],
    note: 'La calculadora de huevos de la pestaña Registro usa un modelo orientativo: el gen O se hereda de forma mendeliana exacta; la intensidad del marrón se aproxima por la media de los progenitores, pero es poligénica y el tono real varía mucho. No es una promesa de color.',
  };

  if (typeof module === 'object' && module.exports) module.exports = data;
  else {
    root.SILKIE_CONTENT = root.SILKIE_CONTENT || {};
    root.SILKIE_CONTENT.razas = data;
  }
})(typeof self !== 'undefined' ? self : this);
