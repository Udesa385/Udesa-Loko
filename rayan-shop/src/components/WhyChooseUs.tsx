"use client";

import { Truck, Shield, Gem, Headphones } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick shipping across Morocco with reliable tracking.",
  },
  {
    icon: Gem,
    title: "Premium Quality",
    description: "Curated luxury streetwear with finest materials.",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "Bank transfer and safe cash on delivery options.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Dedicated WhatsApp support for all your orders.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-t border-[var(--border)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[var(--accent-red)]">
            Our Promise
          </p>
          <h2 className="section-title text-[var(--text-primary)]">WHY CHOOSE US</h2>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="product-card p-8 text-center"
            >
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--accent-red)] text-[var(--accent-red)]">
                <feature.icon size={28} />
              </div>
              <h3 className="mb-2 font-display text-xl tracking-widest text-[var(--text-primary)]">
                {feature.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
