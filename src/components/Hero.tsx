/* ==========================================================================
   HERO SECTION — Apple/Classic Hero with Scroll-Driven Animations
   ========================================================================== */

import styles from './Hero.module.css';

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  scrollIndicator?: boolean;
}

const defaultProps = {
  title: 'Hacking Gear',
  subtitle: 'Herramientas reales. Experiencia ficticia.',
  description: 'Explora una selección curada de hardware y software de cybersecurity. Flipper Zero, WiFi Pineapple, HackRF One, Proxmark3 y más. Una tienda de demostración con estética iOS 26 Liquid Glass.',
  primaryCTA: { label: 'Ver Productos', href: '#productos' },
  secondaryCTA: { label: 'Saber más', href: '#acerca' },
  scrollIndicator: true,
};

// Preview product icons (SVGs for consistent rendering)
const previewProducts = [
  { name: 'Flipper Zero', slug: 'flipper-zero', color: '#FF6B35', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/>
      <path d="M12 6v6l4 2"/>
    </svg>
  )},
  { name: 'WiFi Pineapple', slug: 'wifi-pineapple', color: '#00D4AA', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
    </svg>
  )},
  { name: 'HackRF One', slug: 'hackrf-one', color: '#6366F1', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
      <path d="M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
    </svg>
  )},
  { name: 'Proxmark3', slug: 'proxmark3-rdv4', color: '#F59E0B', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="M6 8h12M6 12h8M6 16h4"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  )},
  { name: 'USB Rubber Ducky', slug: 'usb-rubber-ducky', color: '#EF4444', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
    </svg>
  )},
  { name: 'LAN Turtle', slug: 'lan-turtle', color: '#10B981', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <path d="M12 22V12M12 12l-4-4M12 12l4-4"/>
    </svg>
  )},
];

export function Hero({
  title = defaultProps.title,
  subtitle = defaultProps.subtitle,
  description = defaultProps.description,
  primaryCTA = defaultProps.primaryCTA,
  secondaryCTA = defaultProps.secondaryCTA,
  scrollIndicator = defaultProps.scrollIndicator,
}: HeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title" id="inicio">
      {/* Background Layers */}
      <div className={styles.bgLayers} aria-hidden="true">
        <div className={`${styles.bgLayer} ${styles.bgLayer1}`} />
        <div className={`${styles.bgLayer} ${styles.bgLayer2}`} />
        <div className={`${styles.bgLayer} ${styles.bgLayer3}`} />
        <div className={styles.gridOverlay} aria-hidden="true" />
      </div>

      {/* Floating Glass Elements */}
      <div className={styles.floaters} aria-hidden="true">
        <div className={`${styles.floater} ${styles.floater1}`} />
        <div className={`${styles.floater} ${styles.floater2}`} />
        <div className={`${styles.floater} ${styles.floater3}`} />
        <div className={`${styles.floater} ${styles.floater4}`} />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge} data-animate="fade-in-up">
            <span className={styles.badgeDot} aria-hidden="true" />
            <span>Demo ficticia — No es una tienda real</span>
          </div>

          <h1 id="hero-title" className={styles.title} data-animate="fade-in-up" style={{ animationDelay: '100ms' }}>
            {title}
          </h1>

          <p className={styles.subtitle} data-animate="fade-in-up" style={{ animationDelay: '200ms' }}>
            {subtitle}
          </p>

          <p className={styles.description} data-animate="fade-in-up" style={{ animationDelay: '300ms' }}>
            {description}
          </p>

          <div className={styles.ctaGroup} data-animate="fade-in-up" style={{ animationDelay: '400ms' }}>
            <a href={primaryCTA.href} className={`${styles.cta} ${styles.ctaPrimary}`} data-view-transition>
              {primaryCTA.label}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href={secondaryCTA.href} className={`${styles.cta} ${styles.ctaSecondary}`} data-view-transition>
              {secondaryCTA.label}
            </a>
          </div>

          <div className={styles.trust} data-animate="fade-in-up" style={{ animationDelay: '500ms' }}>
            <span className={styles.trustLabel}>Categorías destacadas</span>
            <div className={styles.trustTags}>
              <span className={styles.trustTag}>Hardware</span>
              <span className={styles.trustTag}>SDR</span>
              <span className={styles.trustTag}>RFID/NFC</span>
              <span className={styles.trustTag}>WiFi</span>
              <span className={styles.trustTag}>Software</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        {scrollIndicator && (
          <div className={styles.scrollIndicator} data-animate="fade-in" style={{ animationDelay: '800ms' }} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
            <span>Desliza para explorar</span>
          </div>
        )}
      </div>

      {/* Product Preview Cards */}
      <div className={styles.preview} aria-label="Vista previa de productos">
        <div className={styles.previewTrack}>
          {previewProducts.map((item, i) => (
            <a key={item.name} href={`/product/${item.slug}`} className={styles.previewCard} data-view-transition style={{ animationDelay: `${600 + i * 80}ms` }} data-animate="scale-in">
              <div className={styles.previewIcon} style={{ background: item.color }}>
                {item.icon}
              </div>
              <span className={styles.previewName}>{item.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;