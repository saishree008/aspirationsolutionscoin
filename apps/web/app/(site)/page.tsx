import { Container } from "@/components/layout/Container";
import { siteName } from "@aspiration/shared";

// Temporary page for Step 1 (project skeleton). It only proves that the
// fonts, colours and layout tokens work. The approved homepage replaces
// it section by section in Step 2.
export default function HomePage() {
  return (
    <main className="bg-surface section-y">
      <Container>
        <p className="text-[13px] font-semibold uppercase tracking-[.12em] text-brand">
          Project skeleton
        </p>
        <h1 className="mt-3 font-serif text-[clamp(30px,3vw,44px)] font-medium leading-[1.1] tracking-[-0.015em] text-navy">
          {siteName}: <span className="text-brand">setup check</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          If this heading is in Newsreader and this text is in DM Sans, the
          fonts and design tokens are working. The approved homepage will
          replace this page in Step 2.
        </p>
      </Container>
    </main>
  );
}
