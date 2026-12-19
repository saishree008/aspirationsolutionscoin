// Site-wide details shown on every page. Until the API exists (Step 3),
// this file is the single place to change them.

export const site = {
  name: "Aspiration Solutions",
  logoAlt: "Aspiration Solutions, Institute of Computer Education",
  googleProfileUrl: "https://maps.google.com/?cid=14225060777715339427",
  googleRating: { score: "4.8", reviews: 335 },
  phone: { display: "073876 83716", href: "tel:+917387683716" },
  email: "info@aspirationsolutions.co.in",
  address: "407, 4th Floor, EDC Complex, Kamat Tower, Patto Plaza, Panaji, Goa 403001",
  addressShort: "Kamat Tower, Patto Plaza, Panaji",
  // "Parking Available" is not confirmed yet: check before launch.
  campusNotes: { parking: "Parking Available", hours: "Open until 7 PM" },
  tagline:
    "Empowering individuals and organizations with practical computer, accounting, and tax skills in Goa.",
  social: {
    instagram: { url: "https://www.instagram.com/aspiration_solutions/", handle: "@aspiration_solutions" },
    facebook: { url: "https://www.facebook.com/aspirationsolutionsP/", name: "Aspiration Solutions" },
  },
} as const;

export const footerNav = {
  courses: [
    { label: "Diplomas", href: "#" },
    { label: "Computer skills", href: "#" },
    { label: "Finance and accounting", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Corporate Training", href: "#" },
    { label: "Services", href: "#" },
    { label: "Contact", href: "#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ],
  copyright: "© 2026 Aspiration Solutions, Panaji, Goa · ISO 9001:2015 Certified",
};

export type NavItem = { label: string; href: string; hasMenu?: boolean };

// Main navigation, in the order shown in the approved design.
// Links to pages that don't exist yet stay as "#" for now.
export const mainNav: NavItem[] = [
  { label: "Courses", href: "/#courses", hasMenu: true },
  { label: "Services", href: "/#areas" },
  { label: "About Us", href: "#" },
  { label: "Why Us", href: "/#why" },
  { label: "Testimonials", href: "/#reviews" },
];

export const enquireCta = { label: "Enquire Now", href: "#contact" };
