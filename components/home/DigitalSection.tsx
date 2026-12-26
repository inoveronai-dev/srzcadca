import { site } from "@/content/site";
import { sk } from "@/lib/sk";
import styles from "./DigitalSection.module.css";

export function DigitalSection() {
  const e = site.esrz;

  return (
    <section className={styles.section} aria-labelledby="esrz-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`}>
            <span className={styles.rule} aria-hidden="true" />
            {sk(e.eyebrow)}
          </p>
          <h2 id="esrz-title" className={styles.title}>
            {sk(e.title)}
          </h2>
          <p className={styles.text}>{sk(e.text)}</p>
          <div className={styles.actions}>
            <a
              href={e.appUrl}
              className="btn btn--white"
              target="_blank"
              rel="noopener noreferrer"
            >
              {sk("Prihlásiť sa do eSRZ")} <span aria-hidden="true">↗</span>
            </a>
            <a
              href={e.infoUrl}
              className="btn btn--outline-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              {sk("Informácie Rady SRZ")} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className={styles.stepsWrap}>
          <ol className={styles.steps}>
            {e.steps.map((step, i) => (
              <li key={step} className={styles.step}>
                <span className={styles.num} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.stepText}>{sk(step)}</span>
              </li>
            ))}
          </ol>
          <p className={styles.help}>
            {sk(e.helpText)}{" "}
            <a href={`mailto:${site.email}`} className={styles.helpLink}>
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
