import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // requestAnimationFrame ensures the DOM paint loop resolves before adjusting viewport coordinates
    const scrollTarget = requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant", // "instant" provides proper native SPA routing behavior without jarring scrolling animations
      });
    });

    return () => cancelAnimationFrame(scrollTarget);
  }, [pathname]);

  return null;
}