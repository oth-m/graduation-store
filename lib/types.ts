export interface StoreSettings {
  storeName: string;
  logoUrl: string;
  whatsappNumber: string; // بصيغة دولية بدون + مثل 9647701234567
  domain?: string;
  primaryColor?: string;
  accentColor?: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
}

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
  slug: string;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  imageUrl: string;
  price: number;
  quantity: number;
  size?: string;
  colorName?: string;
  customText?: string;
  hasLogo?: boolean;
}

export type PaymentMethod = "cod" | "zaincash";

export interface OrderCustomer {
  fullName: string;
  phone: string;
  governorate: string;
  address: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  customer: OrderCustomer;
  paymentMethod: PaymentMethod;
  status: "جديد" | "قيد التجهيز" | "مكتمل";
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // بالدينار العراقي
  imageUrl: string;
  category: string;
  inStock: boolean;
  stockCount?: number;
  supportsCustomization: boolean;
  sizes?: string[];
  colors?: { name: string; hex: string }[];
}
