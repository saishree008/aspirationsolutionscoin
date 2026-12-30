import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { FooterScene } from "@/components/layout/FooterScene";
import { CertificateIcon, FacebookIcon, InstagramIcon } from "@/components/ui/icons";
import { courseCategories } from "@/content/courses";
import { footerNav, site } from "@/content/site";
import styles from "./SiteFooter.module.css";

type Tone = "light" | "dark";

const logos: Record<Tone, string> = {
  light: "/images/brand/logo-dark.png",
  dark: "/images/brand/logo-white.png",
};

/** Footer shown on every public page. */
export function SiteFooter({ tone = "dark" }: { tone?: Tone }) {
  return (
    <footer className={styles.footer} data-tone={tone}>
      <Container className={styles.inner}>
        <div className={styles.main}>
          <div className={styles.intro}>
            <Image src={logos[tone]} alt={site.name} width={223} height={168} className={styles.logo} />
            <p className={styles.tagline}>{site.tagline}</p>
          </div>
          <FooterScene className={styles.scene} />
          <div className={styles.courses}>
            <h4 className={styles.colHeading}>Courses</h4>
            <div className={styles.links}>
              {courseCategories.map((c) => (
                <a key={c.id} href={`/courses#${c.id}`}>
                  {c.name}
                </a>
              ))}
            </div>
          </div>
          <div className={styles.company}>
            <h4 className={styles.colHeading}>Company</h4>
            <div className={styles.links}>
              {footerNav.company.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <p className={styles.badge}>
            <CertificateIcon size={38} strokeWidth={1.3} />
            <span>
              {footerNav.certification.name}
              <br />
              {footerNav.certification.status}
            </span>
          </p>
        </div>
        <div className={styles.bottom}>
          <div className={styles.legal}>
            {footerNav.legal.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
            <span className={styles.copyright}>{footerNav.copyright}</span>
          </div>
          <div className={styles.actions}>
            <span className={styles.follow}>Follow us</span>
            <a href={site.social.instagram.url} target="_blank" rel="noopener" className={styles.socialLink} aria-label={`Instagram ${site.social.instagram.handle}`}>
              <InstagramIcon size={21} stroke="currentColor" />
            </a>
            <a href={site.social.facebook.url} target="_blank" rel="noopener" className={styles.socialLink} aria-label={`Facebook ${site.social.facebook.name}`}>
              <FacebookIcon size={20} fill="currentColor" />
            </a>
            <a href={footerNav.enquire.href} className={styles.enquire}>
              {footerNav.enquire.label}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
