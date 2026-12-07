import { CalendarCheck, Sparkles } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { VideoButton } from "@/components/ui/VideoButton";
import { HeroBackground } from "./HeroBackground";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[clamp(26rem,62svh,38rem)] items-center overflow-hidden bg-teal-deep text-white"
    >
      <HeroBackground />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-12">
        <div className="mx-auto max-w-4xl bg-teal-deep/70 px-5 py-8 text-center shadow-2xl ring-1 ring-white/10 backdrop-blur-sm sm:px-12 sm:py-10">
          <p className="mb-4 inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20">
            <Sparkles className="h-4 w-4 text-marigold" aria-hidden="true" />
            Free special education in Malleshwaram, since 1972
          </p>
          <h1 id="hero-title" className="text-[clamp(2rem,1.2rem+2.2vw,3rem)] font-semibold leading-[1.1] !text-white">
            Helping every child grow into a{" "}
            <span className="relative whitespace-nowrap text-marigold">
              self-reliant
              <svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 h-3 w-full" aria-hidden="true" preserveAspectRatio="none">
                <path d="M2 9 C 50 2, 150 2, 198 7" stroke="#e9a9b4" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
            , confident member of society.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            {site.name} gives children with intellectual and developmental disabilities therapy, learning and real work
            skills — completely free.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <VideoButton />
            <ButtonLink href="/admissions/#visit" variant="ghost-light">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Plan a visit
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
