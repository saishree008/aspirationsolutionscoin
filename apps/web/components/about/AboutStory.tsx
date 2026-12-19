import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { CheckIcon } from "@/components/ui/icons";
import { aboutFacts, aboutMission } from "@/content/about";
import { site } from "@/content/site";
import styles from "./AboutStory.module.css";

/** "Our mission": text beside a photo, then one row of numbers. */
export function AboutStory() {
  const { image } = aboutMission;
  const { score, reviews } = site.googleRating;
  const facts = [
    aboutFacts.careers,
    { title: `${score} \u2605`, subtitle: `Google rating (${reviews} reviews)` },
    aboutFacts.hrdf,
    aboutFacts.iso,
  ];

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <p className={styles.eyebrow}>{aboutMission.eyebrow}</p>
            <h2 className={styles.heading}>{aboutMission.heading}</h2>
            {aboutMission.paragraphs.map((p) => (
              <p key={p} className={styles.text}>
                {p}
              </p>
            ))}
            <ul className={styles.ticks}>
              {aboutMission.ticks.map((t) => (
                <li key={t}>
                  <CheckIcon />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.photoWrap}>
            <span className={styles.block} aria-hidden="true" />
            <div className={styles.photo}>
              <Image
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <span className={styles.label}>
                <CheckIcon size={12} />
                {image.label}
              </span>
            </div>
          </div>
        </div>

        <ul className={styles.facts}>
          {facts.map((f) => (
            <li key={f.subtitle} className={styles.fact}>
              <strong className={styles.factTitle}>{f.title}</strong>
              <span className={styles.factSub}>{f.subtitle}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
