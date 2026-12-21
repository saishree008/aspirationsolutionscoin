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

export type CategoryIcon = "diploma" | "computer" | "finance";

export type CourseCategory = {
  id: string;
  /** Name used in the category filter. */
  name: string;
  /** Section title above the courses. */
  title: string;
  icon: CategoryIcon;
  /** "cards" = diploma cards in two columns, "rows" = one course per row. */
  layout: "cards" | "rows";
  courses: Course[];
};

export type AreaIcon = "code" | "ai" | "marketing" | "steno" | "accounting" | "computer" | "corporate";

// Banner (Saishree 2026-12-21): heading + facts on the left, areas of
// learning on the right (moved here from the homepage). Coding, AI,
// marketing and steno have no course listings yet, so they link to the
// enquiry form.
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
    { icon: "code", title: "Coding & programming", text: "From your first line of code to building real applications.", href: "#contact" },
    { icon: "ai", title: "Artificial intelligence", text: "Put AI tools to work and stay ahead as jobs change.", href: "#contact" },
    { icon: "marketing", title: "Digital marketing", text: "Grow a brand online with social media, content and ads.", href: "#contact" },
    { icon: "steno", title: "Stenography", text: "Shorthand and high-speed typing for secretarial roles.", href: "#contact" },
    { icon: "accounting", title: "Accounting & taxation", text: "Tally Prime, GST, income tax and TDS, the way offices use them.", href: "#finance-and-accounting" },
    { icon: "computer", title: "Computer essentials", text: "Windows, MS Office and the internet, from the ground up.", href: "#computer-skills" },
  ] as { icon: AreaIcon; title: string; text: string; href: string }[],
  corporate: {
    icon: "corporate" as AreaIcon,
    title: "Corporate training",
    text: "Any of these skills, taught to your team and planned around your work.",
    link: { label: "Enquire for teams", href: "#contact" },
  },
};

export const coursesFilter = {
  heading: "FILTER BY CATEGORY",
  allLabel: "All programs",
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
};

export const courseCategories: CourseCategory[] = [
  {
    id: "diplomas",
    name: "Diplomas",
    title: "Diplomas (3 to 6 months)",
    icon: "diploma",
    layout: "cards",
    courses: [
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
      // Listed three times on the live site (3, 6 and 1 month). Saishree
      // chose to keep all three as separate courses (19 Dec 2026).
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
  },
  {
    id: "computer-skills",
    name: "Computer skills",
    title: "1-month computer courses",
    icon: "computer",
    layout: "rows",
    courses: [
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
    id: "finance-and-accounting",
    name: "Finance and accounting",
    title: "1-month accounting and taxation courses",
    icon: "finance",
    layout: "rows",
    courses: [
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
];
