import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutApproach } from "@/content/about";
import styles from "./AboutApproach.module.css";

/** "Learn. Practice. Grow.": three numbered points on the light grey band. */
export function AboutApproach() {
  const { heading, points } = aboutApproach;
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <SectionHeading tone="light" eyebrow={aboutApproach.eyebrow} before={heading.before} accent={heading.accent} />
        <ol className={styles.points}>
          {points.map((p, i) => (
            <li key={p.title} className={styles.point}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.text}>{p.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
