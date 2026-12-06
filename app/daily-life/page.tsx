import type { Metadata } from "next";
import { Music } from "lucide-react";
import { events, weeklyRhythm } from "@/content/events";
import { PageHero } from "@/components/ui/PageHero";
import { Container, SectionHeading } from "@/components/ui/SectionHeading";
import { Placeholder } from "@/components/ui/Placeholder";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Daily life & activities",
  description: "A week at BMVK: daily classes, therapy twice a week, Bhajan every Thursday, plus celebrations and excursions.",
};

const kindStyle: Record<string, string> = {
  Celebration: "bg-lotus-soft text-[#6e2a37]",
  Excursion: "bg-sky text-teal-deep",
  Sports: "bg-marigold-soft text-[#6b3f05]",
  Event: "bg-sky-soft text-teal-deep",
};

const fmt = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function DailyLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Daily life"
        title="A week at BMVK"
        intro="Every day has a gentle rhythm: classes, therapy, skills, play and music. Routine helps our children feel safe and ready to learn."
      />

      <section aria-labelledby="week-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="week-title" eyebrow="Weekly rhythm" title="What a typical week looks like" />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {weeklyRhythm.map((d, i) => {
              const special = d.day === "Thursday";
              return (
                <li
                  key={d.day}
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
                  className={`relative p-6 ${special ? "bg-teal text-white shadow-[var(--shadow-lift)]" : "bg-cream"}`}
                >
                  {special && (
                    <span className="absolute -top-3 right-4 inline-flex items-center gap-1 bg-marigold px-3 py-1 text-xs font-bold text-charcoal">
                      <Music className="h-3.5 w-3.5" aria-hidden="true" /> Bhajan day
                    </span>
                  )}
                  <h3 className={`text-lg ${special ? "!text-white" : ""}`}>{d.day}</h3>
                  <ul className="mt-3 space-y-2">
                    {d.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-[0.95rem]">
                        <span className={`mt-2 h-2 w-2 shrink-0 ${special ? "bg-marigold" : "bg-teal"}`} aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
          <p className="mt-6 text-sm text-muted">Physiotherapy and speech therapy happen twice a week for every child. Exact days may vary.</p>
        </Container>
      </section>

      <section aria-labelledby="events-title" className="bg-cream py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading
              id="events-title"
              eyebrow="Events & celebrations"
              title="Festivals, outings and sports days"
              intro="We celebrate every festival, go on regular excursions and hold an annual sports day. Families are always welcome."
            />
            <div className="mt-8 grid grid-cols-2 gap-4" data-reveal>
              <Placeholder label="Celebration" alt="Children in festive clothes at a school celebration" tone="lotus" ratio="1/1" />
              <Placeholder label="Excursion" alt="Children on a school outing" tone="sky" ratio="1/1" className="mt-8" />
            </div>
          </div>
          <ol className="relative space-y-5 border-l-[3px] border-dashed border-teal/25 pl-8">
            {events.map((e) => (
              <li key={e.title} className="relative bg-white p-6 shadow-[var(--shadow-soft)]" data-reveal>
                <span className="absolute -left-[2.6rem] top-7 h-4 w-4 bg-marigold ring-4 ring-cream" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-3">
                  <time dateTime={e.date} className="font-[family-name:var(--font-heading)] text-sm font-semibold text-teal">
                    {fmt(e.date)}
                  </time>
                  <span className={`px-2.5 py-0.5 text-xs font-bold ${kindStyle[e.kind]}`}>{e.kind}</span>
                </div>
                <h3 className="mt-2 text-lg">{e.title}</h3>
                <p className="mt-1 text-muted">{e.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <CtaBand title="Come and see a day at BMVK for yourself" />
    </>
  );
}
