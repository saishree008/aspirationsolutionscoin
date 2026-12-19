import { ArrowDownIcon, ArrowRightIcon } from "@/components/ui/icons";
import { courseActions, type Course } from "@/content/courses";
import styles from "./DiplomaCard.module.css";

/** White diploma card: title, duration and mode tags, topics, two buttons. */
export function DiplomaCard({ course }: { course: Course }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{course.title}</h3>
      <p className={styles.tags}>
        <span className={styles.tag}>{course.duration}</span>
        <span className={styles.tag}>{course.mode}</span>
      </p>
      <p className={styles.summary}>{course.summary}</p>
      <div className={styles.actions}>
        <a className={styles.primary} href={courseActions.enquire.href}>
          {courseActions.enquire.label} <ArrowRightIcon size={14} />
        </a>
        {course.syllabusUrl && (
          <a className={styles.secondary} href={course.syllabusUrl} target="_blank" rel="noopener noreferrer">
            {courseActions.syllabus.label} <ArrowDownIcon size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
