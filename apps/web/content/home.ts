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

export type CourseCard = {
  title: string;
  duration: string;
  mode: string;
  image: { src: string; width: number; height: number };
  courseHref: string;
  syllabusHref: string;
};

export const popularCourses = {
  eyebrow: "POPULAR COURSES",
  heading: { before: "Get job-ready with our ", accent: "diplomas" },
  allCourses: { label: "All 14 courses", href: "#" },
  courses: [
    {
      title: "Diploma in Office Management",
      duration: "6 months",
      mode: "Offline",
      image: { src: "/images/courses/office-management.jpg", width: 858, height: 696 },
      courseHref: "#",
      syllabusHref: "#",
    },
    {
      title: "Diploma in Computer Application",
      duration: "6 months",
      mode: "Offline",
      image: { src: "/images/courses/computer-application.jpg", width: 858, height: 696 },
      courseHref: "#",
      syllabusHref: "#",
    },
    {
      title: "Diploma in Business Accounting & Taxation",
      duration: "6 months",
      mode: "Offline",
      image: { src: "/images/courses/business-accounting-taxation.jpg", width: 858, height: 696 },
      courseHref: "#",
      syllabusHref: "#",
    },
    {
      title: "Diploma in Microsoft Office",
      duration: "3 months",
      mode: "Offline",
      image: { src: "/images/courses/microsoft-office.jpg", width: 858, height: 696 },
      courseHref: "#",
      syllabusHref: "#",
    },
  ] satisfies CourseCard[],
};

export const shortCourses = {
  heading: { before: "Upskill fast with ", accent: "one-month courses" },
  allLink: { label: "Explore all", href: "#" },
  courses: [
    { title: "Tally Prime", meta: "Finance · 1 month", href: "#" },
    { title: "GST Filing", meta: "Finance · 1 month", href: "#" },
    { title: "Income Tax", meta: "Finance · 1 month", href: "#" },
    { title: "TDS", meta: "Finance · 1 month", href: "#" },
    { title: "Advance Excel", meta: "Computer · 1 month", href: "#" },
    { title: "MS Excel", meta: "Computer · 1 month", href: "#" },
    { title: "MS Word", meta: "Computer · 1 month", href: "#" },
    { title: "MS PowerPoint", meta: "Computer · 1 month", href: "#" },
    { title: "MS Access", meta: "Computer · 1 month", href: "#" },
    { title: "Computer Basics", meta: "Computer · 1 month", href: "#" },
  ],
};

export type AreaIcon = "diploma" | "computer" | "finance" | "corporate" | "code" | "chat";

export const areasSection = {
  eyebrow: "CATEGORIES & TRACKS",
  heading: { before: "Choose your ", accent: "area of interest" },
  subline: "Select a category to discover targeted programs, certifications, and career tracks.",
  areas: [
    {
      icon: "diploma" as AreaIcon,
      pill: "4 courses",
      title: "Diplomas, 3 to 6 months",
      text: "Comprehensive, job-ready programs with direct placement assistance.",
      link: { label: "View diplomas", href: "#courses" },
    },
    {
      icon: "computer" as AreaIcon,
      pill: "6 courses",
      title: "Computer skills",
      text: "Master essential office software, operating systems, and digital tools.",
      link: { label: "View courses", href: "#courses" },
    },
    {
      icon: "finance" as AreaIcon,
      pill: "4 courses",
      title: "Finance and accounting",
      text: "Practical training in Tally Prime, GST, TDS, and corporate taxation.",
      link: { label: "View courses", href: "#courses" },
    },
    {
      icon: "corporate" as AreaIcon,
      pill: "For companies",
      title: "Corporate training",
      text: "Custom software, accounting, and AI training tailored for business teams.",
      link: { label: "Explore training", href: "#contact" },
    },
    {
      icon: "code" as AreaIcon,
      pill: "For career growth",
      title: "Applications & software services",
      text: "Practical software development, database, and application workflows.",
      link: { label: "View programs", href: "#contact" },
    },
  ],
  consultation: {
    icon: "chat" as AreaIcon,
    pill: "Free consultation",
    title: "Not sure? Book a free session",
    text: "Get 1-on-1 career guidance with our expert advisors to find your path.",
    button: { label: "Schedule session", href: "#contact" },
  },
};

