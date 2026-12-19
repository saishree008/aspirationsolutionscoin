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
  /** Photo, used by diploma cards only. */
  image?: { src: string; width: number; height: number };
};

export type CourseCategory = {
  id: string;
  /** Name used in the category links and footer. */
  name: string;
  eyebrow: string;
  heading: { before: string; accent: string; after?: string };
  subline: string;
  /** "cards" = photo cards (diplomas), "tiles" = compact white tiles. */
  layout: "cards" | "tiles";
  courses: Course[];
};

const photo = (file: string) => ({ src: `/images/courses/${file}`, width: 858, height: 696 });

export const coursesHero = {
  eyebrow: "COURSES",
  heading: { before: "Our ", accent: "courses" },
  subline: "Explore our comprehensive IT course offerings for every skill level and career path.",
};

export const courseActions = {
  enquire: { label: "Enquire", href: "#contact" },
  syllabus: { label: "Syllabus" },
};

export const courseCategories: CourseCategory[] = [
  {
    id: "diplomas",
    name: "Diplomas",
    eyebrow: "VOCATIONAL CERTIFICATIONS",
    heading: { before: "", accent: "Diplomas", after: ", 3 to 6 months" },
    subline: "Comprehensive, job-ready programs with direct placement assistance.",
    layout: "cards",
    courses: [
      {
        slug: "diploma-in-office-management",
        title: "Diploma in Office Management",
        duration: "6 months",
        mode: "Offline",
        summary: "Windows, MS Office (Word, Excel, PowerPoint, Access), Internet, soft-touch typing, plus Tally Prime & GST",
        syllabusUrl: `${SYLLABUS_BASE}/diploma-in-office-management-A85rMgXvqwi5Rx9k.pdf`,
        image: photo("office-management.jpg"),
      },
      {
        slug: "diploma-in-computer-application",
        title: "Diploma in Computer Application",
        duration: "6 months",
        mode: "Offline",
        summary: "Windows, MS Office (Word, Excel, PowerPoint, Access), Internet, soft-touch typing",
        syllabusUrl: `${SYLLABUS_BASE}/diploma-in-computer-application-mP4N3Grbw4FzLjqw.pdf`,
        image: photo("computer-application.jpg"),
      },
      {
        slug: "diploma-in-microsoft-office",
        title: "Diploma in Microsoft Office",
        duration: "3 months",
        mode: "Offline",
        summary: "MS Office (Word, Excel, PowerPoint, Access) and Internet",
        syllabusUrl: `${SYLLABUS_BASE}/diploma-in-microsoft-office-mxB82GK699HrenWj.pdf`,
        image: photo("microsoft-office.jpg"),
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
        image: photo("business-accounting-taxation.jpg"),
      },
      {
        slug: "diploma-in-business-accounting-and-taxation-6-months",
        title: "Diploma in Business Accounting & Taxation",
        duration: "6 months",
        mode: "Offline",
        summary: "Tally Prime, Income Tax, GST Filing and TDS",
        syllabusUrl: `${SYLLABUS_BASE}/diploma-in-bussiness-accounting-and-taxation-AE0v79gg7QSR5DKq.pdf`,
        image: photo("business-accounting-taxation.jpg"),
      },
    ],
  },
  {
    id: "computer-skills",
    name: "Computer skills",
    eyebrow: "MICROSOFT OFFICE COURSES",
    heading: { before: "", accent: "Computer skills" },
    subline: "Master essential office software, operating systems, and digital tools.",
    layout: "tiles",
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
    eyebrow: "BUSINESS ACCOUNTING AND TAXATION",
    heading: { before: "", accent: "Finance and accounting" },
    subline: "Practical training in Tally Prime, GST, TDS, and corporate taxation.",
    layout: "tiles",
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
