import { Container } from "@/components/layout/Container";
import { ClockIcon, GraduationCapIcon, MentorIcon } from "@/components/ui/icons";
import { aboutTeachers } from "@/content/about";
import styles from "./AboutTeachers.module.css";

/**
 * "Our teachers": one card per trainer with subjects, qualification and
 * experience. The entries are placeholders for now (content/about.ts).
 */
export function AboutTeachers() {
  return (
    <section className={styles.section} id="teachers">
      <Container className={styles.inner}>
        <p className={styles.eyebrow}>{aboutTeachers.eyebrow}</p>
        <h2 className={styles.heading}>{aboutTeachers.heading}</h2>
        <p className={styles.subline}>{aboutTeachers.subline}</p>

        <ul className={styles.grid}>
          {aboutTeachers.teachers.map((t, i) => (
            <li key={`${t.name}-${i}`} className={styles.card}>
              <span className={styles.avatar} aria-hidden="true">
                <MentorIcon size={34} />
              </span>
              <h3 className={styles.name}>{t.name}</h3>
              <p className={styles.subjects}>{t.subjects}</p>
              <ul className={styles.facts}>
                <li>
                  <GraduationCapIcon size={17} />
                  {t.qualification}
                </li>
                <li>
                  <ClockIcon size={15} />
                  {t.experience}
                </li>
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
