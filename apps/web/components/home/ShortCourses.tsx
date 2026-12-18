import { Container } from "@/components/layout/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { shortCourses } from "@/content/home";
import styles from "./ShortCourses.module.css";

/** "Upskill fast with one-month courses": grid of white course tiles. */
export function ShortCourses() {
  const { heading, allLink, courses } = shortCourses;

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.head}>
          <h2 className={styles.heading}>
            {heading.before}
            <span className={styles.accent}>{heading.accent}</span>
          </h2>
          <a href={allLink.href} className={styles.allLink}>
            {allLink.label} <ArrowRightIcon />
          </a>
        </div>
        <div className={styles.grid}>
          {courses.map((course) => (
            <a key={course.title} href={course.href} className={styles.tile}>
              <span>
                <strong className={styles.tileTitle}>{course.title}</strong>
                <span className={styles.tileMeta}>{course.meta}</span>
              </span>
              <i className={styles.tileArrow}>
                <ArrowRightIcon />
              </i>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
