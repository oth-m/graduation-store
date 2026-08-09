"use client";

import Image from "next/image";
import type { Product } from "@/lib/types";

interface Props {
  product: Product;
  customText: string;
  logoPreviewUrl: string | null;
  selectedColorHex?: string;
}

export default function ProductGallery({ product, customText, logoPreviewUrl, selectedColorHex }: Props) {
  return (
    <div className="relative">
      <div className="sticky top-24">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-card ring-1 ring-navy/10 bg-navy/5 shadow-navy">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            unoptimized
            className="object-cover"
            priority
          />

          {/* تلوين شفاف فوق المنتج يعكس اللون المختار (محاكاة بصرية) */}
          {selectedColorHex && (
            <div
              className="absolute inset-0 mix-blend-multiply opacity-25 pointer-events-none transition-colors"
              style={{ backgroundColor: selectedColorHex }}
            />
          )}

          {/* النص المخصص - معاينة حية فوق المنتج */}
          {customText && (
            <div className="absolute inset-x-0 top-[38%] flex justify-center px-6 pointer-events-none">
              <span
                className="font-display font-bold text-center leading-tight drop-shadow-lg"
                style={{
                  color: "#E4C875",
                  fontSize: customText.length > 18 ? "1.1rem" : "1.5rem",
                  textShadow: "0 2px 8px rgba(0,0,0,0.5)",
                  letterSpacing: "0.02em",
                }}
              >
                {customText}
              </span>
            </div>
          )}

          {/* شعار مرفوع - معاينة حية */}
          {logoPreviewUrl && (
            <div className="absolute inset-x-0 top-[18%] flex justify-center pointer-events-none">
              <div className="relative h-16 w-16 rounded-full bg-white/90 p-1.5 shadow-lg ring-2 ring-gold/60">
                <Image src={logoPreviewUrl} alt="الشعار المرفوع" fill unoptimized className="object-contain rounded-full p-1" />
              </div>
            </div>
          )}

          <span className="absolute bottom-3 right-3 rounded-full bg-navy/80 px-3 py-1 text-[11px] font-semibold text-gold">
            معاينة حية
          </span>
        </div>

        <p className="mt-3 text-center text-xs text-ink/50">
          هذه معاينة تقريبية — الفريق سيؤكد موضع الطباعة النهائي معك قبل التنفيذ
        </p>
      </div>
    </div>
  );
}
