import Image from "next/image";
import { ArrowDownIcon, ArrowRightIcon, ClockIcon } from "@/components/ui/icons";
import { courseActions, type Course } from "@/content/courses";
import styles from "./DiplomaCard.module.css";

/** Navy diploma card with photo, as in the homepage diplomas band. */
export function DiplomaCard({ course }: { course: Course }) {
  return (
    <article className={styles.card}>
      {course.image && (
        <div className={styles.photo}>
          <Image
            src={course.image.src}
            alt=""
            width={course.image.width}
            height={course.image.height}
            sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 520px"
            quality={85}
          />
          <span className={styles.badge}>{course.mode}</span>
        </div>
      )}
      <div className={styles.body}>
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.meta}>
          <ClockIcon />
          {course.duration}
        </p>
        <p className={styles.summary}>{course.summary}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={courseActions.enquire.href}>
            {courseActions.enquire.label} <ArrowRightIcon />
          </a>
          {course.syllabusUrl && (
            <a className={styles.secondary} href={course.syllabusUrl} target="_blank" rel="noopener noreferrer">
              {courseActions.syllabus.label} <ArrowDownIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
