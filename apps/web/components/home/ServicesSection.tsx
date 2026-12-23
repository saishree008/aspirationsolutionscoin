import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { ArrowRightIcon } from "@/components/ui/icons";
import { homeServices } from "@/content/services";
import styles from "./ServicesSection.module.css";

/**
 * "Our services" on the homepage (Saishree 2026-12-23): a short brief on
 * the services for businesses. Each row opens that service on /services.
 */
export function ServicesSection() {
  const { heading, image, link } = homeServices;
  return (
    <section className={styles.section} id="services" aria-labelledby="services-title">
      <Container className={styles.grid}>
        <div>
          <p className={styles.eyebrow}>{homeServices.eyebrow}</p>
          <h2 id="services-title" className={styles.heading}>
            {heading.before} <span className={styles.accent}>{heading.accent}</span>
          </h2>
          <p className={styles.text}>{homeServices.text}</p>
          <a href={link.href} className={styles.button}>
            {link.label} <ArrowRightIcon />
          </a>
          <Image
            className={styles.photo}
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            sizes="(max-width: 900px) 90vw, 560px"
          />
        </div>

        <ul className={styles.list}>
          {homeServices.items.map((s) => (
            <li key={s.id}>
              <a href={`${link.href}#${s.id}`} className={styles.row}>
                <span className={styles.icon}>
                  <ServiceIcon icon={s.icon} size={26} />
                </span>
                <span>
                  <strong className={styles.title}>{s.title}</strong>
                  <span className={styles.short}>{s.short}</span>
                </span>
                <ArrowRightIcon size={18} className={styles.arrow} />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
