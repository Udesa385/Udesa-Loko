"use client";

import { useState } from "react";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { InstagramIcon } from "./icons/InstagramIcon";
import { motion } from "framer-motion";

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="border-t border-[var(--border)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[var(--accent-red)]">
            Get in Touch
          </p>
          <h2 className="section-title text-[var(--text-primary)]">CONTACT</h2>
        </motion.div>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="product-card p-8">
              <h3 className="font-display mb-6 text-2xl tracking-widest">SUPPORT</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="https://wa.me/212600000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-red)]"
                  >
                    <MessageCircle size={20} />
                    WhatsApp: +212 600 000 000
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+212600000000"
                    className="flex items-center gap-3 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-red)]"
                  >
                    <Phone size={20} />
                    +212 600 000 000
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contact@rayanshop.ma"
                    className="flex items-center gap-3 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-red)]"
                  >
                    <Mail size={20} />
                    contact@rayanshop.ma
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/rayanshop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-red)]"
                  >
                    <InstagramIcon size={20} />
                    @rayanshop
                  </a>
                </li>
              </ul>
            </div>
            <p className="text-sm text-[var(--text-muted)]">
              We deliver across Morocco with special focus on Errachidia and surrounding regions.
              Cash on delivery available.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="product-card space-y-4 p-8">
            <h3 className="font-display mb-2 text-2xl tracking-widest">SEND A MESSAGE</h3>
            {sent && (
              <p className="text-sm text-[var(--accent-red)]">
                Message sent! We will reply soon.
              </p>
            )}
            <input
              required
              placeholder="Your Name"
              className="w-full px-4 py-3"
            />
            <input
              required
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3"
            />
            <input
              required
              type="tel"
              placeholder="Phone"
              className="w-full px-4 py-3"
            />
            <textarea
              required
              rows={4}
              placeholder="Your Message"
              className="w-full px-4 py-3"
            />
            <button
              type="submit"
              className="btn-primary w-full py-4 text-sm uppercase tracking-widest"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
