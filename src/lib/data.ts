export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  stock: number;
  sku: string;
  category: string;
  tags: string[];
  images: string[];
  video: string;
  fragranceNotes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  gender: "Men" | "Women" | "Unisex";
  featured: boolean;
  enabled: boolean;
  rating: number;
  reviews: number;
};

export const heroImage =
  "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1800&q=85";

export const collectionImage =
  "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1800&q=85";

export const atelierImage =
  "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1800&q=85";

export const heroVideo =
  "https://assets.mixkit.co/videos/preview/mixkit-pressing-down-on-a-bottle-of-perfume-20766-large.mp4";

const imageSet = [
  "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1100&q=82",
  "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1100&q=82",
  "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1100&q=82"
];

export const categories = [
  "Best Sellers",
  "Men's Perfumes",
  "Women's Perfumes",
  "New Arrivals",
  "Luxury Collection",
  "Arabian Collection",
  "Gift Sets",
  "Limited Edition"
];

export const products: Product[] = [
  {
    id: "ysl-001",
    slug: "noir-oud-lab",
    name: "Noir Oud Lab",
    description:
      "A magnetic oud fragrance with smoky saffron, polished leather, and a soft amber trail.",
    price: 185,
    discountPrice: 155,
    stock: 42,
    sku: "YSL-NOIR-001",
    category: "Arabian Collection",
    tags: ["Oud", "Warm", "Evening"],
    images: [imageSet[0], imageSet[1], imageSet[2]],
    video: heroVideo,
    fragranceNotes: {
      top: ["Saffron", "Pink Pepper", "Bergamot"],
      heart: ["Oud", "Rose Absolute", "Leather"],
      base: ["Amber", "Musk", "Patchouli"]
    },
    gender: "Unisex",
    featured: true,
    enabled: true,
    rating: 4.9,
    reviews: 184
  },
  {
    id: "ysl-002",
    slug: "silver-musk-signature",
    name: "Silver Musk Signature",
    description:
      "A refined clean musk wrapped in iris, white woods, and cool mineral notes.",
    price: 145,
    stock: 88,
    sku: "YSL-SILVER-002",
    category: "Best Sellers",
    tags: ["Fresh", "Clean", "Minimal"],
    images: [imageSet[1], imageSet[2], imageSet[0]],
    video: heroVideo,
    fragranceNotes: {
      top: ["Aldehydes", "Mandarin", "Mineral Accord"],
      heart: ["Iris", "Violet Leaf", "White Tea"],
      base: ["Musk", "Cedar", "Cashmere Wood"]
    },
    gender: "Unisex",
    featured: true,
    enabled: true,
    rating: 4.8,
    reviews: 211
  },
  {
    id: "ysl-003",
    slug: "velvet-rose-atelier",
    name: "Velvet Rose Atelier",
    description:
      "A luminous rose perfume balanced with lychee, vanilla silk, and sandalwood.",
    price: 168,
    discountPrice: 149,
    stock: 64,
    sku: "YSL-ROSE-003",
    category: "Women's Perfumes",
    tags: ["Rose", "Elegant", "Floral"],
    images: [imageSet[2], imageSet[0], imageSet[1]],
    video: heroVideo,
    fragranceNotes: {
      top: ["Lychee", "Pear", "Pink Pepper"],
      heart: ["Damask Rose", "Peony", "Jasmine"],
      base: ["Vanilla", "Sandalwood", "Soft Musk"]
    },
    gender: "Women",
    featured: true,
    enabled: true,
    rating: 4.9,
    reviews: 156
  },
  {
    id: "ysl-004",
    slug: "cedar-smoke-elixir",
    name: "Cedar Smoke Elixir",
    description:
      "Tailored cedar, incense, and black tea for a sharp, confident masculine profile.",
    price: 158,
    stock: 51,
    sku: "YSL-CEDAR-004",
    category: "Men's Perfumes",
    tags: ["Woody", "Smoky", "Tailored"],
    images: [imageSet[0], imageSet[2], imageSet[1]],
    video: heroVideo,
    fragranceNotes: {
      top: ["Black Tea", "Lemon Zest", "Cardamom"],
      heart: ["Cedar", "Incense", "Geranium"],
      base: ["Vetiver", "Tonka", "Dry Amber"]
    },
    gender: "Men",
    featured: false,
    enabled: true,
    rating: 4.7,
    reviews: 119
  },
  {
    id: "ysl-005",
    slug: "white-amber-reserve",
    name: "White Amber Reserve",
    description:
      "A polished amber fragrance with pear blossom, vanilla resin, and creamy woods.",
    price: 198,
    stock: 26,
    sku: "YSL-AMBER-005",
    category: "Luxury Collection",
    tags: ["Amber", "Premium", "Warm"],
    images: [imageSet[1], imageSet[0], imageSet[2]],
    video: heroVideo,
    fragranceNotes: {
      top: ["Pear Blossom", "Neroli", "Citrus Peel"],
      heart: ["White Amber", "Labdanum", "Heliotrope"],
      base: ["Vanilla Resin", "Sandalwood", "Musk"]
    },
    gender: "Unisex",
    featured: true,
    enabled: true,
    rating: 4.8,
    reviews: 92
  },
  {
    id: "ysl-006",
    slug: "saffron-orbit-limited",
    name: "Saffron Orbit Limited",
    description:
      "A limited-edition saffron composition with citrus smoke and dark vanilla.",
    price: 225,
    discountPrice: 199,
    stock: 14,
    sku: "YSL-SAFFRON-006",
    category: "Limited Edition",
    tags: ["Limited", "Spiced", "Statement"],
    images: [imageSet[2], imageSet[1], imageSet[0]],
    video: heroVideo,
    fragranceNotes: {
      top: ["Saffron", "Orange Bitters", "Juniper"],
      heart: ["Cistus", "Cinnamon Leaf", "Rosewood"],
      base: ["Dark Vanilla", "Oud Smoke", "Ambergris"]
    },
    gender: "Unisex",
    featured: false,
    enabled: true,
    rating: 5,
    reviews: 47
  }
];

