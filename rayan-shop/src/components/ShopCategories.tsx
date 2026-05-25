"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";
import type { Product, Category } from "@/lib/types";
import { CATEGORY_LABELS, CATEGORIES } from "@/lib/types";
import { motion } from "framer-motion";

const categoryImages: Record<Category, string> = {
  "t-shirts": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
  ensembles: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80",
  shoes: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
  "jeans-pants": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
  accessories: "https://images.unsplash.com/photo-1611591437281-460bfbead0ca?w=600&q=80",
  perfumes: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80",
};

export function ShopCategories() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  return (
    <>
      <section id="categories" className="border-t border-[var(--border)] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center md:mb-16"
          >
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[var(--accent-red)]">
              Browse
            </p>
            <h2 className="section-title text-[var(--text-primary)]">CATEGORIES</h2>
          </motion.div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
            {CATEGORIES.map((cat, i) => (
              <motion.button
                key={cat}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => {
                  setActiveCategory(cat);
                  document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group relative aspect-[4/5] overflow-hidden"
              >
                <img
                  src={categoryImages[cat]}
                  alt={CATEGORY_LABELS[cat]}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 transition-colors group-hover:bg-black/30" />
                <span className="absolute bottom-4 left-4 font-display text-lg tracking-widest text-white md:text-xl">
                  {CATEGORY_LABELS[cat]}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section id="shop" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[var(--accent-red)]">
                Shop
              </p>
              <h2 className="section-title text-[var(--text-primary)]">
                {activeCategory === "all"
                  ? "ALL PRODUCTS"
                  : CATEGORY_LABELS[activeCategory]}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                  activeCategory === "all"
                    ? "bg-[var(--accent-red)] text-white"
                    : "border border-[var(--border)] text-[var(--text-secondary)]"
                }`}
              >
                All
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                    activeCategory === cat
                      ? "bg-[var(--accent-red)] text-white"
                      : "border border-[var(--border)] text-[var(--text-secondary)]"
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {products
              .filter(
                (p) => activeCategory === "all" || p.category === activeCategory
              )
              .map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
