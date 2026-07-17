import { Hero } from "@/components/home/Hero";
import { AdvantageSection } from "@/components/home/AdvantageSection";
import { SubjectSection } from "@/components/home/SubjectSection";
import { PricingSection } from "@/components/home/PricingSection";
import { TestimoniSection } from "@/components/home/TestimoniSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <AdvantageSection />
      <SubjectSection />
      <PricingSection />
      <TestimoniSection />
    </main>
  );
}
