import { whyContent, SECTION_IDS } from '../content'
import { ScrollReveal } from './ScrollReveal'
import styles from './WhySection.module.css'

export function WhySection() {
  const c = whyContent

  return (
    <section id={SECTION_IDS.why} className={`section ${styles.section}`}>
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{c.title}</h2>
        </ScrollReveal>
        <ul className={styles.list}>
          {c.points.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 0.06}>
              <li className={styles.item}>
                <span className={styles.marker} aria-hidden="true" />
                <div>
                  <h3 className={styles.itemTitle}>{p.title}</h3>
                  <p className={styles.itemText}>{p.text}</p>
                </div>
              </li>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
