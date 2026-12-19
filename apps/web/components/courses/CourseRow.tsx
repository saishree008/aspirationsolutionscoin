import { ArrowRightIcon } from "@/components/ui/icons";
import { courseActions, type CategoryIcon, type Course } from "@/content/courses";
import { CourseIcon } from "./CourseIcon";
import styles from "./CourseRow.module.css";

/** One short course per row: icon, title, duration and topics, links. */
export function CourseRow({ course, icon }: { course: Course; icon: CategoryIcon }) {
  return (
    <article className={styles.row}>
      <span className={styles.icon}>
        <CourseIcon icon={icon} size={18} />
      </span>
      <div className={styles.text}>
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
            {courseActions.rowSyllabus.label} <ArrowRightIcon size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
