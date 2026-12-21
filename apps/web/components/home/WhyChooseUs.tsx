import { Container } from "@/components/layout/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { whySection } from "@/content/home";
import styles from "./WhyChooseUs.module.css";

/**
 * "Why choose Aspiration Solutions". Saishree 2026-12-21: back on the dark
 * blue band, minimal: heading on the left, four numbered points on the
 * right separated by thin lines. No cards, icons or pills.
 */
export function WhyChooseUs() {
  const { heading } = whySection;

  return (
    <section id="why" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{whySection.eyebrow}</p>
          <h2 className={styles.heading}>
            {heading.before.trim()}
            <span className={styles.accent}>{heading.accent}</span>
          </h2>
          <p className={styles.subline}>{whySection.subline}</p>
          <p className={styles.facts}>{whySection.badge.join("  ·  ")}</p>
          <a href={whySection.link.href} className={styles.link}>
            {whySection.link.label} <ArrowRightIcon size={16} />
          </a>
        </div>

        <ol className={styles.points}>
          {whySection.points.map((point, i) => (
            <li key={point.title} className={styles.point}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.title}>{point.title}</h3>
              <p className={styles.text}>{point.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
