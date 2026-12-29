import { type RefObject, useEffect } from "react";

const CELL = 8;
const RADIUS = 135;

/** How quickly things settle, in milliseconds. Fading is slow, for a trail. */
const FOLLOW = 90;
const BRIGHTEN = 110;
const FADE = 420;

/** Below this a mark is too faint to see. */
const FAINT = 0.02;

/** Smooth from 1 at the pointer to 0 at the edge of the glow. */
function getStrength(distance: number) {
  const t = Math.max(0, 1 - distance / RADIUS);
  return t * t * (3 - 2 * t);
}

/** The marks of the artwork: crosses, then pluses, then dots as light fades. */
function addMark(path: Path2D, x: number, y: number, light: number) {
  if (light > 0.6) {
    path.moveTo(x - 2.1, y - 2.1);
    path.lineTo(x + 2.1, y + 2.1);
    path.moveTo(x + 2.1, y - 2.1);
    path.lineTo(x - 2.1, y + 2.1);
  } else if (light > 0.25) {
    path.moveTo(x - 2.3, y);
    path.lineTo(x + 2.3, y);
    path.moveTo(x, y - 2.3);
    path.lineTo(x, y + 2.3);
  } else {
    path.moveTo(x - 0.6, y);
    path.lineTo(x + 0.6, y);
  }
}

/**
 * Lights up a grid of small marks around the mouse while it is over the
 * canvas's parent. They fade behind it. Nothing runs once all is still.
 */
export function useHalftoneGlow(
  canvasRef: RefObject<HTMLCanvasElement | null>,
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const area = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !area || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: 0, y: 0, isInside: false };
    const glow = { x: 0, y: 0 };
    let columns = 0;
    let rows = 0;
    let lights = new Float32Array();
    let frame = 0;
    let lastTime = 0;

    function resize() {
      if (!canvas) return;
      const ratio = Math.min(2, window.devicePixelRatio);
      const { clientWidth, clientHeight } = canvas;
      canvas.width = clientWidth * ratio;
      canvas.height = clientHeight * ratio;
      context?.scale(ratio, ratio);
      columns = Math.ceil(clientWidth / CELL);
      rows = Math.ceil(clientHeight / CELL);
      lights = new Float32Array(columns * rows);
    }

    function draw(time: number) {
      if (!canvas || !context) return;
      const elapsed = Math.min(50, time - lastTime);
      lastTime = time;

      const ease = (duration: number) => 1 - Math.exp(-elapsed / duration);
      const [follow, brighten, fade] = [FOLLOW, BRIGHTEN, FADE].map(ease);
      glow.x += (mouse.x - glow.x) * follow;
      glow.y += (mouse.y - glow.y) * follow;

      // Marks of about the same brightness are drawn in one go.
      const paths = Array.from({ length: 10 }, () => new Path2D());
      let change = 0;
      for (let index = 0; index < lights.length; index++) {
        const x = ((index % columns) + 0.5) * CELL;
        const y = (Math.floor(index / columns) + 0.5) * CELL;
        const target = mouse.isInside
          ? getStrength(Math.hypot(x - glow.x, y - glow.y))
          : 0;
        const step =
          (target - lights[index]) * (target > lights[index] ? brighten : fade);
        lights[index] += step;
        change = Math.max(change, Math.abs(step));

        const light = lights[index];
        if (light > FAINT) {
          addMark(paths[Math.min(9, Math.floor(light * 10))], x, y, light);
        }
      }

      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      context.strokeStyle = getComputedStyle(canvas).color;
      context.lineWidth = 1.3;
      paths.forEach((path, level) => {
        context.globalAlpha = (level + 1) / 10;
        context.stroke(path);
      });

      if (change > 0.0005) {
        frame = requestAnimationFrame(draw);
      } else {
        frame = 0;
        if (!mouse.isInside) {
          lights.fill(0);
          context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
        }
      }
    }

    function start() {
      if (frame) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(draw);
    }

    function onMove(event: PointerEvent) {
      if (!canvas || event.pointerType !== "mouse" || reduced.matches) return;
      const box = canvas.getBoundingClientRect();
      mouse.x = event.clientX - box.x;
      mouse.y = event.clientY - box.y;
      if (!mouse.isInside) {
        mouse.isInside = true;
        glow.x = mouse.x;
        glow.y = mouse.y;
      }
      start();
    }

    function onLeave() {
      if (!mouse.isInside) return;
      mouse.isInside = false;
      start();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const events = new AbortController();
    const options = { passive: true, signal: events.signal };
    area.addEventListener("pointermove", onMove, options);
    area.addEventListener("pointerleave", onLeave, options);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      events.abort();
    };
  }, [canvasRef]);
}
