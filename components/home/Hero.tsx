import { CalendarCheck, HeartHandshake, Sparkles } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { VideoButton } from "@/components/ui/VideoButton";
import { SunRays } from "@/components/ui/SunRays";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-teal text-white">
      {/* Background landscape from the school seal: sun, hills, water */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,#2b7a88_0%,#1f5f6b_45%,#174a54_100%)]" />
        <SunRays className="absolute -right-20 -top-24 h-[28rem] w-[28rem]" opacity={0.14} />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-10 sm:px-8 sm:pt-12 lg:grid-cols-[1.35fr_1fr] lg:gap-12 lg:py-10">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20">
            <Sparkles className="h-4 w-4 text-marigold" aria-hidden="true" />
            Free special education in Malleshwaram, since 1972
          </p>
          <h1 id="hero-title" className="text-[clamp(2rem,1.3rem+2vw,2.8rem)] font-semibold leading-[1.1] !text-white">
            Helping every child grow into a{" "}
            <span className="relative whitespace-nowrap text-marigold">
              self-reliant
              <svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 h-3 w-full" aria-hidden="true" preserveAspectRatio="none">
                <path d="M2 9 C 50 2, 150 2, 198 7" stroke="#e9a9b4" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
            , confident member of society.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            {site.name} gives children with intellectual and developmental disabilities therapy, learning and real work
            skills — completely free.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <VideoButton />
            <ButtonLink href="/admissions/#visit" variant="ghost-light">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Plan a visit
            </ButtonLink>
          </div>
        </div>

        {/* Trailer poster */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="absolute -inset-3 -z-10 rotate-2 bg-marigold/30" aria-hidden="true" />
          <div className="relative overflow-hidden shadow-2xl ring-4 ring-white/15">
            <HeroPoster />
          </div>
          <div className="absolute -bottom-6 -left-3 flex items-center gap-3 bg-white px-4 py-3 text-charcoal shadow-[var(--shadow-lift)] sm:-left-8">
            <span className="flex h-11 w-11 items-center justify-center bg-lotus-soft text-[#8c3a4a]">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-[family-name:var(--font-heading)] text-lg font-semibold text-teal-deep">100% free</span>
              <span className="text-sm text-muted">education, meals and therapy</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Illustrated poster in place of the muted trailer. Swap for a <video muted loop playsInline poster=…>. */
function HeroPoster() {
  return (
    <div role="img" aria-label="Placeholder for the muted documentary trailer: children learning and playing at BMVK" className="relative aspect-video w-full bg-[#e8f3f6]">
      <svg viewBox="0 0 480 360" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fdebd0" />
            <stop offset="1" stopColor="#cfe6ec" />
          </linearGradient>
        </defs>
        <rect width="480" height="360" fill="url(#sky)" />
        <circle cx="340" cy="120" r="46" fill="#f2a33a" />
        <path d="M0 220 C 90 160, 170 160, 260 205 S 400 190, 480 160 V360 H0Z" fill="#7fb3bf" />
        <path d="M0 260 C 110 225, 210 240, 300 260 S 430 245, 480 235 V360 H0Z" fill="#1f5f6b" />
        <path d="M0 300 C 80 290, 160 290, 240 300 S 400 310, 480 300 V360 H0Z" fill="#174a54" />
        <g stroke="#cfe6ec" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7">
          <path d="M40 325 c 15 -5 30 -5 45 0" />
          <path d="M200 335 c 15 -5 30 -5 45 0" />
          <path d="M360 322 c 15 -5 30 -5 45 0" />
        </g>
        <path d="M380 292 c 0 -14 7 -24 14 -28 7 4 14 14 14 28 -7 4 -21 4 -28 0z" fill="#e9a9b4" />
        <path d="M366 296 c 4 -10 12 -16 20 -16 -2 8 -8 14 -20 16zM422 296 c -4 -10 -12 -16 -20 -16 2 8 8 14 20 16z" fill="#f2c7cf" />
      </svg>
      <span className="absolute left-4 top-4 bg-white/90 px-3 py-1 text-xs font-semibold text-teal-deep">
        Trailer · muted loop
      </span>
      <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center bg-white/90 shadow-xl" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-teal"><path d="M8 5v14l11-7z" /></svg>
      </span>
    </div>
  );
}
