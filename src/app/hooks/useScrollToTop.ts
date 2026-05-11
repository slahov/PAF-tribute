import { useEffect } from 'react';
import { useLocation } from 'react-router';

// @ts-ignore
const scrollPositions = new Map<string, number>();

export const useScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === '/') {
      const savedPosition = scrollPositions.get('/');
      if (savedPosition !== undefined) {
        setTimeout(() => window.scrollTo(0, savedPosition), 0);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname === '/') {
      const handleScroll = () => {
        scrollPositions.set('/', window.scrollY);
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [pathname]);
};

