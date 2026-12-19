import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ShieldCheckIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutRecognition } from "@/content/about";
import styles from "./AboutRecognition.module.css";

/** ISO certificate picture beside the two recognitions. */
export function AboutRecognition() {
  const { heading, items, image } = aboutRecognition;
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.certificate}>
            <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="(max-width: 900px) 70vw, 360px" />
          </div>
          <div>
            <SectionHeading tone="light" eyebrow={aboutRecognition.eyebrow} before={heading.before} accent={heading.accent} />
            <ul className={styles.items}>
              {items.map((item) => (
                <li key={item.title} className={styles.item}>
                  <span className={styles.icon}>
                    <ShieldCheckIcon size={24} />
                  </span>
                  <span>
                    <h3 className={styles.title}>{item.title}</h3>
                    <p className={styles.text}>{item.text}</p>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
