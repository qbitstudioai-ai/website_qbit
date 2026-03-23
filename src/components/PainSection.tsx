import { painContent, SECTION_IDS } from '../content'
import { PainChaosBackdrop } from './decor/PainChaosBackdrop'
import { ScrollReveal } from './ScrollReveal'
import styles from './PainSection.module.css'

export function PainSection() {
  const c = painContent

  return (
    <section id={SECTION_IDS.pain} className={`section ${styles.section}`}>
      <PainChaosBackdrop />
      <div className={`container ${styles.content}`}>
        <ScrollReveal>
          <h2 className="section__title">{c.title}</h2>
          <p className="section__intro">{c.intro}</p>
        </ScrollReveal>
        <div className={styles.grid}>
          {c.cards.map((card, i) => (
            <ScrollReveal key={card.title} delay={i * 0.06}>
              <article className={styles.card}>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardText}>{card.text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
