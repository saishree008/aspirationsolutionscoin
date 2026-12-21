import { ArrowRightIcon } from "@/components/ui/icons";
import type { CourseCategory } from "@/content/courses";
import { CourseIcon } from "./CourseIcon";
import { CourseRow } from "./CourseRow";
import { DiplomaCard } from "./DiplomaCard";
import styles from "./CategorySection.module.css";

/**
 * One area of learning: title, then its diplomas (cards) and 1-month
 * courses (rows), or an enquiry box when it has no courses yet.
 */
export function CategorySection({ category }: { category: CourseCategory }) {
  const { diplomas, shortCourses, empty } = category;

  return (
    <section id={category.id} aria-label={category.name} className={styles.section}>
      <h2 className={styles.title}>
        <span className={styles.titleIcon}>
          <CourseIcon icon={category.icon} size={20} />
        </span>
        {category.name}
      </h2>

      {diplomas.length > 0 && (
        <>
          <p className={styles.label}>Diplomas · 3 to 6 months</p>
          <div className={styles.cards}>
            {diplomas.map((course) => (
              <DiplomaCard key={course.slug} course={course} />
            ))}
          </div>
        </>
      )}

      {shortCourses.length > 0 && (
        <>
          <p className={styles.label}>1-month courses</p>
          <div className={styles.rows}>
            {shortCourses.map((course) => (
              <CourseRow key={course.slug} course={course} icon={category.icon} />
            ))}
          </div>
        </>
      )}

      {empty && diplomas.length + shortCourses.length === 0 && (
        <div className={styles.empty}>
          <p className={styles.emptyText}>{empty.text}</p>
          <a href={empty.button.href} className={styles.emptyButton}>
            {empty.button.label} <ArrowRightIcon size={14} />
          </a>
        </div>
      )}
    </section>
  );
}
