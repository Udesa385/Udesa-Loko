"use client";

import { MapPin, Clock, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function StoreLocation() {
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
            Visit Us
          </p>
          <h2 className="section-title text-[var(--text-primary)]">STORE LOCATION</h2>
        </motion.div>
        <div className="grid gap-8 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="product-card space-y-6 p-8 lg:col-span-1"
          >
            <h3 className="font-display text-2xl tracking-widest">RAYAN SHOP</h3>
            <div className="flex gap-3 text-[var(--text-secondary)]">
              <MapPin size={20} className="shrink-0 text-[var(--accent-red)]" />
              <p>
                Avenue Mohammed V
                <br />
                Errachidia 52000
                <br />
                Morocco
              </p>
            </div>
            <div className="flex gap-3 text-[var(--text-secondary)]">
              <Clock size={20} className="shrink-0 text-[var(--accent-red)]" />
              <p>
                Mon – Sat: 10:00 – 21:00
                <br />
                Sunday: 14:00 – 20:00
              </p>
            </div>
            <div className="flex gap-3 text-[var(--text-secondary)]">
              <Phone size={20} className="shrink-0 text-[var(--accent-red)]" />
              <a href="tel:+212600000000" className="hover:text-[var(--accent-red)]">
                +212 600 000 000
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative min-h-[400px] overflow-hidden border border-[var(--border)] lg:col-span-2"
          >
            <iframe
              title="Rayan Shop Location - Errachidia"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108834.5!2d-4.428!3d31.931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd9f8b8c8c8c8c8d%3A0x0!2zRXJyYWNoaWRpYSwgTW9yb2Njbw!5e0!3m2!1sen!2sma!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
