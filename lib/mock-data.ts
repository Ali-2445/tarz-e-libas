export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  category: string;
  collectionSlug: string;
  description: string;
  details: string[];
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  featured: boolean;
  new: boolean;
};

export type Collection = {
  id: string;
  name: string;
  slug: string;
  description: string;
  coverImage: string;
  productCount: number;
};

export const collections: Collection[] = [
  {
    id: "1",
    name: "Bridal",
    slug: "bridal",
    description: "Exquisite craftsmanship for the most important day. Our bridal collection features heavily embroidered lehengas and sharara sets in jewel-toned silks.",
    coverImage: "/images/hero-1.jpg",
    productCount: 12,
  },
  {
    id: "2",
    name: "Festive",
    slug: "festive",
    description: "Celebrate every occasion in handcrafted luxury. Rich fabrics, gold threadwork, and timeless silhouettes for Eid, mehndi, and family gatherings.",
    coverImage: "/images/collection-2.jpg",
    productCount: 18,
  },
  {
    id: "3",
    name: "Party Wear",
    slug: "party-wear",
    description: "Bold, contemporary designs that command every room. Structured cuts, modern embellishments, and striking palettes for evening events.",
    coverImage: "/images/collection-1.jpg",
    productCount: 15,
  },
  {
    id: "4",
    name: "Occasion Wear",
    slug: "occasion-wear",
    description: "Understated elegance for formal gatherings. Semi-formal silhouettes with delicate embroidery, perfect for dinners and corporate events.",
    coverImage: "/images/collection-3.jpg",
    productCount: 10,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Crimson Majlis Lehenga",
    slug: "crimson-majlis-lehenga",
    price: 85000,
    category: "Bridal",
    collectionSlug: "bridal",
    description:
      "A breathtaking bridal lehenga in deep crimson silk, adorned with intricate zardozi embroidery and delicate mirror work. The flared silhouette is finished with a heavily embellished dupatta.",
    details: [
      "Handcrafted zardozi and zari embroidery",
      "Pure raw silk fabric",
      "Includes lehenga, choli, and dupatta",
      "Custom sizing available",
      "Dry clean only",
    ],
    images: ["/images/hero-1.jpg", "/images/product-1.jpg"],
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    colors: [
      { name: "Crimson", hex: "#6E1E2E" },
      { name: "Maroon", hex: "#5A1520" },
    ],
    featured: true,
    new: false,
  },
  {
    id: "2",
    name: "Blush Garden Sharara",
    slug: "blush-garden-sharara",
    price: 55000,
    category: "Festive",
    collectionSlug: "festive",
    description:
      "A romantic sharara set in soft blush organza, hand-painted with delicate floral motifs. Perfect for mehndi ceremonies and intimate family gatherings.",
    details: [
      "Hand-painted floral embroidery",
      "Soft organza fabric",
      "Includes kurta, sharara, and dupatta",
      "Available in custom sizes",
      "Dry clean only",
    ],
    images: ["/images/hero-2.jpg", "/images/collection-2.jpg"],
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    colors: [
      { name: "Blush", hex: "#E8C4B8" },
      { name: "Peach", hex: "#EFCBB0" },
    ],
    featured: true,
    new: true,
  },
  {
    id: "3",
    name: "Ivory Nikkah Ensemble",
    slug: "ivory-nikkah-ensemble",
    price: 72000,
    category: "Bridal",
    collectionSlug: "bridal",
    description:
      "An ethereal nikkah outfit in ivory silk organza. Soft gold threadwork cascades across the dupatta, while the fitted kurta features delicate cutwork panels.",
    details: [
      "Gold-thread cutwork embroidery",
      "Silk organza dupatta",
      "Three-piece ensemble",
      "Pearl embellishments on neckline",
      "Professional alterations included",
    ],
    images: ["/images/collection-3.jpg", "/images/product-1.jpg"],
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    colors: [
      { name: "Ivory", hex: "#F9F4EF" },
      { name: "Champagne", hex: "#F0E6C8" },
    ],
    featured: true,
    new: false,
  },
  {
    id: "4",
    name: "Midnight Velvet Gharara",
    slug: "midnight-velvet-gharara",
    price: 48000,
    category: "Party Wear",
    collectionSlug: "party-wear",
    description:
      "A striking party ensemble in deep midnight blue velvet. Silver resham embroidery creates a constellation-like pattern across the gharara.",
    details: [
      "Silver resham embroidery",
      "Italian velvet fabric",
      "Two-piece gharara set",
      "Contemporary silhouette",
      "Fully lined",
    ],
    images: ["/images/collection-1.jpg", "/images/product-4.jpg"],
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    colors: [
      { name: "Midnight", hex: "#1A1A3E" },
      { name: "Deep Navy", hex: "#0F0F2D" },
    ],
    featured: false,
    new: true,
  },
  {
    id: "5",
    name: "Saffron Festive Anarkali",
    slug: "saffron-festive-anarkali",
    price: 38000,
    category: "Festive",
    collectionSlug: "festive",
    description:
      "A celebratory anarkali in warm saffron georgette with gold sequin work. The floor-length silhouette flows beautifully with every movement.",
    details: [
      "Hand-applied gold sequin work",
      "Pure georgette fabric",
      "Includes anarkali, churidar, and dupatta",
      "Floor-length silhouette",
      "Dry clean recommended",
    ],
    images: ["/images/product-1.jpg", "/images/hero-1.jpg"],
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    colors: [
      { name: "Saffron", hex: "#C4973A" },
      { name: "Mustard", hex: "#B8860B" },
    ],
    featured: false,
    new: false,
  },
  {
    id: "6",
    name: "Rose Mehndi Suit",
    slug: "rose-mehndi-suit",
    price: 32000,
    category: "Festive",
    collectionSlug: "festive",
    description:
      "A joyful mehndi outfit in dusty rose cotton silk, adorned with colorful thread embroidery and tiny mirror accents. Effortlessly festive.",
    details: [
      "Colorful thread embroidery with mirrors",
      "Breathable cotton silk",
      "Three-piece suit",
      "Lightweight for all-day wear",
      "Machine washable on gentle cycle",
    ],
    images: ["/images/hero-2.jpg", "/images/product-1.jpg"],
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    colors: [
      { name: "Dusty Rose", hex: "#C9897B" },
      { name: "Coral", hex: "#E07B6B" },
    ],
    featured: false,
    new: true,
  },
];

export const instagramImages = [
  { src: "/images/hero-1.jpg", alt: "Crimson bridal lehenga" },
  { src: "/images/hero-2.jpg", alt: "Blush garden sharara" },
  { src: "/images/collection-1.jpg", alt: "Party wear collection" },
  { src: "/images/collection-2.jpg", alt: "Festive collection" },
  { src: "/images/collection-3.jpg", alt: "Occasion wear" },
  { src: "/images/product-1.jpg", alt: "Embroidered ensemble" },
];

export function formatPrice(price: number): string {
  return `PKR ${price.toLocaleString("en-PK")}`;
}
