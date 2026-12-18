import { Container } from "@/components/layout/Container";
import { BriefcaseIcon, ClockIcon, MentorIcon, MonitorCheckIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import headingStyles from "@/components/ui/SectionHeading.module.css";
import { whySection, type WhyIcon } from "@/content/home";
import styles from "./WhyChooseUs.module.css";

const icons: Record<WhyIcon, typeof ClockIcon> = {
  practical: MonitorCheckIcon,
  mentor: MentorIcon,
  placement: BriefcaseIcon,
  schedule: ClockIcon,
};

/** Dark band with four glowing circles, one per reason to choose us. */
export function WhyChooseUs() {
  const { heading } = whySection;

  return (
    <section id="why" className={styles.section}>
      <span aria-hidden="true" className={`${styles.ring} ${styles.ringSmall}`} />
      <span aria-hidden="true" className={`${styles.ring} ${styles.ringLarge}`} />
      <Container className={styles.inner}>
        <div className={styles.head}>
          <SectionHeading
            tone="dark"
            eyebrow={whySection.eyebrow}
            before={heading.before}
            accent={heading.accent}
            className={headingStyles.nowrapAccent}
          />
          <p className={styles.subline}>{whySection.subline}</p>
        </div>

        <div className={styles.circles}>
          {whySection.points.map((point) => {
            const Icon = icons[point.icon];
            return (
              <div key={point.title} className={`${styles.circle} ${point.highlighted ? styles.on : ""}`}>
                <div className={styles.content}>
                  <span className={styles.icon}>
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                  <strong className={styles.title}>{point.title}</strong>
                  <span className={styles.text}>{point.text}</span>
                  <span className={styles.pill}>{point.pill}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
