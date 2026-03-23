import { contactsContent, EMAIL_PLACEHOLDER, LINKS, SECTION_IDS } from '../content'
import { ScrollReveal } from './ScrollReveal'
import styles from './ContactsSection.module.css'

export function ContactsSection() {
  const c = contactsContent

  return (
    <section id={SECTION_IDS.contacts} className="section">
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{c.title}</h2>
          <p className="section__intro">{c.subtitle}</p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <dl className={styles.dl}>
            <div className={styles.row}>
              <dt>Telegram</dt>
              <dd>
                <a href={LINKS.telegram} target="_blank" rel="noreferrer" className={styles.link}>
                  t.me/qbit_studioai
                </a>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>Телефон</dt>
              <dd>
                <a href={`tel:${LINKS.phoneTel}`} className={styles.link}>
                  {LINKS.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>ВКонтакте</dt>
              <dd>
                <a href={LINKS.vk} target="_blank" rel="noreferrer" className={styles.link}>
                  vk.com/qbit.studioai
                </a>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>Email</dt>
              <dd className={EMAIL_PLACEHOLDER ? undefined : styles.muted}>
                {EMAIL_PLACEHOLDER ? (
                  <a href={`mailto:${EMAIL_PLACEHOLDER}`} className={styles.link}>
                    {EMAIL_PLACEHOLDER}
                  </a>
                ) : (
                  c.emailPending
                )}
              </dd>
            </div>
          </dl>
        </ScrollReveal>
      </div>
    </section>
  )
}
