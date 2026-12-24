import { useEffect, useRef } from "react";

/* A decorative silent loop laid over the still it was made from. Requested only near the screen, played only on it,
   and never under reduced motion or data saving: the still is a complete picture by itself. */
export function useLoop(src: string, wide = false) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    const save = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || save || matchMedia("(prefers-reduced-motion: reduce)").matches || (wide && matchMedia("(max-width: 560px)").matches)) return;
    let timer = 0;
    const go = () => { if (!v.src) v.src = src; v.play().catch(() => {}); };
    const on = () => { v.dataset.on = "true"; };
    v.addEventListener("playing", on);
    const io = new IntersectionObserver(([e]) => {
      window.clearTimeout(timer);
      if (!e.isIntersecting) { v.pause(); return; }
      if (document.readyState === "complete" && v.src) go(); else timer = window.setTimeout(go, 900);   // the page itself comes first
    }, { rootMargin: "120px" });
    io.observe(v);
    return () => { window.clearTimeout(timer); io.disconnect(); v.removeEventListener("playing", on); };
  }, [src, wide]);
  return ref;
}
