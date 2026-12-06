/**
 * Placeholder seal in the spirit of the Association for Pre-School Education logo
 * (hills, water, rising sun, lotus). Replace with the high-resolution logo from the shared drive.
 */
export function LogoMark({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#fff" stroke="#1f5f6b" strokeWidth="2" />
      <circle cx="32" cy="32" r="24" fill="#cfe6ec" />
      <clipPath id="seal-clip">
        <circle cx="32" cy="32" r="24" />
      </clipPath>
      <g clipPath="url(#seal-clip)">
        <circle cx="32" cy="27" r="7" fill="#f2a33a" />
        <g stroke="#f2a33a" strokeWidth="1.5" strokeLinecap="round">
          <path d="M32 15v-4M22 19l-3-3M42 19l3-3M18 27h-4M46 27h4" />
        </g>
        <path d="M4 38c8-8 14-10 22-6s14 2 20-4 14-4 18 0v30H4z" fill="#1f5f6b" />
        <path d="M4 44c6-3 12-3 18 0s12 3 18 0 12-3 18 0 6 2 6 2v14H4z" fill="#174a54" />
        <path d="M10 48c4-1.5 8-1.5 12 0M30 50c4-1.5 8-1.5 12 0" stroke="#cfe6ec" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M44 46c0-4 2-7 4-8 2 1 4 4 4 8-2 1-6 1-8 0z" fill="#e9a9b4" />
      </g>
    </svg>
  );
}
