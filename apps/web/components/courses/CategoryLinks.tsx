import type { CourseCategory } from "@/content/courses";
import styles from "./CategoryLinks.module.css";

/** Links that jump to each category section, with its course count. */
export function CategoryLinks({ categories }: { categories: CourseCategory[] }) {
  return (
    <nav aria-label="Course categories" className={styles.links}>
      {categories.map((category) => (
        <a key={category.id} href={`#${category.id}`} className={styles.link}>
          {category.name}
          <span className={styles.count}>{category.courses.length}</span>
        </a>
      ))}
    </nav>
  );
}
