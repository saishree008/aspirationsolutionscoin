import type { Metadata } from "next";
import { AboutApproach } from "@/components/about/AboutApproach";
import { AboutBeyond } from "@/components/about/AboutBeyond";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutRecognition } from "@/components/about/AboutRecognition";
import { AboutStory } from "@/components/about/AboutStory";
import { ContactSection } from "@/components/home/ContactSection";
import { ReviewsBand } from "@/components/home/ReviewsBand";

export const metadata: Metadata = {
  title: "About Us | Aspiration Solutions",
  description:
    "Aspiration Solutions is an ISO 9001:2015 certified institute of computer education in Panaji, Goa, teaching computer, accounting and tax skills.",
};

// About Us page: banner, who we are, how we teach, recognition, beyond the
// classroom, then the same reviews and contact sections as the homepage.
export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
      <AboutApproach />
      <AboutRecognition />
      <AboutBeyond />
      <ReviewsBand />
      <ContactSection />
    </main>
  );
}
