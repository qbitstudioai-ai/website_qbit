import styles from './Backdrop.module.css'

/** Расходящиеся потоки и «обрывки» — метафора задач из разных каналов без единой системы */
export function PainChaosBackdrop() {
  return (
    <div className={styles.layer} aria-hidden="true">
      <svg
        className={styles.svg}
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="painStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#98a2ad" stopOpacity="0.2" />
            <stop offset="55%" stopColor="#ff7a00" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2b3137" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M-40 100 C160 60 280 220 420 300 S620 180 720 260"
            stroke="url(#painStroke)"
            strokeWidth="1.15"
          />
          <path
            d="M1240 80 C1000 140 820 40 640 160 S520 320 380 380"
            stroke="#98a2ad"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <path
            d="M200 760 C260 520 400 480 520 420 S720 520 880 440"
            stroke="#ff7a00"
            strokeOpacity="0.11"
            strokeWidth="1"
          />
          <path
            d="M980 700 C860 560 740 520 600 480 S420 540 260 460"
            stroke="#98a2ad"
            strokeOpacity="0.12"
            strokeWidth="0.9"
          />
          <path
            d="M60 380 C200 340 320 420 460 360 S640 220 780 280"
            stroke="#98a2ad"
            strokeOpacity="0.1"
            strokeWidth="0.85"
            strokeDasharray="6 10"
          />
          <path
            d="M1100 420 C920 400 780 500 620 440"
            stroke="#ff7a00"
            strokeOpacity="0.09"
            strokeWidth="0.85"
            strokeDasharray="4 8"
          />
        </g>
        <g fill="#98a2ad" fillOpacity="0.1">
          <rect x="140" y="220" width="36" height="10" rx="2" transform="rotate(-18 158 225)" />
          <rect x="820" y="180" width="40" height="10" rx="2" transform="rotate(12 840 185)" />
          <rect x="520" y="520" width="32" height="9" rx="2" transform="rotate(-8 536 524)" />
          <rect x="920" y="480" width="28" height="8" rx="2" transform="rotate(22 934 484)" />
          <rect x="280" y="560" width="34" height="9" rx="2" transform="rotate(6 297 564)" />
        </g>
        <circle cx="640" cy="360" r="140" stroke="#2b3137" strokeOpacity="0.45" fill="none" strokeWidth="0.75" />
        <circle cx="640" cy="360" r="220" stroke="#2b3137" strokeOpacity="0.25" fill="none" strokeWidth="0.5" />
      </svg>
    </div>
  )
}
