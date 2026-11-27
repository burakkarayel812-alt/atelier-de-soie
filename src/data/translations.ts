export type Language = 'tr' | 'en' | 'fr';

export const TRANSLATIONS = {
  nav: {
    home: { tr: "Ana Sayfa", en: "Home", fr: "Accueil" },
    collection: { tr: "Koleksiyon", en: "Collection", fr: "Collection" },
    heritage: { tr: "Mirasımız (1978)", en: "Heritage (1978)", fr: "Héritage (1978)" },
    audience: { tr: "Hedef Kitle & Felsefe", en: "Target & Vision", fr: "Vision & Philosophie" },
    craftsmanship: { tr: "Ustalık & Detaylar", en: "Craftsmanship", fr: "Savoir-Faire" },
    contact: { tr: "Atölye Randevu", en: "Book Appointment", fr: "Prendre Rendez-vous" },
  },
  hero: {
    tagline: { tr: "PARIS, 1978", en: "PARIS, 1978", fr: "PARIS, 1978" },
    title: {
      tr: "Sadeliğin İçindeki Lüksü Keşfedin",
      en: "Discover Luxury Whispered in Simplicity",
      fr: "Découvrez le Luxe dans la Simplicité"
    },
    subtitle: {
      tr: "Gösterişten uzak, dokunduğunuz anda kalitesini hissettiren zamansız Paris tasarımı.",
      en: "Unpretentious, understated Parisian craft that speaks through pure tactile quality.",
      fr: "Un artisanat parisien sobre, révélé au premier toucher."
    },
    ctaPrimary: { tr: "Koleksiyonu Keşfet", en: "Explore Collection", fr: "Découvrir la Collection" },
    ctaSecondary: { tr: "Markanın Hikayesi", en: "Our Story", fr: "Notre Histoire" },
    stats: [
      { value: "1978", label: { tr: "Paris Kuruluşu", en: "Paris Founding", fr: "Fondation à Paris" } },
      { value: "4L & 2L", label: { tr: "Zarif Kapasite", en: "Refined Capacity", fr: "Capacité Raffinée" } },
      { value: "100%", label: { tr: "Hakiki Deri", en: "Grained Leather", fr: "Cuir Grainé" } },
      { value: "Chanel", label: { tr: "Örgü Zincir Stili", en: "Style Woven Chain", fr: "Chaîne Tressée" } },
    ],
  },
  history: {
    badge: { tr: "MARKANIN TARİHİ", en: "BRAND HERITAGE", fr: "HÉRITAGE DE LA MARQUE" },
    title: {
      tr: "Paris’in Zarif Sokaklarından Günümüze",
      en: "From Elegant Parisian Streets to Modern Grace",
      fr: "Des Rues Élégantes de Paris à la Grâce Moderne"
    },
    p1: {
      tr: "1978 yılında Paris’in zarif sokaklarından birinde kurulan Atelier de Soie, sadeliğin içindeki lüksü keşfetme fikriyle doğdu. Markanın kurucusu, kumaşlara ve detaylara tutkuyla bağlı genç bir tasarımcıydı. Onun amacı, gösterişten uzak ama dokunduğun anda kalitesini hissettiren giyim parçaları üretmekti.",
      en: "Founded in 1978 along one of Paris's most refined avenues, Atelier de Soie was born from the desire to uncover luxury hidden within simplicity. Driven by a passion for exquisite fabrics and immaculate detail, the founder created garments that radiated unpretentious perfection.",
      fr: "Fondée en 1978 dans une rue élégante de Paris, Atelier de Soie est née de l'envie de révéler le luxe au cœur de la simplicité. Passionné par les matières nobles et les détails précis, le fondateur a créé des pièces d'une élégance intemporelle."
    },
    p2: {
      tr: "İlk koleksiyon, sınırlı sayıda üretilen ipek dokunuşlu tişörtler, gömlekler ve ceketlerden oluşuyordu. Kısa sürede Paris’in stil sahibi çevrelerinde dikkat çeken marka, zamansız çizgileri ve kusursuz işçiliğiyle kendine özel bir yer edindi.",
      en: "The debut collection featured limited-run silk-touch tees, tailored shirts, and jackets. Gaining immediate renown among Paris's style connoisseurs, the brand carved a niche defined by timeless lines and flawless craftsmanship.",
      fr: "La première collection comprenait des pièces en soie en édition limitée. Attirant rapidement l'attention du tout-Paris élégant, la marque s'est imposée grâce à des coupes intemporelles et un travail irréprochable."
    },
    p3: {
      tr: "1980’lerin ortalarına gelindiğinde, Atelier de Soie sadece giyimle sınırlı kalmak istemedi. Kurucunun vizyonu doğrultusunda marka, yavaş yavaş çanta ve aksesuar üretimine yöneldi. İlk ipek detaylı çantalar, markanın minimal ve şık tasarım dilini taşıyordu.",
      en: "By the mid-1980s, Atelier de Soie expanded beyond garments into fine leather bags and accessories. The initial silk-accented bags carried the brand's signature minimal and chic aesthetic, captivating fashion circles across Europe.",
      fr: "Au milieu des années 1980, la maison a étendu son savoir-faire à la maroquinerie d'exception. Les premiers sacs aux détails en soie portaient l'empreinte minimale et raffinée de la marque."
    },
    p4: {
      tr: "Bugün Atelier de Soie, hem giyim hem de çanta koleksiyonlarıyla modern zarafeti temsil eden bir marka olarak, geçmişin ustalığını günümüzün sade estetiğiyle buluşturmaya devam ediyor.",
      en: "Today, Atelier de Soie stands as a symbol of modern elegance in both apparel and leathercraft, bridging heritage expertise with contemporary minimalist aesthetics.",
      fr: "Aujourd'hui, Atelier de Soie incarne l'élégance contemporaine, unissant la maîtrise du passé à l'esthétique épurée d'aujourd'hui."
    },
    timeline: [
      { year: "1978", text: { tr: "Paris'te İlk İpek Dokunuşlu Koleksiyon", en: "First Silk-Touch Collection in Paris", fr: "Première Collection Soie à Paris" } },
      { year: "1985", text: { tr: "Çanta & İpek Detaylı Aksesuar Doğuşu", en: "Birth of Bags & Accessories", fr: "Création des Sacs & Accessoires" } },
      { year: "Today", text: { tr: "Modern Zarafet & Old Money Estetiği", en: "Modern Grace & Old Money Aesthetic", fr: "Élégance Moderne & Style Old Money" } }
    ]
  },
  audience: {
    badge: { tr: "HEDEF KİTLE & FELSEFE", en: "AUDIENCE & PHILOSOPHY", fr: "CLIENTÈLE & PHILOSOPHIE" },
    title: {
      tr: "Şehirli, Stil Sahibi & “Az Ama Öz”",
      en: "Urban, Stylish & “Less is More”",
      fr: "Urbain, Élégant & « Moins c'est Mieux »"
    },
    description: {
      tr: "Atelier de Soie, minimal ve zamansız tasarım anlayışıyla şehirli ve stil sahibi genç kitleye hitap eden bir markadır. 18-35 yaş aralığındaki, gösterişten uzak ama kaliteli giyinmeyi tercih eden bireyleri hedefler.",
      en: "Atelier de Soie speaks to urban, discerning individuals aged 18-35 who favor quiet quality over overt logos, embracing clean silhouettes for sophisticated daily life.",
      fr: "Atelier de Soie s'adresse à une clientèle urbaine et stylée âgée de 18 à 35 ans, privilégiant la qualité discrète et les coupes épurées au quotidien."
    },
    pillars: [
      {
        title: { tr: "Age 18 - 35", en: "Age 18 - 35", fr: "Âge 18 - 35" },
        desc: { tr: "Şehir hayatının dinamizmini şıklıkla harmanlayan genç ve özgün kitle.", en: "Young urban trendsetters balancing career dynamism with high aesthetic taste.", fr: "Jeunes actifs urbains alliant dynamisme et goût affirmé." }
      },
      {
        title: { tr: "Az Ama Öz", en: "Less is More", fr: "L'Essentiel Avant Tout" },
        desc: { tr: "Gardırobunda zamansız, nitelikli ve uzun ömürlü parçalara yer veren felsefe.", en: "A philosophy focusing on durable, versatile, heirloom-quality pieces.", fr: "Une philosophie privilégiant des pièces intemporelles et durables." }
      },
      {
        title: { tr: "Old Money & Minimal", en: "Quiet Luxury Aesthetic", fr: "Luxe Discret & Élégance" },
        desc: { tr: "Sessiz lüks, güçlü detaylar ve zarafet içeren tasarım dili.", en: "Subtle elegance, tactile materials, and effortless polish.", fr: "Élégance subtile, matières d'exception et allure naturelle." }
      }
    ]
  },
  productsSection: {
    badge: { tr: "ÖZEL KOLEKSİYON", en: "SIGNATURE PIECES", fr: "PIÈCES SIGNATURE" },
    title: { tr: "4 İkonik Tasarım", en: "4 Iconic Creations", fr: "4 Créations Iconiques" },
    subtitle: {
      tr: "Aşağıdaki ürünlerin her biri usta el işçiliği, sınırlı üretim ve zamansız çizgiler taşır.",
      en: "Each piece below embodies artisan craftsmanship, limited availability, and timeless poise.",
      fr: "Chaque pièce incarne le savoir-faire artisanal, une production limitée et des lignes intemporelles."
    },
    viewDetail: { tr: "Ürün Detayını İncele →", en: "View Product Specs →", fr: "Voir la Fiche Produit →" }
  },
  craftsmanship: {
    badge: { tr: "MALZEME & DOKU", en: "CRAFT & MATERIALS", fr: "SAVOIR-FAIRE & MATIÈRES" },
    title: { tr: "Kusursuz İşçilik, Dokunduğun Anda Hissedilen Kalite", en: "Flawless Craft, Felt at First Touch", fr: "Un Savoir-Faire Révélé au Premier Toucher" },
    items: [
      {
        title: { tr: "Grained & Pürüzsüz Deri", en: "Grained & Smooth Leather", fr: "Cuir Grainé & Cuir Lisse" },
        desc: { tr: "Pütürlü dokulu premium deri ve kontrast pürüzsüz taba detayların armonisi.", en: "A harmonious match of rich pebbled textured leather and smooth cognac highlights.", fr: "L'harmonie parfaite entre le cuir grainé texturé et les accents en cuir tan lisse." }
      },
      {
        title: { tr: "Chanel Tarzı Gold Zincir Askı", en: "Chanel-Style Woven Chain", fr: "Chaîne Dorée Tressée Cuir" },
        desc: { tr: "Gold metal zincirin içinden taba rengi deri şerit geçirilerek yapılan ikonik yapı.", en: "Gold chain meticulously threaded with tan leather ribbon for timeless elegance.", fr: "Chaîne dorée entrelacée d'un ruban en cuir tan pour une tenue iconique." }
      },
      {
        title: { tr: "Çift Güvenlikli Kapanma", en: "Dual Security Closure", fr: "Double Fermeture Sécurisée" },
        desc: { tr: "Estetik kemer tokası görünümü altında pratik mıknatıslı çıtçıt (magnetic snap).", en: "Belt buckle aesthetic on the outside conceal quick-access magnetic snaps.", fr: "Esthétique boucle de ceinture cachant un bouton aimanté pratique." }
      }
    ]
  },
  cart: {
    title: { tr: "Alışveriş Çantanız", en: "Your Shopping Bag", fr: "Votre Panier" },
    empty: { tr: "Çantanız henüz boş.", en: "Your bag is currently empty.", fr: "Votre panier est vide." },
    subtotal: { tr: "Ara Toplam", en: "Subtotal", fr: "Sous-total" },
    shippingNote: { tr: "Paris Atölyemizden ücretsiz sigortalı kargo.", en: "Complimentary insured delivery from Paris Atelier.", fr: "Livraison offerte et assurée depuis notre Atelier parisien." },
    checkout: { tr: "Siparişi Tamamla / Özel Randevu", en: "Proceed to Checkout / Inquiry", fr: "Finaliser la Commande" },
  },
  inquiry: {
    title: { tr: "Atelier de Soie Private Service", en: "Atelier de Soie Private Service", fr: "Service Privé Atelier de Soie" },
    subtitle: {
      tr: "Paris atölyemizden doğrudan bilgi almak veya özel randevu oluşturmak için bilgilerinizi bırakın.",
      en: "Leave your details to request bespoke creation inquiries or private atelier consultations in Paris.",
      fr: "Laissez vos coordonnées pour une demande sur mesure ou un rendez-vous privé à Paris."
    },
    nameLabel: { tr: "Ad Soyad", en: "Full Name", fr: "Nom Complet" },
    emailLabel: { tr: "E-Posta", en: "Email Address", fr: "Adresse E-mail" },
    phoneLabel: { tr: "Telefon / WhatsApp", en: "Phone / WhatsApp", fr: "Téléphone / WhatsApp" },
    noteLabel: { tr: "Notunuz veya Tercih Ettiğiniz Ürün", en: "Your Note or Preferred Product", fr: "Votre Message ou Produit Souhaité" },
    submit: { tr: "Talebi Gönder", en: "Send Inquiry", fr: "Envoyer la Demande" },
    successMsg: {
      tr: "Talebiniz Paris Atölyemize ulaştı. Özel müşteri temsilcimiz sizinle en kısa sürede iletişime geçecektir.",
      en: "Your inquiry has been received at our Paris Atelier. Our private client advisor will connect with you shortly.",
      fr: "Votre demande a bien été reçue par notre Atelier parisien. Notre conseiller privé vous contactera sous peu."
    }
  },
  footer: {
    tagline: { tr: "Paris, 1978 • Quiet Luxury & Timeless Craftsmanship", en: "Paris, 1978 • Quiet Luxury & Timeless Craftsmanship", fr: "Paris, 1978 • Luxe Discret & Savoir-Faire Intemporel" },
    address: { tr: "Rue Saint-Honoré, 75001 Paris, France", en: "Rue Saint-Honoré, 75001 Paris, France", fr: "Rue Saint-Honoré, 75001 Paris, France" },
    rights: { tr: "Tüm Hakları Saklıdır.", en: "All Rights Reserved.", fr: "Tous Droits Réservés." }
  }
};
