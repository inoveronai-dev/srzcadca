import Image from "next/image";
import { site } from "@/content/site";
import { sk } from "@/lib/sk";
import { HeroVideo } from "./HeroVideo";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section
      className={`${styles.hero} ${site.hero.layout === "top" ? styles.layoutTop : ""}`}
      aria-labelledby="hero-title"
    >
      <div className={styles.media}>
        <Image
          src={site.hero.image}
          alt=""
          fill
          priority
          quality={85}
          sizes="100vw"
          className={styles.image}
        />
        <HeroVideo
          src={site.hero.video}
          poster={site.hero.poster}
          className={styles.video}
        />
        <div className={styles.gradient} aria-hidden="true" />
      </div>

      <div className={`container ${styles.content}`}>
        <p className={`eyebrow ${styles.eyebrow}`}>{sk("Slovenský rybársky zväz")}</p>
        <h1 id="hero-title" className={styles.title}>
          <span className="sr-only">{sk("Slovenský rybársky zväz – ")}</span>
          SRZ MO Čadca
        </h1>
        <p className={styles.since}>
          <span className={styles.rule} aria-hidden="true" />
          {sk("od roku 1945")}
          <span className={styles.rule} aria-hidden="true" />
        </p>
      </div>

      <a href="#obsah" className={styles.scroll} aria-label={sk("Posunúť na obsah stránky")}>
        <span className={styles.scrollText}>{sk("Posunúť")}</span>
        <span className={styles.scrollLine} aria-hidden="true" />
      </a>

      <svg
        className={styles.hills}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="var(--paper)"
          d="M0 80 C 360 20 1080 20 1440 70 L1440 120 L0 120 Z"
        />
      </svg>
    </section>
  );
}
