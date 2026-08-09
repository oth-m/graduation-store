"use client";

import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useOrder } from "@/lib/order-context";
import { formatIQD } from "@/lib/format-currency";

export default function ThankYouPage() {
  const { lastOrder } = useOrder();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 size={34} className="text-emerald-600" />
        </span>

        <h1 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-navy">شكراً لك، تم استلام طلبك!</h1>

        {lastOrder ? (
          <>
            <p className="mt-3 text-sm text-ink/60">
              رقم الطلب <span className="font-bold text-gold-dim">#{lastOrder.id}</span> — سيتواصل معك فريقنا قريباً لتأكيد التفاصيل
            </p>

            <div className="mt-8 rounded-card bg-navy/[0.03] p-6 text-right ring-1 ring-navy/10">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink/50">الاسم</span>
                <span className="font-bold text-ink">{lastOrder.customer.fullName}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-ink/50">المحافظة</span>
                <span className="font-bold text-ink">{lastOrder.customer.governorate}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-ink/50">طريقة الدفع</span>
                <span className="font-bold text-ink">
                  {lastOrder.paymentMethod === "cod" ? "الدفع عند الاستلام" : "زين كاش / طيف"}
                </span>
              </div>
              <div className="mt-3 border-t border-navy/10 pt-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-ink/60">الإجمالي</span>
                <span className="font-display text-lg font-bold text-navy">{formatIQD(lastOrder.subtotal)}</span>
              </div>
            </div>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink/40">
              <MessageCircle size={13} /> تم إرسال تفاصيل طلبك لفريقنا عبر واتساب
            </p>
          </>
        ) : (
          <p className="mt-3 text-sm text-ink/60">تم تأكيد طلبك بنجاح، سيتواصل معك فريقنا قريباً</p>
        )}

        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-cream hover:bg-navy-light transition-colors"
        >
          العودة للمتجر
        </Link>
      </main>
      <Footer />
    </>
  );
}
