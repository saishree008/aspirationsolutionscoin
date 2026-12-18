"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/components/ui/icons";
import { enquireCta, mainNav, site } from "@/content/site";
import styles from "./SiteHeader.module.css";

/**
 * Site header: logo, main navigation and Enquire Now button.
 * On phones (760px and narrower) the navigation moves into a menu panel.
 *
 * Currently the transparent version that sits on top of the homepage
 * hero photo. Its parent must be `position: relative` (the phone menu
 * panel is positioned against it).
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <header className={styles.header}>
        <Container className={styles.bar}>
          <Link href="/" aria-label={`${site.name} home`} className={styles.logoLink}>
            <Image
              src="/images/brand/logo-white.png"
              alt={site.logoAlt}
              width={223}
              height={168}
              priority
              className={styles.logo}
            />
          </Link>

          <nav aria-label="Main" className={styles.nav}>
            {mainNav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`${styles.navLink} ${item.hasMenu ? styles.navLinkMenu : ""}`}
              >
                {item.label}
                {item.hasMenu && <ChevronDownIcon />}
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
