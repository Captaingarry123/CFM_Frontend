import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Sticky horizontal subnav with scroll indicator arrows when items overflow.
 */
export default function SubnavBar({ ariaLabel, children }) {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined' && trackRef.current) {
      ro = new ResizeObserver(updateScrollState);
      ro.observe(trackRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateScrollState);
      if (ro) ro.disconnect();
    };
  }, [updateScrollState]);

  const scrollByStep = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 220, behavior: 'smooth' });
  };

  return (
    <nav className="subnav" aria-label={ariaLabel}>
      <div className="wrap subnav-shell">
        {canScrollLeft && (
          <button
            type="button"
            className="subnav-arrow left"
            aria-label="Scroll tabs left"
            onClick={() => scrollByStep(-1)}
          >
            <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}
        <div
          ref={trackRef}
          className="subnav-track"
          onScroll={updateScrollState}
        >
          {children}
        </div>
        {canScrollRight && (
          <button
            type="button"
            className="subnav-arrow right"
            aria-label="Scroll tabs right"
            onClick={() => scrollByStep(1)}
          >
            <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}
      </div>
    </nav>
  );
}
