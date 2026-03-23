import { approachContent, SECTION_IDS } from '../content'
import { ScrollReveal } from './ScrollReveal'
import styles from './ApproachSection.module.css'

export function ApproachSection() {
  const c = approachContent

  return (
    <section id={SECTION_IDS.approach} className={`section ${styles.section}`}>
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{c.title}</h2>
          <p className="section__intro">{c.intro}</p>
        </ScrollReveal>
        <ol className={styles.list}>
          {c.steps.map((title, i) => (
            <ScrollReveal key={title} delay={i * 0.06}>
              <li className={styles.item}>
                <span className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</span>
                <div className={styles.itemBody}>
                  <h3 className={styles.itemTitle}>{title}</h3>
                  <p className={styles.itemText}>{c.stepDetails[i]}</p>
                </div>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
