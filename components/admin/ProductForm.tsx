"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Upload, Loader2, Plus, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { uploadProductImage } from "@/lib/supabase/storage";
import type { ProductRow } from "@/lib/supabase/db-types";

const CATEGORIES: { value: ProductRow["category"]; label: string }[] = [
  { value: "hoodies", label: "هوديات" },
  { value: "scrubs", label: "سكراب طبي" },
  { value: "caps", label: "قبعات ووشاح" },
  { value: "accessories", label: "إكسسوارات" },
];

interface Props {
  product?: ProductRow | null;
  onClose: () => void;
  onSaved: (product: ProductRow) => void;
}

export default function ProductForm({ product, onClose, onSaved }: Props) {
  const isEditing = !!product;

  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(String(product?.price ?? ""));
  const [category, setCategory] = useState<ProductRow["category"]>(product?.category ?? "hoodies");
  const [imageUrl, setImageUrl] = useState(product?.image_url ?? "");
  const [inStock, setInStock] = useState(product?.in_stock ?? true);
  const [stockCount, setStockCount] = useState(String(product?.stock_count ?? 10));
  const [supportsCustomization, setSupportsCustomization] = useState(product?.supports_customization ?? false);
  const [sizesInput, setSizesInput] = useState((product?.sizes ?? []).join(", "));
  const [colors, setColors] = useState<{ name: string; hex: string }[]>(product?.colors ?? []);

  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImage(true);
    try {
      const url = await uploadProductImage(file);
      setImageUrl(url);
    } catch {
      setError("تعذّر رفع الصورة، حاول مجدداً");
    }
    setIsUploadingImage(false);
  }

  function addColorRow() {
    setColors((prev) => [...prev, { name: "", hex: "#0B1E3D" }]);
  }
  function updateColor(idx: number, field: "name" | "hex", value: string) {
    setColors((prev) => prev.map((c, i) => (i === idx ? { ...c, [field]: value } : c)));
  }
  function removeColor(idx: number) {
    setColors((prev) => prev.filter((_, i) => i !== idx));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!imageUrl) {
      setError("الرجاء رفع صورة للمنتج");
      return;
    }

    setIsSaving(true);
    const supabase = createClient();

    const payload = {
      name,
      description,
      price: Number(price),
      category,
      image_url: imageUrl,
      in_stock: inStock,
      stock_count: Number(stockCount),
      supports_customization: supportsCustomization,
      sizes: sizesInput.split(",").map((s) => s.trim()).filter(Boolean),
      colors: colors.filter((c) => c.name.trim()),
    };

    const query = isEditing
      ? supabase.from("products").update(payload).eq("id", product!.id).select().single()
      : supabase.from("products").insert(payload).select().single();

    const { data, error: saveError } = await query;
    setIsSaving(false);

    if (saveError || !data) {
      setError("تعذّر حفظ المنتج، تأكد من البيانات وحاول مجدداً");
      return;
    }

    onSaved(data as ProductRow);
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-deep/60 backdrop-blur-sm px-4 py-8">
      <div className="w-full max-w-lg max-h-full overflow-y-auto rounded-card bg-white p-6 shadow-navy">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-lg font-bold text-navy">
            {isEditing ? "تعديل المنتج" : "إضافة منتج جديد"}
          </h2>
          <button onClick={onClose} className="text-ink/40 hover:text-ink">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && <div className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600">{error}</div>}

          {/* الصورة */}
          <div>
            <label className="block text-sm font-bold text-navy mb-2">صورة المنتج</label>
            <div className="flex items-center gap-3">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-navy/5 ring-1 ring-navy/10">
                {imageUrl && <Image src={imageUrl} alt="" fill unoptimized className="object-cover" />}
                {isUploadingImage && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                    <Loader2 size={18} className="animate-spin text-navy" />
                  </div>
                )}
              </div>
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed border-navy/20 px-4 py-3 text-xs font-semibold text-ink/50 hover:border-gold hover:text-gold-dim">
                <Upload size={15} />
                {imageUrl ? "استبدال الصورة" : "رفع صورة"}
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-navy mb-2">اسم المنتج</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-navy mb-2">الوصف</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-navy mb-2">السعر (د.ع)</label>
              <input
                required
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                dir="ltr"
                className="w-full rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-navy mb-2">القسم</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductRow["category"])}
                className="w-full rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-navy mb-2">القياسات (افصل بفاصلة)</label>
            <input
              value={sizesInput}
              onChange={(e) => setSizesInput(e.target.value)}
              placeholder="S, M, L, XL"
              dir="ltr"
              className="w-full rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-navy">الألوان</label>
              <button type="button" onClick={addColorRow} className="flex items-center gap-1 text-xs font-semibold text-gold-dim hover:underline">
                <Plus size={13} /> إضافة لون
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {colors.map((color, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="color"
                    value={color.hex}
                    onChange={(e) => updateColor(idx, "hex", e.target.value)}
                    className="h-9 w-9 shrink-0 rounded-lg border border-navy/15"
                  />
                  <input
                    value={color.name}
                    onChange={(e) => updateColor(idx, "name", e.target.value)}
                    placeholder="اسم اللون (مثال: كحلي)"
                    className="flex-1 rounded-lg border border-navy/15 px-3 py-2 text-xs outline-none focus:border-gold"
                  />
                  <button type="button" onClick={() => removeColor(idx)} className="text-ink/30 hover:text-red-500">
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-navy mb-2">الكمية المتوفرة</label>
            <input
              type="number"
              min={0}
              value={stockCount}
              onChange={(e) => setStockCount(e.target.value)}
              dir="ltr"
              className="w-full rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="flex items-center justify-between rounded-xl bg-navy/5 px-4 py-3">
              <span className="text-sm font-semibold text-ink">يدعم الطباعة والتخصيص</span>
              <input
                type="checkbox"
                checked={supportsCustomization}
                onChange={(e) => setSupportsCustomization(e.target.checked)}
                className="h-5 w-5 accent-gold"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl bg-navy/5 px-4 py-3">
              <span className="text-sm font-semibold text-ink">متوفر حالياً (غير نافذ الكمية)</span>
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="h-5 w-5 accent-gold"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={isSaving || isUploadingImage}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-navy py-3.5 text-sm font-bold text-cream hover:bg-navy-light transition-colors disabled:opacity-60"
          >
            {isSaving && <Loader2 size={16} className="animate-spin" />}
            {isEditing ? "حفظ التعديلات" : "إضافة المنتج"}
          </button>
        </form>
      </div>
    </div>
  );
}
