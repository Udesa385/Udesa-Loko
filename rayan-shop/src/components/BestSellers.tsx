"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/types";
import { motion } from "framer-motion";

export function BestSellers() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data: Product[]) =>
        setProducts(data.filter((p) => p.bestseller).slice(0, 4))
      )
      .catch(console.error);
  }, []);

  return (
    <section className="border-t border-[var(--border)] bg-[var(--bg-secondary)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[var(--accent-red)]">
            Trending
          </p>
          <h2 className="section-title text-[var(--text-primary)]">BEST SELLERS</h2>
        </motion.div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
