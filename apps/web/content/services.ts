// Services page. PLACEHOLDER content (Saishree 2026-12-21 asked for a dummy
// page; Services = dummy data until she sends the real text). Topics follow
// what the About page already says the founder offers.

export type ServiceIcon = "corporate" | "erp" | "software" | "automation";

export const servicesHero = {
  eyebrow: "OUR SERVICES",
  heading: { before: "Training and software", accent: "for your business." },
  subline:
    "Beyond our courses, we help companies train their teams and set up the software they run on.",
};

export const services: {
  id: string;
  icon: ServiceIcon;
  title: string;
  text: string;
  points: string[];
}[] = [
  {
    id: "corporate-training",
    icon: "corporate",
    title: "Corporate training",
    text: "Practical, hands-on sessions for your staff on the accounting, tax and office tools they use every day.",
    points: ["Tally Prime, GST and TDS", "MS Excel and Office", "Planned around your team's schedule"],
  },
  {
    id: "erp",
    icon: "erp",
    title: "Tally Prime and ERP implementation",
    text: "We set up Tally Prime for your business, move your data across and train your team to use it.",
    points: ["Setup and configuration", "Data migration", "Training and support"],
  },
  {
    id: "software",
    icon: "software",
    title: "Websites and software",
    text: "Websites, apps and small business tools built around the way your business works.",
    points: ["Business websites", "Custom tools and apps", "Maintenance and updates"],
  },
  {
    id: "automation",
    icon: "automation",
    title: "Process improvement and AI tools",
    text: "We look at how work gets done and help you save time with better processes and AI tools.",
    points: ["Process review", "AI tools for everyday work", "Team workshops"],
  },
];
