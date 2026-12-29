import Image from "next/image";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/layout/Container";
import { CheckIcon, MailIcon, MapPinFilledIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactSection } from "@/content/home";
import { site } from "@/content/site";
import styles from "./ContactSection.module.css";

type Copy = Pick<
  typeof contactSection,
  "eyebrow" | "intro" | "interests" | "messagePlaceholder" | "submitLabel" | "reassurance"
>;

/**
 * "Talk to our team": enquiry form, contact cards and map. A page can pass
 * its own wording (the Services page speaks to businesses, not students).
 */
export function ContactSection({ copy = contactSection }: { copy?: Copy }) {
  const { heading, map } = contactSection;

  return (
    <section id="contact" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <SectionHeading
              tone="light"
              className={styles.heading}
              eyebrow={copy.eyebrow}
              before={heading.before}
              accent={heading.accent}
            />
            <p className={styles.intro}>{copy.intro}</p>
            <EnquiryForm copy={copy} />
          </div>

          <div className={styles.side}>
            <h3 className={styles.sideHeading}>{contactSection.sideHeading}</h3>

            <a className={styles.card} href={site.phone.href}>
              <span className={styles.cardIcon}>
                <PhoneIcon />
              </span>
              <span>
                <strong className={styles.cardTitle}>Call us →</strong>
                <b className={styles.cardValue}>{site.phone.display}</b>
                <small className={styles.cardSmall}>Call now</small>
              </span>
            </a>

            <a className={styles.card} href={`mailto:${site.email}`}>
              <span className={styles.cardIcon}>
                <MailIcon />
              </span>
              <span>
                <strong className={styles.cardTitle}>Email us →</strong>
                <b className={styles.cardValue}>{site.email}</b>
              </span>
            </a>

            <a className={styles.card} href={site.googleProfileUrl} target="_blank" rel="noopener">
              <span className={styles.cardIcon}>
                <MapPinIcon />
              </span>
              <span>
                <strong className={styles.cardTitle}>Visit our campus →</strong>
                <span className={styles.address}>{site.address}</span>
                <span className={styles.campusNote}>
                  <span className={styles.campusNoteInner}>
                    <CheckIcon size={12} strokeWidth={2.8} className={styles.tickGreen} />
                    {site.campusNotes.parking}
                  </span>{" "}
                  · {site.campusNotes.hours}
                </span>
              </span>
            </a>

            <div className={styles.map}>
              {/* Static map picture, as on the approved design. */}
              <a
                className={styles.mapPicture}
                href={site.googleProfileUrl}
                target="_blank"
                rel="noopener"
                aria-label="Open Aspiration Solutions in Google Maps"
              >
                <Image src={map.src} alt={map.alt} width={map.width} height={map.height} sizes="400px" quality={85} />
                <span className={styles.mapCredit}>Map data ©2026 Google</span>
              </a>
              <div className={styles.mapFoot}>
                <span className={styles.mapPlace}>
                  <MapPinFilledIcon />
                  {site.addressShort}
                </span>
                <a className={styles.mapOpen} href={site.googleProfileUrl} target="_blank" rel="noopener">
                  Open Map →
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
