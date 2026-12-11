import Link from "next/link";
import { HUB_CENTER, HUB_SPOKES } from "@/content/areas";
import { Reveal } from "./Reveal";
import styles from "./HubDiagram.module.css";

// Six spokes like the logo's hub symbol, clockwise from twelve o'clock.
// Coordinates are percentages of a square. Each area has its module's colour
// and icon from the app (the user's choice A, 2026-12-11), and its spoke
// runs all the way in, from the area's colour to the logo's green.
const ANGLES = [-90, -30, 30, 90, 150, 210];
const CARD_RADIUS = 38;
const CENTER_RADIUS = 12;

function point(deg: number, r: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: 50 + r * Math.cos(rad), y: 50 + r * Math.sin(rad) };
}

export function HubDiagram() {
  const CenterIcon = HUB_CENTER.icon;
  return (
    <Reveal className={styles.hub}>
      <svg className={styles.lines} viewBox="0 0 100 100" aria-hidden>
        <defs>
          {HUB_SPOKES.map((spoke, i) => {
            const p = point(ANGLES[i] ?? 0, CARD_RADIUS);
            return (
              <linearGradient key={spoke.label} id={`hub-spoke-${i}`} gradientUnits="userSpaceOnUse" x1={p.x} y1={p.y} x2={50} y2={50}>
                <stop offset="0" style={{ stopColor: `var(--module-${spoke.module})` }} />
                <stop offset="0.85" style={{ stopColor: "var(--wordmark-symbol)" }} />
              </linearGradient>
            );
          })}
        </defs>
        <circle className={styles.ring} cx={50} cy={50} r={15.8} />
        <circle className={`${styles.ring} ${styles.ringOuter}`} cx={50} cy={50} r={19.5} />
        {/* Drawn from the card inwards, so the reveal runs into the calculation. */}
        {ANGLES.map((deg, i) => {
          const from = point(deg, CARD_RADIUS);
          const to = point(deg, CENTER_RADIUS);
          return (
            <line
              key={deg}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={`url(#hub-spoke-${i})`}
              pathLength={1}
            />
          );
        })}
      </svg>
      <ul className={styles.spokes}>
        {HUB_SPOKES.map((spoke, i) => {
          const p = point(ANGLES[i] ?? 0, CARD_RADIUS);
          const Icon = spoke.icon;
          return (
            <li
              key={spoke.label}
              className={styles.spoke}
              data-module={spoke.module}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              <Link href={spoke.href} className={styles.card}>
                <span className={styles.icon} aria-hidden>
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <span className={styles.texts}>
                  <span className={styles.label}>{spoke.label}</span>
                  <span className={styles.text}>{spoke.text}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link href={HUB_CENTER.href} className={styles.center}>
        <CenterIcon className={styles.centerIcon} size={22} strokeWidth={1.75} aria-hidden />
        <span className={styles.centerLabel}>{HUB_CENTER.label}</span>
        <span className={styles.centerText}>{HUB_CENTER.text}</span>
      </Link>
    </Reveal>
  );
}
