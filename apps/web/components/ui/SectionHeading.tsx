import styles from "./SectionHeading.module.css";

type Props = {
  eyebrow: string;
  /** Heading text before the accent word(s). */
  before: string;
  /** Word(s) shown in the accent colour. */
  accent: string;
  /** Text after the accent, if any. */
  after?: string;
  tone: "dark" | "light";
  className?: string;
};

/** Eyebrow + serif heading with an accent word, as used across the site. */
export function SectionHeading({ eyebrow, before, accent, after = "", tone, className = "" }: Props) {
  return (
    <div className={`${styles[tone]} ${className}`.trim()}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.heading}>
        {before}
        <span className={styles.accent}>{accent}</span>
        {after}
      </h2>
    </div>
  );
}
