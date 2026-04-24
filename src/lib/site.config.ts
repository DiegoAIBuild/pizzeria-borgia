export const siteConfig = {
  // ============================================================
  // BUSINESS INFO — Change these for each client
  // ============================================================
  name: "Pizzeria Borgia",
  tagline: "L'Italie au cœur du Vieux Tours",
  description:
    "Pizzas artisanales cuites au feu de bois, pâte fermentée 48h, produits importés directement de Naples.",
  url: "https://pizzeria-borgia.vercel.app",
  locale: "fr-FR",

  contact: {
    phone: "02 47 XX XX XX",
    email: "contact@pizzeria-borgia.fr",
    address: "12 rue du Grand Marché, 37000 Tours",
    city: "Tours",
    postalCode: "37000",
    country: "FR",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2717.5!2d0.6849!3d47.3941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDIzJzM4LjgiTiAwwrA0MScwNS42IkU!5e0!3m2!1sfr!2sfr!4v1",
    googleMapsLink:
      "https://www.google.com/maps/search/12+rue+du+Grand+March%C3%A9,+37000+Tours",
    parking: "Parking Anatole France à 3 min à pied",
    transport: "Tram ligne A — arrêt Place Jean Jaurès",
  },

  hours: {
    label: "Mar-Dim 12h-14h / 19h-22h30",
    closed: "Fermé le lundi",
    structured: "Tu-Su 12:00-14:00,19:00-22:30",
  },

  social: {
    instagram: "https://instagram.com/pizzeria-borgia",
    facebook: "https://facebook.com/pizzeria-borgia",
    google: "https://g.page/pizzeria-borgia",
  },

  // ============================================================
  // DESIGN TOKENS — Swap palette per client
  // ============================================================
  theme: {
    primary: "#DC2626",
    primaryLight: "#F87171",
    accent: "#CA8A04",
    background: "#FEF2F2",
    backgroundAlt: "#FFFFFF",
    text: "#450A0A",
    textMuted: "#7F1D1D",
    border: "#FECACA",
  },

  // ============================================================
  // CONTENT SECTIONS
  // ============================================================
  hero: {
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1920&q=80",
    rating: 4.8,
    reviewCount: 320,
    cta: { label: "Réserver une table", href: "/reservation" },
    ctaSecondary: { label: "Voir la carte", href: "/carte" },
  },

  about: {
    title: "Une histoire de famille, une passion italienne",
    paragraphs: [
      "Depuis 2015, la famille Borgia perpétue à Tours la tradition de la vraie pizza napolitaine. Notre four à bois, importé directement de Naples, atteint 450°C pour une cuisson en 90 secondes — la signature des grandes pizzerias italiennes.",
      "Notre pâte est pétrie chaque matin et fermente pendant 48 heures pour une digestion légère et un goût incomparable. Tomates San Marzano, mozzarella di bufala AOP, basilic frais : nous ne transigeons pas sur la qualité.",
    ],
    signature: "Marco & Giulia Borgia",
    image: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=800&q=80",
  },

  specialties: [
    {
      name: "La Margherita DOP",
      price: "14€",
      description:
        "Tomate San Marzano, mozzarella di bufala AOP, basilic frais, huile d'olive extra vierge",
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    },
    {
      name: "La Tartufata",
      price: "18€",
      description:
        "Crème de truffe, mozzarella, champignons sauvages, copeaux de parmesan, roquette",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    },
    {
      name: "La Diavola",
      price: "16€",
      description:
        "Tomate, mozzarella, salami piquant calabrais, piment frais, huile pimentée",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80",
    },
    {
      name: "La Quattro Formaggi",
      price: "17€",
      description:
        "Mozzarella, gorgonzola DOP, parmesan, pecorino, miel de châtaignier",
      image: "https://images.unsplash.com/photo-1573821663912-569905455b1c?w=600&q=80",
    },
  ],

  menu: [
    {
      category: "Pizzas Classiques",
      items: [
        { name: "Margherita DOP", price: "14€", description: "Tomate San Marzano, mozzarella di bufala AOP, basilic frais" },
        { name: "Marinara", price: "11€", description: "Tomate, ail, origan, huile d'olive" },
        { name: "Prosciutto", price: "15€", description: "Tomate, mozzarella, jambon de Parme 24 mois" },
        { name: "Napoletana", price: "14€", description: "Tomate, mozzarella, anchois, câpres, olives" },
      ],
    },
    {
      category: "Pizzas Signatures",
      items: [
        { name: "La Tartufata", price: "18€", description: "Crème de truffe, mozzarella, champignons sauvages, parmesan, roquette" },
        { name: "La Diavola", price: "16€", description: "Tomate, mozzarella, salami piquant calabrais, piment frais" },
        { name: "La Quattro Formaggi", price: "17€", description: "Mozzarella, gorgonzola DOP, parmesan, pecorino, miel de châtaignier" },
        { name: "La Végétale", price: "15€", description: "Tomate, mozzarella, aubergines grillées, courgettes, poivrons, pesto" },
      ],
    },
    {
      category: "Antipasti",
      items: [
        { name: "Bruschetta Classica", price: "8€", description: "Tomates fraîches, basilic, ail, huile d'olive" },
        { name: "Burrata", price: "12€", description: "Burrata crémeuse, tomates cerises, pesto maison" },
        { name: "Planche Charcuterie", price: "16€", description: "Sélection de charcuteries italiennes importées" },
      ],
    },
    {
      category: "Desserts",
      items: [
        { name: "Tiramisu Maison", price: "8€", description: "Recette familiale, mascarpone, café espresso" },
        { name: "Panna Cotta", price: "7€", description: "Vanille de Madagascar, coulis de fruits rouges" },
      ],
    },
    {
      category: "Boissons",
      items: [
        { name: "Eau minérale", price: "3€", description: "San Pellegrino ou Acqua Panna" },
        { name: "Soda italien", price: "4€", description: "Limonata, Aranciata, Chinotto" },
        { name: "Verre de vin", price: "5-8€", description: "Sélection de vins italiens" },
        { name: "Birra Moretti", price: "5€", description: "Bière italienne pression 33cl" },
      ],
    },
  ],

  testimonials: [
    {
      text: "La meilleure pizza de Tours, sans hésitation. La pâte est légère, les ingrédients de qualité, et l'accueil chaleureux. On se croirait à Naples.",
      author: "Sophie L.",
      role: "Habitante du quartier",
      rating: 5,
    },
    {
      text: "Découvert par hasard pendant nos vacances, on y est retournés 3 fois en une semaine. La Tartufata est une tuerie.",
      author: "Thomas R.",
      role: "Touriste parisien",
      rating: 5,
    },
    {
      text: "Service rapide même le samedi soir, ambiance familiale, prix justes. Notre QG du dimanche soir.",
      author: "Famille Martin",
      role: "Clients fidèles",
      rating: 5,
    },
  ],

  // ============================================================
  // SEO / SCHEMA.ORG
  // ============================================================
  seo: {
    title: "Pizzeria Borgia Tours | Vraie Pizza Napolitaine au Feu de Bois",
    description:
      "Pizzeria italienne authentique au cœur du Vieux Tours. Pizzas artisanales, four à bois, pâte fermentée 48h. Réservez votre table : 02 47 XX XX XX.",
    keywords: [
      "pizzeria tours",
      "pizza napolitaine tours",
      "restaurant italien tours centre",
      "pizzeria vieux tours",
    ],
    ogImage: "/og-image.jpg",
  },

  schema: {
    "@context": "https://schema.org" as const,
    "@type": "Restaurant" as const,
    name: "Pizzeria Borgia",
    image: "https://pizzeria-borgia.vercel.app/og-image.jpg",
    address: {
      "@type": "PostalAddress" as const,
      streetAddress: "12 rue du Grand Marché",
      addressLocality: "Tours",
      postalCode: "37000",
      addressCountry: "FR",
    },
    telephone: "+332470000000",
    servesCuisine: "Italian",
    priceRange: "€€",
    openingHours: "Tu-Su 12:00-14:00,19:00-22:30",
    aggregateRating: {
      "@type": "AggregateRating" as const,
      ratingValue: "4.8",
      reviewCount: "320",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
