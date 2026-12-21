import { ArrowRightIcon } from "@/components/ui/icons";
import { courseActions, type Course } from "@/content/courses";
import styles from "./CourseCard.module.css";

/** White course card: type · duration, title, topics, links. */
export function CourseCard({ course, kind }: { course: Course; kind: string }) {
  return (
    <article className={styles.card}>
      <p className={styles.eyebrow}>
        {kind} · {course.duration}
      </p>
      <h3 className={styles.title}>{course.title}</h3>
      <p className={styles.summary}>{course.summary}</p>
      <div className={styles.links}>
        {course.syllabusUrl && (
          <a className={styles.primary} href={course.syllabusUrl} target="_blank" rel="noopener noreferrer">
            {courseActions.card.syllabus} <ArrowRightIcon size={14} />
          </a>
        )}
        <a className={styles.secondary} href={courseActions.enquire.href}>
          {courseActions.card.enquire}
        </a>
      </div>
    </article>
  );
}
