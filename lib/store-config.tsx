"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { StoreSettings } from "./types";
import { createClient } from "./supabase/client";
import type { StoreSettingsRow } from "./supabase/db-types";

// هذه القيم هي "افتراضية عند عدم توفر اتصال" فقط، وليست Hardcoded داخل الواجهات.
// في الإنتاج تُستبدل هذه القيم تلقائياً ببيانات جدول store_settings من Supabase.
const FALLBACK_SETTINGS: StoreSettings = {
  storeName: "متجر التخرج",
  logoUrl: "/logo.svg",
  whatsappNumber: "9647700000000",
  domain: "",
  heroTitle: "لحظة تخرجك تستحق الفخامة",
  heroSubtitle: "هوديات وسكراب طبي وأزياء تخرج مصممة بعناية، بلمسة ذهبية فاخرة",
  heroImageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop",
};

interface StoreConfigContextValue {
  settings: StoreSettings;
  isLoading: boolean;
  updateSettings: (partial: Partial<StoreSettings>) => void;
}

const StoreConfigContext = createContext<StoreConfigContextValue | null>(null);

export function StoreConfigProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings>(FALLBACK_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSettings() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase.from("store_settings").select("*").limit(1).maybeSingle();

        if (!error && data) {
          const row = data as StoreSettingsRow;
          setSettings({
            storeName: row.store_name,
            logoUrl: row.logo_url,
            whatsappNumber: row.whatsapp_number,
            domain: row.domain ?? "",
            primaryColor: row.primary_color,
            accentColor: row.accent_color,
            heroTitle: row.hero_title,
            heroSubtitle: row.hero_subtitle,
            heroImageUrl: row.hero_image_url ?? FALLBACK_SETTINGS.heroImageUrl,
          });
        }
        // عند عدم وجود متغيرات بيئة Supabase أو عدم وجود صف بعد، تبقى القيم الافتراضية أعلاه سارية
      } catch {
        // تجاهل الخطأ والاستمرار بالقيم الافتراضية (مثلاً أثناء التطوير بدون Supabase مُهيّأ)
      } finally {
        setIsLoading(false);
      }
    }
    loadSettings();
  }, []);

  function updateSettings(partial: Partial<StoreSettings>) {
    setSettings((prev) => ({ ...prev, ...partial }));
  }

  return (
    <StoreConfigContext.Provider value={{ settings, isLoading, updateSettings }}>
      {children}
    </StoreConfigContext.Provider>
  );
}

export function useStoreConfig() {
  const ctx = useContext(StoreConfigContext);
  if (!ctx) throw new Error("useStoreConfig يجب أن يُستخدم داخل StoreConfigProvider");
  return ctx;
}
