import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ArrowRightIcon } from "@/components/ui/icons";
import { aboutHero } from "@/content/about";
import styles from "./AboutHero.module.css";

/**
 * About banner, from Saishree's picture (2026-12-20): dark burgundy on the
 * left with eyebrow, heading, text and one button; the photo fills the
 * right half and fades into the burgundy.
 */
export function AboutHero() {
  const { eyebrow, headingLines, image } = aboutHero;
  return (
    <section className={styles.hero}>
      <div className={styles.photo}>
        <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 900px) 100vw, 55vw" />
      </div>
      <div className={styles.fade} aria-hidden="true" />
      <SiteHeader />
      <Container className={styles.body}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.heading}>
            {headingLines[0]}
            <span className={styles.accent}>{headingLines[1]}</span>
          </h1>
          <p className={styles.subline}>{aboutHero.subline}</p>
          <a href={aboutHero.primary.href} className={styles.primary}>
            {aboutHero.primary.label}
            <ArrowRightIcon />
          </a>
        </div>
      </Container>
    </section>
  );
}
