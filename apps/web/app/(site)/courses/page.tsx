import type { Metadata } from "next";
import { CategorySection } from "@/components/courses/CategorySection";
import { CoursesHero } from "@/components/courses/CoursesHero";
import { ContactSection } from "@/components/home/ContactSection";
import { courseCategories } from "@/content/courses";

export const metadata: Metadata = {
  title: "Courses | Aspiration Solutions",
  description:
    "Diplomas, computer skills, and finance and accounting courses at Aspiration Solutions, Panaji, Goa.",
};

// Courses page: banner with category links, one section per category,
// then the same contact section as the homepage. The footer comes from
// the (site) layout.
export default function CoursesPage() {
  return (
    <main>
      <CoursesHero categories={courseCategories} />
      {courseCategories.map((category, i) => (
        <CategorySection key={category.id} category={category} tinted={i % 2 === 1} />
      ))}
      <ContactSection />
    </main>
  );
}
