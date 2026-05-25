import { Hero } from "@/components/Hero";
import { ShopCategories } from "@/components/ShopCategories";
import { BestSellers } from "@/components/BestSellers";
import { NewCollection } from "@/components/NewCollection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Reviews } from "@/components/Reviews";
import { Instagram } from "@/components/Instagram";
import { Contact } from "@/components/Contact";
import { StoreLocation } from "@/components/StoreLocation";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <ShopCategories />
      <BestSellers />
      <NewCollection />
      <WhyChooseUs />
      <Reviews />
      <Instagram />
      <Contact />
      <StoreLocation />
      <Footer />
    </main>
  );
}
