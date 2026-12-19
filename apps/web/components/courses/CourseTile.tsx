import { ArrowDownIcon, ArrowRightIcon, ClockIcon } from "@/components/ui/icons";
import { courseActions, type Course } from "@/content/courses";
import styles from "./CourseTile.module.css";

/** White course tile with soft shadow, as in the homepage one-month courses. */
export function CourseTile({ course }: { course: Course }) {
  return (
    <article className={styles.tile}>
      <h3 className={styles.title}>{course.title}</h3>
      <p className={styles.meta}>
        <ClockIcon />
        {course.duration} · {course.mode}
      </p>
      <p className={styles.summary}>{course.summary}</p>
      <div className={styles.actions}>
        <a className={styles.enquire} href={courseActions.enquire.href}>
          {courseActions.enquire.label} <ArrowRightIcon size={14} />
        </a>
        {course.syllabusUrl && (
          <a className={styles.syllabus} href={course.syllabusUrl} target="_blank" rel="noopener noreferrer">
            {courseActions.syllabus.label} <ArrowDownIcon size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
