import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CourseCategory } from "@/content/courses";
import { CourseTile } from "./CourseTile";
import { DiplomaCard } from "./DiplomaCard";
import styles from "./CategorySection.module.css";

type Props = {
  category: CourseCategory;
  /** Light grey background, to separate neighbouring sections. */
  tinted?: boolean;
};

/** One course category: heading, short intro and its course cards or tiles. */
export function CategorySection({ category, tinted = false }: Props) {
  const { heading } = category;
  return (
    <section
      id={category.id}
      aria-label={category.name}
      className={`${styles.section} ${tinted ? styles.tinted : ""}`}
    >
      <Container className={styles.inner}>
        <div className={styles.head}>
          <SectionHeading
            tone="light"
            eyebrow={category.eyebrow}
            before={heading.before}
            accent={heading.accent}
            after={heading.after}
          />
          <p className={styles.subline}>{category.subline}</p>
        </div>

        {category.layout === "cards" ? (
          <div className={styles.cards}>
            {category.courses.map((course) => (
              <DiplomaCard key={course.slug} course={course} />
            ))}
          </div>
        ) : (
          <div className={styles.tiles}>
            {category.courses.map((course) => (
              <CourseTile key={course.slug} course={course} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
