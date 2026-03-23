import { LINKS, socialBlockContent, SECTION_IDS } from '../content'
import { ScrollReveal } from './ScrollReveal'
import styles from './SocialSection.module.css'

function IconTg() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"
      />
    </svg>
  )
}

function IconVk() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.677.863 2.573 2.303 4.827 2.896 4.827.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.643v4.063c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.203.966-2.185 3.79-2.185 3.79-.186.305-.254.44 0 .78.186.254.796.779 1.202 1.253.745.847 1.32 1.558 1.473 2.05.17.491-.085.744-.576.744z"
      />
    </svg>
  )
}

export function SocialSection() {
  const c = socialBlockContent

  return (
    <section id={SECTION_IDS.social} className={`section ${styles.section}`}>
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{c.title}</h2>
          <p className="section__intro">{c.body}</p>
        </ScrollReveal>
        <div className={styles.cards}>
          <ScrollReveal delay={0.05}>
            <a className={styles.card} href={LINKS.telegram} target="_blank" rel="noreferrer">
              <IconTg />
              <div className={styles.cardText}>
                <span className={styles.cardTitle}>{c.tg.label}</span>
                <span className={styles.cardHint}>{c.tg.hint}</span>
              </div>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </a>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <a className={styles.card} href={LINKS.vk} target="_blank" rel="noreferrer">
              <IconVk />
              <div className={styles.cardText}>
                <span className={styles.cardTitle}>{c.vk.label}</span>
                <span className={styles.cardHint}>{c.vk.hint}</span>
              </div>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
