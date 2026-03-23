import type { MouseEvent } from 'react'
import { BrandLogo } from './BrandLogo'
import { footerContent, LINKS, NAV_ANCHORS } from '../content'
import styles from './Footer.module.css'

function go(e: MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function Footer() {
  const c = footerContent

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <BrandLogo as="div" variant="footer" />
          <p className={styles.tagline}>{c.tagline}</p>
        </div>
        <nav className={styles.nav} aria-label="Навигация в подвале">
          <span className={styles.navTitle}>Разделы</span>
          <ul className={styles.navList}>
            {NAV_ANCHORS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={styles.navLink}
                  onClick={(e) => go(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.contactCol}>
          <span className={styles.navTitle}>Контакты</span>
          <ul className={styles.contactList}>
            <li>
              <a href={LINKS.telegram} target="_blank" rel="noreferrer">
                Telegram
              </a>
            </li>
            <li>
              <a href={LINKS.vk} target="_blank" rel="noreferrer">
                ВКонтакте
              </a>
            </li>
            <li>
              <a href={`tel:${LINKS.phoneTel}`}>{LINKS.phoneDisplay}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.copyRow}>
        <div className="container">
          <p className={styles.copy}>{c.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
