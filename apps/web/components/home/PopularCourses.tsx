import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ArrowDownIcon, ArrowRightIcon, ClockIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { popularCourses } from "@/content/home";
import styles from "./PopularCourses.module.css";

/** Navy band with the diploma course cards (swipe row on phones). */
export function PopularCourses() {
  const { heading, allCourses, courses } = popularCourses;

  return (
    <section id="courses" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.head}>
          <SectionHeading
            tone="dark"
            eyebrow={popularCourses.eyebrow}
            before={heading.before}
            accent={heading.accent}
          />
          <a href={allCourses.href} className={styles.allLink}>
            {allCourses.label} <ArrowRightIcon size={15} />
          </a>
        </div>

        <div className={styles.grid}>
          {courses.map((course) => (
            <article key={course.title} className={styles.card}>
              <div className={styles.photo}>
                <Image
                  src={course.image.src}
                  alt=""
                  width={course.image.width}
                  height={course.image.height}
                  sizes="(max-width: 640px) 84vw, (max-width: 1080px) 50vw, 380px"
                  quality={85}
                />
                <span className={styles.badge}>{course.mode}</span>
              </div>
              <div className={styles.body}>
                <h3 className={styles.title}>{course.title}</h3>
                <div className={styles.meta}>
                  <span>
                    <ClockIcon />
                    {course.duration}
                  </span>
                </div>
                <div className={styles.actions}>
                  <a className={styles.primary} href={course.courseHref}>
                    View course <ArrowRightIcon />
                  </a>
                  <a className={styles.secondary} href={course.syllabusHref}>
                    Syllabus <ArrowDownIcon />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
