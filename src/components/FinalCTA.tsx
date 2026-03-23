import { finalCtaContent, LINKS, SECTION_IDS } from '../content'
import { CtaGalaxyBackdrop } from './decor/CtaGalaxyBackdrop'
import { ScrollReveal } from './ScrollReveal'
import styles from './FinalCTA.module.css'

export function FinalCTA() {
  const c = finalCtaContent

  return (
    <section id={SECTION_IDS.cta} className={`section ${styles.section}`}>
      <CtaGalaxyBackdrop />
      <div className={`container ${styles.container}`}>
        <ScrollReveal>
          <div className={styles.inner}>
            <h2 className={styles.title}>{c.title}</h2>
            <p className={styles.subtitle}>{c.subtitle}</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={LINKS.telegram} target="_blank" rel="noreferrer">
                Написать в Telegram
              </a>
              <a className="btn btn--ghost" href={LINKS.telegram} target="_blank" rel="noreferrer">
                Обсудить задачу
              </a>
            </div>
            <p className={styles.note}>{c.note}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
