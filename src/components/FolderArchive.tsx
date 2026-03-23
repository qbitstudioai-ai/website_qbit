import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { folderScenarios, kartotekaContent, SECTION_IDS, type FolderScenario } from '../content'
import { ScrollReveal } from './ScrollReveal'
import styles from './FolderArchive.module.css'

const fileDefs: { key: 'problem' | 'solution' | 'result'; label: string }[] = [
  { key: 'problem', label: kartotekaContent.fileLabels[0] },
  { key: 'solution', label: kartotekaContent.fileLabels[1] },
  { key: 'result', label: kartotekaContent.fileLabels[2] },
]

function scenarioBody(s: FolderScenario, key: 'problem' | 'solution' | 'result') {
  if (key === 'problem') return s.problem
  if (key === 'solution') return s.solution
  return s.result
}

export function FolderArchive() {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => {
    setOpenId((cur) => (cur === id ? null : id))
  }

  return (
    <section id={SECTION_IDS.kartoteka} className={`section ${styles.section}`}>
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{kartotekaContent.title}</h2>
          <p className="section__intro">{kartotekaContent.subtitle}</p>
        </ScrollReveal>

        <div className={styles.folderGrid}>
          {folderScenarios.map((scenario) => {
            const isOpen = openId === scenario.id
            return (
              <div key={scenario.id} className={styles.cell}>
                <div className={styles.emergeZone}>
                  <AnimatePresence initial={false} mode="sync">
                    {isOpen && (
                      <motion.div
                        key={scenario.id}
                        className={styles.filesStack}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {fileDefs.map((fd, i) => (
                          <motion.article
                            key={fd.key}
                            className={styles.file}
                            initial={{ opacity: 0, y: 36 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{
                              duration: 0.4,
                              delay: i * 0.07,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <span className={styles.fileLabel}>{fd.label}</span>
                            <p className={styles.fileBody}>{scenarioBody(scenario, fd.key)}</p>
                          </motion.article>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <motion.button
                  type="button"
                  className={`${styles.folder} ${isOpen ? styles.folderOpen : ''}`}
                  onClick={() => toggle(scenario.id)}
                  aria-expanded={isOpen}
                  aria-controls={`folder-panel-${scenario.id}`}
                  id={`folder-trigger-${scenario.id}`}
                  layout
                  whileTap={{ scale: 0.992 }}
                >
                  <span className={styles.folderTab} data-active={isOpen} />
                  <span className={styles.folderMeta}>
                    <span className={styles.folderIndex}>{scenario.index}</span>
                    <span className={styles.folderTitle}>{scenario.title}</span>
                  </span>
                  <span className="visually-hidden">
                    {isOpen ? 'Свернуть сценарий' : 'Развернуть сценарий'}
                  </span>
                </motion.button>
                <div
                  id={`folder-panel-${scenario.id}`}
                  className="visually-hidden"
                  aria-live="polite"
                >
                  {isOpen
                    ? `${fileDefs.map((f) => `${f.label}: ${scenarioBody(scenario, f.key)}`).join(' ')}`
                    : ''}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
