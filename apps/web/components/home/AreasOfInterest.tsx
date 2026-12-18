import { Container } from "@/components/layout/Container";
import {
  ArrowRightIcon,
  CalculatorIcon,
  ChatIcon,
  CodeIcon,
  DiplomaIcon,
  MonitorIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import headingStyles from "@/components/ui/SectionHeading.module.css";
import { areasSection, type AreaIcon } from "@/content/home";
import styles from "./AreasOfInterest.module.css";

const icons: Record<AreaIcon, typeof ChatIcon> = {
  diploma: DiplomaIcon,
  computer: MonitorIcon,
  finance: CalculatorIcon,
  corporate: UsersIcon,
  code: CodeIcon,
  chat: ChatIcon,
};

/** "Choose your area of interest": category cards plus a free-session card. */
export function AreasOfInterest() {
  const { heading, areas, consultation } = areasSection;
  const ConsultIcon = icons[consultation.icon];

  return (
    <section id="areas" className={styles.section}>
      <Container className={styles.inner}>
        <SectionHeading
          tone="light"
          eyebrow={areasSection.eyebrow}
          before={heading.before}
          accent={heading.accent}
          className={headingStyles.nowrapAccent}
        />
        <p className={styles.subline}>{areasSection.subline}</p>

        <div className={styles.grid}>
          {areas.map((area) => {
            const Icon = icons[area.icon];
            return (
              <a key={area.title} href={area.link.href} className={styles.card}>
                <span className={styles.top}>
                  <span className={styles.icon}>
                    <Icon />
                  </span>
                  <span className={styles.pill}>{area.pill}</span>
                </span>
                <strong className={styles.title}>{area.title}</strong>
                <span className={styles.text}>{area.text}</span>
                <span className={styles.link}>
                  {area.link.label} <ArrowRightIcon size={15} />
                </span>
              </a>
            );
          })}

          <div className={`${styles.card} ${styles.consult}`}>
            <span className={styles.top}>
              <span className={styles.icon}>
                <ConsultIcon />
              </span>
              <span className={styles.pill}>{consultation.pill}</span>
            </span>
            <strong className={styles.title}>{consultation.title}</strong>
            <span className={styles.text}>{consultation.text}</span>
            <a href={consultation.button.href} className={styles.button}>
              {consultation.button.label} <ArrowRightIcon size={15} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
