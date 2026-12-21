// Homepage text, copied word for word from the approved design.
// Shaped like the future API response so the page won't change when
// the content moves to the database.

import type { AreaIcon } from "./courses";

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


const SYLLABUS_BASE = "https://assets.zyrosite.com/dJoNW8Wle3t78GNP";

export type CourseCard = {
  title: string;
  duration: string;
  /** Category name, shown above the title. */
  category: string;
  icon: AreaIcon;
  /** Short topic pill (from the live courses page). */
  focus: string;
  image: { src: string; width: number; height: number };
  courseHref: string;
  syllabusUrl: string;
};

// Saishree 2026-12-21: row of cards, layout from her reference picture
// (photo with round badge, category, title, topic pill, type + duration,
// View course + Syllabus buttons). Our own colours.
// Photos (Saishree 2026-12-21: Indian faces, scenes from her picture):
// free Unsplash License photos from unsplash.com (ids ZMQ4qEmcp0I,
// 2j8ygLo8cqE, cW4lLTavU80, Uz8THWPXwhI). The 3-month diploma uses our
// own lab photo.
export const popularCourses = {
  eyebrow: "OUR DIPLOMAS",
  heading: { before: "A degree won\u2019t build you a career. ", accent: "Skills will." },
  text: "Employers don\u2019t hire certificates. They hire people who can deliver from day one. Our diplomas give you the hands-on skills to do exactly that.",
  typeLabel: "Diploma",
  viewLabel: "View course",
  syllabusLabel: "Syllabus",
  prevLabel: "Previous diplomas",
  nextLabel: "More diplomas",
  courses: [
    {
      title: "Diploma in Business Accounting & Taxation",
      duration: "6 months",
      category: "Accounting & taxation",
      icon: "accounting",
      focus: "Tally Prime, GST, Income Tax & TDS",
      image: { src: "/images/courses/business-accounting-taxation-v2.jpg", width: 1400, height: 933 },
      courseHref: "/courses#accounting-and-taxation",
      syllabusUrl: `${SYLLABUS_BASE}/diploma-in-bussiness-accounting-and-taxation-AE0v79gg7QSR5DKq.pdf`,
    },
    {
      title: "Diploma in Business Accounting & Taxation",
      duration: "3 months",
      category: "Accounting & taxation",
      icon: "accounting",
      focus: "Tally & GST, payroll & MS Excel",
      image: { src: "/images/about/lab-session.jpg", width: 1152, height: 648 },
      courseHref: "/courses#accounting-and-taxation",
      syllabusUrl: `${SYLLABUS_BASE}/diploma-in-bussiness-accounting-and-taxation-AE0v79gg7QSR5DKq.pdf`,
    },
    {
      title: "Diploma in Office Management",
      duration: "6 months",
      category: "Computer essentials",
      icon: "computer",
      focus: "MS Office, Tally Prime & GST",
      image: { src: "/images/courses/office-management-v2.jpg", width: 1400, height: 788 },
      courseHref: "/courses#computer-essentials",
      syllabusUrl: `${SYLLABUS_BASE}/diploma-in-office-management-A85rMgXvqwi5Rx9k.pdf`,
    },
    {
      title: "Diploma in Computer Application",
      duration: "6 months",
      category: "Computer essentials",
      icon: "computer",
      focus: "Windows, MS Office, Internet & typing",
      image: { src: "/images/courses/computer-application-v2.jpg", width: 1400, height: 1024 },
      courseHref: "/courses#computer-essentials",
      syllabusUrl: `${SYLLABUS_BASE}/diploma-in-computer-application-mP4N3Grbw4FzLjqw.pdf`,
    },
    {
      title: "Diploma in Microsoft Office",
      duration: "3 months",
      category: "Computer essentials",
      icon: "computer",
      focus: "Word, Excel, PowerPoint & Access",
      image: { src: "/images/courses/microsoft-office-v2.jpg", width: 1400, height: 933 },
      courseHref: "/courses#computer-essentials",
      syllabusUrl: `${SYLLABUS_BASE}/diploma-in-microsoft-office-mxB82GK699HrenWj.pdf`,
    },
  ] satisfies CourseCard[],
};

export type WhyIcon = "practical" | "mentor" | "placement" | "schedule";

// "100% Practical" and "Industry-Certified Mentors" are not confirmed yet:
// check with Saishree before launch.
export const whySection = {
  eyebrow: "WHY US",
  heading: { before: "Why choose ", accent: "Aspiration Solutions" },
  subline: "Built for careers. Designed for real-world impact.",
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
  eyebrow: "STUDENT STORIES",
  heading: { before: "In our students' ", accent: "own words" },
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

// "What we offer", homepage, under the trust bar. Layout from Saishree's
// picture (2026-12-20): three program rows on the left, a deep blue panel
// on the right.
export type OfferIcon = "student" | "professional" | "team";

// "Our programs", from Saishree's picture (2026-12-21), on a dark band.
// Left out until confirmed: morning/afternoon and evening/weekend
// batches, training at the client's office, custom syllabus.
export const offerSection = {
  eyebrow: "OUR PROGRAMS",
  heading: "Training for every stage of your career.",
  text: "Practical computer, accounting and tax courses, with flexible batch timings.",
  more: { label: "Not sure which fits you? Talk to an advisor", href: "/#contact" },
  items: [
    {
      icon: "student" as OfferIcon,
      audience: "STUDENTS & FRESHERS",
      title: "Get practical skills to land your first job",
      text: "Hands-on diplomas in computers, accounting and tax, with job assistance when you finish.",
      link: { label: "See diplomas", href: "/courses#course-list" },
    },
    {
      icon: "professional" as OfferIcon,
      audience: "WORKING PROFESSIONALS",
      title: "Upgrade your skills without quitting your job",
      text: "One-month courses in Tally, GST, income tax, TDS and Excel, in a batch that fits your day.",
      link: { label: "See one-month courses", href: "/courses#course-list" },
    },
    {
      icon: "team" as OfferIcon,
      audience: "COMPANIES & TEAMS",
      title: "Train your staff on real workplace tools",
      text: "Practical training for your team in accounting, tax and office software.",
      link: { label: "Enquire for teams", href: "/#contact" },
    },
  ],
};

// Short quote band under the trust bar (Saishree 2026-12-21).
export const quoteBand = {
  heading: "The best time to learn a new skill was yesterday. The next best time is today.",
  subtitle: "Your degree opens the door. Your skills get you the job.",
};
