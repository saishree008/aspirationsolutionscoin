// About Us page text. Every fact here comes from the institute's own
// Instagram, Facebook and Google Business Profile, or from Saishree.
// Don't add claims that aren't confirmed (e.g. "job guaranteed",
// stenography, a founding year, "10+ years").

export const aboutHero = {
  eyebrow: "ABOUT US",
  // Their own sign-off on Instagram: "Empowering Skills. Building Futures."
  // Banner text from Saishree's reference picture (2026-12-19).
  heading: { before: "A ", accent: "decade", after: " of practical, institution-grade training" },
  subline:
    "Empowering Goa\u2019s students, working professionals and businesses through specialised guest lectures, seminars and hands-on corporate training.",
};

export const aboutMission = {
  eyebrow: "OUR MISSION",
  heading: "Bridging the gap between theory and workplace reality",
  paragraphs: [
    "Aspiration Solutions is an institute of computer education at Kamat Tower, Patto, in Panaji. We don\u2019t just teach software: we prepare learners for the day-to-day work of offices, tax consultancies and accounting departments, with practical training in Tally Prime, GST, income tax filing and office computing.",
    "Our learners include students fresh out of college, working professionals adding a new skill, and teams sent by their companies. Diplomas run for 3 to 6 months and short courses for one month.",
  ],
  ticks: ["Flexible batches", "Placement support", "Training for companies"],
  image: {
    src: "/images/about/lab-session.jpg",
    width: 1152,
    height: 648,
    alt: "Learners practising at computers in the training room",
    label: "Practical session, Panaji",
  },
};

// Numbers row under the mission. The Google rating comes from
// content/site.ts so it is changed in one place.
export const aboutFacts = {
  careers: { title: "1,000+", subtitle: "Careers transformed" },
  hrdf: { title: "HRDF Recognised", subtitle: "Govt of Goa" },
  iso: { title: "ISO Certified", subtitle: "ISO 9001:2015" },
};

export type AboutEvent = {
  date: string;
  type: string;
  title: string;
  text: string;
  place?: string;
  image: { src: string; width: number; height: number; alt: string; fullWidth?: boolean };
  /** Optional second photo, shown on the other side of the text. */
  image2?: { src: string; width: number; height: number; alt: string };
};

// Events and seminars, in the order Saishree gave them.
// Add new ones to this list; the page lays them out left/right in turn.
export const aboutEvents = {
  heading: "History, Seminars & Corporate Training",
  subline: "A chronological journey of workshops, institutional seminars and corporate programs across Goa.",
  events: [
    {
      date: "1 Oct 2018",
      type: "Seminar",
      title: "GST in Tally for Goa University\u2019s Finance department",
      text: "We were proud to train the staff of Goa University\u2019s Finance department on the GST module in Tally, showing how GST work is handled in the software they use every day.",
      place: "Goa University",
      image: {
        src: "/images/about/events/goa-university-gst.jpg",
        width: 1040,
        height: 780,
        alt: "Seminar on GST in Tally for Goa University Finance department staff",
      },
      image2: {
        src: "/images/about/events/goa-university-gst-2.jpg",
        width: 1040,
        height: 780,
        alt: "Goa University staff listening to the GST in Tally seminar",
      },
    },
    {
      date: "4 Oct 2018",
      type: "Corporate training",
      title: "Tally ERP 9 and GST training for PWD Credit Society staff",
      text: "Staff of the PWD Credit Society chose us for their training in Tally ERP 9 and GST. We were proud of the confidence they showed in us.",
      place: "PWD Credit Society",
      image: {
        src: "/images/about/events/pwd-credit-society.jpg",
        width: 1200,
        height: 583,
        alt: "PWD Credit Society staff in a Tally training session",
        // Wide photo: show it whole so nobody at the edges is cut off.
        fullWidth: true,
      },
    },
    {
      date: "7 Oct 2019",
      type: "Milestone",
      title: "First class at our EDC branch",
      text: "On 7 October 2019 we held the first class at our EDC branch in Patto, Panaji, with five tables and five computers. Every learner had a system of their own to practise on.",
      place: "EDC Complex, Patto, Panaji",
      image: {
        src: "/images/about/events/edc-first-class.jpg",
        width: 1200,
        height: 628,
        alt: "Learners at the first class in the EDC branch",
      },
    },
  ] satisfies AboutEvent[],
};
