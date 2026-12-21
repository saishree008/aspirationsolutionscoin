import { courseActions, type Course } from "@/content/courses";
import styles from "./DiplomaCard.module.css";

/** Wide diploma card: deep blue duration badge, title, topics, buttons. */
export function DiplomaCard({ course }: { course: Course }) {
  const [amount, unit] = course.duration.split(" ");
  return (
    <article className={styles.card}>
      <span className={styles.badge}>
        <strong>{amount}</strong>
        <span>{unit}</span>
      </span>
      <div className={styles.body}>
        <span className={styles.tag}>Diploma</span>
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.summary}>{course.summary}</p>
      </div>
      <div className={styles.actions}>
        <a className={styles.primary} href={courseActions.enquire.href}>
          {courseActions.enquire.label}
        </a>
        {course.syllabusUrl && (
          <a className={styles.secondary} href={course.syllabusUrl} target="_blank" rel="noopener noreferrer">
            {courseActions.syllabus.label}
          </a>
        )}
      </div>
    </article>
  );
}
