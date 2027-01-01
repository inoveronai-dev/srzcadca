import styles from "./SectionCurve.module.css";

/**
 * Curved edge for a coloured band. It is drawn inside the band and filled
 * with the neighbouring section's colour, so the band itself ends in a
 * soft, slightly asymmetric wave instead of a straight line.
 *  - edge "top":    neighbour colour above the wave (the band dips in)
 *  - edge "bottom": neighbour colour below the wave (the band bulges down)
 * `flip` mirrors the wave so stacked bands don't repeat the same shape.
 */
const PATHS = {
  top: "M0 0H1440V58C1270 96 1120 112 930 86C740 60 600 18 420 22C250 26 110 62 0 92Z",
  bottom: "M0 8C180 20 300 70 470 102C640 134 820 118 1010 84C1180 54 1320 26 1440 20V140H0Z",
} as const;

export function SectionCurve({
  edge,
  color,
  flip = false,
}: {
  edge: "top" | "bottom";
  color: string;
  flip?: boolean;
}) {
  return (
    <svg
      className={`${styles.curve} ${styles[edge]} ${flip ? styles.flip : ""}`}
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={{ color }}
    >
      <path d={PATHS[edge]} fill="currentColor" />
    </svg>
  );
}
