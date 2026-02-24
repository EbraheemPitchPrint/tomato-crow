"use client";

import Header from "@/components/sections/header";
import HeroSection from "@/components/sections/hero";
import SocialProof from "@/components/sections/social-proof";
import IntegrationsSection from "@/components/sections/integrations";
import SeeItInAction from "@/components/sections/see-it-in-action";
import AIFeatures from "@/components/sections/ai-features";
import ProblemSolutionComparison from "@/components/sections/problem-solution-comparison";
import CaseStudy from "@/components/sections/case-study";
import ThreeDPreview from "@/components/sections/three-d-preview";
import ProductionFeatures from "@/components/sections/production-features";
import SparkAPI from "@/components/sections/spark-api";
import ClientLogos from "@/components/sections/client-logos";
import Testimonials from "@/components/sections/testimonials";
import PricingAnchor from "@/components/sections/pricing-anchor";
import ROICalculator from "@/components/sections/roi-calculator";
import FAQAndSignup from "@/components/sections/faq-and-signup";
import Newsletter from "@/components/sections/newsletter";
import StatsAndContact from "@/components/sections/stats-and-contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <ClientLogos />
      <SocialProof />
      <IntegrationsSection />
      <SeeItInAction />
      <AIFeatures />
      <ProblemSolutionComparison />
      <ThreeDPreview />
      <ProductionFeatures />
      <CaseStudy />
      <SparkAPI />
      <Testimonials />
      <PricingAnchor />
      <ROICalculator />
      <FAQAndSignup />
      <Newsletter />
      <StatsAndContact />
      <Footer />
    </>
  );
}
