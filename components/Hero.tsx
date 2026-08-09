"use client";

import Image from "next/image";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useStoreConfig } from "@/lib/store-config";

export default function Hero() {
  const { settings } = useStoreConfig();

  return (
    <section className="relative overflow-hidden bg-navy">
      {/* نسيج زخرفي خفيف يوحي بحبال التخرج */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{
        backgroundImage: "radial-gradient(circle at 2px 2px, #C9A24B 1px, transparent 0)",
        backgroundSize: "28px 28px",
      }} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-right order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-1.5 text-xs font-semibold text-gold ring-1 ring-gold/30">
              <Sparkles size={14} />
              تصميم وطباعة مخصصة لكل زبون
            </span>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-cream">
              {settings.heroTitle}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-cream/70 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {settings.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#featured"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-navy hover:bg-gold-light transition-colors shadow-gold"
              >
                تسوق المنتجات
                <ArrowLeft size={16} />
              </a>
              <a
                href="#categories"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-7 py-3.5 text-sm font-bold text-cream hover:bg-gold/10 transition-colors"
              >
                استعرض الأقسام
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gold/10 blur-2xl" />
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden rounded-[1.75rem] ring-1 ring-gold/30 shadow-navy">
              <Image
                src={settings.heroImageUrl}
                alt={settings.storeName}
                fill
                className="object-cover"
                unoptimized
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>

      <div className="cord-divider" />
    </section>
  );
}
