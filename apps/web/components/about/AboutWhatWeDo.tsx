import { Container } from "@/components/layout/Container";
import {
  ArrowRightIcon,
  CalculatorIcon,
  CheckIcon,
  CodeIcon,
  MonitorIcon,
  UsersIcon,
  CalendarIcon,
} from "@/components/ui/icons";
import { aboutMission, type AreaIcon } from "@/content/about";
import styles from "./AboutWhatWeDo.module.css";

const icons: Record<AreaIcon, React.ReactNode> = {
  computer: <MonitorIcon size={22} />,
  finance: <CalculatorIcon size={22} />,
  corporate: <UsersIcon size={22} />,
  code: <CodeIcon size={22} />,
  events: <CalendarIcon size={22} />,
};

/** "Our mission": heading and text, then a row of what-we-do cards. */
export function AboutWhatWeDo() {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.head}>
          <div>
            <p className={styles.eyebrow}>{aboutMission.eyebrow}</p>
            <h2 className={styles.heading}>{aboutMission.heading}</h2>
          </div>
          <a href={aboutMission.allCourses.href} className={styles.all}>
            {aboutMission.allCourses.label}
            <ArrowRightIcon size={14} />
          </a>
        </div>
        <div className={styles.intro}>
          {aboutMission.paragraphs.map((p) => (
            <p key={p} className={styles.text}>
              {p}
            </p>
          ))}
        </div>
        <ul className={styles.ticks}>
          {aboutMission.ticks.map((t) => (
            <li key={t}>
              <CheckIcon />
              {t}
            </li>
          ))}
        </ul>

        <ul className={styles.cards}>
          {aboutMission.areas.map((a) => (
            <li key={a.title} className={styles.card}>
              <span className={styles.icon}>{icons[a.icon]}</span>
              <h3 className={styles.cardTitle}>{a.title}</h3>
              <p className={styles.cardText}>{a.text}</p>
              <a href={a.href} className={styles.more}>
                Learn more <ArrowRightIcon size={13} />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
