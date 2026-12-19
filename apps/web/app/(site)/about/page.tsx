import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutTimeline } from "@/components/about/AboutTimeline";

export const metadata: Metadata = {
  title: "About Us | Aspiration Solutions",
  description:
    "Aspiration Solutions is an ISO 9001:2015 certified institute of computer education in Panaji, Goa, teaching computer, accounting and tax skills.",
};

// About Us page, laid out from Saishree's picture: banner, mission with
// photo and numbers row, then the events and seminars timeline.
// The footer comes from the (site) layout.
export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
      <AboutTimeline />
    </main>
  );
}
