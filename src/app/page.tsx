import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { LogoBar } from "@/components/landing/logo-bar";
import { VideoSection } from "@/components/landing/video-section";
import { Features } from "@/components/landing/features";
import { Testimonials } from "@/components/landing/testimonials";
import { Pricing } from "@/components/landing/pricing";
import { FAQ } from "@/components/landing/faq";
import { CTAFooter } from "@/components/landing/cta-footer";

export default function LandingPage() {
  return (
    <main style={{ background: "var(--bg)", color: "var(--text)", minHeight: "100vh", position: "relative" }}>
      {/* 1 ligne horizontale sous la navbar */}
      <div className="grid-line-h" style={{ top: "64px" }} />
      {/* 2 lignes verticales aux bords du container (max-w-6xl = 72rem = 1152px) */}
      <div className="grid-line-v" style={{ left: "calc(50% - 576px)" }} />
      <div className="grid-line-v" style={{ left: "calc(50% + 576px)" }} />
      <Navbar />
      <Hero />
      <LogoBar />
      <VideoSection />
      <Features />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTAFooter />
    </main>
  );
}
