import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutFacts, aboutStory } from "@/content/about";
import { site } from "@/content/site";
import styles from "./AboutStory.module.css";

/** "Who we are": text beside a photo, then a row of four facts. */
export function AboutStory() {
  const { heading, image } = aboutStory;
  const { score, reviews } = site.googleRating;
  const facts = [
    aboutFacts.careers,
    { title: `${score} \u2605`, subtitle: `Google rating, ${reviews} reviews` },
    aboutFacts.iso,
    aboutFacts.hrdf,
  ];

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <SectionHeading tone="light" eyebrow={aboutStory.eyebrow} before={heading.before} accent={heading.accent} />
            {aboutStory.paragraphs.map((p) => (
              <p key={p} className={styles.text}>
                {p}
              </p>
            ))}
          </div>
          <div className={styles.photo}>
            <Image
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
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
