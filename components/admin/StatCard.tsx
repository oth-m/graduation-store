import type { LucideIcon } from "lucide-react";

export default function StatCard({
  label,
  value,
  icon: Icon,
  tone = "navy",
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  tone?: "navy" | "gold" | "alert";
}) {
  const toneClasses = {
    navy: "bg-navy/5 text-navy",
    gold: "bg-gold/10 text-gold-dim",
    alert: "bg-red-50 text-red-600",
  }[tone];

  return (
    <div className="flex items-center gap-4 rounded-card bg-white p-5 ring-1 ring-navy/10">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${toneClasses}`}>
        <Icon size={22} />
      </span>
      <div>
        <span className="block text-xs font-semibold text-ink/50">{label}</span>
        <span className="block font-display text-xl font-bold text-navy mt-0.5">{value}</span>
      </div>
    </div>
  );
}
