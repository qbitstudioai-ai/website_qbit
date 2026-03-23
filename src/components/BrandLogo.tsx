import { BRAND } from '../content'
import logoUrl from '../assets/logo.png'
import styles from './BrandLogo.module.css'

type Props = {
  className?: string
  as?: 'link' | 'div'
  /** heroRail — левое поле широкого экрана; hero — рядом с заголовком на узких */
  variant?: 'header' | 'footer' | 'hero' | 'heroRail'
}

const alt = `${BRAND.name} ${BRAND.tagline}`

export function BrandLogo({ className, as = 'link', variant = 'header' }: Props) {
  const logoClass =
    variant === 'footer'
      ? `${styles.logo} ${styles.logoFooter}`
      : variant === 'heroRail'
        ? `${styles.logo} ${styles.logoHeroRail}`
        : variant === 'hero'
          ? `${styles.logo} ${styles.logoHero}`
          : `${styles.logo} ${styles.logoHeader}`

  const img = <img src={logoUrl} alt={alt} className={logoClass} decoding="async" />

  if (as === 'div') {
    return <div className={`${styles.brand} ${className ?? ''}`}>{img}</div>
  }

  return (
    <a href="#hero" className={`${styles.brand} ${className ?? ''}`} aria-label={`${alt} — на главную`}>
      {img}
    </a>
  )
}
