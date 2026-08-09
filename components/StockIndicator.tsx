import { Flame, XCircle, CheckCircle2 } from "lucide-react";

export default function StockIndicator({ inStock, stockCount }: { inStock: boolean; stockCount?: number }) {
  if (!inStock || stockCount === 0) {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-ink/5 px-4 py-3 text-sm font-semibold text-ink/60">
        <XCircle size={18} />
        نفذت الكمية حالياً — يمكنك تسجيل رقمك ليتم إعلامك عند التوفر
      </div>
    );
  }

  if (stockCount !== undefined && stockCount <= 3) {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-gold/10 px-4 py-3 text-sm font-bold text-gold-dim ring-1 ring-gold/30 animate-pulse">
        <Flame size={18} />
        بقي {stockCount} قطع فقط! اطلب الآن قبل نفاد الكمية
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
      <CheckCircle2 size={18} />
      متوفر حالياً وجاهز للطلب
    </div>
  );
}
