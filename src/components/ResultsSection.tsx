import { resultsContent, SECTION_IDS } from '../content'
import { ResultsFlowBackdrop } from './decor/ResultsFlowBackdrop'
import { ScrollReveal } from './ScrollReveal'
import styles from './ResultsSection.module.css'

export function ResultsSection() {
  const c = resultsContent

  return (
    <section id={SECTION_IDS.results} className={`section ${styles.section}`}>
      <ResultsFlowBackdrop />
      <div className={`container ${styles.content}`}>
        <ScrollReveal>
          <h2 className="section__title">{c.title}</h2>
          <p className="section__intro">{c.intro}</p>
        </ScrollReveal>
        <div className={styles.grid}>
          {c.cards.map((card, i) => (
            <ScrollReveal key={card.title} delay={i * 0.05}>
              <article className={styles.card}>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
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
