"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { mainNav, site, toTelHref } from "@/content/site";
import styles from "./Header.module.css";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [fishermenOpen, setFishermenOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setAtTop(window.scrollY < 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The home hero slides under the header; it needs the header's real height.
  useEffect(() => {
    const el = headerRef.current;
    if (!el || !isHome) return;
    const set = () => {
      if (window.scrollY < 12) {
        document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
      }
    };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, [isHome]);

  // Transparent over the home video until the visitor scrolls.
  const overlay = isHome && atTop && !open;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    setFishermenOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${overlay ? styles.overlay : ""}`}
    >
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.brand} onClick={closeMenu}>
          <Image
            src={site.logo.src}
            alt={site.logo.alt}
            width={64}
            height={64}
            className={styles.logo}
            priority
          />
          <span className={styles.brandText}>
            <span className={styles.brandName}>{site.name}</span>
            <span className={styles.brandSub}>{site.shortOrg}</span>
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Hlavná navigácia">
          <ul className={styles.navList}>
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.label} className={styles.hasDropdown}>
                  <button
                    type="button"
                    className={styles.navButton}
                    aria-expanded={fishermenOpen}
                    aria-haspopup="true"
                    onClick={() => setFishermenOpen((v) => !v)}
                    onBlur={(e) => {
                      if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                        setFishermenOpen(false);
                      }
                    }}
                  >
                    {item.label} ▾
                  </button>
                  <ul
                    className={`${styles.dropdown} ${fishermenOpen ? styles.dropdownOpen : ""}`}
                  >
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} onClick={() => setFishermenOpen(false)}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <Link href="/povolenia" className={`btn btn--teal ${styles.cta}`}>
          Predaj povolení
        </Link>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? "Zavrieť menu" : "Otvoriť menu"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id={menuId}
        className={`${styles.mobile} ${open ? styles.mobileOpen : ""}`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobilná navigácia">
          <ul className={styles.mobileList}>
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.label}>
                  <button
                    type="button"
                    className={styles.mobileToggle}
                    aria-expanded={fishermenOpen}
                    onClick={() => setFishermenOpen((v) => !v)}
                  >
                    {item.label}
                    <span aria-hidden="true">{fishermenOpen ? "−" : "+"}</span>
                  </button>
                  {fishermenOpen ? (
                    <ul className={styles.mobileSub}>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} onClick={closeMenu}>
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} onClick={closeMenu}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className={styles.mobileFooter}>
          <Link href="/povolenia" className="btn btn--teal" onClick={closeMenu}>
            Predaj povolení
          </Link>
          <a href={toTelHref(site.saleContact.phone)} className={`${styles.phone} tel`}>
            Predaj povolení: {site.saleContact.phone}
          </a>
        </div>
      </div>
    </header>
  );
}
