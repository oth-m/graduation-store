import type { Metadata } from "next";
import { Tajawal, Readex_Pro } from "next/font/google";
import "./globals.css";
import { StoreConfigProvider } from "@/lib/store-config";
import { CartProvider } from "@/lib/cart-context";
import { OrderProvider } from "@/lib/order-context";
import CartDrawer from "@/components/CartDrawer";
import { createClient } from "@/lib/supabase/server";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

const readex = Readex_Pro({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-readex",
  display: "swap",
});

// Metadata ديناميكي بالكامل: يُبنى من بيانات المتجر الفعلية في Supabase
// حتى تظهر صورة واسم المتجر الصحيحين عند مشاركة الرابط في واتساب/انستغرام،
// بغض النظر عن أي متجر يُشغَّل بهذا الكود (White-Label).
export async function generateMetadata(): Promise<Metadata> {
  const fallback = {
    name: "متجر التخرج والسكراب الطبي",
    description: "متجر إلكتروني فاخر لمستلزمات التخرج والسكراب الطبي، مع تخصيص وطباعة حسب الطلب",
  };

  let storeName = fallback.name;
  let description = fallback.description;
  let siteUrl: string | undefined;

  try {
    const supabase = createClient();
    const { data } = await supabase.from("store_settings").select("store_name, hero_subtitle, domain").limit(1).maybeSingle();
    if (data) {
      storeName = data.store_name || fallback.name;
      description = data.hero_subtitle || fallback.description;
      siteUrl = data.domain ? `https://${data.domain}` : undefined;
    }
  } catch {
    // نتابع بالقيم الافتراضية إن لم تتوفر بيانات Supabase بعد
  }

  return {
    title: storeName,
    description,
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    openGraph: {
      title: storeName,
      description,
      type: "website",
      locale: "ar_IQ",
      siteName: storeName,
    },
    twitter: {
      card: "summary_large_image",
      title: storeName,
      description,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} ${readex.variable}`}>
      <body className="bg-cream text-ink font-body antialiased">
        <StoreConfigProvider>
          <OrderProvider>
            <CartProvider>
              {children}
              <CartDrawer />
            </CartProvider>
          </OrderProvider>
        </StoreConfigProvider>
      </body>
    </html>
  );
}
