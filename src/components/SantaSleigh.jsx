import { useEffect, useRef } from "react";

export default function SantaSleigh({
  enabled = true,
  scope = "screen",
  size = 180,
  duration = 15,
  interval = 30,
  direction = "left-to-right",
  altitude = "15%",
  reindeerCount = 4,
  opacity = 1,
  bobbing = true,
  respectReducedMotion = true,
  zIndex = 9998,
  image
}) {
  const trackRef = useRef(null);
  const sleighRef = useRef(null);
  const reverse = direction === "right-to-left";
  const count = Number.isFinite(reindeerCount)
    ? Math.max(0, Math.min(12, Math.floor(reindeerCount)))
    : 4;

  useEffect(() => {
    if (!enabled) return;

    const track = trackRef.current;
    const sleigh = sleighRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const flightMs = Number.isFinite(duration) ? Math.max(0.1, duration) * 1000 : 15000;
    const delayMs = Number.isFinite(interval) ? Math.max(0, interval) * 1000 : 30000;
    let flight;
    let timer;

    function fly() {
      const left = -sleigh.offsetWidth;
      const right = track.clientWidth;
      flight = sleigh.animate(
        [
          { transform: `translateX(${reverse ? right : left}px)`, visibility: "visible" },
          { transform: `translateX(${reverse ? left : right}px)`, visibility: "visible" }
        ],
        { duration: flightMs }
      );
      flight.onfinish = () => {
        timer = window.setTimeout(fly, delayMs);
      };
    }

    function syncMotion() {
      window.clearTimeout(timer);
      flight?.cancel();
      const reduce = respectReducedMotion && motion.matches;
      sleigh.style.visibility = reduce ? "visible" : "hidden";
      if (!reduce) fly();
    }

    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      motion.removeEventListener("change", syncMotion);
      window.clearTimeout(timer);
      flight?.cancel();
    };
  }, [enabled, duration, interval, reverse, scope, size, respectReducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      style={{
        position: scope === "container" ? "absolute" : "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex
      }}
    >
      <div
        ref={sleighRef}
        style={{ position: "absolute", left: 0, top: altitude, width: size, opacity, visibility: "hidden" }}
      >
        <style>{`
          @keyframes react-christmas-eve-sleigh-bob {
            50% { translate: 0 -6px; }
          }
          .react-christmas-eve-sleigh-bob {
            animation: react-christmas-eve-sleigh-bob 2s ease-in-out infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .react-christmas-eve-sleigh-bob.react-christmas-eve-respect-motion {
              animation: none;
            }
          }
        `}</style>
        <div
          className={bobbing ? `react-christmas-eve-sleigh-bob${respectReducedMotion ? " react-christmas-eve-respect-motion" : ""}` : undefined}
          style={{ transform: reverse ? "scaleX(-1)" : undefined }}
        >
          {image ? (
            <img src={image} alt="" style={{ display: "block", width: "100%" }} />
          ) : (
            <svg viewBox={`0 0 ${100 + count * 62} 68`} style={{ display: "block", width: "100%" }}>
              {count > 0 && <path d={`M61 38 H${90 + count * 62}`} stroke="#eeb65c" strokeWidth="2" />}
              <path d="M8 57h64q15 0 17-10M20 48l-5 9m47-9 6 9" fill="none" stroke="#ebad49" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="23" cy="33" rx="18" ry="14" fill="#1c7046" />
              <path d="M33 42q0-16 10-19t14 17" fill="#ce273f" />
              <circle cx="49" cy="19" r="8" fill="#f6c6a0" />
              <path d="M42 19q8 9 15 0-1 13-8 13-6-2-7-13" fill="#fff4e3" />
              <path d="M40 15q1-15 17-9l-2 10z" fill="#ce273f" />
              <path d="M40 15h16" stroke="#fff4e3" strokeWidth="4" strokeLinecap="round" />
              <circle cx="58" cy="6" r="3" fill="#fff4e3" />
              <path d="M7 36q23 10 60 1l13-9q-1 22-18 22H23Q7 50 7 36" fill="#a51c35" />
              <path d="M12 39q28 9 55-2" fill="none" stroke="#f2bb54" strokeWidth="2" />
              {Array.from({ length: count }, (_, index) => (
                <g key={index} transform={`translate(${91 + index * 62} 0)`}>
                  <path d="M10 42 2 52m16-10 1 12m12-14 10 8m-16-6 5 12" stroke="#754722" strokeWidth="4" strokeLinecap="round" />
                  <ellipse cx="18" cy="36" rx="16" ry="9" fill="#a97043" />
                  <path d="M30 36l8-14" stroke="#a97043" strokeWidth="9" strokeLinecap="round" />
                  <path d="M37 18 34 8m4 9 6-10m-9 7-5-4m12 3 5-2" stroke="#754722" strokeWidth="2" strokeLinecap="round" />
                  <ellipse cx="43" cy="23" rx="9" ry="6" fill="#a97043" />
                  <circle cx="44" cy="21" r="1.3" fill="#231a12" />
                  <circle cx="51" cy="24" r="3" fill={index === count - 1 ? "#ed3544" : "#4d2c1d"} />
                  <path d="M32 30l7 4" stroke="#b52038" strokeWidth="3" />
                </g>
              ))}
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
