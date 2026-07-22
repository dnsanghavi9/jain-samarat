export const HERO_BANNER = {
  title: "Jain Samrat — Royal Sweets, Pure Jain Delicacies & Farsan",
  subtitle: "Handcrafted with Pure Ghee • 100% Pure Jain • No Onion • No Garlic",
  image: "/images/hero_banner.png",
  tag: "Legacy of Royal Taste Since 1985"
};

export const CATEGORIES = [
  { id: "all", name: "All Delicacies", icon: "Utensils" },
  { id: "sweets", name: "Royal Sweets & Mithai", titleHindi: "शाही मिठाइयाँ", icon: "Crown", image: "/images/royal_sweets.png" },
  { id: "namkeen", name: "Savory Namkeen & Farsan", titleHindi: "नमकीन और फ़रसान", icon: "Flame", image: "/images/namkeen_farsan.png" },
  { id: "thali", name: "Pure Jain Royal Thali", titleHindi: "जैन शाही थाली", icon: "Sparkles", image: "/images/jain_thali.png" },
  { id: "hampers", name: "Festive Gift Hampers", titleHindi: "उपहार एवं त्योहार बॉक्स", icon: "Gift", image: "/images/gift_hampers.png" },
  { id: "chaat", name: "Live Street Chaat & Snacks", titleHindi: "लाइव चाट", icon: "HeartHandshake", image: "/images/live_chaat.png" }
];

