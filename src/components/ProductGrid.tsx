/* ==========================================================================
   PRODUCT GRID — Masonry/Grid Layout with Stagger Entrance
   ========================================================================== */

import styles from './ProductGrid.module.css';
import { ProductCard, type Product } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  columns?: { mobile: number; tablet: number; desktop: number };
  gap?: string;
  onQuickView?: (product: Product) => void;
  className?: string;
}

const defaultColumns = { mobile: 1, tablet: 2, desktop: 3 };

export function ProductGrid({
  products,
  columns = defaultColumns,
  gap = 'var(--space-6)',
  onQuickView,
  className = '',
}: ProductGridProps) {
  return (
    <section className={`${styles.grid} ${className}`} aria-label="Productos" id="productos">
      <div
        className={styles.gridInner}
        style={{
          '--grid-gap': gap,
          '--grid-cols-mobile': columns.mobile,
          '--grid-cols-tablet': columns.tablet,
          '--grid-cols-desktop': columns.desktop,
        } as React.CSSProperties}
        role="list"
      >
        {products.map((product, index) => (
          <div key={product.slug} className={styles.gridItem} role="listitem">
            <ProductCard product={product} index={index} onQuickView={onQuickView} />
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className={styles.emptyState} role="status">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <h3>No se encontraron productos</h3>
          <p>Intenta cambiar los filtros o busca en otra categoría.</p>
        </div>
      )}
    </section>
  );
}

export default ProductGrid;