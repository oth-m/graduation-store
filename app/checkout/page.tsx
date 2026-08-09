"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Banknote, Landmark, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";
import { useOrder } from "@/lib/order-context";
import { useStoreConfig } from "@/lib/store-config";
import { formatIQD } from "@/lib/format-currency";
import { IRAQI_GOVERNORATES } from "@/lib/governorates";
import { createOrder } from "@/lib/orders";
import { buildOrderNotificationLink } from "@/lib/whatsapp";
import type { PaymentMethod } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const { setLastOrder } = useOrder();
  const { settings } = useStoreConfig();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [governorate, setGovernorate] = useState(IRAQI_GOVERNORATES[0]);
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    setIsSubmitting(true);

    const order = await createOrder(items, subtotal, { fullName, phone, governorate, address }, paymentMethod);

    // إرسال إشعار فوري لصاحب المتجر عبر واتساب بتفاصيل الطلب
    const notifyLink = buildOrderNotificationLink(settings.whatsappNumber, order);
    window.open(notifyLink, "_blank");

    setLastOrder(order);
    clearCart();
    router.push("/thank-you");
  }

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="mx-auto max-w-2xl px-4 py-24 text-center">
          <p className="text-lg font-bold text-ink/60">سلتك فارغة — أضف منتجات أولاً لإتمام الطلب</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy mb-8">إتمام الطلب</h1>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10">
          {/* استمارة الطلب */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-bold text-navy mb-2">الاسم الكامل</label>
                <input
                  id="fullName"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                  placeholder="مثال: زينب علي"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-navy mb-2">رقم الهاتف</label>
                <input
                  id="phone"
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                  placeholder="07xxxxxxxxx"
                  dir="ltr"
                />
              </div>
            </div>

            <div>
              <label htmlFor="governorate" className="block text-sm font-bold text-navy mb-2">المحافظة</label>
              <select
                id="governorate"
                value={governorate}
                onChange={(e) => setGovernorate(e.target.value)}
                className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-white"
              >
                {IRAQI_GOVERNORATES.map((gov) => (
                  <option key={gov} value={gov}>{gov}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-bold text-navy mb-2">العنوان التفصيلي</label>
              <textarea
                id="address"
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold resize-none"
                placeholder="المنطقة، اسم الشارع، أقرب نقطة دالة"
              />
            </div>

            {/* طريقة الدفع */}
            <div>
              <label className="block text-sm font-bold text-navy mb-3">طريقة الدفع</label>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("cod")}
                  className={`flex items-center gap-3 rounded-xl border-2 p-4 text-right transition-colors ${
                    paymentMethod === "cod" ? "border-gold bg-gold/5" : "border-navy/10"
                  }`}
                >
                  <Banknote size={20} className="text-navy" />
                  <div>
                    <span className="block text-sm font-bold text-ink">الدفع عند الاستلام</span>
                    <span className="block text-xs text-ink/50">تدفع نقداً عند وصول الطلب</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("zaincash")}
                  className={`flex items-center gap-3 rounded-xl border-2 p-4 text-right transition-colors ${
                    paymentMethod === "zaincash" ? "border-gold bg-gold/5" : "border-navy/10"
                  }`}
                >
                  <Landmark size={20} className="text-navy" />
                  <div>
                    <span className="block text-sm font-bold text-ink">زين كاش / طيف</span>
                    <span className="block text-xs text-ink/50">تحويل مباشر، سنرسل لك التفاصيل بالواتساب</span>
                  </div>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-navy py-4 text-sm font-bold text-cream hover:bg-navy-light transition-colors shadow-navy disabled:opacity-60"
            >
              {isSubmitting && <Loader2 size={16} className="animate-spin" />}
              تأكيد الطلب
            </button>
          </form>

          {/* ملخص الطلب */}
          <aside className="h-fit rounded-card bg-navy/[0.03] p-6 ring-1 ring-navy/10">
            <h2 className="font-display font-bold text-navy mb-4">ملخص الطلب</h2>
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex gap-3">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-navy/5">
                    <Image src={item.imageUrl} alt={item.name} fill unoptimized className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block text-sm font-bold text-ink line-clamp-1">{item.name}</span>
                    <span className="block text-[11px] text-ink/50">
                      {[item.size, item.colorName].filter(Boolean).join(" - ")} × {item.quantity}
                    </span>
                    {item.customText && (
                      <span className="block text-[11px] text-gold-dim">"{item.customText}"</span>
                    )}
                  </div>
                  <span className="text-sm font-bold text-ink shrink-0">{formatIQD(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 border-t border-navy/10 pt-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-ink/60">الإجمالي</span>
              <span className="font-display text-xl font-bold text-navy">{formatIQD(subtotal)}</span>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
