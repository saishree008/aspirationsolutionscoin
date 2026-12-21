import { ArrowRightIcon } from "@/components/ui/icons";
import { courseActions, type Course } from "@/content/courses";
import styles from "./CourseRow.module.css";

/** One 1-month course in the list: title, duration + topics, links. */
export function CourseRow({ course }: { course: Course }) {
  return (
    <article className={styles.row}>
      <div>
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.meta}>
          {course.duration} · {course.summary}
        </p>
      </div>
      <div className={styles.links}>
        <a className={styles.enquire} href={courseActions.enquire.href}>
          {courseActions.enquire.label}
        </a>
        {course.syllabusUrl && (
          <a className={styles.syllabus} href={course.syllabusUrl} target="_blank" rel="noopener noreferrer">
            {courseActions.syllabus.label} <ArrowRightIcon size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
