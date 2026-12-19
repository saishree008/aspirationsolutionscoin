import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutBeyond } from "@/content/about";
import styles from "./AboutBeyond.module.css";

/** Navy band: sessions for professionals and training for companies. */
export function AboutBeyond() {
  const { heading, image, cta } = aboutBeyond;
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.photo}>
            <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div>
            <SectionHeading tone="dark" eyebrow={aboutBeyond.eyebrow} before={heading.before} accent={heading.accent} />
            {aboutBeyond.paragraphs.map((p) => (
              <p key={p} className={styles.text}>
                {p}
              </p>
            ))}
            <a href={cta.href} className={styles.button}>
              {cta.label}
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
