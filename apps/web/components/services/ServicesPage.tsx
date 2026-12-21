import { Container } from "@/components/layout/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ContactSection } from "@/components/home/ContactSection";
import { CalculatorIcon, CheckIcon, CodeIcon, ChipIcon, UsersIcon } from "@/components/ui/icons";
import { services, servicesHero, type ServiceIcon } from "@/content/services";
import styles from "./ServicesPage.module.css";

const icons: Record<ServiceIcon, React.ReactNode> = {
  corporate: <UsersIcon size={24} />,
  erp: <CalculatorIcon size={24} />,
  software: <CodeIcon size={24} />,
  automation: <ChipIcon size={24} />,
};

/** Services page (placeholder content for now, Saishree 2026-12-21). */
export function ServicesPage() {
  return (
    <main>
      <section className={styles.hero}>
        <SiteHeader />
        <Container className={styles.heroBody}>
          <p className={styles.eyebrow}>{servicesHero.eyebrow}</p>
          <h1 className={styles.heading}>
            {servicesHero.heading.before}
            <span className={styles.accent}>{servicesHero.heading.accent}</span>
          </h1>
          <p className={styles.subline}>{servicesHero.subline}</p>
        </Container>
      </section>

      <section className={styles.list}>
        <Container>
          <ul className={styles.items}>
            {services.map((s, i) => (
              <li key={s.id} id={s.id} className={styles.item}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <div className={styles.main}>
                  <span className={styles.icon} aria-hidden="true">
                    {icons[s.icon]}
                  </span>
                  <h2 className={styles.title}>{s.title}</h2>
                  <p className={styles.text}>{s.text}</p>
                </div>
                <ul className={styles.points}>
                  {s.points.map((p) => (
                    <li key={p}>
                      <CheckIcon /> {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactSection />
    </main>
  );
}
