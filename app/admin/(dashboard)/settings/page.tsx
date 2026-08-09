import { createClient } from "@/lib/supabase/server";
import StoreSettingsForm from "@/components/admin/StoreSettingsForm";
import type { StoreSettingsRow } from "@/lib/supabase/db-types";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const supabase = createClient();
  const { data: settings } = await supabase.from("store_settings").select("*").limit(1).maybeSingle();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy mb-6">إعدادات المتجر</h1>
      <StoreSettingsForm initialSettings={settings as StoreSettingsRow | null} />
    </div>
  );
}
