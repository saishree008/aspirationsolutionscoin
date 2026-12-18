// Small line icons used in the approved design (drawn inline as SVG).
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const line = (size: number, strokeWidth: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export function ChevronDownIcon({ size = 12, ...p }: IconProps) {
  return (
    <svg {...line(size, 2.4)} {...p}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, ...p }: IconProps) {
  return (
    <svg {...line(size, 2.2)} {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon({ size = 14, ...p }: IconProps) {
  return (
    <svg {...line(size, 2.6)} {...p}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function MenuIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ size = 22, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ShieldCheckIcon({ size = 30, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.5)} {...p}>
      <path d="M12 2.8l7.5 3v5.6c0 4.6-3.2 8.2-7.5 9.8-4.3-1.6-7.5-5.2-7.5-9.8V5.8z" />
      <path d="M8.6 12.2l2.3 2.3 4.5-4.6" />
    </svg>
  );
}

export function GoogleGIcon({ size = 30, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" {...p}>
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

export function GraduationCapIcon({ size = 21, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <path d="M2 9l10-5 10 5-10 5-10-5z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
    </svg>
  );
}

export function BriefcaseGrowthIcon({ size = 21, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M8 15l3-3 2 2 3-3" />
      <path d="M14 11h2v2" />
    </svg>
  );
}

export function TeamIcon({ size = 21, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <circle cx="12" cy="7" r="3" />
      <circle cx="5" cy="10" r="2.2" />
      <circle cx="19" cy="10" r="2.2" />
      <path d="M7 20v-1.5a5 5 0 0 1 10 0V20" />
      <path d="M1.5 19.5v-.8a3.6 3.6 0 0 1 4.2-3.5" />
      <path d="M22.5 19.5v-.8a3.6 3.6 0 0 0-4.2-3.5" />
    </svg>
  );
}