export const PRODUCTS = [
  // Royal Sweets
  {
    id: 1,
    category: "sweets",
    title: "Royal Silver Kaju Katli",
    titleHindi: "शाही काजू कतली",
    price: 380,
    weight: "500g",
    rating: 4.9,
    reviews: 142,
    description: "Premium cashew fudge made from select Goan cashews and 99.9% pure silver foil. Melt-in-your-mouth texture with subtle cardamom.",
    image: "/images/royal_sweets.png",
    isPureJain: true,
    isBestseller: true
  },
  {
    id: 2,
    category: "sweets",
    title: "Saffron Motichoor Ladoo (Pure Ghee)",
    titleHindi: "केसर मोतीचूर लड्डू",
    price: 320,
    weight: "500g",
    rating: 4.8,
    reviews: 98,
    description: "Fine gram flour droplets fried to golden perfection in 100% pure desi ghee, infused with Kashmiri saffron strands and pistachio flakes.",
    image: "/images/royal_sweets.png",
    isPureJain: true,
    isBestseller: false
  },
  {
    id: 3,
    category: "sweets",
    title: "Imperial Kaju Pista Roll",
    titleHindi: "काजू पिस्ता रोल",
    price: 420,
    weight: "500g",
    rating: 5.0,
    reviews: 84,
    description: "Delicate cashew rolls filled with a rich pistachio, green cardamom, and dry fruit heart.",
    image: "/images/royal_sweets.png",
    isPureJain: true,
    isBestseller: true
  },
  // Namkeen & Farsan
  {
    id: 4,
    category: "namkeen",
    title: "Special Ratlami Sev",
    titleHindi: "स्पेशल रतलामी सेव",
    price: 140,
    weight: "400g",
    rating: 4.7,
    reviews: 210,
    description: "Authentic spicy gram flour crunch seasoned with clove, black pepper, and secret aromatic spices.",
    image: "/images/namkeen_farsan.png",
    isPureJain: true,
    isBestseller: true
  },
  {
    id: 5,
    category: "namkeen",
    title: "Crispy Royal Mathri",
    titleHindi: "शाही मठरी",
    price: 130,
    weight: "400g",
    rating: 4.6,
    reviews: 65,
    description: "Flaky savory crackers infused with carom seeds (ajwain) and coarsely ground black pepper.",
    image: "/images/namkeen_farsan.png",
    isPureJain: true,
    isBestseller: false
  },
  {
    id: 6,
    category: "namkeen",
    title: "Mini Khasta Jain Kachori",
    titleHindi: "मिनी खस्ता कचौरी",
    price: 160,
    weight: "400g",
    rating: 4.9,
    reviews: 115,
    description: "Golden mini pastries stuffed with spiced moong dal and authentic Jain condiments. Zero onion or garlic.",
    image: "/images/namkeen_farsan.png",
    isPureJain: true,
    isBestseller: true
  },
  // Thali
  {
    id: 7,
    category: "thali",
    title: "Samrat Shahi Jain Thali",
    titleHindi: "सम्राट शाही जैन थाली",
    price: 280,
    weight: "Full Meal",
    rating: 4.9,
    reviews: 320,
    description: "Grand meal including Paneer Butter Masala (Strictly No Onion/Garlic), Dal Tadka, Fragrant Basmati Rice, 4 Hot Phulkas, Fresh Salad, Crisp Papad, and Gulab Jamun.",
    image: "/images/jain_thali.png",
    isPureJain: true,
    isBestseller: true
  },
  {
    id: 8,
    category: "thali",
    title: "Maharaja Special Feast Thali",
    titleHindi: "महाराजा स्पेशल थाली",
    price: 350,
    weight: "Royal Deluxe",
    rating: 5.0,
    reviews: 189,
    description: "Deluxe feast adding Kaju Curry, Special Dum Aloo (Jain style), Malai Kofta, Jeera Pulao, 2 Butter Naan/Phulkas, Sweet Ladoo & Badam Milk.",
    image: "/images/jain_thali.png",
    isPureJain: true,
    isBestseller: true
  },
  // Gift Hampers
  {
    id: 9,
    category: "hampers",
    title: "Royal Heritage Sweets & Dry Fruits Hamper",
    titleHindi: "रॉयल हेरिटेज गिफ्ट बॉक्स",
    price: 1299,
    weight: "1.2 kg Box",
    rating: 4.9,
    reviews: 78,
    description: "A handcrafted wooden box containing Silver Kaju Katli, Anjeer Barfi, Roasted Almonds, and Iranian Pistachios with golden greeting card.",
    image: "/images/gift_hampers.png",
    isPureJain: true,
    isBestseller: true
  },
  {
    id: 10,
    category: "hampers",
    title: "Diwali Grand Festival Box",
    titleHindi: "दिवाली ग्रैंड फेस्टिवल बॉक्स",
    price: 1850,
    weight: "1.8 kg Box",
    rating: 5.0,
    reviews: 94,
    description: "Luxury velvet box with 4 dry fruit jars, assortments of 12 royal sweet varieties, and handcrafted brass brass diyas.",
    image: "/images/gift_hampers.png",
    isPureJain: true,
    isBestseller: false
  },
  // Live Street Chaat
  {
    id: 11,
    category: "chaat",
    title: "Crispy Jain Pani Puri Platters",
    titleHindi: "स्पेशल जैन पानी पूरी",
    price: 80,
    weight: "8 Pieces",
    rating: 4.8,
    reviews: 410,
    description: "Purified mineral water spiced with fresh mint, raw mango, and rock salt. Served with crispy puris and boiled chana filling.",
    image: "/images/live_chaat.png",
    isPureJain: true,
    isBestseller: true
  },
  {
    id: 12,
    category: "chaat",
    title: "Dahi Vada Delight",
    titleHindi: "दही बड़ा",
    price: 110,
    weight: "2 Big Vadas",
    rating: 4.9,
    reviews: 175,
    description: "Soft lentils vadas soaked in chilled whipped sweetened curd, drizzled with tangy tamarind chutney and cumin powder.",
    image: "/images/live_chaat.png",
    isPureJain: true,
    isBestseller: false
  }
];

export const TESTIMONIALS = [
  {
    name: "Rajesh Shah",
    location: "Ahmedabad",
    comment: "The absolute best 100% Pure Jain sweets! Their Kaju Katli and Shahi Jain Thali are unbeatable in hygiene and pure ghee richness.",
    rating: 5
  },
  {
    name: "Mehta Family",
    location: "Mumbai",
    comment: "We ordered 50 Festive Gift Hampers for our family wedding. The presentation and taste were majestic!",
    rating: 5
  },
  {
    name: "Pooja Jain",
    location: "Surat",
    comment: "Finally a place where we can trust 100% pure Jain preparation with zero onion or garlic. Highly recommended!",
    rating: 5
  }
];