export const reviews = [
  {
    name: "Ariana K.",
    title: "Signature-worthy",
    text: "Noir Oud Lab feels expensive without trying too hard. The dry down is unreal.",
    rating: 5
  },
  {
    name: "Malik R.",
    title: "Beautiful packaging",
    text: "The site experience matches the product: polished, fast, and very premium.",
    rating: 5
  },
  {
    name: "Sana M.",
    title: "Soft but lasting",
    text: "Velvet Rose Atelier gets compliments every time I wear it.",
    rating: 5
  }
];

export const orders = [
  {
    id: "#YSL-1048",
    customer: "Ariana Khan",
    total: 310,
    status: "Processing",
    channel: "Instagram",
    date: "2026-06-25"
  },
  {
    id: "#YSL-1047",
    customer: "Daniel Reed",
    total: 185,
    status: "Shipped",
    channel: "Organic",
    date: "2026-06-25"
  },
  {
    id: "#YSL-1046",
    customer: "Maya Stone",
    total: 424,
    status: "Delivered",
    channel: "Google",
    date: "2026-06-24"
  },
  {
    id: "#YSL-1045",
    customer: "Hamza Ali",
    total: 155,
    status: "Pending",
    channel: "Direct",
    date: "2026-06-24"
  }
];

export const customers = [
  {
    name: "Ariana Khan",
    email: "ariana@example.com",
    orders: 8,
    spent: 1480,
    segment: "Returning"
  },
  {
    name: "Daniel Reed",
    email: "daniel@example.com",
    orders: 3,
    spent: 520,
    segment: "New"
  },
  {
    name: "Maya Stone",
    email: "maya@example.com",
    orders: 11,
    spent: 2210,
    segment: "VIP"
  }
];

