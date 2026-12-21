// Courses page content. Course names, durations, topics and syllabus PDFs
// are copied from the live site (aspirationsolutions.co.in/courses,
// read 19 Dec 2026). Nothing here is invented. Shaped like the future API
// response (category > courses) so the page won't change when the data
// moves to the database.

const SYLLABUS_BASE = "https://assets.zyrosite.com/dJoNW8Wle3t78GNP";

export type Course = {
  /** Stable id, for future course detail pages (/courses/[slug]). */
  slug: string;
  title: string;
  duration: string;
  mode: string;
  /** Short topic line, from the live site. */
  summary: string;
  /** Syllabus PDF. Null where the live site has none. */
  syllabusUrl: string | null;
};


export type CourseCategory = {
  id: string;
  /** Name used in the category filter and as the section title. */
  name: string;
  /** Small label above the section title, e.g. "FOR FINANCE ROLES". */
  eyebrow: string;
  /** One line under the section title. */
  description: string;
  icon: AreaIcon;
  /** Diplomas (3 to 6 months), shown as cards. */
  diplomas: Course[];
  /** 1-month courses, shown one per row. */
  shortCourses: Course[];
  /** Shown instead of courses when the category has none yet. */
  empty?: { text: string; button: { label: string; href: string } };
};

export type AreaIcon = "code" | "ai" | "marketing" | "steno" | "accounting" | "computer" | "corporate";

// Banner (Saishree 2026-12-21): heading + facts on the left, areas of
// learning on the right (moved here from the homepage). Each tile jumps to
// its category below.
export const coursesHero = {
  eyebrow: "EXPLORE PROGRAMS",
  heading: { before: "Courses built for ", accent: "real jobs", after: "." },
  subline: "From your first line of code to filing GST, find the skill that moves your career forward.",
  // The course count is added from the data. Only confirmed claims here
  // ("Flexible Batches" and "Placement Support", confirmed 16 Dec 2026).
  facts: {
    courses: { subtitle: "Diplomas and 1-month courses" },
    duration: { title: "1 to 6 months", subtitle: "Flexible batches" },
    placement: { title: "Placement support", subtitle: "Job assistance after your course" },
  },
  areas: [
    { icon: "code", title: "Software development", text: "Write code and build the websites and apps businesses run on.", href: "#software-development" },
    { icon: "ai", title: "Artificial intelligence", text: "Put AI tools to work and stay ahead as jobs change.", href: "#artificial-intelligence" },
    { icon: "marketing", title: "Digital marketing", text: "Grow a brand online with social media, content and ads.", href: "#digital-marketing" },
    { icon: "steno", title: "Stenography", text: "Shorthand and high-speed typing for secretarial roles.", href: "#stenography" },
    { icon: "accounting", title: "Accounting & taxation", text: "Tally Prime, GST, income tax and TDS, the way offices use them.", href: "#accounting-and-taxation" },
    { icon: "computer", title: "Computer essentials", text: "Windows, MS Office and the internet, from the ground up.", href: "#computer-essentials" },
  ] as { icon: AreaIcon; title: string; text: string; href: string }[],
  corporate: {
    icon: "corporate" as AreaIcon,
    title: "Corporate training",
    text: "Any of these skills, taught to your team and planned around your work.",
    link: { label: "Enquire for teams", href: "#corporate-training" },
  },
};

export type DurationFilter = "all" | "long" | "short";

export const coursesFilter = {
  heading: "Filter courses",
  category: { label: "Category", all: "All categories" },
  duration: {
    label: "Duration",
    options: [
      { value: "all", label: "All durations" },
      { value: "long", label: "Long term (3 to 6 months)" },
      { value: "short", label: "Short term (1 month)" },
    ] as { value: DurationFilter; label: string }[],
  },
  clear: "Clear filters",
  comingSoon: {
    heading: "Coming soon",
    text: "New areas we\u2019re adding. Enquire and we\u2019ll tell you when a batch opens.",
    pill: "COMING SOON",
    link: { label: "Enquire", href: "#contact" },
  },
  backToTop: "Back to top",
  /** Category panel button: shows only that category (all its courses). */
  seeAll: "See all courses",
  /** Category panel button when one category is already showing. */
  showAll: "All categories",
  /** How many courses each category shows before "See all courses". */
  preview: 4,
};

// Same text as the homepage "Not sure?" box (content/home.ts).
export const helpBox = {
  title: "Not sure which course?",
  text: "Get 1-on-1 career guidance with our expert advisors to find your path.",
  button: { label: "Book a free session", href: "#contact" },
};

