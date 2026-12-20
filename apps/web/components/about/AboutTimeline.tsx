import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { MapPinIcon } from "@/components/ui/icons";
import { aboutEvents, type AboutEvent } from "@/content/about";
import styles from "./AboutTimeline.module.css";

function Photo({ image, side }: { image: AboutEvent["image"]; side: "left" | "right" }) {
  return (
    <div className={`${styles.photoWrap} ${side === "right" ? styles.right : ""}`.trim()}>
      <span className={styles.block} aria-hidden="true" />
      <Image
        className={styles.photo}
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        sizes="(max-width: 900px) 100vw, 30vw"
      />
    </div>
  );
}

/**
 * Events and seminars, laid out as in Saishree's picture: a photo beside
 * the text, swapping sides each row; an event with two photos shows both
 * side by side to the right of the text (Saishree 2026-12-20).
 */
export function AboutTimeline() {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <h2 className={styles.heading}>{aboutEvents.heading}</h2>
        <p className={styles.subline}>{aboutEvents.subline}</p>

        <ol className={styles.list}>
          {[...aboutEvents.events].reverse().map((e: AboutEvent, i) => {
            const flip = !e.image2 && i % 2 === 1;
            const layout = e.image2 ? styles.both : flip ? styles.flip : "";
            return (
              <li key={e.title} className={`${styles.row} ${layout}`.trim()}>
                {!e.image2 && <Photo image={e.image} side={flip ? "right" : "left"} />}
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
                {e.image2 && (
                  <div className={styles.pair}>
                    <Photo image={e.image} side="right" />
                    <Photo image={e.image2} side="right" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
