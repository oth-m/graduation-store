import { createClient } from "./client";

const BUCKET = "assets";

/**
 * يرفع صورة منتج إلى مجلد products/ ويعيد الرابط العام
 */
export async function uploadProductImage(file: File): Promise<string> {
  const supabase = createClient();
  const ext = file.name.split(".").pop();
  const path = `products/${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

/**
 * يرفع لوغو المتجر (اسم ثابت يُستبدل في كل مرة) ويعيد رابطاً عاماً مع كسر الكاش
 */
export async function uploadStoreLogo(file: File): Promise<string> {
  const supabase = createClient();
  const ext = file.name.split(".").pop();
  const path = `store/logo.${ext}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: true,
  });
  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return `${data.publicUrl}?t=${Date.now()}`; // كسر الكاش ليظهر اللوغو الجديد فوراً
}
