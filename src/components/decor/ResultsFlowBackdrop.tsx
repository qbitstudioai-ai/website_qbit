import styles from './Backdrop.module.css'

/** Спокойные линии, сходящиеся вправо — ощущение выстроенного результата */
export function ResultsFlowBackdrop() {
  return (
    <div className={styles.layer} aria-hidden="true">
      <svg
        className={styles.svg}
        viewBox="0 0 1200 640"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="resFlow" x1="0" y1="0.5" x2="1" y2="0.5">
            <stop offset="0%" stopColor="#2b3137" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#ff7a00" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#98a2ad" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <g fill="none" strokeLinecap="round">
          <path d="M80 520 C280 480 420 380 1120 200" stroke="url(#resFlow)" strokeWidth="1.1" />
          <path
            d="M40 360 C260 340 480 280 1160 140"
            stroke="#98a2ad"
            strokeOpacity="0.11"
            strokeWidth="0.9"
          />
          <path
            d="M120 200 C340 240 520 300 1080 420"
            stroke="#98a2ad"
            strokeOpacity="0.09"
            strokeWidth="0.85"
          />
          <path
            d="M200 640 C400 520 620 440 1180 300"
            stroke="#ff7a00"
            strokeOpacity="0.08"
            strokeWidth="0.75"
            strokeDasharray="5 9"
          />
        </g>
        <g stroke="#2b3137" strokeOpacity="0.35" strokeWidth="0.6">
          <line x1="1080" y1="80" x2="1080" y2="560" />
          <line x1="1120" y1="120" x2="1120" y2="520" />
        </g>
      </svg>
    </div>
  )
}
