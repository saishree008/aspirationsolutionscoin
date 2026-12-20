import { Container } from "@/components/layout/Container";
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { aboutOffices } from "@/content/about";
import { site } from "@/content/site";
import styles from "./AboutOffices.module.css";

/**
 * "Our offices": blue band with one card per centre, each with a live
 * Google map, the address, contact details and a directions button.
 */
export function AboutOffices() {
  return (
    <section className={styles.section} id="offices">
      <span aria-hidden="true" className={`${styles.ring} ${styles.ring1}`} />
      <span aria-hidden="true" className={`${styles.ring} ${styles.ring2}`} />
      <Container className={styles.inner}>
        <p className={styles.eyebrow}>{aboutOffices.eyebrow}</p>
        <h2 className={styles.heading}>{aboutOffices.heading}</h2>
        <p className={styles.subline}>{aboutOffices.subline}</p>

        <ul className={styles.grid}>
          {aboutOffices.offices.map((o) => (
            <li key={o.name} className={styles.card}>
              <div className={styles.map}>
                <iframe
                  src={o.mapEmbed}
                  title={`Map of our ${o.name} office`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <span className={styles.label}>{o.label}</span>
              </div>
              <div className={styles.body}>
                <h3 className={styles.name}>
                  <MapPinIcon size={20} />
                  {o.name}
                </h3>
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
                <div className={styles.actions}>
                  <a href={o.mapUrl} target="_blank" rel="noopener" className={styles.primary}>
                    Get directions <ArrowRightIcon size={15} />
                  </a>
                  {o.showContact && (
                    <a href={site.phone.href} className={styles.secondary}>
                      Call us
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
