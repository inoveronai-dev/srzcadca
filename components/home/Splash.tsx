"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import styles from "./Splash.module.css";

const KEY = "srz-splash-seen";
const TOTAL_MS = 2600;

/**
 * Intro shown once per browser session on the homepage.
 * - Server-rendered, animated purely with CSS, so it also ends without JS.
 * - An inline script hides it before the first paint when it was already seen.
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
      /* storage blocked – the splash simply shows again next time */
    }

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
