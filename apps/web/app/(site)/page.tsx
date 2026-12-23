import { ContactSection } from "@/components/home/ContactSection";
import { FounderSection } from "@/components/home/FounderSection";
import { Hero } from "@/components/home/Hero";
import heroStyles from "@/components/home/Hero.module.css";
import { PopularCourses } from "@/components/home/PopularCourses";
import { ReviewsBand } from "@/components/home/ReviewsBand";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TrustBar } from "@/components/home/TrustBar";
import { WhatWeOffer } from "@/components/home/WhatWeOffer";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

// Homepage, ported section by section from the approved design
// (docs/design/homepage-approved-canvas.html). The footer comes from
// the (site) layout.
export default function HomePage() {
  return (
    <main>
      {/* Header + hero + trust bar fit one screen on every device. */}
      <div className={heroStyles.fold}>
        <Hero />
        <TrustBar />
      </div>
      <WhatWeOffer />
      <PopularCourses />
      <ServicesSection />
      <WhyChooseUs />
      <FounderSection />
      <ReviewsBand />
      <ContactSection />
    </main>
  );
}
