// Site-wide details shown on every page. Until the API exists (Step 3),
// this file is the single place to change them.

export const site = {
  name: "Aspiration Solutions",
  logoAlt: "Aspiration Solutions, Institute of Computer Education",
  googleProfileUrl: "https://maps.google.com/?cid=14225060777715339427",
  googleRating: { score: "4.8", reviews: 337 },
  phone: { display: "073876 83716", href: "tel:+917387683716" },
  email: "info@aspirationsolutions.co.in",
  address: "407, 4th Floor, EDC Complex, Kamat Tower, Patto Plaza, Panaji, Goa 403001",
  addressShort: "Kamat Tower, Patto Plaza, Panaji",
  // "Parking Available" is not confirmed yet: check before launch.
  campusNotes: { parking: "Parking Available", hours: "Open until 7 PM" },
  tagline:
    "Empowering individuals and organizations with practical computer, accounting, and tax skills.",
  social: {
    instagram: { url: "https://www.instagram.com/aspiration_solutions/", handle: "@aspiration_solutions" },
    facebook: { url: "https://www.facebook.com/aspirationsolutionsP/", name: "Aspiration Solutions" },
  },
} as const;

export const footerNav = {
  // Courses column lists every category of the Courses page, each linking to
  // its section there (Saishree 2026-12-21). Built in SiteFooter from
  // content/courses.ts so the two always match.
  company: [
    { label: "About", href: "/about" },
    { label: "Corporate Training", href: "/services#corporate-training" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
  copyright: "© 2017 Aspiration Solutions",
  certification: { name: "ISO 9001:2015", status: "Certified" },
  enquire: { label: "Enquire Now", href: "/#contact" },
};

export type NavItem = { label: string; href: string };

// Main navigation (Saishree 2026-12-19: only these three).
// Links to pages that don't exist yet stay as placeholders for now.
export const mainNav: NavItem[] = [
  { label: "Courses", href: "/courses" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
];

export const enquireCta = { label: "Enquire Now", href: "#contact" };