export type WhyIcon = "practical" | "mentor" | "placement" | "schedule";

// "100% Practical" and "Industry-Certified Mentors" are not confirmed yet:
// check with Saishree before launch.
export const whySection = {
  eyebrow: "WHY US",
  heading: { before: "Why choose ", accent: "Aspiration Solutions" },
  subline: "Built for careers. Designed for real-world impact in Goa.",
  // Badge and link from Saishree's picture (2026-12-20). The picture's
  // "Trusted for over 10 years" is left out until the founding year is
  // confirmed; these two facts are confirmed.
  badge: ["ISO 9001:2015 certified", "1,000+ careers transformed"],
  link: { label: "See our training approach", href: "/about" },
  points: [
    {
      icon: "practical" as WhyIcon,
      tag: "HANDS-ON LEARNING",
      title: "Practical Training",
      text: "Hands-on lessons on the same software you will use at work.",
      pill: "100% Practical",
      highlighted: true,
    },
    {
      icon: "mentor" as WhyIcon,
      tag: "EXPERT FACULTY",
      title: "Industry-Certified Mentors",
      text: "Trainers with real accounting and IT experience.",
      pill: "Expert Faculty",
      highlighted: true,
    },
    {
      icon: "placement" as WhyIcon,
      tag: "CAREER SUPPORT",
      title: "Job Placement Assistance",
      text: "Placement support to help you find the right job after your course.",
      pill: "Direct Support",
    },
    {
      icon: "schedule" as WhyIcon,
      tag: "FLEXIBLE SCHEDULING",
      title: "Flexible Batch Timings",
      text: "Pick a batch time that fits around college or work.",
      pill: "Your Schedule",
    },
  ],
};

export type Review = {
  name: string;
  initial: string;
  avatarColor: string;
  when: string;
  stars: number;
  text: string;
};

// Real Google reviews (read 16 Dec 2026). Later these come from the API.
export const reviewsSection = {
  eyebrow: "LEARNER REVIEWS",
  heading: { before: "What our ", accent: "learners say" },
  reviews: [
    {
      name: "Rudresh mangueshkar",
      initial: "R",
      avatarColor: "#2563EB",
      when: "3 days ago",
      stars: 5,
      text: "I had a great learning experience completing this computer course. The sessions were informative, interactive, and helped me improve my practical knowledge and computer skills. The instructors were supportive and explained the concepts clearly, making learning easy and engaging. Overall, it was a valuable experience, and I am grateful for the opportunity to enhance my skills.",
    },
    {
      name: "Yuga Mandrekar",
      initial: "Y",
      avatarColor: "#7C3AED",
      when: "a week ago",
      stars: 5,
      text: "It was a good learning experience for me at aspirations solution.The teaching is very clear & easy to understand and the staff is also very helpful & supportive. It gives you practical knowledge and improves your computer skills. A good place to learn and enhance your skills. Highly recommended!",
    },
    {
      name: "Pranjali Gawandi",
      initial: "P",
      avatarColor: "#0E9F6E",
      when: "2 weeks ago",
      stars: 5,
      text: "My experience at Aspirations Solution has been wonderful. The teachers are kind, supportive and always ready to help. They explain every topic in a simple and easy-to-understand way. They also encourage us to ask questions and clear our doubts patiently. The learning environment is comfortable, and I have gained a lot of knowledge",
    },
    {
      name: "Mayuresh Khandeparkar",
      initial: "M",
      avatarColor: "#D97706",
      when: "2 weeks ago",
      stars: 5,
      text: "I had a really wonderful experience at Aspiration Solutions and have successfully completed my course. The teachers are very kind, supportive, knowledgeable, and communicative. They make learning easy and enjoyable and are always ready to guide students. It was a great learning experience, and I would definitely recommend Aspiration Solutions to others!",
    },
    {
      name: "Aashwini Kinalkar",
      initial: "A",
      avatarColor: "#DB2777",
      when: "2 weeks ago",
      stars: 4,
      text: "My experience at Aspiration Solutions was really good. The teachers are very helpful and friendly. They explain each topic patiently and make sure we understand properly. Whenever I had doubts, they helped me without any hesitation. I learned a lot and felt very comfortable.",
    },
  ] satisfies Review[],
};

