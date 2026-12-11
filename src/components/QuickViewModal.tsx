/* ==========================================================================
   QUICK VIEW MODAL — WAAPI Animated, Accessible, Focus Trap
   ========================================================================== */

import { useEffect, useRef, useCallback } from 'react';
import { type Product } from './ProductCard';
import styles from './QuickViewModal.module.css';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: (product: Product) => void;
}

export function QuickViewModal({ product, isOpen, onClose, onAddToCart }: QuickViewModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const animationRef = useRef<Animation | null>(null);

  // Focus trap
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === 'Escape') {
      onClose();
      return;
    }

    if (e.key === 'Tab' && contentRef.current) {
      const focusableElements = contentRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement?.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    }
  }, [isOpen, onClose]);

  // WAAPI Animations
  useEffect(() => {
    if (!isOpen || !modalRef.current || !contentRef.current) return;

    // Save focused element
    previousActiveElement.current = document.activeElement as HTMLElement;

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Overlay animation
    const overlay = modalRef.current;
    const content = contentRef.current;

    overlay.style.display = 'flex';

    // Force reflow for animation
    overlay.offsetHeight;

    // Overlay fade in
    overlay.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      {
        duration: 200,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'forwards',
      }
    );

    // Content scale in
    animationRef.current = content.animate(
      [
        { opacity: 0, transform: 'scale(0.95) translateY(20px)' },
        { opacity: 1, transform: 'scale(1) translateY(0)' }
      ],
      {
        duration: 320,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'forwards',
      }
    );

    // Focus content
    content.focus();

    // Add keydown listener
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);

      // Restore focus
      previousActiveElement.current?.focus();
    };
  }, [isOpen, handleKeyDown]);

  // Close animation
  const closeWithAnimation = useCallback(() => {
    if (!modalRef.current || !contentRef.current) {
      onClose();
      return;
    }

    const overlay = modalRef.current;
    const content = contentRef.current;

    // Content scale out
    const contentAnim = content.animate(
      [
        { opacity: 1, transform: 'scale(1) translateY(0)' },
        { opacity: 0, transform: 'scale(0.95) translateY(20px)' }
      ],
      {
        duration: 200,
        easing: 'cubic-bezier(0.4, 0, 1, 1)',
        fill: 'forwards',
      }
    );

    // Overlay fade out
    overlay.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      {
        duration: 200,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'forwards',
      }
    );

    contentAnim.onfinish = () => {
      overlay.style.display = 'none';
      onClose();
    };
  }, [onClose]);

  if (!isOpen && !product) return null;

  if (!product) return null;

  return (
    <div
      ref={modalRef}
      className={styles.modal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      style={{ display: isOpen ? 'flex' : 'none' }}
    >
      {/* Backdrop */}
      <div
        className={styles.backdrop}
        onClick={closeWithAnimation}
        aria-hidden="true"
      />

      {/* Content */}
      <div
        ref={contentRef}
        className={styles.content}
        tabIndex={-1}
      >
        {/* Close Button */}
        <button
          className={styles.closeBtn}
          onClick={closeWithAnimation}
          aria-label="Cerrar vista rápida"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Product Image */}
        <div className={styles.imageWrapper}>
          <img
            src={product.image}
            alt={product.imageAlt}
            className={styles.image}
            loading="eager"
            decoding="async"
          />
        </div>

        {/* Product Info */}
        <div className={styles.info}>
          <div className={styles.meta}>
            <span className={styles.category}>{product.category}</span>
            {product.badge && (
              <span className={`${styles.badge} ${styles[`badge${product.badgeColor?.charAt(0).toUpperCase() + product.badgeColor.slice(1)}`]}`}>
                {product.badge}
              </span>
            )}
          </div>

          <h2 id="modal-title" className={styles.name}>{product.name}</h2>

          {product.rating && (
            <div className={styles.rating} aria-label={`${product.rating} de 5 estrellas`}>
              <div className={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" fill={i < Math.round(product.rating) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true" className={styles.star}>
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <span className={styles.ratingValue}>{product.rating.toFixed(1)}</span>
              {product.reviewCount && <span className={styles.reviewCount}>({product.reviewCount} reseñas)</span>}
            </div>
          )}

          <p className={styles.description}>{product.shortDescription}</p>

          {product.features && product.features.length > 0 && (
            <ul className={styles.features} aria-label="Características">
              {product.features.map((feature, i) => (
                <li key={i} className={styles.feature}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          )}

          {/* Price & Actions */}
          <div className={styles.priceActions}>
            <div className={styles.price}>
              <span className={styles.currentPrice}>{product.price}</span>
              {product.originalPrice && (
                <span className={styles.originalPrice}>{product.originalPrice}</span>
              )}
            </div>

            <div className={styles.actions}>
              <button
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={() => onAddToCart?.(product)}
                disabled={!onAddToCart}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Añadir al carrito
              </button>
              <a
                href={`/product/${product.slug}`}
                className={`${styles.btn} ${styles.btnSecondary}`}
                data-view-transition
              >
                Ver detalles completos
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewModal;