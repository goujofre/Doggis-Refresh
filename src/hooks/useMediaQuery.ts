import { useState, useEffect } from 'react';

/**
 * Devuelve `true` cuando la media query coincide y se re-renderiza al cambiar.
 * Inicializa con el valor real para evitar un parpadeo en el primer render.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);

    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/** Breakpoint mobile usado en toda la app (Tailwind `md` = 768px). */
export const useIsMobile = () => useMediaQuery('(max-width: 768px)');
