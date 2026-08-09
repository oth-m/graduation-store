import Image from "next/image";
import { PenLine } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatIQD } from "@/lib/format-currency";

export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section id="featured" className="bg-navy-light/[0.03] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-3">
          <div>
            <span className="text-xs font-bold tracking-widest text-gold-dim">مختارة بعناية</span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-navy">منتجات مميزة</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <a
              key={product.id}
              href={`/product/${product.id}`}
              className="group flex flex-col rounded-card bg-white ring-1 ring-navy/10 hover:ring-gold/50 hover:shadow-gold transition-all overflow-hidden"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-navy/5">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {product.supportsCustomization && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-navy/90 px-2.5 py-1 text-[11px] font-semibold text-gold">
                    <PenLine size={11} /> قابل للتخصيص
                  </span>
                )}

                {!product.inStock && (
                  <div className="absolute inset-0 flex items-center justify-center bg-navy/70">
                    <span className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-navy">
                      نفذت الكمية
                    </span>
                  </div>
                )}

                {product.inStock && product.stockCount !== undefined && product.stockCount <= 5 && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold text-navy">
                    بقي {product.stockCount} فقط
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5 p-4">
                <h3 className="font-display text-sm sm:text-base font-bold text-ink line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-xs text-ink/60 line-clamp-1">{product.description}</p>
                <span className="mt-1 font-display text-base font-bold text-gold-dim">
                  {formatIQD(product.price)}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
