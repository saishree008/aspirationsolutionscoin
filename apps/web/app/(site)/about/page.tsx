import type { Metadata } from "next";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutEvents } from "@/components/about/AboutEvents";
import { AboutFounder } from "@/components/about/AboutFounder";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStats } from "@/components/about/AboutStats";
import { AboutTeachers } from "@/components/about/AboutTeachers";
import { AboutWhatWeDo } from "@/components/about/AboutWhatWeDo";

export const metadata: Metadata = {
  title: "About Us | Aspiration Solutions",
  description:
    "Aspiration Solutions is an ISO 9001:2015 certified institute of computer education in Panaji, Goa, teaching computer, accounting and tax skills.",
};

// About Us page, laid out from Saishree's second reference picture
// (2026-12-20): banner, facts band, founder, mission with what-we-do cards,
// recent events, teachers, and a closing call to action. The footer comes from the
// (site) layout.
export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStats />
      <AboutFounder />
      <AboutWhatWeDo />
      <AboutEvents />
      <AboutTeachers />
      <AboutCta />
    </main>
  );
}
