import { Container } from "@/components/layout/Container";
import { GoogleGIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviewsSection, type Review } from "@/content/home";
import { site } from "@/content/site";
import styles from "./ReviewsBand.module.css";

function ReviewCard({ review, hidden }: { review: Review; hidden?: boolean }) {
  return (
    <figure className={styles.card} aria-hidden={hidden || undefined}>
      <div className={styles.cardHead}>
        <span className={styles.avatar} style={{ background: review.avatarColor }}>
          {review.initial}
        </span>
        <span className={styles.who}>
          <b className={styles.name}>{review.name}</b>
          <span className={styles.when}>{review.when}</span>
        </span>
        <GoogleGIcon size={18} aria-label="Google" aria-hidden={undefined} />
      </div>
      <div className={styles.stars}>
        {"★".repeat(review.stars)}
        <span className={styles.starOff}>{"★".repeat(5 - review.stars)}</span>
      </div>
      <blockquote className={styles.quote}>{review.text}</blockquote>
    </figure>
  );
}

/**
 * Centred heading, an endlessly sliding row of review cards, then the
 * Google rating badge underneath (Saishree 2026-12-20).
 */
export function ReviewsBand() {
  const { heading, reviews } = reviewsSection;
  const { score, reviews: count } = site.googleRating;

  return (
    <section id="reviews" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.head}>
          <SectionHeading
            tone="light"
            eyebrow={reviewsSection.eyebrow}
            before={heading.before}
            accent={heading.accent}
          />
        </div>

        {/* The cards are listed twice so the slide can loop without a jump. */}
        <div className={styles.track}>
          <div className={styles.row}>
            {reviews.map((r) => (
              <ReviewCard key={r.name} review={r} />
            ))}
            {reviews.map((r) => (
              <ReviewCard key={`${r.name}-copy`} review={r} hidden />
            ))}
          </div>
        </div>

        <div className={styles.foot}>
          <a href={site.googleProfileUrl} target="_blank" rel="noopener" className={styles.ratingBadge}>
            <GoogleGIcon size={18} aria-label="Google" aria-hidden={undefined} />
            <strong className={styles.ratingScore}>{score}</strong>
            <span className={styles.ratingStars}>★★★★★</span>
            <span className={styles.ratingCount}>{count} reviews ›</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
