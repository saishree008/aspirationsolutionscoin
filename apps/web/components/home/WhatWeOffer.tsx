import { Container } from "@/components/layout/Container";
import { offerSection, type OfferIcon } from "@/content/home";
import styles from "./WhatWeOffer.module.css";

const stroke = {
  width: 40,
  height: 40,
  viewBox: "0 0 40 40",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* Line icons drawn to match the picture. */
const icons: Record<OfferIcon, React.ReactNode> = {
  student: (
    <svg {...stroke}>
      <path d="M4 14l14-6 14 6-14 6-14-6z" />
      <path d="M10 17v7c0 2 3.5 4 8 4" />
      <path d="M32 14v6" />
      <path d="M21 33l5-5 3 3 6-6" />
      <path d="M31 25h4v4" />
    </svg>
  ),
  professional: (
    <svg {...stroke}>
      <circle cx="13" cy="13" r="8" />
      <path d="M13 8.5V13l3 2" />
      <path d="M14 34h5v-5h5v-5h5v-5h5" />
    </svg>
  ),
  team: (
    <svg {...stroke}>
      <circle cx="20" cy="7" r="3.2" />
      <path d="M20 12v6M20 18l-9 6M20 18l9 6" />
      <circle cx="10" cy="26" r="3.2" />
      <circle cx="30" cy="26" r="3.2" />
      <path d="M4 36c0-3.3 2.7-5 6-5s6 1.7 6 5M24 36c0-3.3 2.7-5 6-5s6 1.7 6 5" />
    </svg>
  ),
};

/**
 * "Our programs", as in Saishree's picture (2026-12-21): eyebrow,
 * heading and lead on the left, three white cards, two shared buttons below.
 */
export function WhatWeOffer() {
  return (
    <section className={styles.section} id="offer">
      <Container className={styles.inner}>
        <p className={styles.eyebrow}>{offerSection.eyebrow}</p>
        <h2 className={styles.heading}>
          {offerSection.heading.before}{" "}
          <span className={styles.accent}>{offerSection.heading.accent}</span>
        </h2>
        <p className={styles.lead}>{offerSection.text}</p>

        <ul className={styles.cards}>
          {offerSection.items.map((item) => (
            <li key={item.title} className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                {icons[item.icon]}
              </span>
              <p className={styles.audience}>{item.audience}</p>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.text}>{item.text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a href={offerSection.actions.primary.href} className={styles.primary}>
            {offerSection.actions.primary.label} <span aria-hidden="true">&rarr;</span>
          </a>
          <a href={offerSection.actions.secondary.href} className={styles.secondary}>
            {offerSection.actions.secondary.label} <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
