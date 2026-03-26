import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductRevealSection from "@/components/ProductRevealSection";
import Metrics from "@/components/Metrics";
import Features from "@/components/Features";
import Personas from "@/components/Personas";
import AIIntelligence from "@/components/AIIntelligence";
import AppPreview from "@/components/AppPreview";
import HowItWorks from "@/components/HowItWorks";
import UseCases from "@/components/UseCases";
import Pricing from "@/components/Pricing";
import WaitlistCTA from "@/components/WaitlistCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductRevealSection frameCount={120} framePath="/frames/" frameExtension="jpg" />
        <Metrics />
        <Features />
        <Personas />
        <AIIntelligence />
        <AppPreview />
        <HowItWorks />
        <UseCases />
        <Pricing />
        <WaitlistCTA />
      </main>
      <Footer />
    </>
  );
}
