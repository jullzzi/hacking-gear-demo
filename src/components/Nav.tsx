/* ==========================================================================
   NAV COMPONENT — Apple/Classic Navigation
   ========================================================================== */

import styles from './Nav.module.css';

// Types
interface NavLink {
  href: string;
  label: string;
}

interface NavProps {
  links?: NavLink[];
  logo?: {
    text: string;
    href: string;
  };
}

const defaultLinks: NavLink[] = [
  { href: '/', label: 'Inicio' },
  { href: '#productos', label: 'Productos' },
  { href: '#categorias', label: 'Categorías' },
  { href: '#acerca', label: 'Acerca' },
];

export function Nav({ links = defaultLinks, logo = { text: 'Hacking Gear', href: '/' } }: NavProps) {
  return (
    <header className={styles.nav} role="banner">
      <div className={styles.container}>
        <a href={logo.href} className={styles.logo} aria-label={`${logo.text} - Inicio`}>
          <svg className={styles.logoIcon} viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" className={styles.logoBg} />
            <path d="M8 16L14 22L24 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={styles.logoCheck} />
          </svg>
          <span className={styles.logoText}>{logo.text}</span>
        </a>

        <nav className={styles.menu} role="navigation" aria-label="Navegación principal">
          <ul className={styles.list} role="list">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.link} data-view-transition>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button className={styles.themeToggle} aria-label="Cambiar tema" data-theme-toggle>
            <svg className={`${styles.themeIcon} ${styles.themeIconSun}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
            <svg className={`${styles.themeIcon} ${styles.themeIconMoon}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>

          <button className={styles.cart} aria-label="Carrito (0 items)" data-cart-toggle>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className={styles.cartCount} aria-hidden="true">0</span>
          </button>

          <button className={styles.menuToggle} aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-menu" data-menu-toggle>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={styles.mobileOverlay} id="nav-menu" role="dialog" aria-label="Menú móvil" hidden>
        <nav className={styles.mobileMenu} role="navigation">
          <ul role="list">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.mobileLink} data-view-transition>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#legal" className={styles.mobileLink} data-view-transition>
                Legal
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Nav;