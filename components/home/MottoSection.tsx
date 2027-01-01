"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { SectionCurve } from "./SectionCurve";
import styles from "./MottoSection.module.css";

/**
 * Full-width photo band with the club motto (photo: VN Milošová).
 * The photo drifts slower than the page while scrolling (parallax) and the
 * text fades up when the band comes into view. Both are off for
 * prefers-reduced-motion.
 */
export function MottoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const img = imgRef.current;
    const text = textRef.current;
    if (!section || !img || !text) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      text.dataset.in = "true";
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 when the band enters at the bottom, +1 when it leaves at the top
      const p = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / ((vh + r.height) / 2)));
      img.style.transform = `translate3d(0, ${p * 12}%, 0) scale(1.08)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          text.dataset.in = "true";
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(section);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.motto} aria-labelledby="motto-title">
      <div className={styles.bg} aria-hidden="true">
        <div ref={imgRef} className={styles.imgWrap}>
          <Image
            src="/images/hero-milosova.jpg"
            alt=""
            fill
            sizes="100vw"
            className={styles.img}
          />
        </div>
        <i className={styles.shade} />
      </div>
      <SectionCurve edge="top" color="var(--paper)" />
      <SectionCurve edge="bottom" color="var(--white)" flip />

      <div ref={textRef} className={`container ${styles.inner}`}>
        <p className={`eyebrow ${styles.eyebrow}`}>SRZ MO Čadca · od roku 1945</p>
        <h2 id="motto-title" className={styles.title}>
          Voda, ktorá nás spája
        </h2>
        <span className={styles.ornament} aria-hidden="true">
          <i />
          <svg viewBox="0 0 40 16" width="40" height="16">
            <path d="M2 8c6-6 14-6 22 0-8 6-16 6-22 0Z" fill="currentColor" />
            <path d="M24 8l12-6v12Z" fill="currentColor" />
          </svg>
          <i />
        </span>
        <p className={styles.text}>
          Už viac ako 80 rokov sa staráme o&nbsp;kysucké revíry, vodu
          a&nbsp;ryby v&nbsp;nich, aby tu svoje miesto mali aj ďalšie generácie
          rybárov.
        </p>
        <Link href="/reviry" className={`btn btn--white ${styles.link}`}>
          Spoznajte naše revíry
        </Link>
      </div>
    </section>
  );
}