export const contactSection = {
  eyebrow: "CONTACT & CONSULTATION · FREE CAREER COUNSELING",
  heading: { before: "Talk to ", accent: "our team" },
  intro: "Get expert guidance on diplomas, syllabus and placement support. Book a free 1-on-1 session.",
  interests: ["Diplomas", "Computer Skills", "Accounting", "Corporate"],
  submitLabel: "Book a free session",
  reassurance: "No obligation · Expert guidance",
  sideHeading: "Contact & Location",
  map: {
    src: "/images/contact/map.jpg",
    width: 625,
    height: 188,
    alt: "Map showing Aspiration Solutions at Kamat Tower, Patto Plaza, Panaji",
  },
};

// Team section on the homepage, under "Why choose us". DUMMY DATA (Saishree asked for
// placeholders, 2026-12-20): replace every entry with real names,
// qualifications and experience before launch.
export type TeamMember = {
  name: string;
  subjects: string;
  qualification: string;
  experience: string;
  /** Square photo, shown in a circle. Leave out to show a placeholder. */
  photo?: string;
};

export const teamSection = {
  // Layout from Saishree's picture (2026-12-20): heading, round photos,
  // name and role underneath. 7 placeholder people with cartoon
  // avatars (DiceBear Avataaars, free for commercial use), to be
  // replaced (Saishree 2026-12-20).
  heading: "Meet our team",
  teachers: [
    { name: "Team member", subjects: "Tally Prime, GST and TDS trainer", qualification: "M.Com", experience: "10 years of experience", photo: "/images/home/team/member-1.jpg" },
    { name: "Team member", subjects: "MS Office and Advanced Excel trainer", qualification: "BCA", experience: "6 years of experience", photo: "/images/home/team/member-2.jpg" },
    { name: "Team member", subjects: "Income tax and accounting trainer", qualification: "B.Com, Tally certified", experience: "8 years of experience", photo: "/images/home/team/member-3.jpg" },
    { name: "Team member", subjects: "Full-stack web developer", qualification: "B.E. (Computer Engineering)", experience: "7 years of experience", photo: "/images/home/team/member-4.jpg" },
    { name: "Team member", subjects: "Python and data analytics expert", qualification: "MCA", experience: "6 years of experience", photo: "/images/home/team/member-5.jpg" },
    { name: "Team member", subjects: "AI and machine learning engineer", qualification: "M.Tech (Computer Science)", experience: "5 years of experience", photo: "/images/home/team/member-6.jpg" },
    { name: "Team member", subjects: "Computer basics and office management trainer", qualification: "B.Sc (Computer Science)", experience: "5 years of experience", photo: "/images/home/team/member-7.jpg" },
  ] as TeamMember[],
};

// "What we offer", homepage, under the trust bar (Saishree 2026-12-20). The course
// names come from content/courses.ts, so they stay in step with /courses.
export const offerSection = {
  eyebrow: "WHAT WE OFFER",
  heading: "Courses built around your time",
  subline: "Go deep with a diploma, or pick up one skill in a month. Every course is practical and made for the workplace.",
  diplomas: {
    tag: "3 to 6 months",
    title: "Diploma courses",
    text: "Complete programmes that take you from the basics to job-ready skills in computers, office work and accounting.",
    cta: { label: "Explore diplomas", href: "/courses" },
  },
  short: {
    tag: "1 month",
    title: "Short-term courses",
    text: "Focused courses on a single tool or topic, for students and working professionals who want to add a skill quickly.",
    cta: { label: "Explore short courses", href: "/courses" },
  },
};
