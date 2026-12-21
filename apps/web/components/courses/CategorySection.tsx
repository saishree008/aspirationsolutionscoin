import { ArrowRightIcon, ChevronDownIcon } from "@/components/ui/icons";
import type { CourseCategory } from "@/content/courses";
import { CourseIcon } from "./CourseIcon";
import { CourseRow } from "./CourseRow";
import { DiplomaCard } from "./DiplomaCard";
import styles from "./CategorySection.module.css";

type Props = { category: CourseCategory; open: boolean; onToggle: () => void };

/**
 * One area of learning as an expandable panel: its diplomas (cards) and
 * 1-month courses (rows), or an enquiry box when it has no courses yet,
 * plus a link back to the banner.
 */
export function CategorySection({ category, open, onToggle }: Props) {
  const { diplomas, shortCourses, empty } = category;
  const count = diplomas.length + shortCourses.length;
  const panelId = `${category.id}-panel`;

  return (
    <section id={category.id} aria-label={category.name} className={`${styles.section} ${open ? styles.open : ""}`}>
      <h2 className={styles.heading}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className={styles.titleIcon}>
            <CourseIcon icon={category.icon} size={20} />
          </span>
          <span className={styles.title}>{category.name}</span>
          <span className={styles.meta}>{count > 0 ? `${count} courses` : "Coming soon"}</span>
          <span className={styles.chevron}>
            <ChevronDownIcon size={16} />
          </span>
        </button>
      </h2>

      <div id={panelId} className={styles.panel} hidden={!open}>
        <div className={styles.inner}>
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

          {empty && count === 0 && (
            <div className={styles.empty}>
              <p className={styles.emptyText}>{empty.text}</p>
              <a href={empty.button.href} className={styles.emptyButton}>
                {empty.button.label} <ArrowRightIcon size={14} />
              </a>
            </div>
          )}

          <a href="#top" className={styles.backToTop}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </section>
  );
}
