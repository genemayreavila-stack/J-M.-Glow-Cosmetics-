import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'lustre-skin-tint',
    name: 'Lustre Skin Tint',
    category: 'rostro',
    categoryLabel: 'Rostro',
    price: 32.00,
    rating: 4.8,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=800',
    description: 'Una base ultraligera, hidratante y translúcida que unifica el tono de la piel aportando un brillo natural e imperceptible.',
    longDescription: 'Nuestra Lustre Skin Tint revoluciona el maquillaje diario. Formulada con un 75% de agua, ácido hialurónico molecular y escualano de oliva, se funde al contacto para calmar, hidratar intensamente y refrescar la tez. Aporta una cobertura ligera y modulable que respira, difuminando de inmediato los poros y las rojeces con un acabado de rocío de mañana ("dewy finish").',
    benefits: [
      'Glow hiper-natural que dura todo el día sin verse grasoso',
      'Fórmula hidratante con ácido hialurónico y extracto de té verde',
      'Soporte antioxidante que protege contra agresores ambientales',
      'No comedogénico, ideal para todo tipo de pieles, incluidas las sensibles'
    ],
    ingredients: 'Agua purificada, Escualano de Oliva, Ácido Hialurónico, Glicerina Vegetal, Extracto de Camellia Sinensis (Té Verde), Dióxido de Titanio (No-Nano), Óxidos de Hierro, Pantenol (Vit B5), Tocoferol (Vit E).',
    shades: [
      { id: 'lst-100', name: '100 Alabaster Glow', hex: '#FAF0E6', description: 'Para pieles claras con subtono frío o rosado.' },
      { id: 'lst-150', name: '150 Porcelain Pearl', hex: '#F3E5D8', description: 'Para pieles de claras a neutras con subtono equilibrado.' },
      { id: 'lst-200', name: '200 Honeyed Dew', hex: '#E8C19F', description: 'Para pieles medias con subtono cálido o dorado.' },
      { id: 'lst-300', name: '300 Rich Umber', hex: '#9C6B43', description: 'Para pieles bronceadas con subtonos neutros/cálidos.' },
      { id: 'lst-400', name: '400 Velvet Cocoa', hex: '#5C3A21', description: 'Para pieles oscuras y profundas con refinado subtono neutro.' }
    ],
    isBestSeller: true
  },
  {
    id: 'golden-glow-highlighter',
    name: 'Golden Glow Highlighter',
    category: 'brillo',
    categoryLabel: 'Brillo e Iluminación',
    price: 28.00,
    rating: 4.9,
    reviewsCount: 218,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800',
    description: 'Iluminador compacto de fórmula sedosa cargado con microperlas reflectoras de luz que recrean un brillo celestial.',
    longDescription: 'Consigue la luminosidad definitiva. Este iluminador combina la sedosidad de una crema con la ligereza de un polvo. Desarrollado con perlas ultrafinas cortadas con láser, refracta la luz de forma multidimensional en lugar de escarchada. Se funde directamente en los pómulos, puente de la nariz y arco de cupido para un brillo húmedo y sofisticado.',
    benefits: [
      'Efecto estroboscópico sutil o intenso construible paso a paso',
      'Fórmula libre de talco impregnada de aceites botánicos',
      'Larga duración sin resecar ni incrustarse en líneas finas',
      'Estuche recargable con espejo de alta definición integrado'
    ],
    ingredients: 'Mica Natural, Escualano, Aceite de Semilla de Jojoba, Extracto de Flor de Manzanilla, Estearato de Zinc, Sílice Orgánica, Caprilmeticona, Caprilil Glicol.',
    shades: [
      { id: 'ggh-champagne', name: 'Champagne Mist', hex: '#FAF3EA', description: 'Luz perlada suave ideal para pieles claras.' },
      { id: 'ggh-rosegold', name: 'Rose Gold Radiance', hex: '#E7C5B8', description: 'Rosa cálido dorado para pieles claras-medias y oliva.' },
      { id: 'ggh-bronze', name: 'Bronze Soleil', hex: '#C28E61', description: 'Oro bronce rico perfecto para destacar tez profundamente bronceada.' }
    ],
    isBestSeller: true,
    isNew: true
  },
  {
    id: 'velvet-rose-lip-gloss',
    name: 'Velvet Rose Lip Gloss',
    category: 'labios',
    categoryLabel: 'Labios',
    price: 22.00,
    rating: 4.7,
    reviewsCount: 96,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800',
    description: 'Brillo de labios de alta definición no pegajoso que nutre profundamente con un velo de acabado satinado y sutil fragancia a rosas.',
    longDescription: 'Mima tus labios con el máximo confort de un tratamiento y la suntuosidad de un brillo de alta costura. Formulado con manteca de karité, aceite de rosa mosqueta y péptidos voluminizadores naturales, Velvet Rose aporta brillo inmediato de efecto espejo mientras rellena los surcos labiales secos, aportando un tinte de rosa sofisticado y carnal.',
    benefits: [
      'Brillo cristalino absoluto sin ningún tipo de textura pegajosa',
      'Fórmula acondicionadora e hidratante que repara labios agrietados',
      'Ligero efecto voluminizador indoloro gracias a péptidos naturales',
      'Aroma y sabor celestial a extracto puro de pétalos de Rosa de Damasco'
    ],
    ingredients: 'Aceite de Semilla de Ricino, Copolímero de Aceite de Rosa Mosqueta, Manteca de Karité, Péptido Palmitoil Tripéptido-1, Aceite Esencial de Rosa Damascena, Mica, Extracto de Stevia.',
    shades: [
      { id: 'vrlg-nude', name: 'Chiffon Nude', hex: '#D8A589', description: 'Nude melocotón suave translúcido para diario.' },
      { id: 'vrlg-rose', name: 'Velvet Rose', hex: '#C77579', description: 'Rosa floral que realza el rubor labial natural.' },
      { id: 'vrlg-crimson', name: 'Crimson Shimmer', hex: '#A62C3A', description: 'Rojo vivo cristalino con exquisitas partículas reflectantes doradas.' }
    ],
    isNew: false
  },
  {
    id: 'silk-touch-foundation',
    name: 'Silk Touch Foundation',
    category: 'rostro',
    categoryLabel: 'Rostro',
    price: 45.00,
    rating: 4.9,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800',
    description: 'Base de maquillaje de cobertura media a completa con un suntuoso tacto de seda que dura 24 horas y protege la piel.',
    longDescription: 'Nuestra obra maestra. Una base fluida de rendimiento profesional que actúa como una segunda piel transpirable. Formulada con pigmentos de aminoácidos hidrófobos, resiste la humedad, el sudor y la transferencia, dejando un acabado semi-satinado mate luminoso que imita la reflectividad saludable de la piel joven en lugar de verse plano u opaco.',
    benefits: [
      'Cobertura fotogénica de alta definición de hasta 24 horas',
      'Textura ligera y flexible que se estira con la expresión facial sin cuartear',
      'Formulado con niacinamida al 2% para refinar la textura de la piel con el uso continuo',
      'Filtro mineral FPS 20 contra rayos UVA/UVB'
    ],
    ingredients: 'Niacinamida, Extracto de Flor de Loto, Cera de Cande lilla, Dimeticona Ecológica, Óxido de Zinc, Sílice, Caprililglicol, Ácido Hialurónico Libre, Pigmentos Protegidos por Aminoácidos.',
    shades: [
      { id: 'stf-fair', name: 'Fair Ivory', hex: '#FBEFE0', description: 'Tono porcelana muy claro con subtonos fríos.' },
      { id: 'stf-neutral', name: 'Neutral Beige', hex: '#DFC3AC', description: 'Tono medio equilibrado que se adapta a pieles neutras.' },
      { id: 'stf-honey', name: 'Warm Honey', hex: '#C1997E', description: 'Tono oliva y medio-cálido con subtonos dorados.' },
      { id: 'stf-espresso', name: 'Deep Espresso', hex: '#6C442B', description: 'Tono profundo y opulento de subtono neutro.' }
    ],
    isBestSeller: true
  },
  {
    id: 'liquid-gold-drops',
    name: 'Liquid Gold Drops',
    category: 'brillo',
    categoryLabel: 'Brillo e Iluminación',
    price: 38.00,
    rating: 4.8,
    reviewsCount: 184,
    image: 'https://images.unsplash.com/photo-1599733594230-6b823276abcc?q=80&w=800',
    description: 'Elíxir de brillo concentrado fluido multiuso. Mézclalo con tu crema favorita o aplícalo directo para un resplandor bronceador.',
    longDescription: 'Consigue el icónico "vacation skin glow" al instante. Estas gotas concentradas contienen oro fluido coloidal suspendido en un suero nutritivo de aceite de argán salvaje y aceite de semilla de espuma de prado. Mezcla una gota con tu hidratante diaria para un brillo global de salud pura, o aplícalo como prebase e iluminador de alto impacto.',
    benefits: [
      'Altas concentraciones de minerales micronizados dorados',
      'Aceite de argán orgánico reciclado que suaviza al instante la piel rígida',
      'Fórmula 100% líquida mezclable de forma homogénea con cualquier base',
      'Sin aceites comedogénicos ni fragancias sintéticas'
    ],
    ingredients: 'Aceite de Semilla de Argán, Oro de 24k Coloidal, Aceite de Meadowfoam, Mica, Escualano Vegetal, Extracto de Cacao de Comercio Justo, Ésteres de Jojoba.',
    shades: [
      { id: 'lgd-opal', name: 'Opal Pink Dew', hex: '#FFF5EE', description: 'Luminiscencia rosa pálido holográfica para un brillo de cristal.' },
      { id: 'lgd-gold', name: 'Soleil Gold', hex: '#E0C097', description: 'Resplandor de oro puro de 24 quilates universal.' },
      { id: 'lgd-amber', name: 'Warm Bronze', hex: '#CA9E7A', description: 'Bronceado cálido profundo ideal para esculpir y dar calidez.' }
    ],
    isNew: true
  },
  {
    id: 'velvet-blush-balm',
    name: 'Velvet Blush Balm',
    category: 'rostro',
    categoryLabel: 'Rostro',
    price: 25.00,
    rating: 4.6,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1631730359575-38e4755d772b?q=80&w=800',
    description: 'Rubor cremoso que se transforma en polvo aterciopelado al contacto. Difuminado natural y jugoso para mejillas y labios.',
    longDescription: 'El soplo de juventud definitivo en tus mejillas. Estrechado en un estuche cilíndrico minimalista, este bálsamo enriquecido con aceite de camelia utiliza micro-ceras que se derriten suavemente con el calor de los dedos. Se extiende sin parches, ofreciendo un rubor natural traslúcido y sedoso idéntico al rubor natural después de un paseo matutino.',
    benefits: [
      'Transición cremosa de fácil difuminado con acabado aterciopelado satinado',
      'Enriquecido con ceramidas para potenciar y mantener la barrera dérmica',
      'Multiuso perfecto tanto para mejillas como para teñir suavemente los labios',
      'Formato sumamente compacto para retoques de lujo fuera de casa'
    ],
    ingredients: 'Aceite de Semilla de Camellia Japonica, Mezcla de Ceramidas, Cera de Carnauba, Candellila, Acetato de Tocoferilo, Dióxido de Silicio micronizado, Pigmentos Orgánicos de Cereza.',
    shades: [
      { id: 'vbb-rose', name: 'Soft Peony', hex: '#E2979D', description: 'Rosa peonía empolvado ultra romántico.' },
      { id: 'vbb-coral', name: 'Gilded Coral', hex: '#DF8B70', description: 'Melocotón vibrante con finísimos destellos solares.' },
      { id: 'vbb-berry', name: 'Spiced Plum', hex: '#9E5B63', description: 'Plum profundo, elegante y misterioso para pieles medias a oscuras.' }
    ]
  },
  {
    id: 'satin-lip-souffle',
    name: 'Satin Lip Soufflé',
    category: 'labios',
    categoryLabel: 'Labios',
    price: 26.00,
    rating: 4.8,
    reviewsCount: 114,
    image: 'https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?q=80&w=800',
    description: 'Labial líquido cremoso batido de cobertura total con un acabado de seda mate que no reseca ni deforma la textura labial.',
    longDescription: 'Di adiós a los labiales mate asfixiantes. El Satin Lip Soufflé es un labial batido deliciosamente ligero formulado con polímeros elastómeros y cera regeneradora de abeja mimosa. Aporta color sólido concentrado al instante, suaviza las arrugas de los labios secos y mantiene una flexibilidad excepcional con un elegante velo mate difuso.',
    benefits: [
      'Fórmula batida súper acolchada que abraza el labio sin adherirse al pliegue',
      'Hasta 12 horas de confort de hidratación profunda gracias al aguacate orgánico',
      'Pigmentación total con una mínima capa de aplicación',
      'Aplicador de precisión esculpida para delinear de forma precisa'
    ],
    ingredients: 'Aceite de Aguacate, Manteca de Mango, Cera de Mimosa, Polímeros Mate Reductores, Ácido Hialurónico, Dióxido de Titanio, Óxidos Minerales, Linalol.',
    shades: [
      { id: 'sls-pink', name: 'Petal Whip', hex: '#D291BC', description: 'Rosa claro frío sutil y chic.' },
      { id: 'sls-mauve', name: 'Cashmere Mauve', hex: '#A36875', description: 'Malva neutro clásico que combina con cualquier maquillaje.' },
      { id: 'sls-scarlet', name: 'Royal Carmine', hex: '#B22222', description: 'Rojo borgoña soberbio y magnético.' }
    ],
    isNew: true
  },
  {
    id: 'stardust-eyes',
    name: 'Stardust Eyeshadow Quad',
    category: 'ojos',
    categoryLabel: 'Ojos',
    price: 36.00,
    rating: 4.9,
    reviewsCount: 130,
    image: 'https://images.unsplash.com/photo-1515688594390-b649af70d282?q=80&w=800',
    description: 'Paleta de sombras de ojos cuádruple de pigmentación mineral rica con combinaciones de acabados mate y destellos de cristal celestial.',
    longDescription: 'Es el juego perfecto de luces en tus ojos. Cuatro sombras minerales elegidas con un gusto impecable para esculpir, definir e iluminar la mirada en segundos. Su tecnología patentada de molido húmedo de partículas minerales permite un color ultradenso que se asienta como crema pero se difumina como aire, prometiendo nulo deslizamiento.',
    benefits: [
      'Cuatro sombras complementarias: 2 mate sedosos y 2 destellos celestiales',
      'Fórmula hipoalergénica sin talco ni gluten, apta para portadores de lentillas',
      'Se mantiene vibrante todo el día sin acumularse en los pliegues oculares',
      'Estuche de metal recargable con cierre magnético escultural'
    ],
    ingredients: 'Mica Pura, Magnesio Estearato, Manteca de Karité, Extracto de Semilla de Uva Resveratrol, Aceite de Argán, Dióxido de Silicio.',
    shades: [
      { id: 'sde-universe', name: 'Golden Nebula', hex: '#AC806B', description: 'Paleta de cobres ricos, cremas mate y destellos dorados cósmicos.' }
    ]
  }
];

