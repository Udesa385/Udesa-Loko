"use client";

import Image from "next/image";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { CheckoutModal } from "./CheckoutModal";
import { useState } from "react";

export function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    removeFromCart,
    updateQuantity,
    totalPrice,
    totalItems,
  } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-[var(--bg-primary)] border-l border-[var(--border)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] p-6">
                <h2 className="font-display text-2xl tracking-widest">
                  PANIER ({totalItems})
                </h2>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:opacity-70"
                  aria-label="Close cart"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <p className="text-center text-[var(--text-secondary)] py-12">
                    Your cart is empty
                  </p>
                ) : (
                  <ul className="space-y-6">
                    {items.map(({ product, quantity }) => (
                      <li
                        key={product.id}
                        className="flex gap-4 border-b border-[var(--border)] pb-6"
                      >
                        <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[var(--bg-secondary)]">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <h3 className="text-sm font-medium uppercase">
                            {product.name}
                          </h3>
                          <p className="text-[var(--accent-silver)]">
                            {product.price} MAD
                          </p>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center gap-2 border border-[var(--border)]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    product.id,
                                    Math.max(1, quantity - 1)
                                  )
                                }
                                className="p-2 hover:bg-[var(--bg-secondary)]"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="w-8 text-center text-sm">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(product.id, quantity + 1)
                                }
                                className="p-2 hover:bg-[var(--bg-secondary)]"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              className="p-2 text-[var(--accent-red)] hover:opacity-70"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <div className="border-t border-[var(--border)] p-6">
                  <div className="mb-4 flex justify-between text-lg">
                    <span className="text-[var(--text-secondary)]">Total</span>
                    <span className="font-semibold">{totalPrice} MAD</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      setCheckoutOpen(true);
                    }}
                    className="btn-primary w-full py-4 text-sm uppercase tracking-widest"
                  >
                    Checkout
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </>
  );
}
