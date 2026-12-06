"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { testimonials } from "@/content/testimonials";
import { initials } from "@/lib/utils";

export function TestimonialRotator() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reduced, setReduced] = useState(false);
  const n = testimonials.length;
  const t = testimonials[i];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused || hovering) return;
    const id = setInterval(() => setI((v) => (v + 1) % n), 8000);
    return () => clearInterval(id);
  }, [paused, hovering, n]);

  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <section aria-labelledby="testimonial-title" aria-roledescription="carousel" className="relative overflow-hidden bg-sky py-20 sm:py-24">
      <div
        className="relative mx-auto max-w-4xl px-5 text-center sm:px-8"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocusCapture={() => setHovering(true)}
        onBlurCapture={() => setHovering(false)}
      >
        <h2 id="testimonial-title" className="font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-[0.14em] !text-teal">
          In their words
        </h2>
        <div aria-live={paused ? "polite" : "off"} aria-atomic="true">
          <figure key={i} className="mt-6 animate-[fadeIn_0.6s_ease_both]">
            <svg viewBox="0 0 48 36" className="mx-auto h-10 w-12 text-[#c97585]" aria-hidden="true">
              <path fill="currentColor" d="M0 36V21C0 9 6 2 18 0l2 5c-7 2-10 6-10 12h9v19zm27 0V21c0-12 6-19 18-21l2 5c-7 2-10 6-10 12h9v19z" />
            </svg>
            <blockquote className="mt-6 font-[family-name:var(--font-heading)] text-[clamp(1.3rem,1rem+1.3vw,1.9rem)] font-medium leading-snug text-teal-deep">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center bg-white font-[family-name:var(--font-heading)] font-semibold text-teal-deep shadow-[var(--shadow-soft)]" aria-hidden="true">
                {initials(t.name)}
              </span>
              <span className="text-left">
                <span className="block font-semibold text-charcoal">{t.name}</span>
                <span className="block text-sm text-[#3d4a52]">
                  {t.relationship}
                  {t.isPlaceholder && " · sample quote"}
                </span>
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="relative flex items-center gap-2 sm:gap-3">
          <button type="button" onClick={() => go(-1)} className="inline-flex h-11 w-11 items-center justify-center bg-white text-teal-deep shadow-[var(--shadow-soft)] transition hover:bg-cream" aria-label="Previous testimonial">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="flex gap-1">
            {testimonials.map((x, k) => (
              <button
                key={k}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Testimonial ${k + 1} of ${n}`}
                aria-current={k === i ? "true" : undefined}
                className="flex h-11 w-7 items-center justify-center"
              >
                <span className={`block h-2.5 rounded-full transition-all ${k === i ? "w-7 bg-teal" : "w-2.5 bg-white"}`} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(1)} className="inline-flex h-11 w-11 items-center justify-center bg-white text-teal-deep shadow-[var(--shadow-soft)] transition hover:bg-cream" aria-label="Next testimonial">
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex h-11 w-11 items-center justify-center bg-teal text-white transition hover:bg-teal-dark sm:absolute sm:left-full sm:top-0 sm:ml-6"
              aria-label={paused ? "Play testimonials" : "Pause testimonials"}
            >
              {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            </button>
          )}
          </div>
        </div>
        <Link href="/testimonials/" className="mt-8 inline-flex items-center gap-2 font-[family-name:var(--font-heading)] font-semibold text-teal-deep hover:gap-3">
          Read all testimonials <ArrowRight className="h-4 w-4 transition-all" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
