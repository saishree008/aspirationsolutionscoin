import { Container } from "@/components/layout/Container";
import {
  ArrowRightIcon,
  BriefcaseGrowthIcon,
  GraduationCapIcon,
  TeamIcon,
} from "@/components/ui/icons";
import { offerSection, type OfferIcon } from "@/content/home";
import styles from "./WhatWeOffer.module.css";

const icons: Record<OfferIcon, typeof TeamIcon> = {
  student: GraduationCapIcon,
  professional: BriefcaseGrowthIcon,
  team: TeamIcon,
};

/**
 * "Our programs", from Saishree's picture (2026-12-21): heading on top,
 * three cards (one per audience) and an advisor link, on the dark band.
 */
export function WhatWeOffer() {
  return (
    <section className={styles.section} id="offer">
      <Container className={styles.inner}>
        <p className={styles.eyebrow}>{offerSection.eyebrow}</p>
        <h2 className={styles.heading}>{offerSection.heading}</h2>
        <p className={styles.lead}>{offerSection.text}</p>

        <ul className={styles.cards}>
          {offerSection.items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} className={styles.card}>
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={34} />
                </span>
                <p className={styles.audience}>{item.audience}</p>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.text}>{item.text}</p>
                <a href={item.link.href} className={styles.link}>
                  {item.link.label} <ArrowRightIcon size={15} />
                </a>
              </li>
            );
          })}
        </ul>

        <a href={offerSection.more.href} className={styles.more}>
          {offerSection.more.label} <ArrowRightIcon size={15} />
        </a>
      </Container>
    </section>
  );
}
