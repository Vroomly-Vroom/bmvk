import { Camera } from "lucide-react";

export type Tone = "teal" | "sky" | "marigold" | "lotus";

const palettes: Record<Tone, { bg: string; hill1: string; hill2: string; sun: string; label: string }> = {
  teal: { bg: "#d9ecf0", hill1: "#9cc8d2", hill2: "#1f5f6b", sun: "#f2a33a", label: "text-teal-deep" },
  sky: { bg: "#eaf5f8", hill1: "#cfe6ec", hill2: "#7fb3bf", sun: "#f2a33a", label: "text-teal-deep" },
  marigold: { bg: "#fdf1de", hill1: "#f7cf94", hill2: "#d98a24", sun: "#fff6e6", label: "text-[#6b3f05]" },
  lotus: { bg: "#fbecef", hill1: "#f2c7cf", hill2: "#c97585", sun: "#f2a33a", label: "text-[#6e2a37]" },
};

/** A few compositions, picked from the alt text, so a grid of placeholders does not look identical. */
const scenes = [
  { sun: [290, 110, 38], back: "M0 210 C 70 160, 130 150, 200 190 S 330 170, 400 150 V300 H0Z", front: "M0 250 C 90 215, 170 230, 240 250 S 360 235, 400 225 V300 H0Z" },
  { sun: [110, 95, 32], back: "M0 170 C 90 200, 180 140, 260 160 S 360 200, 400 180 V300 H0Z", front: "M0 235 C 60 250, 150 210, 230 230 S 350 260, 400 240 V300 H0Z" },
  { sun: [205, 150, 46], back: "M0 190 C 100 150, 150 200, 220 185 S 340 140, 400 170 V300 H0Z", front: "M0 260 C 110 230, 190 255, 270 240 S 370 250, 400 255 V300 H0Z" },
  { sun: [330, 80, 28], back: "M0 150 C 60 140, 120 190, 200 170 S 320 120, 400 160 V300 H0Z", front: "M0 225 C 80 245, 180 205, 260 225 S 360 235, 400 215 V300 H0Z" },
] as const;

/**
 * On-brand illustrated placeholder. When a real photo exists, pass `src` and it renders an <img>
 * in the same frame, so the layout does not move.
 */
export function Placeholder({
  label,
  alt,
  src,
  tone = "teal",
  ratio = "4/3",
  className = "",
  showLabel = true,
  variant,
}: {
  label: string;
  alt: string;
  src?: string;
  tone?: Tone;
  ratio?: string;
  className?: string;
  showLabel?: boolean;
  /** Picks the illustration; defaults to a hash of the alt text. */
  variant?: number;
}) {
  const p = palettes[tone];
  const hash = [...alt].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const scene = scenes[(variant ?? hash) % scenes.length];
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`w-full object-cover ${className}`}
        style={{ aspectRatio: ratio }}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${alt}`}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: ratio, background: p.bg }}
    >
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx={scene.sun[0]} cy={scene.sun[1]} r={scene.sun[2]} fill={p.sun} opacity="0.95" />
        <path d={scene.back} fill={p.hill1} />
        <path d={scene.front} fill={p.hill2} opacity="0.9" />
      </svg>
      {showLabel && (
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 bg-white/85 px-3 py-1 text-xs font-semibold backdrop-blur ${p.label}`}
        >
          <Camera className="h-3.5 w-3.5" aria-hidden="true" />
          {label}
        </span>
      )}
    </div>
  );
}
