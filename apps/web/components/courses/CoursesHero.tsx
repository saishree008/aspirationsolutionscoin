import { Container } from "@/components/layout/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ArrowRightIcon } from "@/components/ui/icons";
import { coursesHero } from "@/content/courses";
import { CourseIcon } from "./CourseIcon";
import styles from "./CoursesHero.module.css";

/**
 * Deep blue page banner: site header, then heading + facts on the left and
 * the areas of learning as tiles on the right (Saishree 2026-12-21).
 */
export function CoursesHero({ courseCount }: { courseCount: number }) {
  const { heading, facts, areas, corporate } = coursesHero;
  const factItems = [
    { title: `${courseCount} courses`, subtitle: facts.courses.subtitle },
    facts.duration,
    facts.placement,
  ];

  return (
    <section id="top" className={styles.hero}>
      <SiteHeader />
      <Container className={styles.body}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{coursesHero.eyebrow}</p>
          <h1 className={styles.heading}>
            {heading.before}
            <span className={styles.accent}>{heading.accent}</span>
            {heading.after}
          </h1>
          <p className={styles.subline}>{coursesHero.subline}</p>
          <ul className={styles.facts}>
            {factItems.map((fact) => (
              <li key={fact.title}>
                <strong>{fact.title}</strong> · {fact.subtitle}
              </li>
            ))}
          </ul>
        </div>

        <div id="areas" className={styles.areas}>
          {areas.map((area) => {
            return (
              <a key={area.title} href={area.href} className={styles.tile}>
                <span className={styles.icon}>
                  <CourseIcon icon={area.icon} size={20} />
                </span>
                <span>
                  <strong className={styles.tileTitle}>{area.title}</strong>
                  <span className={styles.tileText}>{area.text}</span>
                </span>
              </a>
            );
          })}

          <a href={corporate.link.href} className={`${styles.tile} ${styles.corporate}`}>
            <span className={styles.icon}>
              <CourseIcon icon={corporate.icon} size={20} />
            </span>
            <span>
              <strong className={styles.tileTitle}>{corporate.title}</strong>
              <span className={styles.tileText}>{corporate.text}</span>
            </span>
            <span className={styles.corporateLink}>
              {corporate.link.label} <ArrowRightIcon size={15} />
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
