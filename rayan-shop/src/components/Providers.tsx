"use client";

import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { PageLoader } from "./PageLoader";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <CartProvider>
        <PageLoader />
        {children}
      </CartProvider>
    </ThemeProvider>
  );
}
