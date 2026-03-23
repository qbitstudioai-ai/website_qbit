import styles from './Backdrop.module.css'

/** Узлы и связи — метафора интеграций и направлений */
export function DirectionsNetworkBackdrop() {
  return (
    <div className={styles.layer} aria-hidden="true">
      <svg
        className={styles.svg}
        viewBox="0 0 1200 680"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#98a2ad" strokeOpacity="0.12" strokeWidth="0.85" fill="none" strokeLinecap="round">
          <path d="M120 180 L320 260 L520 200 L720 280 L920 220" />
          <path d="M200 420 L400 340 L600 400 L800 320 L1000 380" />
          <path d="M320 260 L400 340" />
          <path d="M520 200 L600 400" />
          <path d="M720 280 L800 320" />
          <path d="M320 520 L520 440 L720 520 L920 460" />
        </g>
        <g fill="#ff7a00" fillOpacity="0.2">
          <circle cx="320" cy="260" r="3.5" />
          <circle cx="520" cy="200" r="3.5" />
          <circle cx="720" cy="280" r="3.5" />
          <circle cx="400" cy="340" r="3" />
          <circle cx="600" cy="400" r="3" />
          <circle cx="800" cy="320" r="3" />
        </g>
        <g fill="#98a2ad" fillOpacity="0.14">
          <circle cx="120" cy="180" r="2.5" />
          <circle cx="920" cy="220" r="2.5" />
          <circle cx="200" cy="420" r="2.5" />
          <circle cx="1000" cy="380" r="2.5" />
        </g>
      </svg>
    </div>
  )
}
