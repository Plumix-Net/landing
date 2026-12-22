import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** Last scroll position of every history entry visited since the page loaded. */
const positions = new Map<string, number>();

/**
 * BrowserRouter leaves the scroll position alone, so a link followed from the middle of a page would
 * open the next one in its middle. New pages start at the top or at their #anchor; back and forward
 * return to where the reader was.
 */
export const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();
  const first = useRef(true);

  // A layout effect, so the listener is gone before the next page's shorter content moves the scroll.
  useLayoutEffect(() => {
    const save = () => positions.set(key, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [key]);

  useEffect(() => {
    const initial = first.current;
    first.current = false;
    // On the first load, step in only for an #anchor the browser has not already scrolled to.
    if (initial && (!hash || window.scrollY > 0)) return;

    const saved = navigation === "POP" ? positions.get(key) : undefined;
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (saved === undefined && target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: saved ?? 0, behavior: "instant" });
  }, [pathname, hash, key, navigation]);

  return null;
};
