export type PricingPack = {
  name: string;
  price: string;
  suffix: string;
  note: string;
  detail: string;
  featured: boolean;
  badge: string;
  features: string[];
};

export const PRICING_PACKS: PricingPack[] = [
  {
    name: "STORY Pack",
    price: "$2,000",
    suffix: "MXN",
    note: "Paquete mensual",
    detail:
      "Cinco historias para presentar un producto local, negocio o marca, con una publicación por semana durante el mes. La sexta historia se incluye de regalo.",
    featured: false,
    badge: "",
    features: [
      "5 historias durante el mes (1 por semana)",
      "6.ª publicación de historias sin costo",
      "Contenido sobre producto local, negocio o marca",
      "Calendario de publicación acordado previamente",
    ],
  },
  {
    name: "Pack VB Premium",
    price: "$2,500",
    suffix: "MXN",
    note: "Video + stories",
    detail:
      "Una pieza de video para comunicar una experiencia o producto, acompañada de cuatro historias y una mención promocional.",
    featured: false,
    badge: "",
    features: [
      "1 video de experiencia o producto",
      "4 historias para acompañar la campaña",
      "Mención del cupón promocional Promo VB",
      "Valor del descuento y condiciones acordados con la marca; el cliente debe mencionar o presentar el cupón",
    ],
  },
  {
    name: "Pack Voiceover",
    price: "$500–$3,000",
    suffix: "MXN",
    note: "Locución a medida",
    detail:
      "Audio de locución estilo podcast para el marketing de un negocio, marca o producto. El alcance, la duración y el contenido específico se definen previamente con el cliente.",
    featured: false,
    badge: "",
    features: [
      "Locución en formato de audio con estilo podcast",
      "Pensado para comunicar un negocio, marca o producto",
      "Alcance, duración y contenido acordados antes de producir",
      "Precio final según los requerimientos de la propuesta",
    ],
  },
  {
    name: "Pack Anual VB",
    price: "$12,499",
    suffix: "MXN / año",
    note: "Suscripción anual",
    detail:
      "Una presencia creativa constante durante 12 meses. El precio corresponde al periodo anual completo, no a una mensualidad.",
    featured: true,
    badge: "MÁS VENDIDO",
    features: [
      "1 voiceover al mes · 12 durante el año",
      "4 historias al mes · 48 durante el año",
      "1 video al mes · 12 durante el año",
      "Calendario y alcance coordinados previamente con la marca",
    ],
  },
];

export const BRANDS: Array<[string, string]> = [
  ["api", "by mímico"],
  ["vainila", "Health & green bar"],
  ["A&K BEAUTY CENTER", "Colaboración registrada"],
  ["Felibert & Loza", "Advanced Dentistry"],
  ["EMPLOYEES ONLY", "Mixology workshops · Roma Norte · CDMX · Est. 2024"],
  ["CASA ARTEMISA", "Colaboración registrada"],
  ["VSB LASER CENTER", "Colaboración registrada"],
  ["vinito& finanzas", "Colaboración registrada"],
  ["WOMED", "Women's clinic & fertility Mexico"],
  ["EXQUISITO CAFE", "Colaboración registrada"],
];

export const SERVICES: Array<[string, string, string, string]> = [
  [
    "01",
    "Videos UGC",
    "Videos verticales con narrativa natural, demostración y un mensaje adaptado al objetivo de la marca.",
    "TikTok · Reels · Ads",
  ],
  [
    "02",
    "Stories estratégicas",
    "Historias breves para presentar productos, experiencias, novedades y llamados a la acción.",
    "Instagram Stories",
  ],
  [
    "03",
    "Collabs & eventos",
    "Colaboraciones con marcas, experiencias presenciales, eventos y locaciones de la CDMX.",
    "A cotizar",
  ],
  [
    "04",
    "Microinfluencer",
    "Contenido con voz propia y conexión con audiencias locales o de nicho, según la campaña.",
    "Alcance de comunidad",
  ],
  [
    "05",
    "Trending videos",
    "Piezas inspiradas en tendencias relevantes, adaptadas a la personalidad de cada marca.",
    "Cultura social",
  ],
  [
    "06",
    "Voiceover",
    "Locución y narración para dar claridad, ritmo y personalidad a piezas audiovisuales.",
    "Voz para tu historia",
  ],
];
