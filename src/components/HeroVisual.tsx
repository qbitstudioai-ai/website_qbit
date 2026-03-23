import { motion } from 'framer-motion'
import { heroContent } from '../content'
import styles from './HeroVisual.module.css'

export function HeroVisual() {
  const { large, small } = heroContent.metrics

  return (
    <div className={styles.panel} aria-hidden="true">
      <div className={styles.panelTop}>
        <span className={styles.panelTitle}>В ИТОГЕ:</span>
      </div>
      <div className={styles.panelBody}>
        <div className={styles.chartRow}>
          <motion.div
            className={styles.spark}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
          >
            <svg viewBox="0 0 200 48" className={styles.sparkSvg} preserveAspectRatio="none">
              <path
                d="M0 38 L28 34 L52 30 L78 24 L102 20 L128 16 L154 14 L178 12 L200 4"
                fill="none"
                stroke="url(#g1)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2b3137" />
                  <stop offset="55%" stopColor="#ff7a00" />
                  <stop offset="100%" stopColor="#98a2ad" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
          <div className={styles.statBlock}>
            <span className={styles.statLabel}>Результат</span>
            <span className={styles.statValue}>+34%</span>
          </div>
        </div>

        <ul className={styles.metricsLarge}>
          {large.map((line, i) => (
            <motion.li
              key={line}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.08, duration: 0.45 }}
            >
              {line}
            </motion.li>
          ))}
        </ul>

        <div className={styles.gridLines}>
          <span />
          <span />
          <span />
        </div>

        <ul className={styles.metricsSmall}>
          {small.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
