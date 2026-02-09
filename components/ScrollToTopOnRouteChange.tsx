'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * При переходе: если главная с якорем (/#services и т.д.) — прокрутка к секции,
 * иначе — вверх.
 */
export default function ScrollToTopOnRouteChange() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    const isHomeWithHash = pathname === '/' && hash;

    if (isHomeWithHash) {
      const id = decodeURIComponent(hash);
      const scrollToEl = () => {
        const el = id ? document.getElementById(id) : null;
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      const t1 = setTimeout(() => scrollToEl(), 150);
      const t2 = setTimeout(() => scrollToEl(), 600);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}
