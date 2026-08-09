"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatIQD } from "@/lib/format-currency";

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, removeItem, updateQuantity, subtotal } = useCart();

  return (
    <>
      {/* الخلفية المعتمة */}
      <div
        onClick={closeDrawer}
        className={`fixed inset-0 z-[60] bg-navy-deep/50 backdrop-blur-sm transition-opacity ${
          isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* الدرج */}
      <aside
        className={`fixed inset-y-0 left-0 z-[70] w-full max-w-sm bg-white shadow-navy transition-transform duration-300 flex flex-col ${
          isDrawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-label="سلة التسوق"
      >
        <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4">
          <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2">
            <ShoppingBag size={18} className="text-gold" />
            سلة التسوق
          </h2>
          <button onClick={closeDrawer} aria-label="إغلاق السلة" className="text-ink/50 hover:text-ink">
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag size={40} className="text-navy/15" />
            <p className="text-sm font-medium text-ink/50">سلتك فارغة حالياً</p>
            <button
              onClick={closeDrawer}
              className="mt-2 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-cream hover:bg-navy-light transition-colors"
            >
              متابعة التسوق
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex gap-3 border-b border-navy/5 pb-4">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-navy/5">
                    <Image src={item.imageUrl} alt={item.name} fill unoptimized className="object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-ink line-clamp-1">{item.name}</h3>
                      <button
                        onClick={() => removeItem(item.cartItemId)}
                        aria-label="إزالة"
                        className="text-ink/30 hover:text-red-500 shrink-0"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="mt-1 flex flex-wrap gap-x-2 text-[11px] text-ink/50">
                      {item.size && <span>القياس: {item.size}</span>}
                      {item.colorName && <span>اللون: {item.colorName}</span>}
                    </div>
                    {item.customText && (
                      <span className="mt-1 inline-block rounded bg-gold/10 px-2 py-0.5 text-[11px] font-medium text-gold-dim">
                        الطباعة: "{item.customText}"
                      </span>
                    )}

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg ring-1 ring-navy/15 overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center hover:bg-navy/5"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="flex h-7 w-7 items-center justify-center text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center hover:bg-navy/5"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-gold-dim">{formatIQD(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-navy/10 px-5 py-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-ink/60">الإجمالي</span>
                <span className="font-display text-xl font-bold text-navy">{formatIQD(subtotal)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="flex items-center justify-center rounded-full bg-navy py-3.5 text-sm font-bold text-cream hover:bg-navy-light transition-colors shadow-navy"
              >
                إتمام الطلب
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
