import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Rayan Shop | Luxury Streetwear — Morocco",
  description:
    "Rayan Shop — Premium luxury streetwear from Errachidia, Morocco. T-shirts, ensembles, shoes, jeans, accessories & perfumes. Shop now with fast delivery & cash on delivery.",
  keywords: [
    "Rayan Shop",
    "luxury streetwear",
    "Morocco fashion",
    "Errachidia",
    "streetwear",
    "designer clothes",
  ],
  openGraph: {
    title: "Rayan Shop | Luxury Streetwear",
    description: "Elevate Your Street Style — Premium fashion in Morocco",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body
        className={`${bebas.variable} ${inter.variable} min-h-screen antialiased`}
      >
        <Providers>
          <Navbar />
          <CartDrawer />
          {children}
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
