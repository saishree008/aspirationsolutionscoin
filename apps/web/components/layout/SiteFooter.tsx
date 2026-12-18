import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { FacebookIcon, InstagramIcon } from "@/components/ui/icons";
import { footerNav, site } from "@/content/site";
import styles from "./SiteFooter.module.css";

/** Footer shown on every public page. */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <Image src="/images/brand/logo-white.png" alt={site.name} width={223} height={168} className={styles.logo} />
            <p className={styles.tagline}>{site.tagline}</p>
          </div>
          <div>
            <h4 className={styles.colHeading}>Courses</h4>
            <div className={styles.links}>
              {footerNav.courses.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className={styles.colHeading}>Company</h4>
            <div className={styles.links}>
              {footerNav.company.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className={styles.colHeading}>Follow Us</h4>
            <div className={styles.social}>
              <a href={site.social.instagram.url} target="_blank" rel="noopener" className={styles.socialLink}>
                <span className={`${styles.socialIcon} ${styles.instagram}`}>
                  <InstagramIcon />
                </span>
                <span className={styles.socialText}>
                  <b className={styles.socialName}>Instagram</b>
                  <span className={styles.socialHandle}>{site.social.instagram.handle}</span>
                </span>
              </a>
              <a href={site.social.facebook.url} target="_blank" rel="noopener" className={styles.socialLink}>
                <span className={`${styles.socialIcon} ${styles.facebook}`}>
                  <FacebookIcon />
                </span>
                <span className={styles.socialText}>
                  <b className={styles.socialName}>Facebook</b>
                  <span className={styles.socialHandle}>{site.social.facebook.name}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>{footerNav.copyright}</span>
          <span className={styles.legal}>
            {footerNav.legal.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </span>
        </div>
      </Container>
    </footer>
  );
}