export const REVIEWS = [
  {
    id: 'rev-1',
    name: 'Camila Santis',
    rating: 5,
    date: 'Hace 3 días',
    content: 'La Lustre Skin Tint es literalmente un antes y un después. Mi piel luce radiante, dewy y fresca. Como si hubiera bebido 3 litros de agua. No quiero volver a usar bases convencionales.',
    productName: 'Lustre Skin Tint',
    shadeName: '150 Porcelain Pearl'
  },
  {
    id: 'rev-2',
    name: 'Valentina Mendoza',
    rating: 5,
    date: 'Hace 1 semana',
    content: 'Compré las Liquid Gold Drops en Soleil Gold y madre mía... el brillo en los pómulos es asombroso. Lo mezclo con mi hidratante y a veces con la base para un glow estéreo. ¡Recomendadísimo!',
    productName: 'Liquid Gold Drops',
    shadeName: 'Soleil Gold'
  },
  {
    id: 'rev-3',
    name: 'Sofía Guerrero',
    rating: 5,
    date: 'Hace 2 semanas',
    content: 'Por fin un gloss que no se siente como pegamento caliente. El Velvet Rose es el color nude rosado más elegante que he tenido jamas. Huele delicioso, super natural.',
    productName: 'Velvet Rose Lip Gloss',
    shadeName: 'Velvet Rose'
  }
];

