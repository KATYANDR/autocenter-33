import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * При смене маршрута — прокрутка наверх.
 * Если в URL есть хэш (#catalog) — плавно скроллим к секции.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}
