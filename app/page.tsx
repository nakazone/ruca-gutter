import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { LeadForm } from "@/components/LeadForm";
import { MobileCallBar } from "@/components/MobileCallBar";
import { Pricing } from "@/components/Pricing";
import { ServiceArea } from "@/components/ServiceArea";
import { Testimonials } from "@/components/Testimonials";
import { WhyChooseRuca } from "@/components/WhyChooseRuca";
import { WhyClogged } from "@/components/WhyClogged";

export default function Home() {
  return (
    <>
      <div id="top" />
      <Header />
      <main id="main">
        <Hero />
        <WhyClogged />
        <HowItWorks />
        <Pricing />
        <WhyChooseRuca />
        <ServiceArea />
        <Testimonials />
        <LeadForm />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
