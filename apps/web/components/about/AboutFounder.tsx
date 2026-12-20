import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { aboutFounder } from "@/content/about";
import styles from "./AboutFounder.module.css";

/** "Meet our founder": photo with a small badge, story and skills beside it. */
export function AboutFounder() {
  const { image } = aboutFounder;
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.photoWrap}>
            <Image
              className={styles.photo}
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              sizes="(max-width: 900px) 90vw, 420px"
            />
            <span className={styles.badge}>
              <strong>Founder</strong>
              Aspiration Solutions
            </span>
          </div>
          <div>
            <p className={styles.eyebrow}>{aboutFounder.eyebrow}</p>
            <h2 className={styles.name}>{aboutFounder.name}</h2>
            {aboutFounder.paragraphs.map((p) => (
              <p key={p} className={styles.text}>
                {p}
              </p>
            ))}
            <ul className={styles.skills}>
              {aboutFounder.skills.map((s) => (
                <li key={s}>
                  <span className={styles.tick}>
                    <CheckIcon size={12} />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
            <a href={aboutFounder.linkedin} target="_blank" rel="noopener" className={styles.button}>
              View LinkedIn profile
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
