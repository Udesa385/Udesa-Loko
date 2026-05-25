"use client";

import Image from "next/image";
import { Star, ShoppingBag, Eye } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="product-card group relative overflow-hidden"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[var(--bg-secondary)]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <div className="quick-view-overlay absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60">
          <button
            type="button"
            className="flex items-center gap-2 border border-white px-6 py-2 text-xs uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-black"
          >
            <Eye size={14} />
            Quick View
          </button>
        </div>
        {product.bestseller && (
          <span className="absolute left-3 top-3 bg-[var(--accent-red)] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            Best Seller
          </span>
        )}
      </div>
      <div className="p-4 md:p-5">
        <div className="mb-1 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={12}
              className={
                i < Math.floor(product.rating)
                  ? "fill-[var(--accent-red)] text-[var(--accent-red)]"
                  : "text-[var(--text-muted)]"
              }
            />
          ))}
          <span className="ml-1 text-xs text-[var(--text-muted)]">
            ({product.rating})
          </span>
        </div>
        <h3 className="mb-1 text-sm font-medium uppercase tracking-wide text-[var(--text-primary)] md:text-base">
          {product.name}
        </h3>
        <p className="mb-4 text-lg font-semibold text-[var(--accent-silver)]">
          {product.price} MAD
        </p>
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="btn-primary flex w-full items-center justify-center gap-2 py-3 text-xs uppercase tracking-widest"
        >
          <ShoppingBag size={14} />
          Add to Cart
        </button>
      </div>
    </motion.article>
  );
}
