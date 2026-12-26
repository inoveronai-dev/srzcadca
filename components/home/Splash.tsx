"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import styles from "./Splash.module.css";

const KEY = "srz-splash-seen";
const TOTAL_MS = 3300;

/**
 * Intro shown once per browser session on the homepage: a trout swims in and
 * becomes the fish in the club's badge, the ring draws, the name appears and
 * the curtain lifts with the same arc as the hero's bottom edge.
 * - Everything is CSS animation on one timeline from the first paint, so the
 *   fish and the badge stay in sync and the intro also ends without JS.
 * - An inline script hides it before first paint when it was already seen.
 * - Click / any key skips it; prefers-reduced-motion never shows it.
 */
export function Splash() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.dataset.seen === "true") {
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage blocked – the intro simply shows again next time */
    }

    // --- end / skip -----------------------------------------------------
    const finish = () => setGone(true);
    const skip = () => {
      el.dataset.skip = "true";
      window.setTimeout(finish, 650);
    };
    const timer = window.setTimeout(finish, TOTAL_MS + 100);
    el.addEventListener("click", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (gone) return null;

  return (
    <>
      <div
        ref={ref}
        className={styles.splash}
        aria-hidden="true"
        suppressHydrationWarning
      >
        <div className={styles.inner}>
          <div className={styles.mark}>
            <span className={styles.ripple} />
            <span className={`${styles.ripple} ${styles.ripple2}`} />
            <svg className={styles.ring} viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="96" />
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.logo.src}
              alt=""
              width={300}
              height={300}
              className={styles.logo}
            />
            <div className={styles.fish}>
              <svg viewBox="0 0 200 70">
                <g className={styles.tail}>
                  <path d="M26 35 C 18 27, 9 19, 1 13 C 6 25, 6 45, 1 57 C 9 51, 18 43, 26 35 Z" />
                </g>
                <path
                  className={styles.fin}
                  d="M92 16 C 99 5, 113 3, 124 14 Z M108 52 C 114 60, 124 61, 130 54 Z"
                />
                <path
                  className={styles.body}
                  d="M22 35 C 42 19, 92 12, 140 16 C 166 18, 186 26, 198 35 C 186 44, 166 50, 140 53 C 92 57, 42 51, 22 35 Z"
                />
                <path className={styles.belly} d="M40 41 C 80 50, 140 50, 186 40" />
                <path className={styles.gill} d="M170 22 C 164 30, 164 40, 170 48" />
                <g className={styles.spots}>
                  <circle cx="118" cy="27" r="2.3" />
                  <circle cx="132" cy="24" r="2" />
                  <circle cx="146" cy="28" r="2.2" />
                  <circle cx="104" cy="31" r="1.9" />
                  <circle cx="125" cy="34" r="2.1" />
                  <circle cx="140" cy="37" r="1.7" />
                  <circle cx="92" cy="26" r="1.6" />
                  <circle cx="156" cy="33" r="1.6" />
                </g>
                <circle className={styles.eye} cx="183" cy="31" r="2.4" />
              </svg>
            </div>
          </div>
          <p className={styles.org}>Slovenský rybársky zväz</p>
          <p className={styles.name}>MO Čadca</p>
          <p className={styles.since}>
            <span className={styles.rule} />
            od roku 1945
            <span className={styles.rule} />
          </p>
        </div>

        <svg
          className={styles.wave}
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path d="M0 0 H1440 V40 C 1080 110 360 110 0 50 Z" />
        </svg>
      </div>
      <script
        // Runs while the HTML is parsed: hide immediately if already seen this session.
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("${KEY}")){var s=document.currentScript.previousElementSibling;s.dataset.seen="true";}}catch(e){}`,
        }}
      />
    </>
  );
}
