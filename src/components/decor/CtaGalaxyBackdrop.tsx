import { useReducedMotion } from 'framer-motion'

import styles from './CtaGalaxyBackdrop.module.css'

const SX = 618
const SY = 268

type Dot = { cx: number; cy: number; r: number }

function dotStyle(cx: number, cy: number): { fill: string; fillOpacity: number; stroke?: string; strokeOpacity?: number } {
  const dx = cx - SX
  const dy = cy - SY
  const d = Math.sqrt(dx * dx + dy * dy)
  const t = Math.max(0, Math.min(1, 1 - d / 310))
  const orangeMix = t * 0.42
  return {
    fill: orangeMix > 0.18 ? '#ff7a00' : '#98a2ad',
    fillOpacity: orangeMix > 0.18 ? 0.08 + t * 0.28 : 0.05 + t * 0.26,
    stroke: orangeMix > 0.22 ? '#ff7a00' : '#2b3137',
    strokeOpacity: (0.04 + t * 0.22) * (orangeMix > 0.22 ? 1.15 : 1),
  }
}

function DotOrb({ cx, cy, r }: Dot) {
  const s = dotStyle(cx, cy)
  return (
    <circle
      className={styles.dot}
      cx={cx}
      cy={cy}
      r={r}
      fill={s.fill}
      fillOpacity={s.fillOpacity}
      stroke={s.stroke}
      strokeOpacity={s.strokeOpacity}
      strokeWidth={0.45}
    />
  )
}

/**
 * Вращение орбит через SMIL (стабильнее, чем CSS transform на пустой <g> в SVG).
 * Солнце и точки — только opacity, без scale (иначе часто пропадают градиенты в Chrome).
 */
export function CtaGalaxyBackdrop() {
  const reduceMotion = useReducedMotion()
  const dots: Dot[] = [
    { cx: 598, cy: 232, r: 5.2 },
    { cx: 572, cy: 258, r: 4.6 },
    { cx: 628, cy: 288, r: 4.4 },
    { cx: 540, cy: 218, r: 4 },
    { cx: 518, cy: 302, r: 3.8 },
    { cx: 485, cy: 248, r: 3.4 },
    { cx: 452, cy: 298, r: 3.2 },
    { cx: 418, cy: 212, r: 3 },
    { cx: 392, cy: 268, r: 2.9 },
    { cx: 358, cy: 318, r: 2.7 },
    { cx: 328, cy: 198, r: 2.6 },
    { cx: 298, cy: 252, r: 2.5 },
    { cx: 268, cy: 302, r: 2.35 },
    { cx: 238, cy: 228, r: 2.2 },
    { cx: 208, cy: 288, r: 2.1 },
    { cx: 178, cy: 248, r: 2 },
    { cx: 148, cy: 308, r: 1.9 },
    { cx: 122, cy: 198, r: 1.85 },
    { cx: 95, cy: 268, r: 1.75 },
    { cx: 72, cy: 318, r: 1.65 },
  ]

  return (
    <div className={styles.layer} aria-hidden="true">
      <svg
        className={styles.svg}
        viewBox="0 0 640 540"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="ctaSunCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff7a00" stopOpacity="0.62" />
            <stop offset="40%" stopColor="#ff7a00" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ff7a00" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ctaSunHalo" cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="#ff7a00" stopOpacity="0" />
            <stop offset="100%" stopColor="#ff7a00" stopOpacity="0.2" />
          </radialGradient>
        </defs>

        <g transform={`translate(${SX} ${SY})`}>
          <g>
            {reduceMotion !== true && (
              <animateTransform
                attributeName="transform"
                attributeType="XML"
                type="rotate"
                from="0 0 0"
                to="360 0 0"
                dur="150s"
                repeatCount="indefinite"
              />
            )}
            <g transform={`translate(${-SX} ${-SY})`}>
              <g fill="none" strokeLinecap="round" transform="translate(0, 8)">
                <ellipse
                  cx="320"
                  cy="278"
                  rx="268"
                  ry="92"
                  stroke="#2b3137"
                  strokeOpacity="0.09"
                  strokeWidth="1.05"
                  transform="rotate(-7 320 278)"
                />
                <ellipse
                  cx="340"
                  cy="285"
                  rx="228"
                  ry="118"
                  stroke="#98a2ad"
                  strokeOpacity="0.07"
                  strokeWidth="0.95"
                  transform="rotate(14 340 285)"
                />
                <ellipse
                  cx="300"
                  cy="265"
                  rx="300"
                  ry="78"
                  stroke="#2b3137"
                  strokeOpacity="0.08"
                  strokeWidth="0.85"
                  transform="rotate(5 300 265)"
                  strokeDasharray="5 12"
                />
                <ellipse
                  cx="410"
                  cy="272"
                  rx="198"
                  ry="68"
                  stroke="#98a2ad"
                  strokeOpacity="0.11"
                  strokeWidth="1"
                  transform="rotate(-5 410 272)"
                />
                <ellipse
                  cx="455"
                  cy="275"
                  rx="158"
                  ry="108"
                  stroke="#2b3137"
                  strokeOpacity="0.12"
                  strokeWidth="0.9"
                  transform="rotate(20 455 275)"
                />
                <ellipse
                  cx="520"
                  cy="268"
                  rx="118"
                  ry="44"
                  stroke="#98a2ad"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                  transform="rotate(-10 520 268)"
                />
                <ellipse
                  cx="548"
                  cy="262"
                  rx="92"
                  ry="76"
                  stroke="#ff7a00"
                  strokeOpacity="0.12"
                  strokeWidth="0.85"
                  transform="rotate(22 548 262)"
                />
                <ellipse
                  cx="575"
                  cy="258"
                  rx="64"
                  ry="50"
                  stroke="#ff7a00"
                  strokeOpacity="0.18"
                  strokeWidth="0.8"
                  transform="rotate(-14 575 258)"
                />
              </g>
            </g>
          </g>
        </g>

        <circle className={styles.sunHaloAnim} cx={SX} cy={SY} r="102" fill="url(#ctaSunHalo)" />
        <circle className={styles.sunCoreAnim} cx={SX} cy={SY} r="54" fill="url(#ctaSunCore)" />
        <circle
          className={styles.sunDiscAnim}
          cx={SX}
          cy={SY}
          r="32"
          fill="#ff7a00"
          fillOpacity="0.26"
          stroke="#ff7a00"
          strokeOpacity="0.42"
          strokeWidth="0.65"
        />

        <g>{dots.map((d) => <DotOrb key={`${d.cx}-${d.cy}`} {...d} />)}</g>
      </svg>
    </div>
  )
}
