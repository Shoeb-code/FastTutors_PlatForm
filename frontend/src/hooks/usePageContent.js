import { useEffect, useState } from "react";
import { getPageContent, getPageContentSync } from "../services/contentService";

export function usePageContent(slug) {
  const [content, setContent] = useState(() => getPageContentSync(slug));
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    getPageContent(slug)
      .then((data) => {
        if (active && data) {
          setContent((prev) => (prev === data ? prev : data));
        }
      })
      .catch((err) => {
        if (active) {
          setError(err);
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return { content, error };
}
