import Image from "next/image";
import Link from "next/link";
import { site, toTelHref } from "@/content/site";
import { sk } from "@/lib/sk";
import styles from "./MilosovaSection.module.css";

export function MilosovaSection() {
  const m = site.milosova;
  const [main, second, third] = m.images;

  return (
    <section
      className={`section section--white ${styles.section}`}
      aria-labelledby="milosova-title"
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`}>
            <span className={styles.rule} aria-hidden="true" />
            {sk(m.eyebrow)}
          </p>
          <h2 id="milosova-title" className={styles.title}>
            {sk(m.title)}
          </h2>
          <p className={styles.meta}>{sk(m.meta)}</p>
          <p className={styles.text}>{sk(m.text)}</p>

          <dl className={styles.stats}>
            {m.stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt className={styles.statLabel}>{sk(s.label)}</dt>
                <dd className={styles.statValue}>{sk(s.value)}</dd>
              </div>
            ))}
          </dl>

          <p className={styles.fish}>
            <span className={styles.fishLabel}>{sk("Ryby v nádrži")}</span>
            {sk(m.fish)}
          </p>

          <div className={styles.actions}>
            <Link href="/reviry/vn-milosova" className="btn btn--teal">
              {sk("Viac o nádrži")}
            </Link>
            <a href={toTelHref(m.wardenPhone)} className={styles.warden}>
              <span className={styles.wardenLabel}>{sk("Hospodár")}</span>
              <span>
                {sk(m.wardenName)}, <span className="tel">{m.wardenPhone}</span>
              </span>
            </a>
          </div>
        </div>

        <div className={styles.mosaic}>
          <figure className={`${styles.tile} ${styles.tileMain}`}>
            <Image
              src={main.src}
              alt={sk(main.alt)}
              fill
              sizes="(max-width: 899px) 100vw, 40vw"
              className={styles.img}
            />
          </figure>
          <figure className={styles.tile}>
            <Image
              src={second.src}
              alt={sk(second.alt)}
              fill
              sizes="(max-width: 899px) 50vw, 20vw"
              className={styles.img}
            />
          </figure>
          <figure className={styles.tile}>
            <Image
              src={third.src}
              alt={sk(third.alt)}
              fill
              sizes="(max-width: 899px) 50vw, 20vw"
              className={styles.img}
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
