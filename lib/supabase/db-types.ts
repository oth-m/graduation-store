export interface StoreSettingsRow {
  id: string;
  store_name: string;
  logo_url: string;
  whatsapp_number: string;
  domain: string | null;
  primary_color: string;
  accent_color: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url: string | null;
  updated_at: string;
  created_at: string;
}

export interface ProductRow {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string;
  gallery: string[];
  category: "hoodies" | "scrubs" | "caps" | "accessories";
  in_stock: boolean;
  stock_count: number;
  supports_customization: boolean;
  sizes: string[];
  colors: { name: string; hex: string }[];
  is_featured: boolean;
  updated_at: string;
  created_at: string;
}

export interface OrderItemJson {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  colorName?: string;
  customText?: string;
  hasLogo?: boolean;
}

export interface OrderRow {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  governorate: string;
  address: string;
  items: OrderItemJson[];
  subtotal: number;
  payment_method: "cod" | "zaincash";
  status: "جديد" | "قيد التجهيز" | "مكتمل";
  updated_at: string;
  created_at: string;
}
