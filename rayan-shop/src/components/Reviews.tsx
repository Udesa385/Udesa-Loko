"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Youssef A.",
    city: "Errachidia",
    rating: 5,
    text: "Best streetwear in Morocco. Quality is insane and delivery was super fast to Errachidia.",
  },
  {
    name: "Sara M.",
    city: "Casablanca",
    rating: 5,
    text: "Rayan Shop feels like a luxury brand. The ensembles are my favorite — premium packaging too.",
  },
  {
    name: "Karim B.",
    city: "Rabat",
    rating: 5,
    text: "Ordered sneakers and perfume. Both exceeded expectations. Cash on delivery made it easy.",
  },
  {
    name: "Imane L.",
    city: "Marrakech",
    rating: 4,
    text: "Clean website, smooth checkout. Customer support on WhatsApp is very responsive.",
  },
];

export function Reviews() {
  return (
    <section
      id="reviews"
      className="border-t border-[var(--border)] bg-[var(--bg-secondary)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[var(--accent-red)]">
            Testimonials
          </p>
          <h2 className="section-title text-[var(--text-primary)]">REVIEWS</h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="product-card relative p-6 md:p-8"
            >
              <Quote
                size={32}
                className="mb-4 text-[var(--accent-red)] opacity-50"
              />
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className={
                      j < review.rating
                        ? "fill-[var(--accent-red)] text-[var(--accent-red)]"
                        : "text-[var(--text-muted)]"
                    }
                  />
                ))}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-[var(--text-secondary)]">
                &ldquo;{review.text}&rdquo;
              </p>
              <div>
                <p className="font-medium text-[var(--text-primary)]">
                  {review.name}
                </p>
                <p className="text-xs text-[var(--text-muted)]">{review.city}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
