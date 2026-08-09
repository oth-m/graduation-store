"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, Loader2, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { uploadStoreLogo } from "@/lib/supabase/storage";
import type { StoreSettingsRow } from "@/lib/supabase/db-types";

export default function StoreSettingsForm({ initialSettings }: { initialSettings: StoreSettingsRow | null }) {
  const [storeName, setStoreName] = useState(initialSettings?.store_name ?? "");
  const [whatsappNumber, setWhatsappNumber] = useState(initialSettings?.whatsapp_number ?? "");
  const [domain, setDomain] = useState(initialSettings?.domain ?? "");
  const [logoUrl, setLogoUrl] = useState(initialSettings?.logo_url ?? "/logo.svg");

  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingLogo(true);
    try {
      const url = await uploadStoreLogo(file);
      setLogoUrl(url);
    } catch {
      setError("تعذّر رفع اللوغو، حاول مجدداً");
    }
    setIsUploadingLogo(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setIsSaving(true);

    const supabase = createClient();
    const payload = {
      store_name: storeName,
      whatsapp_number: whatsappNumber.replace(/\D/g, ""), // أرقام فقط، بصيغة دولية بدون رموز
      domain: domain.trim() || null,
      logo_url: logoUrl,
    };

    const query = initialSettings
      ? supabase.from("store_settings").update(payload).eq("id", initialSettings.id)
      : supabase.from("store_settings").insert(payload);

    const { error: saveError } = await query;
    setIsSaving(false);

    if (saveError) {
      setError("تعذّر حفظ الإعدادات، حاول مجدداً");
      return;
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl flex flex-col gap-5 rounded-card bg-white ring-1 ring-navy/10 p-6">
      {error && <div className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600">{error}</div>}

      {/* اللوغو */}
      <div>
        <label className="block text-sm font-bold text-navy mb-2">لوغو المتجر</label>
        <div className="flex items-center gap-4">
          <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-navy/5 ring-1 ring-navy/10">
            <Image src={logoUrl} alt="اللوغو" width={36} height={36} unoptimized className="object-contain" />
            {isUploadingLogo && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                <Loader2 size={16} className="animate-spin text-navy" />
              </div>
            )}
          </div>
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed border-navy/20 px-4 py-3 text-xs font-semibold text-ink/50 hover:border-gold hover:text-gold-dim">
            <Upload size={15} />
            رفع لوغو جديد
            <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
          </label>
        </div>
      </div>

      <div>
        <label htmlFor="storeName" className="block text-sm font-bold text-navy mb-2">اسم المتجر</label>
        <input
          id="storeName"
          required
          value={storeName}
          onChange={(e) => setStoreName(e.target.value)}
          className="w-full rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
        />
      </div>

      <div>
        <label htmlFor="whatsapp" className="block text-sm font-bold text-navy mb-2">رقم الواتساب (بصيغة دولية بدون +)</label>
        <input
          id="whatsapp"
          required
          value={whatsappNumber}
          onChange={(e) => setWhatsappNumber(e.target.value)}
          placeholder="9647701234567"
          dir="ltr"
          className="w-full rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
        />
      </div>

      <div>
        <label htmlFor="domain" className="block text-sm font-bold text-navy mb-2">الدومين الخاص (اختياري)</label>
        <input
          id="domain"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="mystore.com"
          dir="ltr"
          className="w-full rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
        />
      </div>

      <button
        type="submit"
        disabled={isSaving || isUploadingLogo}
        className="mt-2 flex items-center justify-center gap-2 rounded-full bg-navy py-3.5 text-sm font-bold text-cream hover:bg-navy-light transition-colors disabled:opacity-60"
      >
        {isSaving && <Loader2 size={16} className="animate-spin" />}
        {saved && <CheckCircle2 size={16} className="text-gold" />}
        {saved ? "تم تحديث المتجر" : "حفظ وتحديث المتجر"}
      </button>
    </form>
  );
}
