"use client";

import Image from "next/image";
import { MessageCircle, Instagram, MapPin } from "lucide-react";
import { useStoreConfig } from "@/lib/store-config";

export default function Footer() {
  const { settings } = useStoreConfig();
  const whatsappLink = `https://wa.me/${settings.whatsappNumber}`;

  return (
    <footer id="contact" className="bg-navy-deep text-cream/70">
      <div className="cord-divider" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/40">
                <Image src={settings.logoUrl} alt={settings.storeName} width={22} height={22} unoptimized />
              </span>
              <span className="font-display font-bold text-cream">{settings.storeName}</span>
            </div>
            <p className="text-sm leading-relaxed">
              وجهتك الفاخرة لكل مستلزمات التخرج والسكراب الطبي، بجودة عالية ولمسة تخصيص فريدة.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-cream mb-4 text-sm">روابط سريعة</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#categories" className="hover:text-gold transition-colors">الأقسام</a></li>
              <li><a href="#featured" className="hover:text-gold transition-colors">المنتجات المميزة</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">سياسة الاستبدال</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-cream mb-4 text-sm">تواصل معنا</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
                  <MessageCircle size={16} /> راسلنا عبر واتساب
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} /> العراق - توصيل لكل المحافظات
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-cream mb-4 text-sm">تابعنا</h4>
            <div className="flex gap-3">
              <a href="#" aria-label="انستغرام" className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/5 hover:bg-gold/20 hover:text-gold transition-colors">
                <Instagram size={16} />
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="واتساب" className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/5 hover:bg-gold/20 hover:text-gold transition-colors">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 text-center text-xs text-cream/40">
          © {new Date().getFullYear()} {settings.storeName} — جميع الحقوق محفوظة
        </div>
      </div>
    </footer>
  );
}
