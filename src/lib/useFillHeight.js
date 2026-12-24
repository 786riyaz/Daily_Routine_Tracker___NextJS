'use client';
import { useCallback, useEffect, useState } from 'react';

// Sizes an element to reach the bottom of the window, whatever the header above it measures.
export function useFillHeight() {
  const [el, setEl] = useState(null);

  useEffect(() => {
    if (!el) return;
    const fit = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const shell = el.closest('.app-shell');
      if (shell) shell.style.paddingBottom = '16px'; // less empty space under the panel
      el.style.setProperty('--fill-height', `${window.innerHeight - top - 16}px`);
    };
    fit();
    // the header changes height once the account buttons and fonts arrive
    const observer = new ResizeObserver(fit);
    const header = document.querySelector('.app-header');
    if (header) observer.observe(header);
    window.addEventListener('resize', fit);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
      const shell = el.closest('.app-shell') || document.querySelector('.app-shell');
      if (shell) shell.style.paddingBottom = '';
    };
  }, [el]);

  return setEl;
}
