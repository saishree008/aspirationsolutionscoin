import Image from "next/image";
import { Container } from "@/components/layout/Container";
import {
  ArrowRightIcon,
  BriefcaseGrowthIcon,
  CheckIcon,
  GraduationCapIcon,
  TeamIcon,
} from "@/components/ui/icons";
import { whoSection, type AudienceIcon } from "@/content/home";
import styles from "./WhoShouldJoin.module.css";

const icons: Record<AudienceIcon, typeof TeamIcon> = {
  graduate: GraduationCapIcon,
  promotion: BriefcaseGrowthIcon,
  team: TeamIcon,
};

/** "Where do you fit in?": photo panel plus one card per audience. */
export function WhoShouldJoin() {
  const { image } = whoSection;

  return (
    <section id="who" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.panel}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(max-width: 900px) 100vw, 420px"
              quality={85}
              className={styles.photo}
            />
            <div className={styles.fade} />
            <div className={styles.panelText}>
              <span className={styles.badge}>
                <CheckIcon size={11} strokeWidth={2.8} aria-hidden="true" />
                {whoSection.badge}
              </span>
              <h2 className={styles.heading}>{whoSection.heading}</h2>
              <p className={styles.subline}>{whoSection.subline}</p>
            </div>
          </div>

          <div className={styles.cards}>
            {whoSection.cards.map((card) => {
              const Icon = icons[card.icon];
              return (
                <a key={card.title} href={card.link.href} className={styles.card}>
                  <span className={styles.icon} style={{ background: card.iconColor }}>
                    <Icon />
                  </span>
                  <span className={styles.cardBody}>
                    <span className={styles.cardTitle}>{card.title}</span>
                    <span className={styles.cardText}>{card.text}</span>
                    <span className={styles.cardFoot}>
                      {card.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                      <span className={styles.cardLink}>
                        {card.link.label}
                        <ArrowRightIcon size={17} className={styles.cardLinkArrow} />
                      </span>
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
