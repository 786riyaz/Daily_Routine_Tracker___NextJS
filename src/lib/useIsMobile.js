'use client';
import { useEffect, useState } from 'react';

// Same breakpoint as the CSS
export function useIsMobile(query = '(max-width: 768px)') {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
}
