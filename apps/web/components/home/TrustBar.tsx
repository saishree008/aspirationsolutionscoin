import { Container } from "@/components/layout/Container";
import { GoogleGIcon, ShieldCheckIcon } from "@/components/ui/icons";
import { trustBar } from "@/content/home";
import { site } from "@/content/site";
import styles from "./TrustBar.module.css";

/** ISO and HRDF marks on the left, Google rating on the right. */
export function TrustBar() {
  const { score, reviews } = site.googleRating;

  return (
    <div className={styles.bar}>
      <Container className={styles.inner}>
        <div className={styles.marks}>
          <span className={styles.mark}>
            <span aria-hidden="true" className={styles.isoBadge}>ISO</span>
            <span className={styles.markText}>
              <strong className={styles.markTitle}>{trustBar.iso.title}</strong>
              <span className={styles.markSub}>{trustBar.iso.subtitle}</span>
            </span>
          </span>
          <span className={styles.mark}>
            <ShieldCheckIcon className={styles.shield} />
            <span className={styles.markText}>
              <strong className={styles.markTitle}>{trustBar.hrdf.title}</strong>
              <span className={styles.markSub}>{trustBar.hrdf.subtitle}</span>
            </span>
          </span>
        </div>

        <a
          href={site.googleProfileUrl}
          target="_blank"
          rel="noopener"
          aria-label={`Google rating ${score} out of 5 from ${reviews} reviews`}
          className={styles.rating}
        >
          <GoogleGIcon className={styles.googleIcon} />
          <span className={styles.ratingText}>
            <span className={styles.ratingLine}>
              <strong className={styles.ratingStrong}>
                <span className={styles.wideOnly}>Google </span>
                {score}
                <span className={styles.wideOnly}> Rating</span>
              </strong>
              <span className={`${styles.wideOnly} ${styles.reviews}`}> ({reviews} Reviews)</span>
            </span>
            <span aria-hidden="true" className={styles.stars}>★★★★★</span>
          </span>
        </a>
      </Container>
    </div>
  );
}
