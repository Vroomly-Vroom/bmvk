"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { site } from "@/content/site";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const withBase = (p: string) => (p && p.startsWith("/") ? `${base}${p}` : p);

/** Full-bleed hero background: a muted looping video, or an illustrated scene until the video exists. */
export function HeroBackground() {
  const { src, poster } = site.heroVideo;
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {src ? (
          <video
            ref={ref}
            className="h-full w-full object-cover"
            src={withBase(src)}
            poster={withBase(poster) || undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <HeroScene />
        )}
        {/* Darken the background so the text stays readable */}
        <div className="absolute inset-0 bg-teal-deep/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(18,59,67,0.55)_100%)]" />
      </div>

      {src ? (
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center bg-black/40 text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-black/60 sm:bottom-6 sm:right-6"
          aria-label={playing ? "Pause background video" : "Play background video"}
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        </button>
      ) : (
        <span className="absolute bottom-4 right-4 bg-white/15 max-sm:hidden px-3 py-1 text-xs font-semibold text-white/90 ring-1 ring-white/25 sm:bottom-6 sm:right-6">
          Placeholder · background video goes here
        </span>
      )}
    </>
  );
}

/** Wide illustrated landscape from the school seal: sun, hills, water and lotus. */
function HeroScene() {
  return (
    <svg viewBox="0 0 1600 900" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdebd0" />
          <stop offset="1" stopColor="#cfe6ec" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#hero-sky)" />
      <circle cx="1180" cy="300" r="120" fill="#f2a33a" />
      <path d="M0 560 C 260 430, 520 440, 800 530 S 1300 480, 1600 420 V900 H0Z" fill="#7fb3bf" />
      <path d="M0 650 C 320 580, 640 610, 940 650 S 1400 600, 1600 590 V900 H0Z" fill="#1f5f6b" />
      <path d="M0 750 C 260 730, 540 730, 800 750 S 1320 770, 1600 745 V900 H0Z" fill="#174a54" />
      <g stroke="#cfe6ec" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.7">
        <path d="M120 820 c 40 -12 80 -12 120 0" />
        <path d="M620 845 c 40 -12 80 -12 120 0" />
        <path d="M1080 815 c 40 -12 80 -12 120 0" />
        <path d="M1400 850 c 40 -12 80 -12 120 0" />
      </g>
      <path d="M1290 735 c 0 -34 17 -58 34 -68 17 10 34 34 34 68 -17 10 -51 10 -68 0z" fill="#e9a9b4" />
      <path d="M1256 745 c 10 -24 29 -38 48 -38 -5 19 -19 34 -48 38zM1392 745 c -10 -24 -29 -38 -48 -38 5 19 19 34 48 38z" fill="#f2c7cf" />
    </svg>
  );
}
