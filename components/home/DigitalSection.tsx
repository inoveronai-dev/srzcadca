import { site } from "@/content/site";
import { sk } from "@/lib/sk";
import { SectionCurve } from "./SectionCurve";
import styles from "./DigitalSection.module.css";

export function DigitalSection() {
  const e = site.esrz;

  return (
    <section className={`curved ${styles.section}`} aria-labelledby="esrz-title">
      <DigitalBackdrop />
      <SectionCurve edge="top" color="var(--white)" />
      <SectionCurve edge="bottom" color="var(--paper)" />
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

/**
 * Quiet "21st century" backdrop: a depth map of a lake (contour lines),
 * sonar rings pulsing from the lower left and a fading dot grid.
 * Purely decorative, drawn in SVG so it stays sharp and weighs nothing.
 */
function contour(cx: number, cy: number, r: number, k: number) {
  const pts: string[] = [];
  const n = 72;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const w =
      1 +
      0.16 * Math.sin(3 * a + k * 0.35) +
      0.09 * Math.sin(5 * a - k * 0.5) +
      0.05 * Math.cos(7 * a + k);
    const x = cx + Math.cos(a) * r * 1.45 * w;
    const y = cy + Math.sin(a) * r * 0.82 * w;
    pts.push(`${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join("") + "Z";
}

const CONTOURS = Array.from({ length: 11 }, (_, k) => contour(1130, 280, 40 + k * 46, k));

function DigitalBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <svg
        className={styles.backdropSvg}
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="esrz-dots" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.3" fill="#fff" />
          </pattern>
          <radialGradient id="esrz-fade" cx="78%" cy="40%" r="62%">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="esrz-dots-mask">
            <rect width="1440" height="560" fill="url(#esrz-fade)" />
          </mask>
        </defs>

        <rect width="1440" height="560" fill="url(#esrz-dots)" mask="url(#esrz-dots-mask)" className={styles.dots} />

        <g className={styles.contours} fill="none" stroke="#fff">
          {CONTOURS.map((d, i) => (
            <path key={i} d={d} strokeWidth={i % 4 === 3 ? 1.6 : 1} />
          ))}
          {/* deepest spot marker */}
          <circle cx="1130" cy="280" r="5" fill="#fff" stroke="none" />
          <circle cx="1130" cy="280" r="14" strokeWidth="1" />
        </g>

        <g className={styles.sonar} fill="none" stroke="#fff">
          <circle cx="150" cy="600" r="180" />
          <circle cx="150" cy="600" r="330" />
          <circle cx="150" cy="600" r="480" />
          <circle cx="150" cy="600" r="630" className={styles.ping} />
        </g>
      </svg>
    </div>
  );
}
