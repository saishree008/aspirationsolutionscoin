import { Container } from "@/components/layout/Container";
import { ArrowRightIcon, ChatIcon } from "@/components/ui/icons";
import { aboutCta } from "@/content/about";
import styles from "./AboutCta.module.css";

/** Closing pale blue band with an Enquire Now button. */
export function AboutCta() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.band}>
          <span className={styles.icon}>
            <ChatIcon size={26} />
          </span>
          <div className={styles.copy}>
            <h2 className={styles.heading}>{aboutCta.heading}</h2>
            <p className={styles.text}>{aboutCta.text}</p>
          </div>
          <a href={aboutCta.button.href} className={styles.button}>
            {aboutCta.button.label}
            <ArrowRightIcon />
          </a>
        </div>
      </Container>
    </section>
  );
}
