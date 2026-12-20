import { Container } from "@/components/layout/Container";
import { GoogleGIcon, GraduationCapIcon, ShieldCheckIcon, DiplomaIcon } from "@/components/ui/icons";
import { aboutFacts } from "@/content/about";
import { site } from "@/content/site";
import styles from "./AboutStats.module.css";

/** Navy band of four facts with icons, under the banner. */
export function AboutStats() {
  const { score, reviews } = site.googleRating;
  const items = [
    { icon: <GraduationCapIcon size={30} />, ...aboutFacts.careers },
    { icon: <GoogleGIcon size={28} aria-label="Google" aria-hidden={undefined} />, title: `${score} \u2605`, subtitle: `Google rating (${reviews} reviews)` },
    { icon: <DiplomaIcon size={30} />, ...aboutFacts.hrdf },
    { icon: <ShieldCheckIcon size={30} />, ...aboutFacts.iso },
  ];
  return (
    <section className={styles.band}>
      <Container>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.subtitle} className={styles.item}>
              <span className={styles.icon}>{item.icon}</span>
              <span>
                <strong className={styles.title}>{item.title}</strong>
                <span className={styles.sub}>{item.subtitle}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
