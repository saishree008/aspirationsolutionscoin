import { Container } from "@/components/layout/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { shortCourses } from "@/content/home";
import styles from "./ShortCourses.module.css";

/** One-month courses ("Falling behind at work?"): grid of white course tiles. */
export function ShortCourses() {
  const { heading, text, allLink, courses } = shortCourses;

  return (
    <section id="short-courses" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.head}>
          <div>
            <h2 className={styles.heading}>
              {heading.before}
              <span className={styles.accent}>{heading.accent}</span>
            </h2>
            <p className={styles.text}>{text}</p>
          </div>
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
