import { ArrowRightIcon } from "@/components/ui/icons";
import { coursesFilter, type CourseCategory } from "@/content/courses";
import { CourseCard } from "./CourseCard";
import { CourseIcon } from "./CourseIcon";
import styles from "./CategorySection.module.css";

/**
 * One category row, styled after Saishree's Canva picture (2026-12-21):
 * a tall coloured panel on the left (burgundy, lighter burgundy on alternate rows) and
 * white course cards in 2 columns on the right. Text is unchanged from
 * design B: name, description, counts, Back to top; diplomas first, then
 * 1-month courses. Areas with no courses show an enquiry box.
 */
export function CategorySection({ category, index }: { category: CourseCategory; index: number }) {
  const { diplomas, shortCourses, empty } = category;
  const none = diplomas.length + shortCourses.length === 0;

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className={`${styles.section} ${index % 2 ? styles.alt : ""}`}
    >
      <div className={styles.panel}>
        <span className={styles.icon}>
          <CourseIcon icon={category.icon} size={20} />
        </span>
        <h2 id={`${category.id}-title`} className={styles.title}>
          {category.name}
        </h2>
        <p className={styles.description}>{category.description}</p>
        {!none && (
          <div className={styles.stats}>
            {diplomas.length > 0 && (
              <span>
                <strong>{diplomas.length}</strong> Diplomas
              </span>
            )}
            {shortCourses.length > 0 && (
              <span>
                <strong>{shortCourses.length}</strong> Short courses
              </span>
            )}
          </div>
        )}
        <a href="#top" className={styles.pill}>
          {coursesFilter.backToTop} <span aria-hidden="true">↑</span>
        </a>
      </div>

      <div className={styles.content}>
        {diplomas.length > 0 && (
          <>
            <p className={styles.label}>Diplomas · Long term</p>
            <div className={styles.grid}>
              {diplomas.map((course) => (
                <CourseCard key={course.slug} course={course} diploma />
              ))}
            </div>
          </>
        )}

        {shortCourses.length > 0 && (
          <>
            <p className={styles.label}>1-month courses · Short term</p>
            <div className={styles.grid}>
              {shortCourses.map((course) => (
                <CourseCard key={course.slug} course={course} diploma={false} />
              ))}
            </div>
          </>
        )}

        {none && empty && (
          <div className={styles.empty}>
            <p className={styles.emptyText}>{empty.text}</p>
            <a href={empty.button.href} className={styles.emptyButton}>
              {empty.button.label} <ArrowRightIcon size={14} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
