import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Pixel {
  x: number;
  y: number;
  born: number;
}

const PIXEL_SIZE = 12;
const TRAIL_LENGTH = 40;
const LIFETIME = 420; // ms
const MAX_OPACITY = 0.6; // o texto por baixo continua legível

/**
 * Rastro de pixels que segue o mouse por cima da página, sem receber cliques.
 * Adaptado de https://21st.dev/@jatin-yadav05/components/pixel-trail: usa um canvas,
 * que só é redesenhado enquanto há pixels na tela.
 */
export function PixelCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let pixels: Pixel[] = [];
    let last = { x: -PIXEL_SIZE, y: -PIXEL_SIZE };
    let frame = 0;

    const draw = () => {
      const now = performance.now();
      const scale = window.devicePixelRatio;
      const width = Math.round(window.innerWidth * scale);
      const height = Math.round(window.innerHeight * scale);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.fillStyle = getComputedStyle(canvas).color; // acompanha o tema

      pixels = pixels.filter((pixel) => now - pixel.born < LIFETIME);
      for (const { x, y, born } of pixels) {
        const life = Math.min(1, 1 - (now - born) / LIFETIME);
        const size = PIXEL_SIZE * (0.5 + life / 2);
        context.globalAlpha = life * MAX_OPACITY;
        context.fillRect(x - size / 2, y - size / 2, size, size);
      }
      frame = pixels.length ? requestAnimationFrame(draw) : 0;
    };

    const handlePointerMove = ({ clientX: x, clientY: y, pointerType }: PointerEvent) => {
      if (pointerType !== "mouse" || Math.hypot(x - last.x, y - last.y) <= PIXEL_SIZE) return;
      last = { x, y };
      pixels = [...pixels.slice(1 - TRAIL_LENGTH), { x, y, born: performance.now() }];
      if (!frame) frame = requestAnimationFrame(draw);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] h-full w-full text-accent" />;
}
