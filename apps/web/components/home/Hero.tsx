import { getImageProps } from "next/image";
import { Container } from "@/components/layout/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { hero } from "@/content/home";
import styles from "./Hero.module.css";

/** Full-width photo hero with the transparent header on top. */
export function Hero() {
  const { image } = hero;
  const common = { alt: image.alt, sizes: "100vw", quality: 85, priority: true };
  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({ ...common, ...image.mobile });
  const { props: desktopProps } = getImageProps({ ...common, ...image.desktop });

  return (
    <section className={styles.hero}>
      {/* Separate phone crop of the same, unedited photo. */}
      <picture>
        <source media="(max-width: 640px)" srcSet={mobileSrcSet} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from desktopProps */}
        <img {...desktopProps} className={styles.photo} />
      </picture>
      <div aria-hidden="true" className={styles.shade} />

      <SiteHeader onPhoto />

      <Container className={styles.body}>
        <h1 className={styles.heading}>
          {hero.headingLines[0]}
          <br />
          {hero.headingLines[1]}
        </h1>

        <ul className={styles.ticks}>
          {hero.ticks.map((tick) => (
            <li key={tick} className={styles.tick}>
              <CheckIcon className={styles.tickIcon} />
              {tick}
            </li>
          ))}
        </ul>

        <div className={styles.buttons}>
          <a href={hero.cta.href} className={styles.cta}>
            {hero.cta.label} <ArrowRightIcon />
          </a>
        </div>
      </Container>
    </section>
  );
}
