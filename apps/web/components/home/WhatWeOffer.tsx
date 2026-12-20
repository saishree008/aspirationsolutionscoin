import { Container } from "@/components/layout/Container";
import { ArrowRightIcon, BookIcon, CheckIcon, DiplomaIcon } from "@/components/ui/icons";
import { offerSection } from "@/content/home";
import { courseCategories } from "@/content/courses";
import styles from "./WhatWeOffer.module.css";

/** Course titles of some categories, without repeats. */
function titles(ids: string[]) {
  const names = courseCategories.filter((c) => ids.includes(c.id)).flatMap((c) => c.courses.map((x) => x.title));
  return [...new Set(names)];
}

/** Diplomas with their durations; one diploma runs as 3 or 6 months. */
function diplomasWithDuration() {
  const byTitle = new Map<string, string[]>();
  for (const c of courseCategories.find((x) => x.id === "diplomas")?.courses ?? []) {
    byTitle.set(c.title, [...(byTitle.get(c.title) ?? []), c.duration]);
  }
  return [...byTitle].map(([title, d]) => ({
    title,
    duration: d.length > 1 ? d.map((x) => x.replace(" months", "")).join(" or ") + " months" : d[0],
  }));
}

/**
 * "What we offer": two panels, diplomas (blue) and 1-month courses
 * (white), each listing the real course names from content/courses.ts.
 */
export function WhatWeOffer() {
  const { diplomas, short } = offerSection;
  const diplomaList = diplomasWithDuration();
  const computer = titles(["computer-skills"]);
  // "Diploma in" is dropped here: these are the 1-month versions.
  const finance = titles(["finance-and-accounting"]).map((n) => n.replace(/^Diploma in /, ""));

  return (
    <section className={styles.section} id="offer">
      <Container className={styles.inner}>
        <div className={styles.head}>
          <p className={styles.eyebrow}>{offerSection.eyebrow}</p>
          <h2 className={styles.heading}>{offerSection.heading}</h2>
          <p className={styles.subline}>{offerSection.subline}</p>
        </div>

        <div className={styles.grid}>
          <article className={`${styles.panel} ${styles.dark}`}>
            <div className={styles.top}>
              <span className={styles.icon}>
                <DiplomaIcon size={24} />
              </span>
              <span className={styles.tag}>{diplomas.tag}</span>
            </div>
            <h3 className={styles.title}>{diplomas.title}</h3>
            <p className={styles.text}>{diplomas.text}</p>
            <ul className={styles.list}>
              {diplomaList.map((d) => (
                <li key={d.title}>
                  <CheckIcon />
                  <span className={styles.itemName}>{d.title}</span>
                  <span className={styles.itemMeta}>{d.duration}</span>
                </li>
              ))}
            </ul>
            <a href={diplomas.cta.href} className={styles.cta}>
              {diplomas.cta.label} <ArrowRightIcon size={15} />
            </a>
          </article>

          <article className={styles.panel}>
            <div className={styles.top}>
              <span className={styles.icon}>
                <BookIcon size={24} />
              </span>
              <span className={styles.tag}>{short.tag}</span>
            </div>
            <h3 className={styles.title}>{short.title}</h3>
            <p className={styles.text}>{short.text}</p>
            <p className={styles.group}>Computer skills</p>
            <ul className={styles.chips}>
              {computer.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className={styles.group}>Accounting and tax</p>
            <ul className={styles.chips}>
              {finance.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <a href={short.cta.href} className={styles.cta}>
              {short.cta.label} <ArrowRightIcon size={15} />
            </a>
          </article>
        </div>
      </Container>
    </section>
  );
}
