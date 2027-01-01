import { useRef, useState, type ReactNode, type MouseEvent } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  beam?: boolean;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  beam = false,
  tilt = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, hovered: false });
  const [transform, setTransform] = useState("");

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPos({ x, y, hovered: true });

    if (tilt) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      const rotX = (-py * 5.5).toFixed(2);
      const rotY = (px * 5.5).toFixed(2);
      setTransform(`perspective(950px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`);
    }
  };

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, hovered: false }));
    if (tilt) setTransform("");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tilt && transform ? { transform } : undefined}
      className={[
        "group relative rounded-2xl border border-slate-200/85 bg-white/85 backdrop-blur-md transition-[border-color,box-shadow,transform] duration-300 ease-out",
        "shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_30px_-14px_rgba(15,23,42,0.09)] hover:border-indigo-400/50 hover:shadow-[0_20px_48px_-16px_rgba(99,102,241,0.2)]",
        "dark:border-slate-800/85 dark:bg-slate-900/65 dark:shadow-[0_12px_36px_-14px_rgba(0,0,0,0.65)] dark:hover:border-indigo-500/45 dark:hover:shadow-[0_24px_56px_-16px_rgba(99,102,241,0.28)]",
        beam ? "border-beam" : "",
        className,
      ].join(" ")}
    >
      {/* Radial Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: pos.hovered ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, rgba(99, 102, 241, 0.14), rgba(34, 211, 238, 0.05) 45%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
