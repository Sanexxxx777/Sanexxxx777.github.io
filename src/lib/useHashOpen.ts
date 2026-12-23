import { useEffect, type RefObject } from "react";
import { smoothBehavior } from "./scroll";

/* Opens a <details> when the URL hash names it or something inside it, and scrolls there:
   links from other sites point at single works, proofs and parts of the trading system. */
export function useHashOpen(ref: RefObject<HTMLDetailsElement | null>) {
  useEffect(() => {
    const check = () => {
      const box = ref.current;
      const target = document.getElementById(window.location.hash.slice(1));
      if (box && target && box.contains(target)) {
        box.open = true;
        target.scrollIntoView({ behavior: smoothBehavior(), block: "start" });
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [ref]);
}
