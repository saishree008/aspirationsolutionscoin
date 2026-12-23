import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { aboutFounder } from "@/content/about";
import { founderSection } from "@/content/home";
import styles from "./FounderSection.module.css";

/**
 * "Meet our founder" (homepage, replaces the team section, Saishree
 * 2026-12-23): photo on a soft offset block, a short note, three
 * credentials and a link to the About page.
 */
export function FounderSection() {
  const { image, name } = aboutFounder;
  return (
    <section className={styles.section} id="founder" aria-labelledby="founder-title">
      <Container className={styles.grid}>
        <div className={styles.photoWrap}>
          <Image
            className={styles.photo}
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            sizes="(max-width: 900px) 80vw, 380px"
          />
        </div>

        <div className={styles.body}>
          <p className={styles.eyebrow}>{founderSection.eyebrow}</p>
          <h2 id="founder-title" className={styles.name}>
            {name}
          </h2>
          <p className={styles.role}>{founderSection.role}</p>
          <p className={styles.note}>{founderSection.note}</p>

          <dl className={styles.credentials}>
            {founderSection.credentials.map((c) => (
              <div key={c.label}>
                <dt>{c.label}</dt>
                <dd>{c.text}</dd>
              </div>
            ))}
          </dl>

          <a href={founderSection.link.href} className={styles.link}>
            {founderSection.link.label} <ArrowRightIcon size={16} />
          </a>
        </div>
      </Container>
    </section>
  );
}
