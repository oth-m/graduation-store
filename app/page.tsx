"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoriesGrid from "@/components/CategoriesGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";
import { categories, products } from "@/lib/sample-data";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategoriesGrid categories={categories} />
        <FeaturedProducts products={products} />
      </main>
      <Footer />
    </>
  );
}
