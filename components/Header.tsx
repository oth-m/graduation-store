"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { useStoreConfig } from "@/lib/store-config";
import { useCart } from "@/lib/cart-context";

const NAV_LINKS = [
  { label: "الرئيسية", href: "#" },
  { label: "هوديات التخرج", href: "#hoodies" },
  { label: "سكراب طبي", href: "#scrubs" },
  { label: "الأكسسوارات", href: "#accessories" },
  { label: "تواصل معنا", href: "#contact" },
];

export default function Header() {
  const { settings } = useStoreConfig();
  const { itemCount, openDrawer } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur border-b border-gold/20 shadow-navy">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* الشعار واسم المتجر - من الحالة الديناميكية */}
          <a href="#" className="flex items-center gap-3 shrink-0">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/40">
              <Image
                src={settings.logoUrl}
                alt={settings.storeName}
                width={28}
                height={28}
                className="object-contain"
                unoptimized
              />
            </span>
            <span className="font-display text-lg font-bold text-cream tracking-tight">
              {settings.storeName}
            </span>
          </a>

          {/* روابط التنقل - سطح المكتب */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-cream/80 hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              aria-label="بحث"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full text-cream/80 hover:text-gold hover:bg-gold/10 transition-colors"
            >
              <Search size={19} />
            </button>
            <button
              onClick={openDrawer}
              aria-label="سلة التسوق"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-cream/80 hover:text-gold hover:bg-gold/10 transition-colors"
            >
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -left-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-navy">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="القائمة"
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full text-cream/80 hover:text-gold hover:bg-gold/10 transition-colors"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* قائمة الجوال */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gold/20 bg-navy px-4 py-4">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-cream/85 hover:bg-gold/10 hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
