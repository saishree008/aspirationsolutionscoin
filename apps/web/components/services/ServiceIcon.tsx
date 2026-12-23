import type { ServiceIcon as Name } from "@/content/services";

const paths: Record<Name, React.ReactNode> = {
  sales: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.9 7.5 9.5 4.4-1.6 7.5-4.9 7.5-9.5V6L12 3z" />
      <path d="m8.8 12 2.3 2.3 4.2-4.4" />
    </>
  ),
  support: (
    <>
      <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
      <path d="M4.5 13.5h2.5v5H6a1.5 1.5 0 0 1-1.5-1.5v-3.5zM19.5 13.5H17v5h1a1.5 1.5 0 0 0 1.5-1.5v-3.5z" />
      <path d="M18 18.5c0 1.5-1.5 2.5-4 2.5" />
    </>
  ),
  custom: (
    <>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </>
  ),
  integration: (
    <>
      <path d="M4 8.5h14M14.5 5 18 8.5 14.5 12" />
      <path d="M20 15.5H6M9.5 12 6 15.5 9.5 19" />
    </>
  ),
  cloud: <path d="M7 18.5a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.7-1A4.5 4.5 0 0 1 17 18.5H7z" />,
  training: (
    <>
      <path d="M4 4.5h16v10H4zM12 14.5v3M8.5 20.5l3.5-3 3.5 3" />
      <path d="m8 11 2.5-2.5 2 1.5L16 7.5" />
    </>
  ),
};

/** Line icon for each service. */
export function ServiceIcon({ icon, size = 24 }: { icon: Name; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[icon]}
    </svg>
  );
}
