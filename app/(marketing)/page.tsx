import TopNav from "@/components/TopNav";
import Hero from "@/components/Hero";
import AgentsShowcase from "@/components/AgentsShowcase";
import TechStackGrid from "@/components/TechStackGrid";
import About from "@/components/About";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import AnimatedBackground from "@/components/AnimatedBackground";
import Reveal from "@/components/Reveal";
import { DoctorBankLogo } from "@/components/GeminiBankLogo";

export default function LandingPage() {
  return (
    <main className="min-h-screen relative flex flex-col items-center pt-28 md:pt-36 pb-16 overflow-x-hidden" id="home">
      <SmoothScroll />
      <AnimatedBackground />
      <ScrollProgress />
      <TopNav />
      <Hero />
      <AgentsShowcase />
      <TechStackGrid />
      <About />

      <Reveal className="w-full" y={20}>
        <footer className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 pt-8 relative flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-muted">
          <span
            aria-hidden="true"
            className="absolute top-0 left-4 right-4 sm:left-6 sm:right-6 h-px bg-gradient-to-r from-transparent via-[#4285f4]/50 to-transparent"
          />
          <div className="flex items-center gap-2.5">
            <DoctorBankLogo size={24} />
            <p>Doctor Bank AI · Powered by Google Gemini, ADK Patterns &amp; Gemini Live API.</p>
          </div>
          <p>Independent AI banking assistant — always verify final terms with your bank.</p>
        </footer>
      </Reveal>
    </main>
  );
}
