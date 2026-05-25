"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[var(--bg-primary)]"
        >
          <motion.h1
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.15em" }}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-6xl text-[var(--text-primary)]"
          >
            RAYAN SHOP
          </motion.h1>
          <div className="mt-8 h-0.5 w-32 bg-[var(--accent-red)] page-loader" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
