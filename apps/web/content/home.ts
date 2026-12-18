// Homepage text, copied word for word from the approved design.
// Shaped like the future API response so the page won't change when
// the content moves to the database.

export const hero = {
  headingLines: ["Build your skills.", "Shape what\u2019s next."],
  ticks: ["Expert-led learning", "Real-world skills", "Personal guidance"],
  cta: { label: "Explore Courses", href: "#courses" },
  image: {
    desktop: { src: "/images/hero/hero-desktop.jpg", width: 2560, height: 1440 },
    mobile: { src: "/images/hero/hero-mobile.jpg", width: 1200, height: 1500 },
    alt: "Learners in a training session at Aspiration Solutions",
  },
};

export const trustBar = {
  iso: { title: "9001:2015", subtitle: "Certified" },
  hrdf: { title: "Govt of Goa", subtitle: "HRDF Recognised" },
};

export type AudienceIcon = "graduate" | "promotion" | "team";

export const whoSection = {
  badge: "1,000+ careers transformed",
  heading: "Where do you fit in?",
  subline: "Practical training that fits where you are and where you want to go.",
  image: {
    src: "/images/who/who-learners.jpg",
    width: 1020,
    height: 1184,
    alt: "Learners working at computers with a trainer",
  },
  cards: [
    {
      icon: "graduate" as AudienceIcon,
      iconColor: "#1F6FE0",
      title: "Fresh out of college?",
      text: "Build the practical computer skills employers actually hire for\u2014plus job assistance when you finish.",
      tags: ["Job-Ready Skills", "Placement Support"],
      link: { label: "Explore diplomas", href: "#courses" },
    },
    {
      icon: "promotion" as AudienceIcon,
      iconColor: "#5A5BD5",
      title: "Ready for a promotion?",
      text: "Add high-demand accounting and tax tools to your resume without putting your day job on hold.",
      tags: ["Learn at Your Pace", "Weekend / Evening Batches"],
      link: { label: "View short courses", href: "#courses" },
    },
    {
      icon: "team" as AudienceIcon,
      iconColor: "#2A8DBE",
      title: "Train your workforce",
      text: "Equip your staff with the exact software and AI workflows your office relies on every single day.",
      tags: ["Custom Batches", "AI Workflows"],
      link: { label: "Plan a custom batch", href: "#contact" },
    },
  ],
};
