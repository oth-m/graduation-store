import Image from "next/image";
import type { Category } from "@/lib/types";

export default function CategoriesGrid({ categories }: { categories: Category[] }) {
  return (
    <section id="categories" className="bg-cream py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-widest text-gold-dim">تصفح حسب</span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-navy">أقسام المتجر</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.slug}`}
              className="group relative aspect-square overflow-hidden rounded-card ring-1 ring-navy/10 hover:ring-gold/50 transition-all"
            >
              <Image
                src={cat.imageUrl}
                alt={cat.name}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
              <div className="absolute bottom-0 right-0 left-0 p-4">
                <span className="font-display text-sm sm:text-base font-bold text-cream">
                  {cat.name}
                </span>
                <span className="block mt-1 h-0.5 w-8 bg-gold rounded-full group-hover:w-14 transition-all" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