export const ROUTINE_STEPS = [
  {
    id: 1,
    question: '¿Cuál es tu tipo de piel dominante?',
    options: [
      { label: 'Seca / Deshidratada', value: 'dry', description: 'Buscas máxima hidratación y reflejo jugoso.' },
      { label: 'Mixta / Normal', value: 'mixed', description: 'Buscas brillo controlado y textura sedosa.' },
      { label: 'Grasa', value: 'oily', description: 'Buscas un acabado semi-mate que conserve la luminosidad natural.' }
    ]
  },
  {
    id: 2,
    question: '¿Qué tipo de acabado o "Look" es tu ideal?',
    options: [
      { label: 'Natural Dewy (Efecto Mojado)', value: 'natural', description: 'Brillo radiante húmedo, casi imperceptible pero deslumbrante.' },
      { label: 'Glamour Glow (Máxima Escultura)', value: 'glam', description: 'Pómulos metalizados de alto impacto y labios súper voluminosos.' },
      { label: 'Velvet Matte (Sedoso Sofisticado)', value: 'matte', description: 'Contorno empolvado impecable de larga duración que respira.' },
      { label: 'Minimalist Polish', value: 'minimalist', description: 'Lo esencial rápido: piel fresca unificada y un toque rápido de bálsamo.' }
    ]
  },
  {
    id: 3,
    question: '¿Cuál es el tono natural de tu tez?',
    options: [
      { label: 'Piel Clara / Porcelana (Fair)', value: 'fair', description: 'Te quemas fácilmente ante el sol.' },
      { label: 'Piel Media / Oliva / Trigueña (Medium)', value: 'medium', description: 'Te bronceas de manera gradual.' },
      { label: 'Piel Morena / Oscura / Rica (Deep)', value: 'deep', description: 'Te bronceas profundamente de inmediato.' }
    ]
  }
];
