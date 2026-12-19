import { Container } from "@/components/layout/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { aboutHero } from "@/content/about";
// Same navy banner as the Courses page, so the two pages match.
import styles from "@/components/courses/CoursesHero.module.css";
import own from "./AboutHero.module.css";

/** Navy page banner: site header, centred heading and one line of text. */
export function AboutHero() {
  const { heading } = aboutHero;
  return (
    <section className={styles.hero}>
      <SiteHeader />
      <Container className={styles.body}>
        <p className={styles.eyebrow}>{aboutHero.eyebrow}</p>
        <h1 className={`${styles.heading} ${own.heading}`}>
          {heading.before}
          <span className={styles.accent}>{heading.accent}</span>
          {heading.after}
        </h1>
        <p className={styles.subline}>{aboutHero.subline}</p>
      </Container>
    </section>
  );
}
