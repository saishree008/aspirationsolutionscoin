import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { aboutTeachers } from "@/content/about";
import styles from "./AboutTeachers.module.css";

/** Person silhouette shown until a teacher's photo is added. */
function PlaceholderFace() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <circle cx="32" cy="25" r="11" fill="#c3cad6" />
      <path d="M10 64c1.5-14 10.5-22 22-22s20.5 8 22 22z" fill="#c3cad6" />
    </svg>
  );
}

/**
 * "Meet our teachers", from Saishree's picture: centred heading, then
 * round photos with the name and role underneath, wrapping into centred
 * rows. Entries are placeholders for now (content/about.ts).
 */
export function AboutTeachers() {
  return (
    <section className={styles.section} id="teachers">
      <Container className={styles.inner}>
        <h2 className={styles.heading}>{aboutTeachers.heading}</h2>

        <ul className={styles.grid}>
          {aboutTeachers.teachers.map((t, i) => (
            <li key={`${t.name}-${i}`} className={styles.person}>
              <span className={styles.photo}>
                {t.photo ? (
                  <Image src={t.photo} alt={t.name} fill sizes="160px" />
                ) : (
                  <PlaceholderFace />
                )}
              </span>
              <h3 className={styles.name}>{t.name}</h3>
              <p className={styles.role}>{t.subjects}</p>
              <p className={styles.meta}>{t.qualification}</p>
              <p className={styles.meta}>{t.experience}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
