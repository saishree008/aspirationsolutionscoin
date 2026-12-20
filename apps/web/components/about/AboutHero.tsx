import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ArrowRightIcon, GoogleGIcon } from "@/components/ui/icons";
import { aboutHero } from "@/content/about";
import { site } from "@/content/site";
import styles from "./AboutHero.module.css";

/**
 * About banner, laid out like Saishree's reference picture: text and two
 * buttons on the left, a photo on the right with a small rating card.
 */
export function AboutHero() {
  const { headingLines, image } = aboutHero;
  const { score, reviews } = site.googleRating;
  return (
    <section className={styles.hero}>
      <div className={styles.photo}>
        <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 900px) 100vw, 60vw" />
      </div>
      <div className={styles.fade} aria-hidden="true" />
      <SiteHeader />
      <Container className={styles.body}>
        <div className={styles.copy}>
          <h1 className={styles.heading}>
            {headingLines[0]}
            <span className={styles.accent}>{headingLines[1]}</span>
          </h1>
          <p className={styles.subline}>{aboutHero.subline}</p>
          <div className={styles.buttons}>
            <a href={aboutHero.primary.href} className={styles.primary}>
              {aboutHero.primary.label}
              <ArrowRightIcon />
            </a>
            <a href={aboutHero.secondary.href} className={styles.secondary}>
              {aboutHero.secondary.label}
            </a>
          </div>
          <p className={styles.note}>{aboutHero.note}</p>
        </div>
        <a href={site.googleProfileUrl} target="_blank" rel="noopener" className={styles.rating}>
          <span className={styles.ratingTop}>
            <strong>{score}</strong>
            <span className={styles.stars}>★★★★★</span>
          </span>
          <span className={styles.ratingSub}>
            <GoogleGIcon size={14} aria-label="Google" aria-hidden={undefined} />
            {reviews} Google reviews
          </span>
        </a>
      </Container>
    </section>
  );
}
