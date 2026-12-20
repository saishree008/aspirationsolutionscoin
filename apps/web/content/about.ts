// About Us page text. Every fact here comes from the institute's own
// Instagram, Facebook and Google Business Profile, or from Saishree.
// Don't add claims that aren't confirmed (e.g. "job guaranteed",
// stenography, a founding year, "10+ years").

export const aboutHero = {
  // Banner from Saishree's reference picture (2026-12-20). "Since 2017"
  // is from her picture.
  eyebrow: "ABOUT US \u2014 SINCE 2017",
  headingLines: ["A decade of practical,", "institution-grade training."],
  subline:
    "Empowering Goa\u2019s students, working professionals and businesses through specialised guest lectures, seminars and hands-on corporate training.",
  primary: { label: "Explore Courses", href: "/courses" },
  image: {
    src: "/images/about/lab-session.jpg",
    width: 1152,
    height: 648,
    alt: "Learners practising at computers in the training room",
  },
};

// Founder paragraph, from Vivek Bhandari's LinkedIn profile (screenshots
// from Saishree, 2026-12-20).
export const aboutFounder = {
  eyebrow: "MEET OUR FOUNDER",
  name: "Vivek Bhandari",
  role: "Founder, Aspiration Solutions",
  // Wording from Saishree (2026-12-20).
  paragraphs: [
    "Vivek Bhandari, a Goa University alumnus, started Aspiration Solutions with one goal in mind: making practical, job-ready technology skills accessible to everyone. Progress was hard-earned, yet every batch and lesson sharpened the institute, turning that clear vision into a trusted training hub.",
    "Alongside leading Aspiration Solutions, he advises businesses as a Tally Prime software and TDS consultant, and has served since September 2022 as part-time faculty for the Goa Branch of WIRC of ICAI, teaching Advanced ITT to CA students.",
    "Now a decade in, he is still aiming higher: making technology practical for young learners and organisations, and turning hands-on experience into measurable growth.",
  ],
  // From his LinkedIn skills.
  skills: [
    "Tally Prime and ERP implementation",
    "Corporate training and workshops",
    "AI tools and generative AI",
    "Business process optimisation",
  ],
  image: {
    src: "/images/about/vivek-bhandari.jpg",
    width: 420,
    height: 444,
    alt: "Vivek Bhandari, founder of Aspiration Solutions",
  },
  linkedin: "https://www.linkedin.com/in/vivekbhandari29th/",
};

export const aboutMission = {
  eyebrow: "OUR MISSION",
  heading: "Bridging the gap between theory and workplace reality",
  ticks: ["Flexible batches", "Placement support", "Training for companies"],
  allCourses: { label: "View all courses", href: "/courses" },
  // What we do, from the courses page, the ISO certificate scope and the
  // founder's LinkedIn.
  areas: [
    { icon: "computer", title: "Computer skills", text: "MS Office, Excel and diplomas in computer applications and office management.", href: "/courses" },
    { icon: "finance", title: "Accounting and tax", text: "Tally Prime, GST, TDS and income tax, taught through everyday business tasks.", href: "/courses" },
    { icon: "corporate", title: "Corporate training", text: "Training for company teams in computer and accounting software.", href: "/#contact" },
    { icon: "code", title: "Software consultancy", text: "Help for businesses to implement and use Tally Prime efficiently.", href: "/#contact" },
    { icon: "events", title: "Seminars and workshops", text: "Sessions for colleges, schools and professional bodies across Goa.", href: "#events" },
  ] as { icon: AreaIcon; title: string; text: string; href: string }[],
};

export type AreaIcon = "computer" | "finance" | "corporate" | "code" | "events";

// Numbers in the navy band under the banner. The Google rating comes from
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
  image: { src: string; width: number; height: number; alt: string };
  /** Optional second photo (kept for later use; cards show the first). */
  image2?: { src: string; width: number; height: number; alt: string };
};

