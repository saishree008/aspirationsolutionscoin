// Site-wide details shown on every page. Until the API exists (Step 3),
// this file is the single place to change them.

export const site = {
  name: "Aspiration Solutions",
  logoAlt: "Aspiration Solutions, Institute of Computer Education",
  googleProfileUrl: "https://maps.google.com/?cid=14225060777715339427",
  googleRating: { score: "4.8", reviews: 335 },
} as const;

export type NavItem = { label: string; href: string; hasMenu?: boolean };

// Main navigation, in the order shown in the approved design.
// Links to pages that don't exist yet stay as "#" for now.
export const mainNav: NavItem[] = [
  { label: "Courses", href: "#courses", hasMenu: true },
  { label: "Services", href: "#areas" },
  { label: "About Us", href: "#" },
  { label: "Why Us", href: "#why" },
  { label: "Testimonials", href: "#reviews" },
];

export const enquireCta = { label: "Enquire Now", href: "#contact" };
