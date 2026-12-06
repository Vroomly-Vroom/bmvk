/** Faint rising-sun rays, taken from the sun in the school seal. Decorative only. */
export function SunRays({ className = "", color = "#f2a33a", opacity = 0.18 }: { className?: string; color?: string; opacity?: number }) {
  const rays = Array.from({ length: 18 }, (_, i) => i * 20);
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true" style={{ opacity }}>
      <g className="animate-sunspin">
        {rays.map((deg) => (
          <path key={deg} d="M0 -30 L6 -96 L-6 -96 Z" fill={color} transform={`rotate(${deg})`} />
        ))}
      </g>
      <circle r="24" fill={color} />
    </svg>
  );
}
