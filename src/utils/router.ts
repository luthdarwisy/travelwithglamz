import { useState, useEffect, useCallback } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export type AppRoute = 'home' | 'umrah' | 'alaqsa' | 'admin' | 'package-detail';

function getRouteInfoFromPath(pathname: string): { route: AppRoute; slug?: string } {
  const cleanPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (cleanPath === '/admin' || cleanPath === '/staff') {
    return { route: 'admin' };
  }
  if (cleanPath === '/umrah') {
    return { route: 'umrah' };
  }
  if (cleanPath === '/al-aqsa' || cleanPath === '/alaqsa' || cleanPath === '/aqsa') {
    return { route: 'alaqsa' };
  }
  if (cleanPath.startsWith('/packages/') || cleanPath.startsWith('/package/')) {
    const parts = cleanPath.split('/').filter(Boolean);
    const slug = parts[1];
    return { route: 'package-detail', slug };
  }
  return { route: 'home' };
}

export function useRouter() {
  const [routeState, setRouteState] = useState<{ route: AppRoute; slug?: string }>(() => {
    if (typeof window !== 'undefined') {
      return getRouteInfoFromPath(window.location.pathname);
    }
    return { route: 'home' };
  });

  useEffect(() => {
    const handlePopState = () => {
      // Revert any active ScrollTrigger DOM pinning synchronously before React reconciliation
      try {
        const triggers = ScrollTrigger.getAll();
        triggers.forEach((st) => {
          if (st.pin) {
            st.kill(true);
          }
        });
      } catch {
        // Fallback if ScrollTrigger not yet initialized
      }
      setRouteState(getRouteInfoFromPath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((targetPath: string) => {
    if (typeof window === 'undefined') return;

    const targetInfo = getRouteInfoFromPath(targetPath);
    let url = targetPath;
    if (targetInfo.route === 'home') url = '/';
    else if (targetInfo.route === 'umrah') url = '/umrah';
    else if (targetInfo.route === 'alaqsa') url = '/al-aqsa';
    else if (targetInfo.route === 'admin') url = '/admin';

    // Synchronously revert any ScrollTrigger DOM pins before React updates DOM tree
    try {
      const triggers = ScrollTrigger.getAll();
      triggers.forEach((st) => {
        if (st.pin) {
          st.kill(true);
        }
      });
    } catch {
      // Fallback
    }

    if (window.location.pathname !== url) {
      window.history.pushState({}, '', url);
    }
    setRouteState(targetInfo);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    // Dynamic document title update per route
    if (routeState.route === 'admin') {
      document.title = 'Admin Portal — TravelWithGlamz Package Management';
    } else if (routeState.route === 'umrah') {
      document.title = 'Umrah Pilgrimage — TravelWithGlamz | A Journey of Faith';
    } else if (routeState.route === 'alaqsa') {
      document.title = 'Al-Aqsa & Jordan Journey — TravelWithGlamz | Sacred History';
    } else if (routeState.route === 'package-detail') {
      document.title = 'Travel Package Details — TravelWithGlamz';
    } else {
      document.title = 'TravelWithGlamz — Immersive Cinematic Travel';
    }
  }, [routeState.route]);

  return { route: routeState.route, packageSlug: routeState.slug, navigate };
}
