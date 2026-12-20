"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { MapPinIcon } from "@/components/ui/icons";
import { aboutEvents } from "@/content/about";
import styles from "./AboutEvents.module.css";

/**
 * Recent events as cards, newest first. Only the latest few show at first;
 * the button reveals the older ones (Saishree 2026-12-20).
 */
export function AboutEvents() {
  const [showAll, setShowAll] = useState(false);
  const events = [...aboutEvents.events].reverse();
  const shown = showAll ? events : events.slice(0, aboutEvents.visible);

  return (
    <section id="events" className={styles.section}>
      <Container className={styles.inner}>
        <p className={styles.eyebrow}>{aboutEvents.eyebrow}</p>
        <h2 className={styles.heading}>{aboutEvents.heading}</h2>
        <p className={styles.subline}>{aboutEvents.subline}</p>

        <ul className={styles.grid}>
          {shown.map((e) => (
            <li key={e.title} className={styles.card}>
              <Image
                className={styles.photo}
                src={e.image.src}
                width={e.image.width}
                height={e.image.height}
                alt={e.image.alt}
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
              />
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
        </ul>

        {events.length > aboutEvents.visible && (
          <div className={styles.moreRow}>
            <button
              type="button"
              className={styles.more}
              aria-expanded={showAll}
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? aboutEvents.lessLabel : aboutEvents.moreLabel}
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
