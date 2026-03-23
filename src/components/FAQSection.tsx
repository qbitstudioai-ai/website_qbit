import { useId, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { faqContent, SECTION_IDS } from '../content'
import { ScrollReveal } from './ScrollReveal'
import styles from './FAQSection.module.css'

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const baseId = useId()

  const toggle = (i: number) => {
    setOpenIndex((cur) => (cur === i ? null : i))
  }

  return (
    <section id={SECTION_IDS.faq} className="section">
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">FAQ</h2>
        </ScrollReveal>
        <div className={styles.list}>
          {faqContent.items.map((item, i) => {
            const isOpen = openIndex === i
            const panelId = `${baseId}-panel-${i}`
            const btnId = `${baseId}-btn-${i}`
            return (
              <ScrollReveal key={item.q} delay={i * 0.04}>
                <div className={styles.item}>
                  <button
                    type="button"
                    id={btnId}
                    className={styles.question}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                  >
                    <span>{item.q}</span>
                    <span className={styles.chevron} data-open={isOpen} aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        className={styles.answerWrap}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className={styles.answer}>{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
