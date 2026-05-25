"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { CheckoutForm } from "@/lib/types";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { totalPrice, clearCart, items } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<CheckoutForm>({
    fullName: "",
    phone: "",
    address: "",
    city: "Errachidia",
    paymentMethod: "cod",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      clearCart();
      setSubmitted(false);
      onClose();
      setForm({
        fullName: "",
        phone: "",
        address: "",
        city: "Errachidia",
        paymentMethod: "cod",
      });
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed left-1/2 top-1/2 z-[90] max-h-[90vh] w-full max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-[var(--border)] bg-[var(--bg-card)] p-6 md:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl tracking-widest">CHECKOUT</h2>
              <button type="button" onClick={onClose} aria-label="Close">
                <X size={24} />
              </button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center py-12 text-center">
                <CheckCircle
                  size={64}
                  className="mb-4 text-[var(--accent-red)]"
                />
                <h3 className="font-display text-2xl tracking-widest">
                  ORDER CONFIRMED
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  Thank you! We will contact you shortly on WhatsApp.
                </p>
              </div>
            ) : (
              <>
                <p className="mb-6 text-[var(--text-secondary)]">
                  Total: <strong className="text-[var(--text-primary)]">{totalPrice} MAD</strong> ({items.length} items)
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Full Name
                    </label>
                    <input
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      className="w-full px-4 py-3"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full px-4 py-3"
                      placeholder="+212 6XX XXX XXX"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Address
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      className="w-full px-4 py-3"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      City
                    </label>
                    <input
                      required
                      value={form.city}
                      onChange={(e) =>
                        setForm({ ...form, city: e.target.value })
                      }
                      className="w-full px-4 py-3"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Payment Method
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setForm({ ...form, paymentMethod: "bank" })
                        }
                        className={`border px-4 py-3 text-xs uppercase tracking-wider transition-colors ${
                          form.paymentMethod === "bank"
                            ? "border-[var(--accent-red)] bg-[var(--accent-red)]/10"
                            : "border-[var(--border)]"
                        }`}
                      >
                        Bank Transfer
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setForm({ ...form, paymentMethod: "cod" })
                        }
                        className={`border px-4 py-3 text-xs uppercase tracking-wider transition-colors ${
                          form.paymentMethod === "cod"
                            ? "border-[var(--accent-red)] bg-[var(--accent-red)]/10"
                            : "border-[var(--border)]"
                        }`}
                      >
                        Cash on Delivery
                      </button>
                    </div>
                    {form.paymentMethod === "cod" && (
                      <p className="mt-2 text-xs text-[var(--text-muted)]">
                        Available in Morocco — Errachidia & nationwide
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn-primary mt-4 w-full py-4 text-sm uppercase tracking-widest"
                  >
                    Place Order
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
