/* content/variantes.js — Variantes de plumaje de la sedosa (rizada/frizzle y satin/pluma lisa).
   Edita data.plumageLoci, data.plumage.types, data.plumage.cards y data.plumage.guide. Ver CONTENT.md. */
(function (root) {
  const data = {};

  /* ====================================================================== *
   *  VARIANTES DE PLUMAJE: rizada (frizzle) y satin (pluma lisa)
   *  Genes autosómicos independientes del color y del sexo:
   *  H (hookless/PDSS2, recesivo): h/h = plumaje sedoso; H/_ = pluma lisa.
   *  F (frizzle/KRT75, dominancia incompleta): f/f normal; F/f rizada; F/F doble rizada.
   * ====================================================================== */
  data.plumageLoci = [
    { key: 'H', name: 'H · Plumaje sedoso (hookless / PDSS2)', type: 'auto', summary: 'Recesivo: h/h = plumaje sedoso (silkie); H/h y H/H = pluma lisa (aspecto satin). H/h porta h sin mostrarlo.' },
    { key: 'F', name: 'F · Rizado / Frizzle (KRT75)', type: 'auto', summary: 'Dominancia incompleta: f⁺/f⁺ normal · F/f⁺ rizada · F/F doble rizada (rizado extremo, plumas frágiles y peor fertilidad).' },
  ];

  data.plumage = {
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

  if (typeof module === 'object' && module.exports) module.exports = data;
  else {
    root.SILKIE_CONTENT = root.SILKIE_CONTENT || {};
    root.SILKIE_CONTENT.variantes = data;
  }
})(typeof self !== 'undefined' ? self : this);
