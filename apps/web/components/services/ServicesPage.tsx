import Image from "next/image";
import { ContactSection } from "@/components/home/ContactSection";
import { Container } from "@/components/layout/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import {
  cloudSection,
  cloudService,
  servicesContact,
  servicesHero,
  tallyPrimeSection,
  tallyServices,
  trainingSection,
  trainingService,
} from "@/content/services";
import { ServiceIcon } from "./ServiceIcon";
import styles from "./ServicesPage.module.css";

function Points({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`${styles.points} ${className}`.trim()}>
      {items.map((p) => (
        <li key={p}>
          <CheckIcon size={16} /> {p}
        </li>
      ))}
    </ul>
  );
}

/**
 * Services page (Saishree 2026-12-23): banner with links to each service,
 * the four Tally services, Tally on cloud, what TallyPrime covers, then
 * corporate training and the enquiry form.
 */
export function ServicesPage() {
  const all = [...tallyServices, cloudService, trainingService];

  return (
    <main>
      <section className={styles.hero}>
        <SiteHeader />
        <Container className={styles.heroBody}>
          <div>
            <p className={styles.eyebrow}>{servicesHero.eyebrow}</p>
            <h1 className={styles.heading}>
              {servicesHero.heading.before} <span className={styles.accent}>{servicesHero.heading.accent}</span>
            </h1>
            <p className={styles.subline}>{servicesHero.subline}</p>
            <a href={servicesHero.cta.href} className={styles.button}>
              {servicesHero.cta.label} <ArrowRightIcon />
            </a>
          </div>
          <nav aria-label="Services on this page" className={styles.jump}>
            {all.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                <ServiceIcon icon={s.icon} size={22} />
                {s.title}
                <ArrowRightIcon className={styles.jumpArrow} />
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <section className={styles.list}>
        <Container>
          <ul className={styles.items}>
            {tallyServices.map((s) => (
              <li key={s.id} id={s.id} className={styles.item}>
                <span className={styles.icon}>
                  <ServiceIcon icon={s.icon} size={28} />
                </span>
                <div>
                  <h2 className={styles.title}>{s.title}</h2>
                  <p className={styles.text}>{s.text}</p>
                </div>
                <Points items={s.points} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className={styles.cloud} id={cloudService.id}>
        <Container className={styles.cloudGrid}>
          <div>
            <p className={styles.eyebrowLight}>{cloudSection.eyebrow}</p>
            <h2 className={styles.sectionHeading}>
              {cloudSection.heading.before} <span>{cloudSection.heading.accent}</span>
            </h2>
          </div>
          <div>
            <p className={styles.lead}>{cloudService.text}</p>
            <Points items={cloudService.points} className={styles.twoCol} />
            <a href={cloudSection.link.href} className={styles.button}>
              {cloudSection.link.label} <ArrowRightIcon />
            </a>
          </div>
        </Container>
      </section>

      <section className={styles.prime} id="tallyprime">
        <Container>
          <p className={styles.eyebrowLight}>{tallyPrimeSection.eyebrow}</p>
          <h2 className={styles.sectionHeading}>
            {tallyPrimeSection.heading.before}
            <span>{tallyPrimeSection.heading.accent}</span>
          </h2>
          <p className={styles.primeText}>{tallyPrimeSection.text}</p>
          {tallyPrimeSection.groups.map((g) => (
            <div key={g.title} className={styles.group}>
              <h3 className={styles.groupTitle}>{g.title}</h3>
              <dl className={styles.features}>
                {g.items.map((f) => (
                  <div key={f.name}>
                    <dt>{f.name}</dt>
                    <dd>{f.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </Container>
      </section>

      <section className={styles.training} id={trainingService.id}>
        <Container className={styles.trainingGrid}>
          <figure className={styles.figure}>
            <Image
              src={trainingSection.image.src}
              width={trainingSection.image.width}
              height={trainingSection.image.height}
              alt={trainingSection.image.alt}
              sizes="(max-width: 900px) 90vw, 560px"
            />
            <figcaption>{trainingSection.caption}</figcaption>
          </figure>
          <div>
            <p className={styles.eyebrowLight}>{trainingSection.eyebrow}</p>
            <h2 className={styles.sectionHeading}>
              {trainingSection.heading.before} <span>{trainingSection.heading.accent}</span>
            </h2>
            <p className={styles.lead}>{trainingService.text}</p>
            <Points items={trainingService.points} />
            <a href={trainingSection.link.href} className={styles.button}>
              {trainingSection.link.label} <ArrowRightIcon />
            </a>
          </div>
        </Container>
      </section>

      <ContactSection copy={servicesContact} />
    </main>
  );
}
