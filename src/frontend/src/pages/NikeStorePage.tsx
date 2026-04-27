import { AboutSection } from "@/components/AboutSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { InnovationSection } from "@/components/InnovationSection";
import { Navbar } from "@/components/Navbar";
import { NewsletterSection } from "@/components/NewsletterSection";
import { ProductsSection } from "@/components/ProductsSection";
import { StatsSection } from "@/components/StatsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

export default function NikeStorePage() {
  return (
    <div className="bg-background text-foreground" data-ocid="nike_store.page">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <ProductsSection />
        <InnovationSection />
        <TestimonialsSection />
        <StatsSection />
        <NewsletterSection />
      </main>
      <FooterSection />
    </div>
  );
}
