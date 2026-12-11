/* ==========================================================================
   CATEGORY FILTER — Pill Filters with Sliding Indicator Animation
   ========================================================================== */

import { useState, useRef, useEffect, useCallback } from 'react';
import styles from './CategoryFilter.module.css';

interface CategoryFilterProps {
  categories: string[];
  activeCategory?: string;
  onChange?: (category: string) => void;
  className?: string;
  scrollContainer?: HTMLElement | null;
}

export function CategoryFilter({
  categories,
  activeCategory = categories[0] || 'Todos',
  onChange,
  className = '',
  scrollContainer = null,
}: CategoryFilterProps) {
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});
  const buttonsRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonGroupRef = useRef<HTMLDivElement>(null);

  // Update indicator position
  const updateIndicator = useCallback((category: string) => {
    const button = buttonsRef.current.get(category);
    const container = containerRef.current;
    if (!button || !container) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    setIndicatorStyle({
      width: buttonRect.width,
      transform: `translateX(${buttonRect.left - containerRect.left}px)`,
      opacity: 1,
    });
  }, []);

  // Initial setup and updates
  useEffect(() => {
    updateIndicator(activeCategory);
  }, [activeCategory, updateIndicator]);

  // Handle scroll to keep indicator aligned if buttonGroup scrolls (mobile)
  useEffect(() => {
    const container = scrollContainer || buttonGroupRef.current;
    if (!container) return;

    const handleScroll = () => updateIndicator(activeCategory);
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [activeCategory, scrollContainer, updateIndicator]);

  const handleClick = (category: string, e: React.MouseEvent<HTMLButtonElement>) => {
    onChange?.(category);
    // Indicator will update via useEffect when activeCategory changes
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.filter} ${className}`}
      role="group"
      aria-label="Filtrar por categoría"
      data-filter-scroll
    >
      {/* Sliding Indicator */}
      <div className={styles.indicator} style={indicatorStyle} aria-hidden="true" />

      {/* Filter Buttons */}
      <div ref={buttonGroupRef} className={styles.buttonGroup} role="listbox" aria-activedescendant={activeCategory}>
        {categories.map((category) => (
          <button
            key={category}
            ref={(el) => {
              if (el) buttonsRef.current.set(category, el);
            }}
            className={`${styles.button} ${activeCategory === category ? styles.buttonActive : ''}`}
            onClick={(e) => handleClick(category, e)}
            role="option"
            aria-selected={activeCategory === category}
            id={`filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
            data-category={category}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;