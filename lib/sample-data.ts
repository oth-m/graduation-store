import type { Category, Product } from "./types";

// في الإنتاج: تُستبدل هذه الدوال باستدعاءات Supabase
// select * from categories / select * from products

export const categories: Category[] = [
  { id: "c1", name: "هوديات التخرج", slug: "hoodies", imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop" },
  { id: "c2", name: "سكراب طبي", slug: "scrubs", imageUrl: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=800&auto=format&fit=crop" },
  { id: "c3", name: "أوشحة وقبعات التخرج", slug: "caps", imageUrl: "https://images.unsplash.com/photo-1627556592933-ffe99c1cd9eb?q=80&w=800&auto=format&fit=crop" },
  { id: "c4", name: "إكسسوارات التخرج", slug: "accessories", imageUrl: "https://images.unsplash.com/photo-1607013407627-6ea62c645ba3?q=80&w=800&auto=format&fit=crop" },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "هودي التخرج الكلاسيكي",
    description: "هودي فاخر بخامة قطنية ثقيلة، متوفر للطباعة باسمك وسنة تخرجك",
    price: 35000,
    imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop",
    category: "hoodies",
    inStock: true,
    stockCount: 12,
    supportsCustomization: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "كحلي", hex: "#0B1E3D" },
      { name: "أسود", hex: "#1C1F26" },
      { name: "رمادي", hex: "#6B7280" },
    ],
  },
  {
    id: "p2",
    name: "سكراب طبي - طقم كامل",
    description: "سكراب طبي مريح وعملي، قابل لإضافة شعار الكلية أو النقابة",
    price: 42000,
    imageUrl: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=1200&auto=format&fit=crop",
    category: "scrubs",
    inStock: true,
    stockCount: 3,
    supportsCustomization: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "كحلي", hex: "#0B1E3D" },
      { name: "أزرق سماوي", hex: "#4A90D9" },
      { name: "زيتوني", hex: "#6B7A4A" },
    ],
  },
  {
    id: "p3",
    name: "قبعة ووشاح التخرج",
    description: "طقم قبعة ووشاح تخرج بلمسة ذهبية فاخرة",
    price: 25000,
    imageUrl: "https://images.unsplash.com/photo-1627556592933-ffe99c1cd9eb?q=80&w=1200&auto=format&fit=crop",
    category: "caps",
    inStock: false,
    stockCount: 0,
    supportsCustomization: false,
  },
  {
    id: "p4",
    name: "ميدالية التخرج الذهبية",
    description: "ميدالية تذكارية فاخرة تُحفر باسمك وتاريخ تخرجك",
    price: 18000,
    imageUrl: "https://images.unsplash.com/photo-1607013407627-6ea62c645ba3?q=80&w=1200&auto=format&fit=crop",
    category: "accessories",
    inStock: true,
    stockCount: 30,
    supportsCustomization: true,
  },
];
