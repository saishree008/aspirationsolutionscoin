// Services for businesses (Saishree 2026-12-23): the institute is a Tally
// certified dealer, and corporate training is one of the services it gives,
// mostly to those Tally clients. The list follows the reference pictures she
// sent; the wording is our own. She will send more details later.
// Used by the Services page and the "Our services" section on the homepage.

export type ServiceIcon = "sales" | "support" | "custom" | "integration" | "cloud" | "training";

export type Service = {
  id: string;
  icon: ServiceIcon;
  title: string;
  /** One line, for the homepage list. */
  short: string;
  text: string;
  points: string[];
};

export const servicesHero = {
  eyebrow: "OUR SERVICES",
  heading: { before: "Tally for your business,", accent: "from licence to daily use." },
  subline:
    "As a Tally certified dealer, we supply the software, set it up around the way you work, and train your team to use it well.",
  cta: { label: "Talk to our team", href: "#contact" },
};

/** The four core Tally services, listed one under the other. */
export const tallyServices: Service[] = [
  {
    id: "tally-sales",
    icon: "sales",
    title: "Tally sales and licensing",
    short: "Genuine licences, installed and ready to use.",
    text: "Not sure which TallyPrime licence you need? We show you the software first, help you choose, then install it and get your team started.",
    points: ["Genuine licences", "Installation of the latest version", "Product demo", "Product training"],
  },
  {
    id: "tally-support",
    icon: "support",
    title: "Support and maintenance",
    short: "Help when Tally stops you from working.",
    text: "When an entry won\u2019t save or a report looks wrong, your work shouldn\u2019t have to wait. We help you fix the problem and keep Tally running smoothly.",
    points: ["Support for everyday Tally problems", "Remote assistance", "Regular maintenance", "Product training"],
  },
  {
    id: "tally-customisation",
    icon: "custom",
    title: "Tally customisation",
    short: "Reports, invoices and add-ons made for you.",
    text: "Every business has its own way of working. We adapt Tally to match yours, from the invoices you print to the reports you check each morning.",
    points: ["Customised reports", "Customised invoice printing", "Workflow automation", "Modules and add-ons"],
  },
  {
    id: "tally-integration",
    icon: "integration",
    title: "Tally integration",
    short: "Connect Tally with your other software.",
    text: "Stop typing the same data twice. We connect TallyPrime with the other software you use, so information moves both ways between them.",
    points: ["Connection with your other applications", "Integration through APIs", "JSON, XML, Excel and CSV data", "Payment gateway integration"],
  },
];

export const cloudService: Service = {
  id: "tally-on-cloud",
  icon: "cloud",
  title: "Tally on cloud",
  short: "Open TallyPrime from wherever you are.",
  text: "Use TallyPrime from the office, from home or while travelling. Your data stays on a secure cloud platform, so your team works on the same up-to-date books without a server to look after.",
  points: ["Secure cloud access", "Flexible plans", "Works on Windows and Linux", "Opens in a browser on macOS"],
};

export const cloudSection = {
  eyebrow: "TALLY ON CLOUD",
  heading: { before: "Your books,", accent: "wherever you are." },
  link: { label: "Ask about cloud access", href: "#contact" },
};

export const trainingService: Service = {
  id: "corporate-training",
  icon: "training",
  title: "Corporate training",
  short: "Hands-on Tally, GST and Excel for your staff.",
  text: "New software only helps when people are comfortable using it. We train your staff on the accounting, tax and office tools they work with every day, at your office or in our lab.",
  points: ["TallyPrime, GST and TDS", "MS Excel and MS Office", "Practice on everyday work tasks", "Planned around your team\u2019s schedule"],
};

export const trainingSection = {
  eyebrow: "CORPORATE TRAINING",
  heading: { before: "Train your team", accent: "on the tools they use." },
  link: { label: "Plan a session for your team", href: "#contact" },
  image: {
    src: "/images/about/events/goa-university-gst-2.jpg",
    width: 1040,
    height: 780,
    alt: "Our trainer speaking to a university finance team at a session on GST in Tally",
  },
  caption: "A session on GST in Tally for a university finance team",
};

/** What TallyPrime does, and Tally's own products that extend it. */
export const tallyPrimeSection = {
  eyebrow: "ABOUT TALLYPRIME",
  heading: { before: "One software for ", accent: "the whole business" },
  text: "TallyPrime is business software made by Tally Solutions. We help you choose the parts you need and get them working.",
  groups: [
    {
      title: "What you can do with it",
      items: [
        { name: "Accounting", text: "Record sales, purchases, receipts and payments, and see where you stand." },
        { name: "Taxation and compliance", text: "Prepare GST and other tax details from the entries you already make." },
        { name: "Banking", text: "Match your books with your bank statement and manage payments." },
        { name: "Connected services", text: "Use online services such as e-invoicing from inside TallyPrime." },
      ],
    },
    {
      title: "Ways to do more",
      items: [
        { name: "Tally Software Services", text: "The subscription that brings new releases and connected services." },
        { name: "TallyPrime Cloud Access", text: "Run TallyPrime on the cloud and log in from anywhere." },
        { name: "TallyPrime with WhatsApp", text: "Send invoices and other documents to customers on WhatsApp." },
        { name: "TallyDrive", text: "Back up your TallyPrime data to the cloud." },
        { name: "TallyIra", text: "AI that reads your invoices and helps turn them into entries." },
        { name: "TallyPrime Server", text: "For larger teams working on the same data at the same time." },
      ],
    },
  ],
};

/** "Talk to our team" wording for businesses, on the Services page only. */
export const servicesContact = {
  eyebrow: "CONTACT & CONSULTATION",
  intro: "Tell us what your business needs and we\u2019ll help you find the right service.",
  interests: ["Tally software", "Support", "Tally on cloud", "Corporate training"],
  messagePlaceholder: "Tell us about your business and what you need...",
  submitLabel: "Send enquiry",
  reassurance: "No obligation",
};

/** "Our services" on the homepage: a short brief that leads to /services. */
export const homeServices = {
  eyebrow: "OUR SERVICES",
  heading: { before: "Run your business on Tally.", accent: "We\u2019ll handle the setup." },
  text: "We are a Tally certified dealer. Alongside our courses, we supply Tally to businesses, support it, and train the people who use it.",
  items: [...tallyServices, cloudService, trainingService],
  link: { label: "See all our services", href: "/services" },
  image: {
    src: "/images/about/events/accountants-meet.jpg",
    width: 1164,
    height: 456,
    alt: "Accounting professionals at a TallyPrime session in our training lab",
  },
};
