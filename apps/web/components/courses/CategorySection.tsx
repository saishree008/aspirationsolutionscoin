import { ArrowRightIcon } from "@/components/ui/icons";
import { coursesFilter, type CourseCategory } from "@/content/courses";
import { CourseCard } from "./CourseCard";
import styles from "./CategorySection.module.css";

type Props = {
  category: CourseCategory;
  /** Position in the list: odd rows get the teal panel. */
  index: number;
  /** True when only this category is showing (all its courses). */
  single: boolean;
  onSeeAll: (id: string) => void;
  onShowAll: () => void;
};

/**
 * One category row (Saishree's Canva design, 2026-12-21): a tall coloured
 * panel on the left, a 2-column grid of course cards on the right.
 * With all categories showing, each row shows a few courses and the
 * panel button opens the category with all of them.
 */
export function CategorySection({ category, index, single, onSeeAll, onShowAll }: Props) {
  const { diplomas, shortCourses, empty } = category;
  const courses = [
    ...diplomas.map((course) => ({ course, kind: "Diploma" })),
    ...shortCourses.map((course) => ({ course, kind: "Short course" })),
  ];
  const shown = single ? courses : courses.slice(0, coursesFilter.preview);
  const more = courses.length > shown.length;

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className={`${styles.section} ${index % 2 ? styles.alt : ""}`}
    >
      <div className={styles.panel}>
        <p className={styles.eyebrow}>{category.eyebrow}</p>
        <h2 id={`${category.id}-title`} className={styles.title}>
          {category.name}
        </h2>
        <p className={styles.description}>{category.description}</p>
        {courses.length > 0 && (
          <p className={styles.stats}>
            {[
              diplomas.length > 0 && `${diplomas.length} ${diplomas.length === 1 ? "diploma" : "diplomas"}`,
              shortCourses.length > 0 && `${shortCourses.length} short ${shortCourses.length === 1 ? "course" : "courses"}`,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        )}
        {single ? (
          <button type="button" className={styles.pill} onClick={onShowAll}>
            {coursesFilter.showAll}
          </button>
        ) : (
          more && (
            <button type="button" className={styles.pill} onClick={() => onSeeAll(category.id)}>
              {coursesFilter.seeAll} <ArrowRightIcon size={14} />
            </button>
          )
        )}
      </div>

      {shown.length > 0 && (
        <div className={styles.grid}>
          {shown.map(({ course, kind }) => (
            <CourseCard key={course.slug} course={course} kind={kind} />
          ))}
        </div>
      )}

      {courses.length === 0 && empty && (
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
