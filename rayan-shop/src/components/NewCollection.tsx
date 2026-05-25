"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function NewCollection() {
  return (
    <section className="relative overflow-hidden py-0">
      <div className="relative min-h-[70vh] md:min-h-[80vh]">
        <Image
          src="https://images.unsplash.com/photo-1469334031218-e042a178e140?w=1920&q=80"
          alt="New Collection 2026"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center px-4"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--accent-silver)]">
              Limited Edition
            </p>
            <h2 className="font-display text-5xl text-white md:text-7xl lg:text-8xl">
              NEW DROP 2026
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[var(--text-secondary)] text-white/80">
              Discover the latest luxury streetwear pieces crafted for the modern urban elite.
            </p>
            <Link
              href="#shop"
              className="btn-primary mt-10 inline-block px-12 py-4 text-sm uppercase tracking-widest"
            >
              Explore
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
