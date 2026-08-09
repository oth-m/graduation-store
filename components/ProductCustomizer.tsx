"use client";

import { useMemo, useRef, useState } from "react";
import { Upload, X, MessageCircle, Minus, Plus, ShoppingBag, Check } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatIQD } from "@/lib/format-currency";
import { buildWhatsAppOrderLink } from "@/lib/whatsapp";
import { useStoreConfig } from "@/lib/store-config";
import { useCart } from "@/lib/cart-context";
import ProductGallery from "./ProductGallery";
import StockIndicator from "./StockIndicator";

export default function ProductCustomizer({ product }: { product: Product }) {
  const { settings } = useStoreConfig();
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.sizes?.[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [customText, setCustomText] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const outOfStock = !product.inStock || product.stockCount === 0;
  const maxQty = Math.min(product.stockCount ?? 99, 10);

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFile(file);
    setLogoPreviewUrl(URL.createObjectURL(file));
  }

  function removeLogo() {
    setLogoFile(null);
    setLogoPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const whatsappLink = useMemo(
    () =>
      buildWhatsAppOrderLink(settings.whatsappNumber, product, {
        size: selectedSize,
        colorName: selectedColor?.name,
        customText: customText.trim() || undefined,
        hasLogo: !!logoFile,
      }),
    [settings.whatsappNumber, product, selectedSize, selectedColor, customText, logoFile]
  );

  function handleAddToCart() {
    addItem({
      productId: product.id,
      name: product.name,
      imageUrl: product.imageUrl,
      price: product.price,
      quantity,
      size: selectedSize,
      colorName: selectedColor?.name,
      customText: customText.trim() || undefined,
      hasLogo: !!logoFile,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
        {/* المعاينة الحية */}
        <ProductGallery
          product={product}
          customText={customText}
          logoPreviewUrl={logoPreviewUrl}
          selectedColorHex={selectedColor?.hex}
        />

        {/* لوحة الخيارات */}
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy">{product.name}</h1>
            <p className="mt-2 text-sm text-ink/60 leading-relaxed">{product.description}</p>
            <span className="mt-3 block font-display text-2xl font-bold text-gold-dim">
              {formatIQD(product.price)}
            </span>
          </div>

          <StockIndicator inStock={product.inStock} stockCount={product.stockCount} />

          {/* القياس */}
          {product.sizes && (
            <div>
              <label className="block text-sm font-bold text-navy mb-2.5">القياس</label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 min-w-11 px-4 rounded-lg text-sm font-bold transition-all ${
                      selectedSize === size
                        ? "bg-navy text-cream ring-2 ring-gold"
                        : "bg-white text-ink/70 ring-1 ring-navy/15 hover:ring-navy/40"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* اللون */}
          {product.colors && (
            <div>
              <label className="block text-sm font-bold text-navy mb-2.5">
                اللون{selectedColor ? ` — ${selectedColor.name}` : ""}
              </label>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-label={color.name}
                    className={`h-10 w-10 rounded-full ring-2 transition-all ${
                      selectedColor?.name === color.name ? "ring-gold scale-110" : "ring-navy/10"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* النص المخصص */}
          {product.supportsCustomization && (
            <div>
              <label htmlFor="customText" className="block text-sm font-bold text-navy mb-2.5">
                اكتب الاسم أو العبارة أو سنة التخرج
              </label>
              <input
                id="customText"
                type="text"
                maxLength={30}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="مثال: د. أحمد كاظم — دفعة 2026"
                className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-gold focus:ring-1 focus:ring-gold outline-none"
              />
              <span className="mt-1.5 block text-xs text-ink/40">{customText.length}/30 حرف — ستظهر مباشرة في المعاينة</span>
            </div>
          )}

          {/* رفع شعار */}
          {product.supportsCustomization && (
            <div>
              <label className="block text-sm font-bold text-navy mb-2.5">شعار الكلية أو النقابة (اختياري)</label>
              {!logoPreviewUrl ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-navy/20 py-5 text-sm font-semibold text-ink/50 hover:border-gold hover:text-gold-dim transition-colors"
                >
                  <Upload size={18} />
                  اضغط لرفع صورة الشعار
                </button>
              ) : (
                <div className="flex items-center justify-between rounded-xl bg-navy/5 px-4 py-3">
                  <span className="text-sm font-medium text-ink/70 truncate">{logoFile?.name}</span>
                  <button type="button" onClick={removeLogo} aria-label="إزالة الشعار" className="text-ink/50 hover:text-red-500">
                    <X size={18} />
                  </button>
                </div>
              )}
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
            </div>
          )}

          {/* الكمية */}
          {!outOfStock && (
            <div>
              <label className="block text-sm font-bold text-navy mb-2.5">الكمية</label>
              <div className="inline-flex items-center rounded-xl ring-1 ring-navy/15 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-11 w-11 items-center justify-center hover:bg-navy/5 text-navy"
                >
                  <Minus size={16} />
                </button>
                <span className="flex h-11 w-12 items-center justify-center text-sm font-bold text-ink">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                  className="flex h-11 w-11 items-center justify-center hover:bg-navy/5 text-navy"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          )}

          {/* أزرار الإجراء */}
          {outOfStock ? (
            <div className="rounded-xl bg-ink/5 p-4 text-center text-sm font-bold text-ink/50">
              نفذت الكمية — غير متاح للطلب حالياً
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex items-center justify-center gap-2 rounded-full bg-navy py-4 text-sm font-bold text-cream hover:bg-navy-light transition-all shadow-navy"
              >
                {justAdded ? <Check size={18} className="text-gold" /> : <ShoppingBag size={18} />}
                {justAdded ? "أُضيف إلى السلة" : "أضف إلى السلة"}
              </button>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-4 text-sm font-bold text-white hover:brightness-95 transition-all shadow-lg"
              >
                <MessageCircle size={19} />
                طلب سريع عبر الواتساب
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
