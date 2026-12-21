import { Container } from "@/components/layout/Container";
import { quoteBand } from "@/content/home";
import styles from "./QuoteBand.module.css";

/** Small quote section under the trust bar (Saishree 2026-12-21). */
export function QuoteBand() {
  return (
    <section className={styles.section} aria-label="Our belief">
      <Container className={styles.inner}>
        <h2 className={styles.heading}>{quoteBand.heading}</h2>
        <p className={styles.subtitle}>{quoteBand.subtitle}</p>
      </Container>
    </section>
  );
}
