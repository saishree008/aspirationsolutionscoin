import { Hero } from "@/components/home/Hero";
import heroStyles from "@/components/home/Hero.module.css";
import { TrustBar } from "@/components/home/TrustBar";
import { WhoShouldJoin } from "@/components/home/WhoShouldJoin";

// Homepage, migrated section by section from the approved design
// (docs/design/homepage-approved-canvas.html). Done so far: first screen, "Where do you fit in?".
export default function HomePage() {
  return (
    <main>
      {/* Header + hero + trust bar fit one screen on every device. */}
      <div className={heroStyles.fold}>
        <Hero />
        <TrustBar />
      </div>
      <WhoShouldJoin />
    </main>
  );
}
