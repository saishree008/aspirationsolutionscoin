import { Container } from "@/components/layout/Container";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  ClockIcon,
  MentorIcon,
  MonitorCheckIcon,
  ShieldCheckIcon,
} from "@/components/ui/icons";
import { whySection, type WhyIcon } from "@/content/home";
import styles from "./WhyChooseUs.module.css";

const icons: Record<WhyIcon, typeof ClockIcon> = {
  practical: MonitorCheckIcon,
  mentor: MentorIcon,
  placement: BriefcaseIcon,
  schedule: ClockIcon,
};

/**
 * "Why choose Aspiration Solutions", from Saishree's picture (2026-12-20):
 * a 2x2 grid of numbered cards on the left, heading, badge and link on
 * the right, soft rings behind.
 */
export function WhyChooseUs() {
  const { heading } = whySection;

  return (
    <section id="why" className={styles.section}>
      <span aria-hidden="true" className={`${styles.ring} ${styles.ring1}`} />
      <span aria-hidden="true" className={`${styles.ring} ${styles.ring2}`} />
      <span aria-hidden="true" className={`${styles.ring} ${styles.ring3}`} />
      <Container className={styles.inner}>
        <ol className={styles.cards}>
          {whySection.points.map((point, i) => {
            const Icon = icons[point.icon];
            return (
              <li key={point.title} className={`${styles.card} ${point.highlighted ? styles.on : ""}`}>
                <span className={styles.tag}>
                  {String(i + 1).padStart(2, "0")} • {point.tag}
                </span>
                <span className={styles.icon}>
                  <Icon size={26} strokeWidth={1.7} />
                </span>
                <h3 className={styles.title}>{point.title}</h3>
                <p className={styles.text}>{point.text}</p>
                <span className={styles.pill}>{point.pill}</span>
              </li>
            );
          })}
        </ol>

        <div className={styles.copy}>
          <span className={styles.eyebrow}>{whySection.eyebrow}</span>
          <h2 className={styles.heading}>
            {heading.before.trim()}
            <span className={styles.accent}>{heading.accent}</span>
          </h2>
          <p className={styles.subline}>{whySection.subline}</p>
          <p className={styles.badge}>
            <ShieldCheckIcon size={18} />
            {whySection.badge.map((b, i) => (
              <span key={b} className={styles.badgeItem}>
                {i > 0 && <span className={styles.dot} aria-hidden="true">•</span>}
                {b}
              </span>
            ))}
          </p>
          <a href={whySection.link.href} className={styles.link}>
            {whySection.link.label} <ArrowRightIcon size={16} />
          </a>
        </div>
      </Container>
    </section>
  );
}
