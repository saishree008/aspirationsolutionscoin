import type { Metadata } from "next";
import { CoursesBrowser } from "@/components/courses/CoursesBrowser";
import { CoursesHero } from "@/components/courses/CoursesHero";
import { ContactSection } from "@/components/home/ContactSection";
import { courseCategories } from "@/content/courses";

export const metadata: Metadata = {
  title: "Courses | Aspiration Solutions",
  description:
    "Accounting, computer, software, AI, digital marketing and stenography courses, plus corporate training, at Aspiration Solutions.",
};

// Courses page: banner, category filter next to the course list, then the
// same contact section as the homepage. The footer comes from the (site)
// layout.
export default function CoursesPage() {
  const courseCount = courseCategories.reduce(
    (n, c) => n + c.diplomas.length + c.shortCourses.length,
    0,
  );
  return (
    <main>
      <CoursesHero courseCount={courseCount} />
      <CoursesBrowser categories={courseCategories} />
      <ContactSection />
    </main>
  );
}
