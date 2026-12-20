import type { Metadata } from "next";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutEvents } from "@/components/about/AboutEvents";
import { AboutFounder } from "@/components/about/AboutFounder";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStats } from "@/components/about/AboutStats";
import { AboutOffer } from "@/components/about/AboutOffer";
import { AboutOffices } from "@/components/about/AboutOffices";
import { AboutWhatWeDo } from "@/components/about/AboutWhatWeDo";

export const metadata: Metadata = {
  title: "About Us | Aspiration Solutions",
  description:
    "Aspiration Solutions is an ISO 9001:2015 certified institute of computer education in Panaji, Goa, teaching computer, accounting and tax skills.",
};

// About Us page, laid out from Saishree's second reference picture
// (2026-12-20): banner, founder, mission with what-we-do cards,
// recent events, facts band, what we offer, offices, and a closing call to action. The footer comes from the
// (site) layout.
export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutFounder />
      <AboutWhatWeDo />
      <AboutEvents />
      <AboutStats />
      <AboutOffer />
      <AboutOffices />
      <AboutCta />
    </main>
  );
}
