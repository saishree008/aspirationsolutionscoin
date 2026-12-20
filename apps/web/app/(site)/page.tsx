import { AreasOfInterest } from "@/components/home/AreasOfInterest";
import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import heroStyles from "@/components/home/Hero.module.css";
import { PopularCourses } from "@/components/home/PopularCourses";
import { ReviewsBand } from "@/components/home/ReviewsBand";
import { ShortCourses } from "@/components/home/ShortCourses";
import { TeamSection } from "@/components/home/TeamSection";
import { TrustBar } from "@/components/home/TrustBar";
import { WhatWeOffer } from "@/components/home/WhatWeOffer";
import { WhoShouldJoin } from "@/components/home/WhoShouldJoin";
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
      <WhoShouldJoin />
      <PopularCourses />
      <ShortCourses />
      <AreasOfInterest />
      <WhyChooseUs />
      <TeamSection />
      <ReviewsBand />
      <ContactSection />
    </main>
  );
}