export const courseActions = {
  enquire: { label: "Enquire", href: "#contact" },
  syllabus: { label: "Syllabus" },
  rowSyllabus: { label: "View syllabus" },
  card: { syllabus: "View syllabus", enquire: "Enquire" },
};

// Grouped by the banner's areas of learning (Saishree 2026-12-21).
// Categories with courses come first. Software development, AI, digital
// marketing and stenography have no courses listed yet.
export const courseCategories: CourseCategory[] = [
  {
    id: "accounting-and-taxation",
    name: "Accounting & taxation",
    eyebrow: "For finance roles",
    description: "Tally Prime, GST, income tax and TDS, the way offices use them.",
    icon: "accounting",
    // Business Accounting & Taxation is listed three times on the live site
    // (3, 6 and 1 month). Saishree chose to keep all three (19 Dec 2026).
    diplomas: [
      {
        slug: "diploma-in-business-accounting-and-taxation-3-months",
        title: "Diploma in Business Accounting & Taxation",
        duration: "3 months",
        mode: "Offline",
        summary: "Tally Prime & GST, GST filing and returns, Income Tax, TDS, payroll, MS Excel",
        syllabusUrl: `${SYLLABUS_BASE}/diploma-in-bussiness-accounting-and-taxation-AE0v79gg7QSR5DKq.pdf`,
      },
      {
        slug: "diploma-in-business-accounting-and-taxation-6-months",
        title: "Diploma in Business Accounting & Taxation",
        duration: "6 months",
        mode: "Offline",
        summary: "Tally Prime, Income Tax, GST Filing and TDS",
        syllabusUrl: `${SYLLABUS_BASE}/diploma-in-bussiness-accounting-and-taxation-AE0v79gg7QSR5DKq.pdf`,
      },
    ],
    shortCourses: [
      {
        slug: "diploma-in-business-accounting-and-taxation-1-month",
        title: "Diploma in Business Accounting & Taxation",
        duration: "1 month",
        mode: "Offline",
        summary: "Tally Prime, Income Tax, GST Filing and TDS",
        // The live site shows no syllabus for the 1-month version.
        syllabusUrl: null,
      },
      {
        slug: "tally-prime",
        title: "Tally Prime",
        duration: "1 month",
        mode: "Offline",
        summary: "Ledger management and financial analysis with TDS and GST",
        syllabusUrl: `${SYLLABUS_BASE}/tally-with-gst-AGBvz1gEkPHpMMaP.pdf`,
      },
      {
        slug: "gst-filing",
        title: "GST Filing",
        duration: "1 month",
        mode: "Offline",
        summary: "GST filing and compliance",
        syllabusUrl: `${SYLLABUS_BASE}/gst-filling-A1arz6X3wbuK4WjM.pdf`,
      },
      {
        slug: "income-tax",
        title: "Income Tax",
        duration: "1 month",
        mode: "Offline",
        summary: "Income tax and ITR filing",
        syllabusUrl: `${SYLLABUS_BASE}/income-tax-Yanz0GKooqCnMw6z.pdf`,
      },
      {
        slug: "tds",
        title: "TDS",
        duration: "1 month",
        mode: "Offline",
        summary: "TDS essentials and compliance",
        syllabusUrl: `${SYLLABUS_BASE}/tds-m6Lr2zXOlpHj2QMx.pdf`,
      },
    ],
  },
  {
    id: "computer-essentials",
    name: "Computer essentials",
    eyebrow: "For office roles",
    description: "Windows, MS Office and the internet, from the ground up.",
    icon: "computer",
    diplomas: [
      {
        slug: "diploma-in-office-management",
        title: "Diploma in Office Management",
        duration: "6 months",
        mode: "Offline",
        summary: "Windows, MS Office (Word, Excel, PowerPoint, Access), Internet, soft-touch typing, plus Tally Prime & GST",
        syllabusUrl: `${SYLLABUS_BASE}/diploma-in-office-management-A85rMgXvqwi5Rx9k.pdf`,
      },
      {
        slug: "diploma-in-computer-application",
        title: "Diploma in Computer Application",
        duration: "6 months",
        mode: "Offline",
        summary: "Windows, MS Office (Word, Excel, PowerPoint, Access), Internet, soft-touch typing",
        syllabusUrl: `${SYLLABUS_BASE}/diploma-in-computer-application-mP4N3Grbw4FzLjqw.pdf`,
      },
      {
        slug: "diploma-in-microsoft-office",
        title: "Diploma in Microsoft Office",
        duration: "3 months",
        mode: "Offline",
        summary: "MS Office (Word, Excel, PowerPoint, Access) and Internet",
        syllabusUrl: `${SYLLABUS_BASE}/diploma-in-microsoft-office-mxB82GK699HrenWj.pdf`,
      },
    ],
    shortCourses: [
      {
        slug: "computer-basics",
        title: "Computer Basics",
        duration: "1 month",
        mode: "Offline",
        summary: "Windows, basics of MS Office, Internet",
        syllabusUrl: `${SYLLABUS_BASE}/computer-basics-mP4N3GrbXMFnNkNN.pdf`,
      },
      {
        slug: "ms-word",
        title: "MS Word",
        duration: "1 month",
        mode: "Offline",
        summary: "Polished documents and time-saving shortcuts for personal and professional use",
        syllabusUrl: `${SYLLABUS_BASE}/word-mxB82GKep5hDewnl.pdf`,
      },
      {
        slug: "ms-excel",
        title: "MS Excel",
        duration: "1 month",
        mode: "Offline",
        summary: "Calculations, functions, charts, sorting, filtering, formatting",
        syllabusUrl: `${SYLLABUS_BASE}/excel-YZ9XELgoR1c56Zy7.pdf`,
      },
      {
        slug: "advance-excel",
        title: "Advance Excel",
        duration: "1 month",
        mode: "Offline",
        summary: "Pivot charts, consolidation, lookups, macros and more",
        syllabusUrl: `${SYLLABUS_BASE}/advance-excel-Yyv2DaK1J4tV4JrV.pdf`,
      },
      {
        slug: "ms-powerpoint",
        title: "MS PowerPoint",
        duration: "1 month",
        mode: "Offline",
        summary: "Slide design, animations and presentation skills",
        syllabusUrl: `${SYLLABUS_BASE}/powerpoint-mp874OKlQgH4glWy.pdf`,
      },
      {
        slug: "ms-access",
        title: "MS Access",
        duration: "1 month",
        mode: "Offline",
        summary: "Database creation, queries, forms, data analysis",
        syllabusUrl: `${SYLLABUS_BASE}/access-Yg254BKowKTZzEnr.pdf`,
      },
    ],
  },
  {
    id: "software-development",
    name: "Software development",
    eyebrow: "For tech roles",
    description: "Write code and build the websites and apps businesses run on.",
    icon: "code",
    diplomas: [],
    shortCourses: [],
    empty: {
      text: "Courses in this area are coming soon. Tell us what you want to learn and we\u2019ll let you know when a batch opens.",
      button: { label: "Enquire now", href: "#contact" },
    },
  },
  {
    id: "artificial-intelligence",
    name: "Artificial intelligence",
    eyebrow: "For every role",
    description: "Put AI tools to work and stay ahead as jobs change.",
    icon: "ai",
    diplomas: [],
    shortCourses: [],
    empty: {
      text: "Courses in this area are coming soon. Tell us what you want to learn and we\u2019ll let you know when a batch opens.",
      button: { label: "Enquire now", href: "#contact" },
    },
  },
  {
    id: "digital-marketing",
    name: "Digital marketing",
    eyebrow: "For marketing roles",
    description: "Grow a brand online with social media, content and ads.",
    icon: "marketing",
    diplomas: [],
    shortCourses: [],
    empty: {
      text: "Courses in this area are coming soon. Tell us what you want to learn and we\u2019ll let you know when a batch opens.",
      button: { label: "Enquire now", href: "#contact" },
    },
  },
  {
    id: "stenography",
    name: "Stenography",
    eyebrow: "For secretarial roles",
    description: "Shorthand and high-speed typing for secretarial roles.",
    icon: "steno",
    diplomas: [],
    shortCourses: [],
    empty: {
      text: "Courses in this area are coming soon. Tell us what you want to learn and we\u2019ll let you know when a batch opens.",
      button: { label: "Enquire now", href: "#contact" },
    },
  },
  {
    id: "corporate-training",
    name: "Corporate training",
    eyebrow: "For teams",
    description: "Any of these skills, taught to your team and planned around your work.",
    icon: "corporate",
    diplomas: [],
    shortCourses: [],
    empty: {
      text: "Any of these skills, taught to your team and planned around your work.",
      button: { label: "Enquire for teams", href: "#contact" },
    },
  },
];
