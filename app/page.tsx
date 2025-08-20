"use client";

import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import UnlockSection from "@/components/unlock-section";
import TransformSection from "@/components/transform-section";
import CollaborateSection from "@/components/collaborate-section";
import SoloSection from "@/components/solo-section";
import PrivacySection from "@/components/privacy-section";
import GetStartedSection from "@/components/get-started-section";
import Footer from "@/components/footer";
import TraeBrandSection from "@/components/trae-brand-section";
import TestimonialsSection from "@/components/testimonials-section";

export default function HomePage() {
  return (
    <div className="w-full min-h-screen bg-black text-white flex flex-col overflow-x-hidden">
      {/* Fixed Navigation */}
      <Navigation />

      {/* Page Content */}
      <main className="pt-14 sm:pt-16 lg:pt-20">
        
        {/* Section 1: Hero */}
        <section className="overflow-hidden w-full bg-black px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <HeroSection />
        </section>

        {/* Section 2: Transform Ideas */}
        <section className="overflow-hidden w-full bg-black px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <TransformSection />
        </section>

        {/* Section 3: Unlock */}
        <section className="overflow-hidden w-full bg-black px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <UnlockSection />
        </section>

        {/* Section 4: Go SOLO */}
        <section className="overflow-hidden w-full bg-black px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <SoloSection />
        </section>

        {/* Section 5: Collaborate */}
        <section className="overflow-hidden w-full bg-black px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <CollaborateSection />
        </section>

        {/* Section 6: Testimonials */}
        <section className="overflow-hidden w-full bg-black px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <TestimonialsSection />
        </section>

        {/* Section 7: Privacy */}
        <section className="overflow-hidden w-full bg-gray-900 px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <PrivacySection />
        </section>

        {/* Section 8: Get Started */}
        <section className="overflow-hidden w-full bg-black px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <GetStartedSection />
        </section>
      </main>

      {/* Footer */}
      <footer className="overflow-hidden w-full bg-black px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-10">
        <Footer />
      </footer>

      {/* TRAE Brand Section */}
      <div className="overflow-hidden w-full bg-black px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 border-t border-gray-800">
        <TraeBrandSection />
      </div>
    </div>
  );
}
