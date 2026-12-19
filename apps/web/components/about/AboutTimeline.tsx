import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { MapPinIcon } from "@/components/ui/icons";
import { aboutEvents } from "@/content/about";
import styles from "./AboutTimeline.module.css";

/** Events and seminars: photo and text rows, the photo swapping sides each row. */
export function AboutTimeline() {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <h2 className={styles.heading}>{aboutEvents.heading}</h2>
        <p className={styles.subline}>{aboutEvents.subline}</p>

        <ol className={styles.list}>
          {aboutEvents.events.map((e, i) => (
            <li key={e.title} className={`${styles.row} ${i % 2 ? styles.flip : ""}`.trim()}>
              <div className={styles.photoWrap}>
                <span className={styles.block} aria-hidden="true" />
                <Image
                  className={styles.photo}
                  src={e.image.src}
                  width={e.image.width}
                  height={e.image.height}
                  alt={e.image.alt}
                  style={e.image.fullWidth ? { aspectRatio: `${e.image.width} / ${e.image.height}` } : undefined}
                  sizes="(max-width: 900px) 100vw, 40vw"
                />
              </div>
              <div className={styles.body}>
                <p className={styles.meta}>
                  {e.date} · {e.type}
                </p>
                <h3 className={styles.title}>{e.title}</h3>
                <p className={styles.text}>{e.text}</p>
                {e.place && (
                  <p className={styles.place}>
                    <MapPinIcon size={14} />
                    {e.place}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
