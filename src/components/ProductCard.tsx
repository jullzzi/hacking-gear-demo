/* ==========================================================================
   PRODUCT CARD — Apple/Classic Card with 3D Tilt & Quick View
   ========================================================================== */

import { useRef, useEffect, useState } from 'react';
import styles from './ProductCard.module.css';

export interface Product {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  price: string;
  originalPrice?: string;
  image: string;
  imageAlt: string;
  badge?: string;
  badgeColor?: 'accent' | 'success' | 'warning' | 'info';
  rating?: number;
  reviewCount?: number;
  features?: string[];
}

interface ProductCardProps {
  product: Product;
  index?: number;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, index = 0, onQuickView }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const animationRef = useRef<Animation | null>(null);

  // 3D Tilt Effect using WAAPI (supports both mouse and touch)
  const handlePointerMove = (clientX: number, clientY: number) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (clientX - centerX) / (rect.width / 2);
    const deltaY = (clientY - centerY) / (rect.height / 2);

    // Clamp values for subtle effect
    const maxTilt = 8; // degrees
    const x = Math.max(-maxTilt, Math.min(maxTilt, deltaY * maxTilt));
    const y = Math.max(-maxTilt, Math.min(maxTilt, -deltaX * maxTilt));

    setTilt({ x, y });

    // Use WAAPI for smooth 60fps animation
    if (animationRef.current) {
      animationRef.current.cancel();
    }

    animationRef.current = cardRef.current.animate(
      [
        { transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(0)` },
        { transform: `perspective(1000px) rotateX(${x}deg) rotateY(${y}deg) translateZ(20px)` }
      ],
      {
        duration: 150,
        easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
        fill: 'forwards',
      }
    );
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handlePointerMove(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    if (cardRef.current) {
      cardRef.current.animate(
        [
          { transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(20px)` },
          { transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)' }
        ],
        {
          duration: 400,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'forwards',
        }
      );
    }
  };

  const handleMouseLeaveCombined = () => {
    setIsHovered(false);
    handleMouseLeave();
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onQuickView?.(product);
    }
  };

  return (
    <article
      ref={cardRef}
      className={`${styles.card} ${isHovered ? styles.cardHovered : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeaveCombined}
      onMouseMove={handleMouseMove}
      onTouchStart={() => setIsHovered(true)}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeaveCombined}
      style={{
        animationDelay: `${index * 80}ms`,
        '--tilt-x': `${tilt.x}deg`,
        '--tilt-y': `${tilt.y}deg`,
      } as React.CSSProperties}
      data-animate="fade-in-up"
    >
      {/* Image Wrapper */}
      <div className={styles.imageWrapper}>
        <div className={styles.imageContainer}>
          <img
            src={product.image}
            alt={product.imageAlt}
            className={styles.image}
            loading="lazy"
            decoding="async"
          />
          {/* Glass Overlay on Hover */}
          <div className={styles.imageOverlay} aria-hidden="true">
            <button
              className={styles.quickViewBtn}
              onClick={handleQuickView}
              onKeyDown={handleKeyDown}
              aria-label={`Vista rápida de ${product.name}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span>Vista rápida</span>
            </button>
          </div>

          {product.badge && (
            <span className={`${styles.badge} ${styles[`badge${product.badgeColor?.charAt(0).toUpperCase() + product.badgeColor.slice(1)}`]}`}>
              {product.badge}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.category}>{product.category}</span>
          {product.rating && (
            <div className={styles.rating} aria-label={`${product.rating} de 5 estrellas, ${product.reviewCount || 0} reseñas`}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={styles.star}>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span>{product.rating.toFixed(1)}</span>
              {product.reviewCount && <span className={styles.reviewCount}>({product.reviewCount})</span>}
            </div>
          )}
        </div>

        <h3 className={styles.name}>
          <a href={`/product/${product.slug}`} data-view-transition>
            {product.name}
          </a>
        </h3>

        <p className={styles.description}>{product.shortDescription}</p>

        {product.features && product.features.length > 0 && (
          <ul className={styles.features} aria-label="Características principales">
            {product.features.slice(0, 3).map((feature, i) => (
              <li key={i} className={styles.feature}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        )}

        <div className={styles.priceRow}>
          <div className={styles.price}>
            <span className={styles.currentPrice}>{product.price}</span>
            {product.originalPrice && (
              <span className={styles.originalPrice}>{product.originalPrice}</span>
            )}
          </div>
          <button
            className={styles.addToCart}
            onClick={handleQuickView}
            aria-label={`Añadir ${product.name} al carrito`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;