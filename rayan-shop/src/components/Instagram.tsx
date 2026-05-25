"use client";

import Image from "next/image";
import { InstagramIcon } from "./icons/InstagramIcon";
import { motion } from "framer-motion";

const galleryImages = [
  "https://images.unsplash.com/photo-1515886657613-9f3525f0c798?w=400&q=80",
  "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
  "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&q=80",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
  "https://images.unsplash.com/photo-1469334031218-e042a178e140?w=400&q=80",
];

export function Instagram() {
  return (
    <section className="border-t border-[var(--border)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row md:mb-16"
        >
          <div className="text-center md:text-left">
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[var(--accent-red)]">
              @rayanshop
            </p>
            <h2 className="section-title text-[var(--text-primary)]">INSTAGRAM</h2>
          </div>
          <a
            href="https://instagram.com/rayanshop"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex items-center gap-2 px-8 py-3 text-sm uppercase tracking-widest"
          >
            <InstagramIcon size={18} />
            Follow Us
          </a>
        </motion.div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-6">
          {galleryImages.map((src, i) => (
            <motion.a
              key={src}
              href="https://instagram.com/rayanshop"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative aspect-square overflow-hidden"
            >
              <Image
                src={src}
                alt={`Instagram post ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="200px"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/40">
                <InstagramIcon
                  size={28}
                  className="text-white opacity-0 transition-opacity group-hover:opacity-100"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
