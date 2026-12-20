import { ArrowRightIcon, BookIcon, DiplomaIcon, UsersIcon } from "@/components/ui/icons";
import { offerSection, type OfferIcon } from "@/content/home";
import styles from "./WhatWeOffer.module.css";

const icons: Record<OfferIcon, React.ReactNode> = {
  diploma: <DiplomaIcon size={26} />,
  module: <BookIcon size={26} />,
  corporate: <UsersIcon size={26} />,
};

/**
 * "What we offer", from Saishree's picture (2026-12-20): three program
 * rows on a light background, and a deep blue panel on the right that
 * runs to the edge of the screen.
 */
export function WhatWeOffer() {
  return (
    <section className={styles.section} id="offer">
      <div className={styles.list}>
        <ul className={styles.items}>
          {offerSection.items.map((item) => (
            <li key={item.title} className={styles.item}>
              <span className={styles.icon} aria-hidden="true">
                {icons[item.icon]}
              </span>
              <div className={styles.copy}>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.text}>{item.text}</p>
              </div>
              <a href={item.link.href} className={styles.link}>
                {item.link.label} <ArrowRightIcon size={15} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.panel}>
        <span aria-hidden="true" className={styles.sparkle}>✦</span>
        <p className={styles.eyebrow}>{offerSection.eyebrow}</p>
        <h2 className={styles.heading}>{offerSection.heading}</h2>
        <p className={styles.panelText}>{offerSection.text}</p>
        <a href={offerSection.cta.href} className={styles.cta}>
          {offerSection.cta.label} <ArrowRightIcon size={16} />
        </a>
      </div>
    </section>
  );
}
