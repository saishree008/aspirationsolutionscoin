import styles from "./FooterScene.module.css";

/**
 * Original drawing for the footer: students around a stack of books and a
 * large screen. It stands on the footer's dividing line. Colours come from
 * FooterScene.module.css so it works on a light or a dark footer.
 */
export function FooterScene({ className = "" }: { className?: string }) {
  return (
    <svg className={`${styles.scene} ${className}`.trim()} viewBox="38 0 572 214" aria-hidden="true" focusable="false">
      {/* Large screen with a simple chart */}
      <rect className={styles.frame} x="238" y="44" width="206" height="136" rx="9" />
      <rect className={styles.screen} x="248" y="54" width="186" height="110" rx="3" />
      <path className={styles.frame} d="M322 180h38l7 27h-52z" />
      <rect className={styles.frame} x="296" y="206" width="90" height="8" rx="4" />
      <path className={styles.softLine} d="M264 72h64M264 84h40" />
      <rect className={styles.soft} x="330" y="124" width="17" height="40" />
      <rect className={styles.mid} x="354" y="108" width="17" height="56" />
      <rect className={styles.soft} x="378" y="92" width="17" height="72" />
      <rect className={styles.strong} x="402" y="72" width="17" height="92" />

      {/* Stack of books */}
      <rect className={styles.strong} x="40" y="184" width="176" height="30" rx="4" />
      <path className={styles.page} d="M54 191h162v16H54z" />
      <rect className={styles.soft} x="58" y="156" width="150" height="28" rx="4" />
      <path className={styles.page} d="M58 163h136v14H58z" />
      <rect className={styles.mid} x="48" y="130" width="158" height="26" rx="4" />
      <path className={styles.page} d="M62 137h144v12H62z" />

      {/* Student sitting on the books with a laptop */}
      <path className={styles.hair} d="M92 34c-2-18 28-22 32-3 3 14 2 30-5 42H92c-7-11-2-26 0-39z" />
      <path className={styles.trousers} d="M102 122h47l7 50" />
      <path className={styles.shoe} d="M152 176h17" />
      <path className={styles.white} d="M88 130c-3-28-3-58 9-63 7-3 17-3 22 0 10 6 8 38 7 63z" />
      <path className={styles.skinA} d="M103 50h11v15c0 7-11 7-11 0z" />
      <circle className={styles.skinA} cx="110" cy="42" r="13" />
      <path className={styles.hair} d="M95 42c0-22 29-23 29-4-10 0-17-3-20-7-1 5-4 9-9 11z" />
      <path className={styles.sleeveWhite} d="M101 78l4 27 22 4" />
      <path className={styles.handA} d="M126 109l8 0" />
      <path className={styles.laptop} d="M126 114h34l12-29" />

      {/* Student standing, pointing at the chart */}
      <path className={styles.trousers} d="M487 130l-5 74M499 130l9 74" />
      <path className={styles.shoe} d="M472 210h13M504 210h13" />
      <path className={styles.blue} d="M476 138c-2-27-4-58 6-65 6-4 16-4 22 0 11 7 9 40 8 65z" />
      <path className={styles.skinB} d="M487 56h11v14c0 7-11 7-11 0z" />
      <circle className={styles.skinB} cx="491" cy="47" r="13" />
      <path className={styles.hair} d="M480 41c0-19 27-19 27 2 0 7-2 12-5 15-2-6-3-10-3-14-7 1-14 0-19-3z" />
      <path className={styles.sleeveBlue} d="M483 82l-22 15-17-11" />
      <path className={styles.handB} d="M445 87l-9-7" />
      <path className={styles.sleeveBlue} d="M507 83l7 27-13 13" />
      <rect className={styles.soft} x="482" y="107" width="24" height="31" rx="2" />
      <path className={styles.handB} d="M502 122l-3 1" />

      {/* Student walking in with a backpack */}
      <path className={styles.legSoft} d="M561 138l-13 34-4 32M568 138l8 32 14 31" />
      <path className={styles.shoe} d="M534 210h12M587 208l11-4" />
      <rect className={styles.strong} x="568" y="76" width="25" height="46" rx="9" />
      <path className={styles.mid} d="M549 142c-1-26-2-60 7-66 5-4 14-4 19 0 8 7 7 40 6 66z" />
      <path className={styles.hair} d="M553 47c1-17 27-17 27 2 0 11 4 14 4 23-8 5-17 3-21-2z" />
      <path className={styles.skinC} d="M559 58h11v14c0 7-11 7-11 0z" />
      <circle className={styles.skinC} cx="562" cy="49" r="12.5" />
      <path className={styles.hair} d="M550 44c1-17 27-18 27 5l-3 8c-4-5-6-10-6-14-6 2-12 3-18 1z" />
      <path className={styles.strap} d="M570 77c-3 12-3 24 0 34" />
      <path className={styles.sleeveMid} d="M563 86l-5 25-15 7" />
      <path className={styles.handC} d="M543 118l-5 1" />
      <path className={styles.white} d="M526 104l15-4 6 25-15 4z" />
    </svg>
  );
}
