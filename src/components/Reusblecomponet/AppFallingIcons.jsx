"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const safe = (p) => encodeURI(p);

// ✅ small deterministic random (so hydration mismatch na ho)
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    onResize();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [breakpoint]);

  return isMobile;
}

export default function AppFallingIcons({
  zIndex = 10,
  className = "",
  topClass, // ✅ optional override
}) {
  const isMobile = useIsMobile(640);

  const items = useMemo(() => {
    const base = [
      { src: "/logo/Group.png", alt: "Gmail" },
      { src: "/logo/Group (1).png", alt: "Slack" },
      { src: "/logo/salesforce logo 1.png", alt: "Salesforce" },
      { src: "/logo/teams 1.png", alt: "Teams" },
      { src: "/logo/salesforce logo 1.png", alt: "Zoom" },
      { src: "/logo/hubspot_icon.jpeg.png", alt: "Hubspot" },
      { src: "/logo/zoom_symbol.png", alt: "Slack 2" },
      { src: "/logo/Group.png", alt: "Gmail 2" },
    ];

    // ✅ mobile pe fewer icons (perf + clean)
    const list = isMobile ? base.slice(0, 5) : base;

    return list.map((b, i) => {
      const r = mulberry32(12345 + i * 999)();

      // ✅ spread positions: mobile pe wider gaps
      const step = isMobile ? 18 : 12;
      const jitter = isMobile ? 14 : 10;

      const left = Math.round(6 + i * step + (r - 0.5) * jitter);

      // ✅ size: mobile smaller
      const size = Math.round((isMobile ? 58 : 76) + r * (isMobile ? 10 : 12));

      const rot = `${Math.round((r - 0.5) * 20)}deg`;
      const dur = `${(isMobile ? 7.2 : 6.2) + r * 2.2}s`;
      const delay = `${(r * (isMobile ? 2.8 : 2.2)).toFixed(2)}s`;

      // ✅ drift: mobile less horizontal (avoid touching edges)
      const dx = `${Math.round((isMobile ? 6 : 8) + r * (isMobile ? 10 : 14))}px`;
      const driftDur = `${(3.2 + r * 1.8).toFixed(2)}s`;

      const depth = r < 0.33 ? 1 : r < 0.66 ? 2 : 3;

      return { ...b, left, size, r: rot, dur, delay, depth, dx, driftDur };
    });
  }, [isMobile]);

  const resolvedTopClass = topClass ?? (isMobile ? "-top-[14vh]" : "-top-[22vh]");

  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ zIndex }}
      aria-hidden="true"
    >
      {items.map((it, i) => {
        const depth = it.depth ?? 2;
        const opacity = depth === 1 ? 1 : depth === 2 ? 0.85 : 0.72;
        const scale = depth === 1 ? 1.02 : depth === 2 ? 0.98 : 0.95;

        return (
          <div
            key={`${it.alt}-${i}`}
            className={`absolute ${resolvedTopClass}`}
            style={{
              left: `${Math.max(2, Math.min(96, it.left))}%`, // ✅ clamp within screen
              width: it.size,
              height: it.size,

              ["--r"]: it.r,
              ["--dur"]: it.dur,
              ["--delay"]: it.delay,

              ["--dx"]: it.dx,
              ["--driftDur"]: it.driftDur,

              ["--opa"]: opacity,
              ["--scale"]: scale,
            }}
          >
            <div className="fall">
              <div className="drift">
                <div className="tile">
                  <Image
                    src={safe(it.src)}
                    alt={it.alt}
                    width={it.size}
                    height={it.size}
                    className="iconImg"
                    priority={false}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <style jsx>{`
        .fall {
          animation: fallLoop var(--dur) linear infinite;
          animation-delay: var(--delay);
          will-change: transform, opacity;
        }

        @keyframes fallLoop {
          0% {
            transform: translateY(-22vh) rotate(var(--r)) scale(var(--scale));
            opacity: 0;
          }
          8% {
            opacity: var(--opa);
          }
          70% {
            transform: translateY(100vh) rotate(var(--r)) scale(var(--scale));
            opacity: var(--opa);
          }
          100% {
            transform: translateY(122vh) rotate(var(--r)) scale(var(--scale));
            opacity: 0;
          }
        }

        .drift {
          animation: driftLoop var(--driftDur) ease-in-out infinite;
          animation-delay: var(--delay);
          will-change: transform;
        }

        @keyframes driftLoop {
          0% {
            transform: translateX(calc(var(--dx) * -1));
          }
          50% {
            transform: translateX(var(--dx));
          }
          100% {
            transform: translateX(calc(var(--dx) * -1));
          }
        }

        .tile {
          width: 80%;
          height: 80%;
          display: grid;
          place-items: center;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 14px 28px rgba(0, 0, 0, 0.1);
          padding: 14px;
        }

        /* ✅ mobile: tighter card + smaller icon */
        @media (max-width: 640px) {
          .tile {
            border-radius: 12px;
            padding: 10px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
          }
        }

        .iconImg {
          width: 44%;
          height: 44%;
          object-fit: contain;
        }

        @media (max-width: 640px) {
          .iconImg {
            width: 48%;
            height: 48%;
          }
        }

        /* ✅ accessibility/perf: reduce motion support */
        @media (prefers-reduced-motion: reduce) {
          .fall,
          .drift {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
