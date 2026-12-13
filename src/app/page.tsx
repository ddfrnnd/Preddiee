import { ScrollProgressBar } from "@/components/motion/scroll-reveal";
import { ClosingCta } from "@/components/sections/closing-cta";
import { ComparisonTrust } from "@/components/sections/comparison-trust";
import { FaqSection } from "@/components/sections/faq-section";
import { FeatureBento } from "@/components/sections/feature-bento";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { ImpactMetrics } from "@/components/sections/impact-metrics";
import { ImplementationSteps } from "@/components/sections/implementation-steps";
import { IntegrationsMatrix } from "@/components/sections/integrations-matrix";
import { InteractiveWorkspace } from "@/components/sections/interactive-workspace";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { Navbar } from "@/components/sections/navbar";
import { PricingPlans } from "@/components/sections/pricing-plans";
import { TestimonialsMarquee } from "@/components/sections/testimonials-marquee";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-background text-foreground">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LogoMarquee />
        <FeatureBento />
        <ImplementationSteps />
        <InteractiveWorkspace />
        <ImpactMetrics />
        <ComparisonTrust />
        <IntegrationsMatrix />
        <TestimonialsMarquee />
        <PricingPlans />
        <FaqSection />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}
