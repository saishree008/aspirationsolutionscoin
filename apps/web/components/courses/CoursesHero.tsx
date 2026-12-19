import { Container } from "@/components/layout/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BookIcon, BriefcaseIcon, CalendarIcon } from "@/components/ui/icons";
import { coursesHero } from "@/content/courses";
import styles from "./CoursesHero.module.css";

/** Navy page banner: site header, centred heading and three facts. */
export function CoursesHero({ courseCount }: { courseCount: number }) {
  const { heading, facts } = coursesHero;
  const items = [
    { icon: <BookIcon />, title: `${courseCount} courses`, subtitle: facts.courses.subtitle },
    { icon: <CalendarIcon />, title: facts.duration.title, subtitle: facts.duration.subtitle },
    { icon: <BriefcaseIcon size={20} />, title: facts.placement.title, subtitle: facts.placement.subtitle },
  ];

  return (
    <section className={styles.hero}>
      <SiteHeader />
      <Container className={styles.body}>
        <p className={styles.eyebrow}>{coursesHero.eyebrow}</p>
        <h1 className={styles.heading}>
          {heading.before}
          <span className={styles.accent}>{heading.accent}</span>
          {heading.after}
        </h1>
        <p className={styles.subline}>{coursesHero.subline}</p>
        <ul className={styles.facts}>
          {items.map((item) => (
            <li key={item.title} className={styles.fact}>
              <span className={styles.factIcon}>{item.icon}</span>
              <span>
                <strong className={styles.factTitle}>{item.title}</strong>
                <span className={styles.factSub}>{item.subtitle}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
