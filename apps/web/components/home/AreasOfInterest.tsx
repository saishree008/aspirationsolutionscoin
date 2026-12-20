import { Container } from "@/components/layout/Container";
import {
  ArrowRightIcon,
  ChipIcon,
  CodeIcon,
  LedgerIcon,
  MegaphoneIcon,
  MonitorIcon,
  PenIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { areasSection, type AreaIcon } from "@/content/home";
import styles from "./AreasOfInterest.module.css";

const icons: Record<AreaIcon, typeof CodeIcon> = {
  code: CodeIcon,
  ai: ChipIcon,
  marketing: MegaphoneIcon,
  steno: PenIcon,
  accounting: LedgerIcon,
  computer: MonitorIcon,
  corporate: UsersIcon,
};

/**
 * "Areas of learning": heading + deep blue corporate card on the left,
 * numbered list of skill areas on the right (Saishree 2026-12-21).
 */
export function AreasOfInterest() {
  const { heading, areas, corporate } = areasSection;
  const CorporateIcon = icons[corporate.icon];

  return (
    <section id="areas" className={styles.section}>
      <Container className={`${styles.inner} ${styles.layout}`}>
        <div className={styles.aside}>
          <SectionHeading
            tone="light"
            eyebrow={areasSection.eyebrow}
            before={heading.before}
            accent={heading.accent}
            className={styles.heading}
          />
          <p className={styles.subline}>{areasSection.subline}</p>

          <a href={corporate.link.href} className={styles.corporate}>
            <span className={styles.corporateIcon}>
              <CorporateIcon size={22} />
            </span>
            <strong className={styles.corporateTitle}>{corporate.title}</strong>
            <span className={styles.corporateText}>{corporate.text}</span>
            <span className={styles.corporateLink}>
              {corporate.link.label} <ArrowRightIcon size={15} />
            </span>
          </a>
        </div>

        <ol className={styles.list}>
          {areas.map((area, i) => {
            const Icon = icons[area.icon];
            return (
              <li key={area.title}>
                <a href={area.href} className={styles.row}>
                  <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.icon}>
                    <Icon size={20} />
                  </span>
                  <span>
                    <strong className={styles.title}>{area.title}</strong>
                    <span className={styles.text}>{area.text}</span>
                  </span>
                  <span className={styles.arrow}>
                    <ArrowRightIcon size={16} />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
