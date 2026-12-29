"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { enquireCta, mainNav, site } from "@/content/site";
import styles from "./SiteHeader.module.css";

/**
 * Site header: logo, main navigation and Enquire Now button.
 * On phones (760px and narrower) the navigation moves into a menu panel.
 *
 * At the top of the page it is transparent and sits on the page's
 * hero: dark blue text on the pale banners, white text on a photo
 * (`onPhoto`, homepage). Once the page is scrolled it stays fixed at the
 * top as a smaller, solid white bar with a smaller, dark blue logo.
 */
export function SiteHeader({ onPhoto = false }: { onPhoto?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      {/* The outer header keeps the bar's space in the page, so nothing
          moves when the bar itself is fixed to the top of the window. */}
      <header className={styles.header}>
        <div className={`${styles.fixedBar} ${scrolled ? styles.scrolled : onPhoto ? styles.onPhoto : ""}`}>
          <Container className={styles.bar}>
            <Link href="/" aria-label={`${site.name} home`} className={styles.logoLink}>
              <Image
                src="/images/brand/logo-dark.png"
                alt={site.logoAlt}
                width={223}
                height={168}
                priority={!onPhoto}
                className={`${styles.logo} ${styles.logoDark}`}
              />
              {onPhoto && (
                <Image
                  src="/images/brand/logo-white.png"
                  alt={site.logoAlt}
                  width={223}
                  height={168}
                  priority
                  className={`${styles.logo} ${styles.logoWhite}`}
                />
              )}
            </Link>

            <nav aria-label="Main" className={styles.nav}>
              {mainNav.map((item) => (
                <a key={item.label} href={item.href} className={styles.navLink}>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className={styles.actions}>
              <a href={enquireCta.href} className={styles.enquire}>
                {enquireCta.label} <span aria-hidden="true" className={styles.textArrow}>→</span>
              </a>
              <button
                type="button"
                className={styles.menuButton}
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen(true)}
              >
                <MenuIcon />
              </button>
            </div>
          </Container>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-label="Mobile menu"
        className={`${styles.mobileNav} ${open ? styles.open : ""}`}
      >
        <div className={styles.mobileNavHead}>
          <span>Menu</span>
          <button type="button" className={styles.mobileNavClose} aria-label="Close menu" onClick={close}>
            <CloseIcon />
          </button>
        </div>
        {mainNav.map((item) => (
          <a key={item.label} href={item.href} onClick={close}>
            {item.label}
          </a>
        ))}
        <a className={styles.mobileCta} href={enquireCta.href} onClick={close}>
          {enquireCta.label} <span aria-hidden="true" className={styles.textArrowMenu}>→</span>
        </a>
      </div>
    </>
  );
}