// Events and seminars, oldest first here; the page shows them newest
// first (Saishree 2026-12-19). Add new ones in date order.
export const aboutEvents = {
  // Saishree 2026-12-20: a catchier title than "Our Journey"; show the
  // three latest events and a button for the rest.
  eyebrow: "RECENT EVENTS",
  heading: "Moments that shaped us",
  subline: "Seminars, workshops and training we have run for colleges, companies and professionals across Goa.",
  visible: 3,
  moreLabel: "View older events",
  lessLabel: "Show fewer events",
  events: [
    {
      date: "1 Oct 2018",
      type: "Seminar",
      title: "GST in Tally for Goa University\u2019s Finance department",
      text: "On 1 October 2018 we had the privilege of addressing the employees of Goa University\u2019s Finance department on the GST module in Tally. The session showed how GST is recorded and managed inside Tally, so the team could apply it straight away in their daily accounting work. Training a university finance team was a proud moment for us.",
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
      text: "Staff of the PWD Credit Society chose Aspiration Solutions for their training in Tally ERP 9 and GST. The sessions focused on the everyday accounting work of a credit society, from recording transactions in Tally to handling GST correctly. We were proud of the confidence they placed in us.",
      place: "PWD Credit Society",
      image: {
        src: "/images/about/events/pwd-credit-society.jpg",
        width: 1200,
        height: 583,
        alt: "PWD Credit Society staff in a Tally training session",
      },
    },
    {
      date: "7 Oct 2019",
      type: "Milestone",
      title: "First class at our EDC branch",
      text: "On 7 October 2019 we held the very first class at our EDC branch in Patto, Panaji. We began with just five tables and five computers, so every learner had a system of their own and the trainer could guide each person at their desk. It was a small start, but it set the pattern for the hands-on, practical classes we run today.",
      place: "EDC Complex, Patto, Panaji",
      image: {
        src: "/images/about/events/edc-first-class.jpg",
        width: 1200,
        height: 628,
        alt: "Learners at the first class in the EDC branch",
      },
    },
    {
      date: "15 Feb 2024",
      type: "School session",
      title: "Retail and IT session at Government High School, Dona Paula",
      text: "We were invited to Government High School, Dona Paula, to conduct a session on retail and information technology. Students learned how computers are used in shops and businesses today, and why computer skills matter for the careers ahead of them. It was a chance for us to encourage young learners to start building their skills early.",
      place: "Government High School, Dona Paula",
      image: {
        src: "/images/about/events/school-retail-it.jpg",
        width: 1440,
        height: 1256,
        alt: "Students of Government High School, Dona Paula with the Aspiration Solutions team",
      },
    },
    {
      date: "18 Feb 2025",
      type: "Professional session",
      title: "Zoho Books and Tally Prime session at ICAI\u2019s Goa branch",
      text: "We conducted an interactive, hands-on session at the Goa branch of WIRC of ICAI, the Institute of Chartered Accountants of India. Participants worked through Zoho Books and Tally Prime at their own computers, following along on the big screen as we went through accounting tasks step by step. The session gave them practical exposure to both tools in one sitting.",
      place: "Goa Branch of WIRC of ICAI",
      image: {
        src: "/images/about/events/icai-wirc.jpg",
        width: 1360,
        height: 590,
        alt: "Participants at computers during the session at the Goa branch of WIRC of ICAI",
      },
    },
    {
      date: "25 Sep 2025",
      type: "Workshop",
      title: "AI Workshop at the Institute of Menezes Braganza",
      text: "We hosted an AI workshop at the Institute of Menezes Braganza, Panaji, with the support of YUVA Panaji, Rotary Miramar, DNA-Goa and Softech Computers. The day opened with the traditional lighting of the lamp by our guests, followed by a session on how AI tools can help in study and work. We are grateful to our partners, guests and participants for their energy and encouragement.",
      place: "Institute of Menezes Braganza, Panaji",
      image: {
        src: "/images/about/events/ai-workshop-imb.jpg",
        width: 1440,
        height: 684,
        alt: "Guests lighting the lamp to open the AI workshop",
      },
    },
    {
      date: "2 May 2026",
      type: "Felicitation",
      title: "Felicitation of bright young achievers",
      text: "We organised a felicitation program to celebrate bright young achievers and recognise their hard work. The aim was not only to celebrate marks, but to encourage the right mindset and help students find deeper meaning in the journey ahead. CA Vinayak Dhumatkar graced the event as chief guest, and speakers Divyanand Deshbhandari and Ashwini Raikar shared thoughts that will stay with the students for a long time.",
      image: {
        src: "/images/about/events/felicitation.jpg",
        width: 1440,
        height: 820,
        alt: "Students holding their certificates with the chief guest and speakers",
      },
    },
    {
      date: "6 May 2026",
      type: "Business talk",
      title: "Feature presentation at BNI Aparant",
      text: "Our founder, Vivek Bhandari, was invited as a feature speaker at the BNI Aparant weekly business meeting at Hotel Fortune Miramar. Speaking as an ERP consultant, he showed local business owners how the right business systems and accounting software can make everyday work simpler and help a business grow. The morning was also a chance to connect with entrepreneurs from across Panaji.",
      place: "Hotel Fortune Miramar, Panaji",
      image: {
        src: "/images/about/events/bni-speakers.jpg",
        width: 1440,
        height: 996,
        alt: "BNI Aparant poster with Vivek Bhandari of Aspiration Solutions as a feature speaker",
      },
    },
    {
      date: "2026",
      type: "College session",
      title: "Excel and AI session at S.S. Dempo College",
      text: "We conducted an Excel and AI session for students of S.S. Dempo College of Commerce and Economics, organised by Professor Nutan Nayak. Students picked up practical Excel techniques and saw how AI tools can speed up everyday office work. Our founder Vivek Bhandari and Samiksha Priolkar from our team led the interaction and answered the students\u2019 questions.",
      place: "S.S. Dempo College of Commerce and Economics",
      image: {
        src: "/images/about/events/dempo-excel-ai.jpg",
        width: 1440,
        height: 1302,
        alt: "Students of S.S. Dempo College with the Aspiration Solutions team in a computer lab",
      },
    },
    {
      date: "4 Dec 2026",
      type: "Accountants\u2019 meet",
      title: "Interactive Accountant\u2019s Meet on Tally Prime",
      text: "We hosted an Interactive Accountant\u2019s Meet at our institute, bringing accounting professionals and learners together for a session on Tally Prime. Participants shared practical knowledge, exchanged ideas and experiences, and took away tips they could use at work. The encouraging feedback reflects what we believe in: continuous learning, practical exposure and growing together.",
      place: "Aspiration Solutions, Panaji",
      image: {
        src: "/images/about/events/accountants-meet.jpg",
        width: 1164,
        height: 456,
        alt: "The trainer leading the Accountant\u2019s Meet session",
      },
    },
  ] satisfies AboutEvent[],
};

