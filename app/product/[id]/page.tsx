import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCustomizer from "@/components/ProductCustomizer";
import { products } from "@/lib/sample-data";

// في الإنتاج: يُستبدل هذا بجلب المنتج من Supabase عبر id
// const { data: product } = await supabase.from("products").select("*").eq("id", params.id).single();

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) return notFound();

  return (
    <>
      <Header />
      <main>
        <ProductCustomizer product={product} />
      </main>
      <Footer />
    </>
  );
}
