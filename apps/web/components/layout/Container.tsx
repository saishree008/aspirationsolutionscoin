import type { ReactNode } from "react";

// Page-width wrapper with the site-wide side margins
// (max 1160px; 24px padding on phones up to 80px on laptops).
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`container-site ${className}`.trim()}>{children}</div>;
}
