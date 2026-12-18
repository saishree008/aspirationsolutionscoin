import { SiteFooter } from "@/components/layout/SiteFooter";

// Public website layout: every public page gets the same footer.
// (On the homepage the header sits inside the hero photo, so the page
// renders it itself.)
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
