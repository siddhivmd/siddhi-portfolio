import { createContext, useContext, useEffect, useState } from 'react';
import * as defaults from '../data/content';
import { fetchSiteData } from '../lib/publicApi';

// Content edited in /admin overrides src/data/content.js section by section.
// Sections never edited (or if Supabase is unreachable) use content.js.

const CACHE_KEY = 'site-data-v1';
const SiteDataContext = createContext({ settings: null, content: {} });

function readCache() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY)) ?? null;
  } catch {
    return null;
  }
}

export function SiteDataProvider({ children }) {
  const [data, setData] = useState(() => readCache() ?? { settings: null, content: {} });

  useEffect(() => {
    let alive = true;
    fetchSiteData().then((fresh) => {
      if (!alive || !fresh) return;
      setData(fresh);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(fresh));
      } catch {
        /* storage full or blocked: fine, just no cache */
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  return <SiteDataContext.Provider value={data}>{children}</SiteDataContext.Provider>;
}

/** Content for one section: the admin's edited version if any, else content.js. */
export function useContent(key) {
  const { content } = useContext(SiteDataContext);
  return content?.[key] ?? defaults[key];
}

export function useSiteSettings() {
  return useContext(SiteDataContext).settings;
}
