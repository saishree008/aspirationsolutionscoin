import type { ReactNode } from "react";

// Page-width wrapper with the site-wide side margins
// (max 1600px; 24px padding on phones up to 80px on wide screens).
// Change the margins only in globals.css (container-site).
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`container-site ${className}`.trim()}>{children}</div>;
}
