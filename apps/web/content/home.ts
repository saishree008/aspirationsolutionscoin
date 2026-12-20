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

export type CourseCard = {
  title: string;
  duration: string;
  /** One line of what the diploma covers (from the courses page). */
  summary: string;
  image: { src: string; width: number; height: number };
  courseHref: string;
};

// Saishree 2026-12-21: design 2 (featured card + list, hover swaps the
// featured diploma), light blue band, her heading and subtext (polished).
export const popularCourses = {
  eyebrow: "OUR DIPLOMAS",
  heading: { before: "A degree won\u2019t build you a career. ", accent: "Skills will." },
  text: "Employers don\u2019t hire certificates. They hire people who can deliver from day one. Our diplomas give you the hands-on skills to do exactly that.",
  featuredLabel: "FEATURED DIPLOMA",
  otherLabel: "DIPLOMA",
  viewLabel: "View course",
  allCourses: { label: "See all courses", href: "/courses" },
  courses: [
    {
      title: "Diploma in Business Accounting & Taxation",
      duration: "6 months",
      summary: "Tally Prime, GST filing, Income Tax and TDS.",
      image: { src: "/images/courses/business-accounting-taxation.jpg", width: 858, height: 696 },
      courseHref: "/courses",
    },
    {
      title: "Diploma in Office Management",
      duration: "6 months",
      summary: "MS Office, typing and Internet, plus Tally Prime and GST.",
      image: { src: "/images/courses/office-management.jpg", width: 858, height: 696 },
      courseHref: "/courses",
    },
    {
      title: "Diploma in Computer Application",
      duration: "6 months",
      summary: "Windows, MS Office, Internet and typing.",
      image: { src: "/images/courses/computer-application.jpg", width: 858, height: 696 },
      courseHref: "/courses",
    },
    {
      title: "Diploma in Microsoft Office",
      duration: "3 months",
      summary: "Word, Excel, PowerPoint, Access and Internet.",
      image: { src: "/images/courses/microsoft-office.jpg", width: 858, height: 696 },
      courseHref: "/courses",
    },
  ] satisfies CourseCard[],
};

export const shortCourses = {
  // Saishree 2026-12-21: heading + subline speak to visitors' worries.
  heading: { before: "Falling behind at work? ", accent: "Catch up in a month." },
  text: "Short, practical courses in Tally, GST, tax and Excel that fit around your job or studies.",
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

export type AreaIcon = "code" | "ai" | "marketing" | "steno" | "accounting" | "computer" | "corporate";

// Saishree 2026-12-21: areas = coding, AI, digital marketing, stenography,
// accounting, computer basics + corporate training (numbered-list design).
// Coding, AI, marketing and steno have no course pages yet: link to enquiry.
export const areasSection = {
  eyebrow: "AREAS OF LEARNING",
  heading: { before: "The job market has moved on. ", accent: "Have your skills?" },
  subline: "Pick a skill employers are hiring for now, from coding and AI to accounting and stenography.",
  areas: [
    {
      icon: "code" as AreaIcon,
      title: "Coding & programming",
      text: "From your first line of code to building real applications.",
      href: "#contact",
    },
    {
      icon: "ai" as AreaIcon,
      title: "Artificial intelligence",
      text: "Put AI tools to work and stay ahead as jobs change.",
      href: "#contact",
    },
    {
      icon: "marketing" as AreaIcon,
      title: "Digital marketing",
      text: "Grow a brand online with social media, content and ads.",
      href: "#contact",
    },
    {
      icon: "steno" as AreaIcon,
      title: "Stenography",
      text: "Shorthand and high-speed typing for secretarial roles.",
      href: "#contact",
    },
    {
      icon: "accounting" as AreaIcon,
      title: "Accounting & taxation",
      text: "Tally Prime, GST, income tax and TDS, the way offices use them.",
      href: "/courses",
    },
    {
      icon: "computer" as AreaIcon,
      title: "Computer essentials",
      text: "Windows, MS Office and the internet, from the ground up.",
      href: "/courses",
    },
  ],
  corporate: {
    icon: "corporate" as AreaIcon,
    title: "Corporate training",
    text: "Any of these skills, taught to your team and planned around your work.",
    link: { label: "Enquire for teams", href: "#contact" },
  },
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

// "What we offer", homepage, under the trust bar. Layout from Saishree's
// picture (2026-12-20): three program rows on the left, a deep blue panel
// on the right.
export type OfferIcon = "diploma" | "module" | "corporate";

export const offerSection = {
  eyebrow: "OUR PROGRAMS",
  heading: "Training designed for your goals.",
  text: "Choose a full diploma, a one-month skill module or training for your team. Open to every learner.",
  cta: { label: "Speak with an advisor", href: "/#contact" },
  items: [
    {
      icon: "diploma" as OfferIcon,
      title: "Professional diplomas",
      text: "Interviews keep asking for experience you don\u2019t have yet? Build it in 3 to 6 months of hands-on training, with job assistance when you finish.",
      link: { label: "Explore diplomas", href: "#courses" },
    },
    {
      icon: "module" as OfferIcon,
      title: "Specialised skill modules",
      text: "One missing skill on your CV can cost you the offer. Close the gap in a month with Tally, GST, income tax, TDS or Excel.",
      link: { label: "View skill modules", href: "#short-courses" },
    },
    {
      icon: "corporate" as OfferIcon,
      title: "Corporate training",
      text: "Is your team still learning software by trial and error? We train them on the accounting and office tools they use every day.",
      link: { label: "Enquire for teams", href: "/#contact" },
    },
  ],
};
