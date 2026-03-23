import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BrandLogo } from './BrandLogo'
import { LINKS, NAV_ANCHORS } from '../content'
import styles from './Header.module.css'

function scrollToId(id: string) {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useLayoutEffect(() => {
    const el = headerRef.current
    if (!el || typeof ResizeObserver === 'undefined') return

    const sync = () => {
      document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`)
    }
    sync()
    const ro = new ResizeObserver(sync)
    ro.observe(el)
    return () => {
      ro.disconnect()
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  const nav = (
    <nav className={styles.nav} aria-label="Основная навигация">
      <ul className={styles.navList}>
        {NAV_ANCHORS.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={styles.navLink}
              onClick={(e) => {
                e.preventDefault()
                scrollToId(item.id)
                closeMenu()
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )

  return (
    <header ref={headerRef} className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.centerCluster}>
          <BrandLogo />
          <div className={styles.desktop}>{nav}</div>
        </div>
        <div className={styles.actions}>
          <a className={`btn btn--primary ${styles.phoneBtn}`} href={`tel:${LINKS.phoneTel}`}>
            {LINKS.phoneDisplay}
          </a>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={styles.burgerBar} data-open={open} />
            <span className={styles.burgerBar} data-open={open} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.mobileOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className={styles.mobilePanel}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {nav}
              <a className="btn btn--primary" href={`tel:${LINKS.phoneTel}`} onClick={closeMenu}>
                {LINKS.phoneDisplay}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
