/* ==========================================================================
   HERO SECTION — Liquid Glass Hero with Scroll-Driven Animations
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
          {[
            { name: 'Flipper Zero', icon: '🐬', color: '#FF6B35' },
            { name: 'WiFi Pineapple', icon: '🍍', color: '#00D4AA' },
            { name: 'HackRF One', icon: '📡', color: '#6366F1' },
            { name: 'Proxmark3', icon: '🔑', color: '#F59E0B' },
            { name: 'USB Rubber Ducky', icon: '🦆', color: '#EF4444' },
            { name: 'LAN Turtle', icon: '🐢', color: '#10B981' },
          ].map((item, i) => (
            <a key={item.name} href={`/product/${item.name.toLowerCase().replace(/\s+/g, '-')}`} className={styles.previewCard} data-view-transition style={{ animationDelay: `${600 + i * 80}ms` }} data-animate="scale-in">
              <div className={styles.previewIcon} style={{ background: item.color }}>
                <span aria-hidden="true">{item.icon}</span>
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