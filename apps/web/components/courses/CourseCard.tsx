import { ArrowRightIcon } from "@/components/ui/icons";
import { courseActions, type Course } from "@/content/courses";
import styles from "./CourseCard.module.css";

/**
 * White course card (Canva card style, 2026-12-21). Same text as before:
 * diplomas show "Diploma · duration", Enquire + Syllabus; 1-month courses
 * show the duration, Enquire + View syllabus.
 */
export function CourseCard({ course, diploma }: { course: Course; diploma: boolean }) {
  const syllabus = diploma ? courseActions.syllabus.label : courseActions.rowSyllabus.label;
  return (
    <article className={styles.card}>
      <p className={styles.eyebrow}>{diploma ? `Diploma · ${course.duration}` : course.duration}</p>
      <h3 className={styles.title}>{course.title}</h3>
      <p className={styles.summary}>{course.summary}</p>
      <div className={styles.links}>
        {course.syllabusUrl && (
          <a className={styles.primary} href={course.syllabusUrl} target="_blank" rel="noopener noreferrer">
            {syllabus} <ArrowRightIcon size={14} />
          </a>
        )}
        <a className={styles.secondary} href={courseActions.enquire.href}>
          {courseActions.enquire.label}
        </a>
      </div>
    </article>
  );
}
