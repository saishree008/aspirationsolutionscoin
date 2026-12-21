import { Container } from "@/components/layout/Container";
import { SiteHeader } from "@/components/layout/SiteHeader";
import type { LegalDoc } from "@/content/legal";
import styles from "./LegalPage.module.css";

/** Plain, compact legal text in very small type, no buttons
 *  (Saishree 2026-12-21). */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main>
      <div className={styles.band}>
        <SiteHeader />
        <Container className={styles.bandBody}>
          <h1 className={styles.title}>{doc.title}</h1>
          <p className={styles.updated}>Last updated: {doc.updated}</p>
        </Container>
      </div>
      <Container className={styles.inner}>
        <article className={styles.doc}>
          <p>{doc.intro}</p>
          {doc.sections.map((s) => (
            <section key={s.heading}>
              <h2 className={styles.heading}>{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </section>
          ))}
        </article>
      </Container>
    </main>
  );
}
