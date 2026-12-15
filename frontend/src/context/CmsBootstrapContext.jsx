import { useEffect, useState } from "react";
import api from "../services/api.js";
import { CmsBootstrapContext } from "../hooks/useCmsBootstrap.js";

const BOOTSTRAP_CACHE_KEY = "ft_cms_bootstrap_v1";
let memoryCache = null;

function readInitialCache() {
  if (memoryCache) return memoryCache;
  try {
    const raw = sessionStorage.getItem(BOOTSTRAP_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.expiresAt > Date.now()) {
      memoryCache = parsed.data;
      return parsed.data;
    }
  } catch {
    // Ignore storage issues
  }
  return null;
}

export function CmsBootstrapProvider({ children }) {
  const [data, setData] = useState(
    () =>
      readInitialCache() || {
        navigation: null,
        footer: null,
        settings: null,
      }
  );

  useEffect(() => {
    let active = true;
    api
      .get("/public/cms/bootstrap")
      .then((res) => {
        const payload = res.data?.data;
        if (!active || !payload) return;
        memoryCache = payload;
        setData(payload);
        try {
          sessionStorage.setItem(
            BOOTSTRAP_CACHE_KEY,
            JSON.stringify({ data: payload, expiresAt: Date.now() + 60 * 1000 })
          );
        } catch {
          // Ignore quota errors
        }
      })
      .catch(() => {
        // Non-blocking fallback
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <CmsBootstrapContext.Provider value={data}>
      {children}
    </CmsBootstrapContext.Provider>
  );
}
