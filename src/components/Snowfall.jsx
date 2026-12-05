
import { useEffect, useRef } from "react";

export default function Snowfall({
  count = 100,
  speed = 2,
  wind = 0.5,
  color = "#ffffff",
  size = [1, 4],
  opacity = [0.3, 1],
  scope = "screen",
  zIndex = 9999
}) {
  const canvasRef = useRef(null);

  const [minSize, maxSize] = size;
  const [minOpacity, maxOpacity] = opacity;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let animationId;
    let previousTime = 0;

    const random = (min, max) =>
      Math.random() * (max - min) + min;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const flakes = Array.from(
      { length: count },
      () => ({
        x: random(0, width),
        y: random(0, height),
        radius: random(minSize, maxSize),
        velocity: random(0.5, 1.5),
        opacity: random(minOpacity, maxOpacity)
      })
    );

    const animate = (time) => {
      const delta = previousTime
        ? Math.min((time - previousTime) / 16.67, 2)
        : 1;

      previousTime = time;

      ctx.clearRect(0, 0, width, height);

      flakes.forEach((flake) => {
        flake.y += flake.velocity * speed * delta;
        flake.x += wind * delta;

        if (flake.y > height + maxSize) {
          flake.y = -maxSize;
          flake.x = random(0, width);
        }

        if (flake.x > width + maxSize) {
          flake.x = -maxSize;
        }

        if (flake.x < -maxSize) {
          flake.x = width + maxSize;
        }

        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.globalAlpha = flake.opacity;

        ctx.arc(
          flake.x,
          flake.y,
          flake.radius,
          0,
          Math.PI * 2
        );

        ctx.fill();
      });

      ctx.globalAlpha = 1;

      animationId = requestAnimationFrame(animate);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!motion.matches) {
      animationId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, [
    count,
    speed,
    wind,
    color,
    minSize,
    maxSize,
    minOpacity,
    maxOpacity
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: scope === "container"
          ? "absolute"
          : "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex
      }}
    />
  );
}
