import { Container } from "@/components/layout/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { coursesHero } from "@/content/courses";
import type { CourseCategory } from "@/content/courses";
import { CategoryLinks } from "./CategoryLinks";
import styles from "./CoursesHero.module.css";

/** Navy page banner with the site header on top and the category links. */
export function CoursesHero({ categories }: { categories: CourseCategory[] }) {
  const { heading } = coursesHero;
  return (
    <section className={styles.hero}>
      <SiteHeader />
      <Container className={styles.body}>
        <p className={styles.eyebrow}>{coursesHero.eyebrow}</p>
        <h1 className={styles.heading}>
          {heading.before}
          <span className={styles.accent}>{heading.accent}</span>
        </h1>
        <p className={styles.subline}>{coursesHero.subline}</p>
        <CategoryLinks categories={categories} />
      </Container>
    </section>
  );
}
