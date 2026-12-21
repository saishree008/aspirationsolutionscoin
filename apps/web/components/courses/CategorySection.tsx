import { ArrowRightIcon } from "@/components/ui/icons";
import { coursesFilter, type CourseCategory } from "@/content/courses";
import { CourseIcon } from "./CourseIcon";
import { CourseRow } from "./CourseRow";
import { DiplomaCard } from "./DiplomaCard";
import styles from "./CategorySection.module.css";

/**
 * One area of learning, split layout (design B): name, description and
 * counts on the left (stays in view), diplomas first then 1-month courses
 * on the right. Areas with no courses show an enquiry box.
 */
export function CategorySection({ category }: { category: CourseCategory }) {
  const { diplomas, shortCourses, empty } = category;
  const none = diplomas.length + shortCourses.length === 0;

  return (
    <section id={category.id} aria-labelledby={`${category.id}-title`} className={styles.section}>
      <div className={styles.intro}>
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
        <a href="#top" className={styles.backToTop}>
          {coursesFilter.backToTop} <span aria-hidden="true">↑</span>
        </a>
      </div>

      <div className={styles.content}>
        {diplomas.length > 0 && (
          <>
            <p className={styles.label}>Diplomas · Long term</p>
            <div className={styles.diplomas}>
              {diplomas.map((course) => (
                <DiplomaCard key={course.slug} course={course} />
              ))}
            </div>
          </>
        )}

        {shortCourses.length > 0 && (
          <>
            <p className={styles.label}>1-month courses · Short term</p>
            <div className={styles.rows}>
              {shortCourses.map((course) => (
                <CourseRow key={course.slug} course={course} />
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
