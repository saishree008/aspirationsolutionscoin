// Privacy policy and terms (Saishree 2026-12-21: compact, tiny text,
// linked only from the footer). A general starting text, not legal
// advice: have it checked before launch.
import { site } from "./site";

export type LegalDoc = {
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
};

const contactLine = `${site.name}, ${site.address}. Email: ${site.email}. Phone: ${site.phone.display}.`;

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  updated: "21 December 2026",
  intro: `This policy explains how ${site.name} ("we", "us") collects and uses personal information when you visit this website, send us an enquiry or join one of our courses.`,
  sections: [
    {
      heading: "Information we collect",
      body: [
        "Details you give us: your name, phone number, email address, the course or service you are interested in, and any message you send through our enquiry form, by phone, email or social media.",
        "If you enrol: the details needed for admission, attendance, assessments and certificates.",
        "Basic technical data that your browser sends automatically, such as device type, pages visited and approximate location, used only to keep the site working and to understand how it is used.",
      ],
    },
    {
      heading: "How we use it",
      body: [
        "To reply to your enquiry, advise you on courses and batches, and arrange counselling sessions.",
        "To run your course: admission, schedules, records, certificates and placement support.",
        "To tell you about courses or events that may interest you. You can ask us to stop at any time.",
      ],
    },
    {
      heading: "Sharing",
      body: [
        "We do not sell or rent your personal information. We share it only with service providers who help us run the website or our courses, with certifying or examining bodies when a course requires it, with employers when you ask for placement support, or when the law requires it.",
      ],
    },
    {
      heading: "Storage and security",
      body: [
        "We keep your information only as long as needed for the purposes above or as required by law, and we take reasonable steps to protect it from loss, misuse and unauthorised access.",
      ],
    },
    {
      heading: "Cookies and other websites",
      body: [
        "This site may use cookies needed for it to work. Links to Google Maps, Instagram, Facebook and other sites are covered by those sites' own privacy policies.",
      ],
    },
    {
      heading: "Your choices",
      body: [
        "You can ask to see, correct or delete the personal information we hold about you, or withdraw your consent to being contacted, by writing to us at the email address below.",
      ],
    },
    {
      heading: "Changes and contact",
      body: [
        "We may update this policy from time to time; the date above shows the latest version.",
        `Questions: ${contactLine}`,
      ],
    },
  ],
};

export const termsAndConditions: LegalDoc = {
  title: "Terms & Conditions",
  updated: "21 December 2026",
  intro: `These terms apply to your use of this website and to courses and services offered by ${site.name} ("we", "us"). By using the site or enrolling, you agree to them.`,
  sections: [
    {
      heading: "Website",
      body: [
        "Course details, durations and syllabus shown on this site are for general information and may change. Please confirm current details with us before enrolling.",
        "All text, images, logos and course material on this site belong to us or are used with permission, and may not be copied or reused without our written consent.",
      ],
    },
    {
      heading: "Enrolment and fees",
      body: [
        "A seat is confirmed once admission formalities are complete. Fees, payment schedules, refunds and batch changes are as communicated to you in writing at the time of admission.",
      ],
    },
    {
      heading: "Classes and conduct",
      body: [
        "Students are expected to attend regularly, follow institute rules and treat staff, fellow students and equipment with respect. We may change batch timings or trainers when needed and will inform you in advance.",
        "Certificates are issued on completing the course requirements, including attendance and assessments where they apply.",
      ],
    },
    {
      heading: "Placement support",
      body: [
        "We offer job assistance such as guidance and interview referrals. We do not guarantee a job or a particular salary.",
      ],
    },
    {
      heading: "Liability",
      body: [
        "We work to keep this site accurate and available but do not guarantee it is free of errors or interruptions. To the extent the law allows, we are not liable for any indirect loss arising from use of the site.",
      ],
    },
    {
      heading: "Changes and contact",
      body: [
        "We may update these terms from time to time; the date above shows the latest version. These terms are governed by the laws of India.",
        `Questions: ${contactLine}`,
      ],
    },
  ],
};
