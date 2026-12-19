// About Us page text. Every fact here comes from the institute's own
// Instagram, Facebook and Google Business Profile, or was confirmed by
// Saishree. Don't add claims that aren't confirmed (e.g. "job guaranteed",
// stenography, a founding year).

export const aboutHero = {
  eyebrow: "ABOUT US",
  // Their own sign-off on Instagram: "Empowering Skills. Building Futures."
  heading: { before: "Empowering skills. ", accent: "Building futures." },
  subline:
    "An ISO 9001:2015 certified institute of computer education in Panaji, Goa, teaching computer, accounting and tax skills from basic to advanced.",
};

export const aboutStory = {
  eyebrow: "WHO WE ARE",
  heading: { before: "Practical skills for ", accent: "real jobs" },
  paragraphs: [
    "Aspiration Solutions is an institute of computer education at Kamat Tower, Patto, in Panaji. We teach the computer, accounting and tax skills that offices use every day, from the basics up to advanced level.",
    "Our learners include students fresh out of college, working professionals adding a new skill, and teams sent by their companies. Diplomas run for 3 to 6 months, short courses for one month, in flexible batches that fit around college or work.",
    "When a course ends, we stay with you: our placement support helps you take the next step.",
  ],
  image: {
    src: "/images/about/learners-group.jpg",
    width: 1040,
    height: 780,
    alt: "Learners and trainers together at Aspiration Solutions",
  },
};

// Numbers shown in a row under the story. The Google rating comes from
// content/site.ts so it is changed in one place.
export const aboutFacts = {
  careers: { title: "1,000+", subtitle: "careers transformed" },
  iso: { title: "ISO 9001:2015", subtitle: "certified" },
  hrdf: { title: "HRDF", subtitle: "recognised, Govt of Goa" },
};

// "Learn. Practice. Grow." is printed on the institute's own posters.
export const aboutApproach = {
  eyebrow: "HOW WE TEACH",
  heading: { before: "Learn. Practice. ", accent: "Grow." },
  points: [
    {
      title: "Learn",
      text: "Each topic is explained step by step, from the basics up, with time to clear every doubt.",
    },
    {
      title: "Practice",
      text: "Hands-on work on the software offices use, such as Tally Prime, Excel and GST filing.",
    },
    {
      title: "Grow",
      text: "Flexible batches while you learn, and placement support when you finish.",
    },
  ],
};

export const aboutRecognition = {
  eyebrow: "RECOGNITION",
  heading: { before: "Certified for ", accent: "quality" },
  items: [
    {
      title: "ISO 9001:2015 certified",
      text: "Our quality management system is certified by International Certification & Inspection UK Ltd for computer training and software consultancy (certificate ICI/1050174/25, since March 2025).",
    },
    {
      title: "Recognised by HRDF, Government of Goa",
      text: "We are a recognised training institute with the Human Resource Development Foundation of the Government of Goa.",
    },
  ],
  image: {
    src: "/images/about/iso-certificate.jpg",
    width: 458,
    height: 640,
    alt: "ISO 9001:2015 certificate of registration for M/s Aspiration Solutions",
  },
};

export const aboutBeyond = {
  eyebrow: "BEYOND THE CLASSROOM",
  heading: { before: "Learning with ", accent: "professionals" },
  paragraphs: [
    "We also run sessions for people already at work. In December 2026 we hosted an Interactive Accountant\u2019s Meet, where accounting professionals and learners shared practical knowledge on Tally Prime.",
    "Companies can book training for their teams in computer and accounting software.",
  ],
  cta: { label: "Plan training for your team", href: "#contact" },
  image: {
    src: "/images/about/group-session.jpg",
    width: 1280,
    height: 958,
    alt: "A group training session at Aspiration Solutions",
  },
};
