"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, PenLine } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatIQD } from "@/lib/format-currency";
import type { ProductRow } from "@/lib/supabase/db-types";
import ProductForm from "./ProductForm";

export default function ProductsManager({ initialProducts }: { initialProducts: ProductRow[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductRow | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  function handleSaved(product: ProductRow) {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists ? prev.map((p) => (p.id === product.id ? product : p)) : [product, ...prev];
    });
    setShowForm(false);
    setEditingProduct(null);
  }

  async function toggleStock(product: ProductRow) {
    const supabase = createClient();
    const nextInStock = !product.in_stock;
    const { error } = await supabase.from("products").update({ in_stock: nextInStock }).eq("id", product.id);
    if (!error) {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? { ...p, in_stock: nextInStock } : p)));
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذا المنتج؟")) return;
    setDeletingId(id);
    const supabase = createClient();
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (!error) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
    setDeletingId(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-navy">المنتجات</h1>
        <button
          onClick={() => {
            setEditingProduct(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-cream hover:bg-navy-light transition-colors"
        >
          <Plus size={16} />
          إضافة منتج
        </button>
      </div>

      {products.length === 0 ? (
        <div className="rounded-card bg-white ring-1 ring-navy/10 p-16 text-center text-sm text-ink/50">
          لا توجد منتجات بعد — ابدأ بإضافة أول منتج
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div key={product.id} className="rounded-card bg-white ring-1 ring-navy/10 overflow-hidden">
              <div className="relative aspect-[4/3] bg-navy/5">
                <Image src={product.image_url} alt={product.name} fill unoptimized className="object-cover" />
                {product.supports_customization && (
                  <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-navy/90 px-2 py-0.5 text-[10px] font-semibold text-gold">
                    <PenLine size={10} /> قابل للتخصيص
                  </span>
                )}
                {!product.in_stock && (
                  <span className="absolute top-2 left-2 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">
                    نفذت الكمية
                  </span>
                )}
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold text-ink line-clamp-1">{product.name}</h3>
                <span className="block text-xs font-bold text-gold-dim mt-1">{formatIQD(product.price)}</span>
                <span className="block text-[11px] text-ink/40 mt-0.5">الكمية: {product.stock_count}</span>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => toggleStock(product)}
                    className={`flex-1 rounded-lg px-2 py-2 text-[11px] font-bold transition-colors ${
                      product.in_stock ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                    }`}
                  >
                    {product.in_stock ? "وضع نفذت الكمية" : "إعادة التوفير"}
                  </button>
                  <button
                    onClick={() => {
                      setEditingProduct(product);
                      setShowForm(true);
                    }}
                    aria-label="تعديل"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy/5 text-navy hover:bg-navy/10"
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    disabled={deletingId === product.id}
                    aria-label="حذف"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100 disabled:opacity-50"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <ProductForm
          product={editingProduct}
          onClose={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
