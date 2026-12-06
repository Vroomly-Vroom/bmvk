import Link from "next/link";
import { Briefcase, Medal } from "lucide-react";
import { achievementStats, highlights } from "@/content/achievements";
import { Container, SectionHeading } from "@/components/ui/SectionHeading";
import { Placeholder } from "@/components/ui/Placeholder";

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="achievements-title"
          eyebrow="Sports & achievements"
          title="Champions on the field, and at work"
          intro="Our students have won medals for India and found jobs they are proud of. Here are a few of their stories."
          align="center"
        />

        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {highlights.map((h, i) => (
            <li
              key={h.name}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
              className="group relative flex flex-col bg-white p-6 pt-0 shadow-[var(--shadow-soft)] ring-1 ring-teal/8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
            >
              {/* Ribbon + medal */}
              <div className="relative mx-auto -mt-0 flex w-full justify-center pt-8">
                <svg viewBox="0 0 80 40" className="absolute left-1/2 top-0 h-10 w-20 -translate-x-1/2" aria-hidden="true">
                  <path d="M10 0h22l8 34-10-6-10 6z" fill="#1f5f6b" />
                  <path d="M48 0h22l-10 34-10-6-10 6z" fill="#2b7a88" />
                </svg>
                <div className="relative">
                  <div className="h-36 w-36 overflow-hidden ring-[6px] ring-marigold shadow-[0_10px_30px_-10px_rgb(242_163_58/0.8)]">
                    <Placeholder label="" alt={h.photoAlt} tone={["marigold", "lotus", "teal"][i % 3] as "marigold"} ratio="1/1" showLabel={false} />
                  </div>
                  <span className="absolute -bottom-2 -right-2 flex h-12 w-12 items-center justify-center bg-marigold text-charcoal ring-4 ring-white">
                    <Medal className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <span className="mx-auto mt-6 bg-marigold-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#6b3f05]">
                {h.tag}
              </span>
              <h3 className="mt-3 text-center text-xl">{h.name}</h3>
              <p className="text-center font-semibold text-teal">{h.achievement}</p>
              <p className="mt-3 text-center text-muted">{h.story}</p>
            </li>
          ))}
        </ul>

        <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4" data-reveal>
          {achievementStats.map((s) => (
            <div key={s.label} className="flex flex-col border-2 border-dashed border-sky bg-sky-soft/60 p-5">
              <dt className="order-2 mt-1 text-sm font-semibold text-muted">{s.label}</dt>
              <dd className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-teal-deep">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-col items-start gap-5 overflow-hidden bg-marigold-soft p-6 sm:flex-row sm:items-center sm:p-8" data-reveal>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-marigold text-charcoal">
            <Briefcase className="h-7 w-7" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <h3 className="text-xl">Alumni at work</h3>
            <p className="mt-1 text-[#4d3a1f]">
              16 of our students completed the AEPC Advanced Sewing Machine Operator course and found jobs.
            </p>
          </div>
          <Link href="/support-us/#employers" className="font-[family-name:var(--font-heading)] font-semibold text-teal-deep underline decoration-marigold decoration-2 underline-offset-4 hover:decoration-teal">
            Hire our alumni
          </Link>
        </div>
      </Container>
    </section>
  );
}
