import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { ProductsSection } from "../components/ProductsSection";
import { TestimonialsCarousel } from "../components/TestimonialsCarousel";

export function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <ProductsSection />
      <TestimonialsCarousel />
    </>
  );
}