export const aboutCta = {
  heading: "Not sure where to start?",
  text: "Talk to our team for free career guidance and find the course that fits you.",
  button: { label: "Enquire Now", href: "/#contact" },
};

// Teachers section under the events. DUMMY DATA (Saishree asked for
// placeholders, 2026-12-20): replace every entry with real names,
// qualifications and experience before launch.
export type AboutTeacher = {
  name: string;
  subjects: string;
  qualification: string;
  experience: string;
  /** Square photo, shown in a circle. Leave out to show a placeholder. */
  photo?: string;
};

export const aboutTeachers = {
  // Layout from Saishree's picture (2026-12-20): heading, round photos,
  // name and role underneath. 7 placeholder people with AI-generated
  // faces (not real staff), to be replaced (Saishree 2026-12-20).
  heading: "Meet our team",
  teachers: [
    { name: "Team member", subjects: "Tally Prime, GST and TDS trainer", qualification: "M.Com", experience: "10 years of experience", photo: "/images/about/team/placeholder-1.jpg" },
    { name: "Team member", subjects: "MS Office and Advanced Excel trainer", qualification: "BCA", experience: "6 years of experience", photo: "/images/about/team/placeholder-2.jpg" },
    { name: "Team member", subjects: "Income tax and accounting trainer", qualification: "B.Com, Tally certified", experience: "8 years of experience", photo: "/images/about/team/placeholder-3.jpg" },
    { name: "Team member", subjects: "Full-stack web developer", qualification: "B.E. (Computer Engineering)", experience: "7 years of experience", photo: "/images/about/team/placeholder-4.jpg" },
    { name: "Team member", subjects: "Python and data analytics expert", qualification: "MCA", experience: "6 years of experience", photo: "/images/about/team/placeholder-5.jpg" },
    { name: "Team member", subjects: "AI and machine learning engineer", qualification: "M.Tech (Computer Science)", experience: "5 years of experience", photo: "/images/about/team/placeholder-6.jpg" },
    { name: "Team member", subjects: "Computer basics and office management trainer", qualification: "B.Sc (Computer Science)", experience: "5 years of experience", photo: "/images/about/team/placeholder-7.jpg" },
  ] as AboutTeacher[],
};
