import { ImageResponse } from "next/og";
import { createClient } from "@/lib/supabase/server";

export const runtime = "edge";
export const alt = "بطاقة مشاركة المتجر";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  let storeName = "متجر التخرج والسكراب الطبي";
  let subtitle = "هوديات وسكراب طبي وأزياء تخرج مصممة بعناية";

  try {
    const supabase = createClient();
    const { data } = await supabase.from("store_settings").select("store_name, hero_subtitle").limit(1).maybeSingle();
    if (data) {
      storeName = data.store_name || storeName;
      subtitle = data.hero_subtitle || subtitle;
    }
  } catch {
    // نتابع بالقيم الافتراضية
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B1E3D",
          position: "relative",
        }}
      >
        {/* إطار ذهبي زخرفي */}
        <div
          style={{
            position: "absolute",
            inset: 28,
            border: "2px solid #C9A24B",
            borderRadius: 20,
          }}
        />

        {/* شارة تخرج بسيطة */}
        <div
          style={{
            display: "flex",
            width: 84,
            height: 84,
            borderRadius: 999,
            background: "rgba(201,162,75,0.12)",
            border: "1px solid rgba(201,162,75,0.4)",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 32,
            fontSize: 40,
          }}
        >
          🎓
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 54,
            fontWeight: 700,
            color: "#FAF9F6",
            textAlign: "center",
            padding: "0 80px",
          }}
        >
          {storeName}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 26,
            color: "rgba(250,249,246,0.65)",
            textAlign: "center",
            padding: "0 120px",
          }}
        >
          {subtitle}
        </div>
      </div>
    ),
    { ...size }
  );
}
