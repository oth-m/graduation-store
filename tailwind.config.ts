import type { Config } from "tailwindcss";

// نظام الألوان والهوية البصرية للمتجر (Deep Navy + Gold Accent)
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1E3D", // كحلي أساسي
          light: "#142B52",   // كحلي فاتح للطبقات
          deep: "#071429",    // كحلي غامق جداً للفوتر
        },
        gold: {
          DEFAULT: "#C9A24B", // ذهبي أساسي (مطفي فاخر)
          light: "#E4C875",   // ذهبي فاتح للـ hover
          dim: "#8A6F30",     // ذهبي غامق للنصوص على خلفية فاتحة
        },
        cream: "#FAF9F6",     // خلفية ناصعة نظيفة
        ink: "#1C1F26",       // نص أساسي غامق
      },
      fontFamily: {
        display: ["var(--font-readex)", "sans-serif"], // للعناوين
        body: ["var(--font-tajawal)", "sans-serif"],    // للنصوص
      },
      backgroundImage: {
        "gold-cord": "linear-gradient(90deg, transparent, #C9A24B 20%, #E4C875 50%, #C9A24B 80%, transparent)",
      },
      boxShadow: {
        gold: "0 8px 30px -8px rgba(201,162,75,0.35)",
        navy: "0 12px 40px -12px rgba(11,30,61,0.45)",
      },
      borderRadius: {
        card: "0.9rem",
      },
    },
  },
  plugins: [],
};
export default config;
