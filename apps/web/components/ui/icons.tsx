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

export function ClockIcon({ size = 13, ...p }: IconProps) {
  return (
    <svg {...line(size, 2)} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function ArrowDownIcon({ size = 15, ...p }: IconProps) {
  return (
    <svg {...line(size, 2.2)} {...p}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

// Icons for "Choose your area of interest" (drawn at 20px, 1.8 stroke).
export function DiplomaIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c3 2 9 2 12 0v-5" />
    </svg>
  );
}

export function MonitorIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  );
}

export function CalculatorIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 7h6M9 11h1M14 11h1M9 15h1M14 15h1" />
    </svg>
  );
}

export function UsersIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M16 11a3 3 0 1 0 0-6M21 20c0-2.6-1.6-4.8-4-5.6" />
    </svg>
  );
}

export function CodeIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
    </svg>
  );
}

export function ChatIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
    </svg>
  );
}

// Icons for "Why choose Aspiration Solutions" (24px, 1.7 stroke).
export function MonitorCheckIcon({ size = 24, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.7)} {...p}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4M8.5 10l2.2 2.2L15.5 7.5" />
    </svg>
  );
}

export function MentorIcon({ size = 24, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.7)} {...p}>
      <circle cx="10" cy="8" r="3.5" />
      <path d="M3.5 20c0-3.6 2.9-6.5 6.5-6.5 1.4 0 2.7.4 3.7 1.2" />
      <circle cx="17.5" cy="15.5" r="2.5" />
      <path d="m16.3 17.8-.8 3.2 2-1 2 1-.8-3.2" />
    </svg>
  );
}

export function BriefcaseIcon({ size = 24, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.7)} {...p}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  );
}

// Contact icons (18px, 1.9 stroke).
export function PhoneIcon({ size = 18, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.9)} {...p}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function MailIcon({ size = 18, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.9)} {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function MapPinIcon({ size = 18, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.9)} {...p}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function MapPinFilledIcon({ size = 14, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#EA4335" aria-hidden="true" {...p}>
      <path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 19, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} aria-hidden="true" {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff" aria-hidden="true" {...p}>
      <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.9c0-.6.4-.9 1-.9z" />
    </svg>
  );
}

// Courses page: filter and banner facts (20px, 1.8 stroke).
export function GridIcon({ size = 18, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </svg>
  );
}

export function BookIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5Z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}

export function CalendarIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function ChipIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <rect x="5" y="5" width="14" height="14" rx="3" />
      <path d="M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    </svg>
  );
}

export function MegaphoneIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12" />
    </svg>
  );
}

export function PenIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function LedgerIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.8)} {...p}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8 11h2M12 11h2M16 11v6M8 15h2M12 15h2" />
    </svg>
  );
}

export function DownloadIcon({ size = 16, ...p }: IconProps) {
  return (
    <svg {...line(size, 2.2)} {...p}>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}

export function CertificateIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...line(size, 1.7)} {...p}>
      <path d="M14 18H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6" />
      <path d="M7 9h10M7 13h4" />
      <circle cx="18" cy="15" r="2.6" />
      <path d="m16.6 17.2-.8 3.8 2.2-1.2 2.2 1.2-.8-3.8" />
    </svg>
  );
}
