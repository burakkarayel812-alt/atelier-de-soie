import { asset } from '../lib/asset';

export interface Product {
  id: string;
  slug: string;
  capacity: string;
  vibe?: string;
  images: string[];
  name: {
    tr: string;
    en: string;
    fr: string;
  };
  subtitle: {
    tr: string;
    en: string;
    fr: string;
  };
  description: {
    tr: string;
    en: string;
    fr: string;
  };
  materials: {
    tr: string[];
    en: string[];
    fr: string[];
  };
  features: {
    tr: string[];
    en: string[];
    fr: string[];
  };
  usage: {
    tr: string;
    en: string;
    fr: string;
  };
  straps?: {
    tr: string[];
    en: string[];
    fr: string[];
  };
  price: string;
}

const RAW_PRODUCTS: Product[] = [
  {
    id: "urban-olive",
    slug: "urban-olive",
    capacity: "4L",
    price: "7.299 TL",
    images: [
      "/images/products/urban-olive-1.png",
      "/images/products/urban-olive-2.png",
      "/images/products/urban-olive-3.png",
      "/images/products/urban-olive-4.png",
    ],
    name: {
      tr: "Urban Olive",
      en: "Urban Olive",
      fr: "Urban Olive",
    },
    subtitle: {
      tr: "Pratik Zarafet & Şehir İmzası",
      en: "Practical Elegance & Urban Signature",
      fr: "Élégance Pratique & Signature Urbaine",
    },
    description: {
      tr: "Urban Olive, modern şehir yaşamının dinamik ritmine uyum sağlamak için tasarlandı. Dayanıklı kanvas ve usta el işçiliği deri detayların uyumu, şıklığı fonksiyonellikle buluşturuyor.",
      en: "Urban Olive is crafted to complement the dynamic rhythm of modern city life. Harmonizing durable canvas with finely crafted leather accents, it brings functionality to high elegance.",
      fr: "Urban Olive est conçu pour accompagner le rythme dynamique de la vie urbaine moderne. Harmonisant une toile durable avec des détails en cuir raffinés.",
    },
    materials: {
      tr: ["Dayanıklı Premium Kanvas", "Pürüzsüz Hakiki Deri Detaylar", "Paslanmaz Metal Aksamlar"],
      en: ["Durable Premium Canvas", "Smooth Genuine Leather Accents", "Stainless Metal Hardware"],
      fr: ["Toile Véritable Haute Durabilité", "Détails en Cuir Lisse Premium", "Finitions Métalliques Inoxydables"],
    },
    features: {
      tr: [
        "Bol iç hacim (Laptop veya defter sığar)",
        "Güvenli fermuarlı ana bölme + küçük iç cep",
        "Ayarlanabilir ergonomik askı",
        "4 Litre geniş iç hacim"
      ],
      en: [
        "Spacious interior (Fits laptop or tablet/notebook)",
        "Secure zippered main compartment + inner pocket",
        "Adjustable ergonomic strap",
        "4 Liter optimal capacity"
      ],
      fr: [
        "Intérieur spacieux (Convient aux ordinateurs portables & carnets)",
        "Compartiment principal zippé sécurisé + poche intérieure",
        "Bandoulière ergonomique ajustable",
        "Capacité idéale de 4 Litres"
      ],
    },
    usage: {
      tr: "Şehirde günlük kullanım, okul veya spor sonrası için pratik, lüks ve şık seçim.",
      en: "Ideal for city strolls, academia, or post-workout sophisticated routine.",
      fr: "Idéal pour les déplacements urbains, les cours ou l'élégance décontractée après le sport.",
    }
  },
  {
    id: "elegance-soie",
    slug: "elegance-soie",
    capacity: "2L",
    price: "8.999 TL",
    images: [
      "/images/products/elegance-soie-1.png",
      "/images/products/elegance-soie-2.png",
      "/images/products/elegance-soie-3.png",
      "/images/products/elegance-soie-4.png",
    ],
    name: {
      tr: "Élégance Soie",
      en: "Élégance Soie",
      fr: "Élégance Soie",
    },
    subtitle: {
      tr: "Gece & Gündüz Çift Askılı Minimal Lüks",
      en: "Dual-Strap Minimal Luxury for Day & Night",
      fr: "Luxe Minimaliste Double Porté Jour & Nuit",
    },
    description: {
      tr: "Pütürlü dokulu deri ve pürüzsüz taba derinin kontrastı, tabandaki zeytin yeşili çizgi ile taçlandırıldı. Kısa deri askısı ve opsiyonel ince altın zinciri ile gündüzden geceye zahmetsiz geçiş sunar.",
      en: "The contrast of grained pebbled leather and smooth tan hide is crowned with a subtle olive green bottom baseline accent. Includes a short leather shoulder strap and an optional thin gold chain.",
      fr: "Le contraste du cuir grainé et du cuir tan lisse est magnifié par un liseré vert olive signature à la base. Livré avec une bandoulière courte et une chaîne dorée fine optionnelle.",
    },
    materials: {
      tr: ["Pütürlü / Dokulu Hakiki Deri", "Pürüzsüz Taba Deri", "Fırçalanmış Altın Donanım"],
      en: ["Grained Textured Genuine Leather", "Smooth Tan Leather Accent", "Brushed Gold Hardware"],
      fr: ["Cuir Grainé de Première Qualité", "Cuir Lisse Couleur Tan", "Accastillage Doré Brossé"],
    },
    features: {
      tr: [
        "Alt kısımda özel zeytin yeşili imza çizgisi",
        "Kahverengi el işçiliği tokalar",
        "Minimal kabartmalı marka işareti",
        "2 Litre hacim"
      ],
      en: [
        "Signature olive green bottom baseline",
        "Craftsman brown buckle elements",
        "Minimal embossed Atelier de Soie mark",
        "2 Liter compact refined volume"
      ],
      fr: [
        "Liseré vert olive signature à la base",
        "Boucles artisanales en cuir brun",
        "Marquage minimaliste Atelier de Soie",
        "Volume compact de 2 Litres"
      ],
    },
    straps: {
      tr: [
        "Kol için kısa, hafif omuz askısı",
        "Opsiyonel ince altın zincir (akşam davetleri için)"
      ],
      en: [
        "Short lightweight leather shoulder strap for day wear",
        "Optional fine gold chain strap for evening elegance"
      ],
      fr: [
        "Bandoulière courte et légère en cuir pour le jour",
        "Chaîne fine dorée optionnelle pour le soir"
      ]
    },
    usage: {
      tr: "Gündüz şehir stilinden akşam davetlerine uzanan zamansız zarafet.",
      en: "Seamless transition from effortless daywear to sophisticated evening affairs.",
      fr: "Transition parfaite de l'élégance de journée aux soirées parisiennes.",
    }
  },
  {
    id: "terre-elegante",
    slug: "terre-elegante",
    capacity: "Cardholder / Slim Clutch",
    vibe: "Luxury minimal • Old money • Zamansız şıklık ✨",
    price: "3.399 TL",
    images: [
      "/images/products/terre-elegante-1.png",
      "/images/products/terre-elegante-2.png",
      "/images/products/terre-elegante-3.png",
      "/images/products/terre-elegante-4.png",
    ],
    name: {
      tr: "Terre Élégante",
      en: "Terre Élégante",
      fr: "Terre Élégante",
    },
    subtitle: {
      tr: "Old Money Esintili Lüks Kartlık & Portföy",
      en: "Old Money Inspired Luxury Cardholder & Slim Clutch",
      fr: "Porte-Cartes & Pochette de Luxe Style Old Money",
    },
    description: {
      tr: "Terre Élégante, saf estetik ve işlevselliğin mikro düzeydeki temsilcisidir. Premium dokulu vegan derisi, yumuşak yüzey el işçiliği ve kabartmalı altın Atelier de Soie logosu ile sessiz lüksün simgesidir.",
      en: "Terre Élégante embodies quiet luxury in compact form. Crafted from premium textured vegan leather with ultra-soft finishing, subtle double-layer structure, and embossed Atelier de Soie crest.",
      fr: "Terre Élégante incarne le luxe discret sous forme compacte. Fabriqué en cuir végan grainé premium avec des finitions d'une douceur exceptionnelle.",
    },
    materials: {
      tr: ["Premium Dokulu Vegan Deri", "Yumuşak Yüzeyli Özel İşçilik", "Dayanıklı Çift Katlı Dikişler"],
      en: ["Premium Textured Vegan Leather", "Soft-Touch Artisan Finish", "Reinforced Double-Stitching"],
      fr: ["Cuir Végan Grainé Haute Qualité", "Finition Douce Artisanale", "Surpiqûres Doublées Renforcées"],
    },
    features: {
      tr: [
        "İnce çift katlı minimalist yapı",
        "Çoklu kart ve banknot bölmeleri",
        "Deri üzerine kabartmalı lüks Atelier de Soie logosu",
        "Vibe: Luxury Minimal • Old Money • Zamansız Şıklık ✨"
      ],
      en: [
        "Ultra-slim double-layer construction",
        "Multiple card slots & note compartments",
        "Debossed luxury gold Atelier de Soie logo",
        "Vibe: Luxury Minimal • Old Money • Timeless Polish ✨"
      ],
      fr: [
        "Structure ultra-fine double épaisseur",
        "Compartiments multiples pour cartes & billets",
        "Logo Atelier de Soie gaufré en relief",
        "Vibe: Luxury Minimal • Old Money • Élégance Intemporelle ✨"
      ],
    },
    usage: {
      tr: "Günlük minimalist kullanım, özel davetler ve rafine kombinler için ideal.",
      en: "Perfect for minimalist carry, black-tie galas, and polished everyday style.",
      fr: "Parfait pour l'usage quotidien minimaliste et les tenues de soirée habillées.",
    }
  },
  {
    id: "le-flaneur",
    slug: "le-flaneur",
    capacity: "4L",
    price: "11.699 TL",
    images: [
      "/videos/tanitim.mp4",
      "/images/products/le-flaneur-1.png",
      "/images/products/le-flaneur-2.png",
      "/images/products/le-flaneur-3.png",
      "/images/products/le-flaneur-4.png",
    ],
    name: {
      tr: "Le Flâneur",
      en: "Le Flâneur",
      fr: "Le Flâneur",
    },
    subtitle: {
      tr: "Sokak Gezgini - Chanel İmzalı İkonik Askı",
      en: "The Street Wanderer - Iconic Woven Chain Strap",
      fr: "Le Flâneur - Chaîne Cuir Tressée Iconique",
    },
    description: {
      tr: "Paris sokaklarında özgürce gezinen kentli ruhlar için tasarlanan Le Flâneur; pütürlü gövdesi, eskitme altın metalleri ve Chanel tarzı derili altın zincir askısıyla zamansız ikonik stili temsil eder.",
      en: "Designed for urban wanderers strolling the boulevard of Paris. Features grained leather body, smooth tan highlights, brushed antique gold metalwork, and an iconic Chanel-inspired leather-woven gold chain strap.",
      fr: "Conçu pour les esprits libres arpentant les pavés parisiens. Allie un cuir grainé robuste à des détails en cuir tan et une chaîne dorée tressée de cuir style Chanel.",
    },
    materials: {
      tr: [
        "Ana Gövde: Grained (Pütürlü/Dokulu) Deri",
        "Kontrast Detaylar: Pürüzsüz Taba/Kahve Deri",
        "Aksamlar (Hardware): Eskitme / Fırçalanmış Altın Metal",
        "İç Astar: Koyu Kahve Tekstil / Süet Doku"
      ],
      en: [
        "Main Body: Grained Pebbled Premium Leather",
        "Contrast Details: Smooth Tan / Cognac Leather",
        "Hardware: Brushed Antique Gold Metal",
        "Lining: Rich Dark Brown Textile / Suede Feel"
      ],
      fr: [
        "Corps Principal: Cuir Grainé Premium",
        "Détails Contrastés: Cuir Tan Lisse Cognac",
        "Accastillage: Métal Doré Vieilli / Brossé",
        "Doublure Intérieure: Suède & Textile Brun Profond"
      ],
    },
    features: {
      tr: [
        "Tasarım: Gold zincirin içerisinden taba rengi deri şerit geçirilerek oluşturulmuş ikonik Chanel tarzı askı",
        "Çift Güvenlikli Kapanma: Ön tarafta şık kemer tokası görünümü",
        "Kapağın altında pratik mıknatıslı çıtçıt (magnetic snap)",
        "4 Litre geniş hacim"
      ],
      en: [
        "Design: Gold chain woven with tan leather ribbon (Chanel style iconic strap)",
        "Dual Security Closure: Elegant belt buckle front facade",
        "Convenient magnetic snap closure concealed under flap",
        "4 Liter spacious capacity"
      ],
      fr: [
        "Design: Chaîne dorée entrelacée d'un ruban de cuir tan (Style Chanel iconique)",
        "Fermeture Double Sécurité: Boucle de ceinture élégante en façade",
        "Bouton aimanté magnétique pratique dissimulé sous le rabat",
        "Capacité généreuse de 4 Litres"
      ],
    },
    usage: {
      tr: "Paris sokaklarından dünya metropollerine, sokak gezginlerinin vazgeçilmez lüks eşlikçisi.",
      en: "From Parisian boulevards to global capitals, the ultimate companion for modern flâneurs.",
      fr: "Des boulevards parisiens aux métropoles du monde, le compagnon ultime des flâneurs modernes.",
    }
  }
];

// Görsel ve video yollarına basePath eklenir (GitHub Pages alt dizin desteği).
export const PRODUCTS: Product[] = RAW_PRODUCTS.map((product) => ({
  ...product,
  images: product.images.map(asset),
}));
