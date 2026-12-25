import { useEffect, useRef } from "react";
import { createGhostEmotions } from "../lib/ghostEngine";

export type GhostApi = { look: (x: number, y: number) => void; emote: (name: string) => void };

/* Living Canvas ghost sitting on the task field: it follows the caret and reacts to what happens there.
   Under reduced motion the engine itself draws a still frame. */
export function HeroGhost({ apiRef, label }: { apiRef: React.RefObject<GhostApi | null>; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const g = createGhostEmotions(canvas, {
      colors: () => ({ a: "#ff5a43", b: "#ff8a6b", ink: "#12171f", eye: "rgba(22, 9, 11, 0.9)", heart: "#ff5a43", anger: "#d92d18" }),
      zoom: 1.25,
      halo: false,
    });
    const hello = window.setTimeout(() => g.emote("wink"), 1900);
    apiRef.current = { look: (x, y) => g.lookAt(x, y, { hold: 1200 }), emote: (n) => g.emote(n) };
    return () => { window.clearTimeout(hello); apiRef.current = null; g.destroy(); };
  }, [apiRef]);
  /* the canvas is much wider than the ghost: only the ghost itself takes a touch, the keycaps next to it get theirs */
  return (
    <span className="ghost">
      <canvas ref={ref} width={840} height={560} role="img" aria-label={label} />
      <i onPointerDown={(e) => { e.preventDefault(); ref.current?.dispatchEvent(new PointerEvent("pointerdown", { bubbles: false, cancelable: true })); }} />
    </span>
  );
}
