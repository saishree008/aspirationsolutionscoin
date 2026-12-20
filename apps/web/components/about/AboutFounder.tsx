import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { aboutFounder } from "@/content/about";
import styles from "./AboutFounder.module.css";

/** "Meet our founder": portrait beside a short profile. */
export function AboutFounder() {
  const { image } = aboutFounder;
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.photoWrap}>
            <span className={styles.block} aria-hidden="true" />
            <Image
              className={styles.photo}
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              sizes="(max-width: 900px) 70vw, 320px"
              priority
            />
          </div>
          <div>
            <p className={styles.eyebrow}>{aboutFounder.eyebrow}</p>
            <h2 className={styles.name}>{aboutFounder.name}</h2>
            <p className={styles.role}>{aboutFounder.role}</p>
            {aboutFounder.paragraphs.map((p) => (
              <p key={p} className={styles.text}>
                {p}
              </p>
            ))}
            <ul className={styles.tags}>
              {aboutFounder.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a href={aboutFounder.linkedin} target="_blank" rel="noopener" className={styles.link}>
              View LinkedIn profile ›
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
