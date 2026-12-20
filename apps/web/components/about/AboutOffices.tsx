import { Container } from "@/components/layout/Container";
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { aboutOffices } from "@/content/about";
import { site } from "@/content/site";
import styles from "./AboutOffices.module.css";

/** "Our offices": one card per centre with address and directions. */
export function AboutOffices() {
  return (
    <section className={styles.section} id="offices">
      <Container className={styles.inner}>
        <p className={styles.eyebrow}>{aboutOffices.eyebrow}</p>
        <h2 className={styles.heading}>{aboutOffices.heading}</h2>
        <p className={styles.subline}>{aboutOffices.subline}</p>

        <ul className={styles.grid}>
          {aboutOffices.offices.map((o) => (
            <li key={o.name} className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                <MapPinIcon size={22} />
              </span>
              <div className={styles.body}>
                <div className={styles.titleRow}>
                  <h3 className={styles.name}>{o.name}</h3>
                  <span className={styles.label}>{o.label}</span>
                </div>
                <p className={styles.address}>{o.address}</p>
                {o.showContact && (
                  <ul className={styles.contact}>
                    <li>
                      <PhoneIcon size={15} />
                      <a href={site.phone.href}>{site.phone.display}</a>
                    </li>
                    <li>
                      <MailIcon size={15} />
                      <a href={`mailto:${site.email}`}>{site.email}</a>
                    </li>
                  </ul>
                )}
                <a href={o.mapUrl} target="_blank" rel="noopener" className={styles.directions}>
                  Get directions <ArrowRightIcon size={14} />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
