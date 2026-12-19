import type { CourseCategory } from "@/content/courses";
import { CourseRow } from "./CourseRow";
import { DiplomaCard } from "./DiplomaCard";
import styles from "./CategorySection.module.css";

/** One course category: title, then diploma cards or course rows. */
export function CategorySection({ category }: { category: CourseCategory }) {
  return (
    <section id={category.id} aria-label={category.name} className={styles.section}>
      <h2 className={styles.title}>{category.title}</h2>
      {category.layout === "cards" ? (
        <div className={styles.cards}>
          {category.courses.map((course) => (
            <DiplomaCard key={course.slug} course={course} />
          ))}
        </div>
      ) : (
        <div className={styles.rows}>
          {category.courses.map((course) => (
            <CourseRow key={course.slug} course={course} icon={category.icon} />
          ))}
        </div>
      )}
    </section>
  );
}
