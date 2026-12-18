// Public website layout. SiteHeader and SiteFooter are added in Step 2
// (homepage migration), so every public page shares them.
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
