import { useEffect } from 'react';
import { scrollToHashTarget } from '../utils/hashNavigation';

export function useHashNavigation() {
  useEffect(() => {
    let cleanup = scrollToHashTarget();

    const handleHashChange = () => {
      cleanup?.();
      cleanup = scrollToHashTarget();
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      cleanup?.();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);
}
