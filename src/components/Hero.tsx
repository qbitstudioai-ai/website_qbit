import type { MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { heroContent, LINKS, SECTION_IDS } from '../content'
import { BrandLogo } from './BrandLogo'
import { HeroVisual } from './HeroVisual'
import { ScrollReveal } from './ScrollReveal'
import styles from './Hero.module.css'

function scrollToKartoteka(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault()
  document.getElementById(SECTION_IDS.kartoteka)?.scrollIntoView({ behavior: 'smooth' })
}

export function Hero() {
  const c = heroContent

  return (
    <section id={SECTION_IDS.hero} className={`${styles.hero} section`}>
      <div className={styles.heroOuter}>
        <aside className={styles.logoRail} aria-label="Логотип">
          <ScrollReveal>
            <BrandLogo variant="heroRail" as="div" />
          </ScrollReveal>
        </aside>
        <div className={styles.heroCenter}>
          <div className={`container ${styles.grid}`}>
            <ScrollReveal>
              <p className="section__eyebrow" style={{ color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                {c.eyebrow}
              </p>
              <div className={styles.headlineRow}>
                <BrandLogo variant="hero" as="div" className={`${styles.heroLogo} ${styles.heroLogoInline}`} />
                <motion.h1
                  className={styles.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  {c.title}
                </motion.h1>
              </div>
              <p className={styles.subtitle}>{c.subtitle}</p>
              <div className="btn-row" style={{ marginBottom: '1rem' }}>
                <a className="btn btn--primary" href={LINKS.telegram} target="_blank" rel="noreferrer">
                  Написать в Telegram
                </a>
                <a className="btn btn--ghost" href={`#${SECTION_IDS.kartoteka}`} onClick={scrollToKartoteka}>
                  Посмотреть сценарии автоматизации
                </a>
              </div>
              <p className={styles.tags}>{c.tags}</p>
            </ScrollReveal>
            <ScrollReveal delay={0.12}>
              <HeroVisual />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
