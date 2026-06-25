import { useEffect, useMemo, useState } from "react";

/** Layered animated galaxy background: stars, twinkles, shooting stars, petals, hearts. */
export function BackgroundFX() {
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }).map(() => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 0.6,
        delay: Math.random() * 4,
        duration: 2 + Math.random() * 4,
      })),
    [],
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 14 }).map(() => ({
        left: Math.random() * 100,
        delay: Math.random() * 14,
        duration: 14 + Math.random() * 14,
        drift: (Math.random() - 0.5) * 240,
        size: 10 + Math.random() * 14,
        hue: Math.random() > 0.5 ? "var(--rose-soft)" : "var(--rose-gold)",
      })),
    [],
  );

  const hearts = useMemo(
    () =>
      Array.from({ length: 10 }).map(() => ({
        left: Math.random() * 100,
        delay: Math.random() * 18,
        duration: 16 + Math.random() * 14,
        drift: (Math.random() - 0.5) * 200,
        size: 14 + Math.random() * 16,
      })),
    [],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* nebula glow */}
      <div className="absolute inset-0 opacity-90" style={{ background: "var(--gradient-galaxy)" }} />
      {/* twinkling stars */}
      {stars.map((s, i) => (
        <span
          key={`s-${i}`}
          className="absolute rounded-full bg-warm-white animate-twinkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            boxShadow: "0 0 6px oklch(0.97 0.02 80 / 0.9)",
          }}
        />
      ))}
      {/* shooting stars */}
      <span
        className="absolute h-px w-32"
        style={{
          top: "12%",
          left: "-10%",
          background: "linear-gradient(90deg, transparent, oklch(0.97 0.02 80), transparent)",
          animation: "shoot 8s ease-in 2s infinite",
        }}
      />
      <span
        className="absolute h-px w-40"
        style={{
          top: "32%",
          left: "-10%",
          background: "linear-gradient(90deg, transparent, oklch(0.86 0.14 85), transparent)",
          animation: "shoot 11s ease-in 5s infinite",
        }}
      />
      {/* falling petals */}
      {petals.map((p, i) => (
        <span
          key={`p-${i}`}
          className="absolute block rounded-[60%_40%_60%_40%/50%_60%_40%_50%]"
          style={{
            top: 0,
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.7,
            background: p.hue,
            opacity: 0.7,
            // @ts-expect-error custom prop
            "--drift": `${p.drift}px`,
            animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite`,
            filter: "blur(0.3px)",
          }}
        />
      ))}
      {/* floating hearts */}
      {hearts.map((h, i) => (
        <span
          key={`h-${i}`}
          className="absolute"
          style={{
            bottom: 0,
            left: `${h.left}%`,
            // @ts-expect-error custom prop
            "--drift": `${h.drift}px`,
            animation: `float-up ${h.duration}s linear ${h.delay}s infinite`,
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill="var(--rose-gold)"
            style={{ filter: "drop-shadow(0 0 8px oklch(0.82 0.13 20 / 0.7))" }}
          >
            <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" />
          </svg>
        </span>
      ))}
      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, oklch(0.10 0.06 300 / 0.55))",
        }}
      />
    </div>
  );
}

/** Cursor sparkle — soft trail that follows the pointer. */
export function CursorSparkle() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  useEffect(() => {
    const fn = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-50 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        left: pos.x,
        top: pos.y,
        background:
          "radial-gradient(circle, oklch(0.86 0.14 85 / 0.18), transparent 60%)",
        mixBlendMode: "screen",
        transition: "left 120ms ease-out, top 120ms ease-out",
      }}
    />
  );
}
