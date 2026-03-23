import { directionsContent, SECTION_IDS } from '../content'
import { DirectionsNetworkBackdrop } from './decor/DirectionsNetworkBackdrop'
import { ScrollReveal } from './ScrollReveal'
import styles from './DirectionsSection.module.css'

export function DirectionsSection() {
  const c = directionsContent

  return (
    <section id={SECTION_IDS.directions} className={`section ${styles.section}`}>
      <DirectionsNetworkBackdrop />
      <div className={`container ${styles.content}`}>
        <ScrollReveal>
          <h2 className="section__title">{c.title}</h2>
          <p className="section__intro">{c.intro}</p>
        </ScrollReveal>
        <div className={styles.grid}>
          {c.items.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.04}>
              <article className={styles.card}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
