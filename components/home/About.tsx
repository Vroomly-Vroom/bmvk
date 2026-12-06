import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { founderTrustees } from "@/content/team";
import { site } from "@/content/site";
import { initials, yearsSince1972 } from "@/lib/utils";
import { Container, SectionHeading } from "@/components/ui/SectionHeading";
import { Placeholder } from "@/components/ui/Placeholder";

const timeline = [
  { year: "1972", title: "A small beginning", text: "BMVK opens in February 1972 at Malleshwaram Shishuvihara." },
  { year: "Then", title: "A room of our own", text: "The school moves to a one-room space at the Gandhi Sahitya Sangha." },
  { year: "2001", title: "A real home", text: "In June 2001 we move into our present three-storey building." },
  { year: "Today", title: "64 children, 599+ trained", text: "Therapy, learning and work skills — still completely free." },
];

const serves = [
  "Children and young people aged 6 to 18",
  "With intellectual and developmental disabilities",
  "From any family, with no fees at all",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-cream py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Photo collage */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none" data-reveal>
            <Placeholder label="School photo" alt="Children and teachers outside the BMVK building" tone="teal" ratio="5/4" className="shadow-[var(--shadow-lift)]" />
            <div className="absolute -bottom-8 -right-2 w-[46%] rotate-3 bg-white p-2 shadow-[var(--shadow-lift)] sm:-right-6">
              <Placeholder label="Classroom" alt="A teacher with a small group of children" tone="lotus" ratio="1/1" showLabel={false} />
            </div>
            <div className="absolute -bottom-6 -left-3 bg-marigold px-5 py-3 text-charcoal shadow-[var(--shadow-soft)] sm:-left-6">
              <p className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-none">{yearsSince1972()}</p>
              <p className="text-sm font-semibold">years of care</p>
            </div>
          </div>

          <div>
            <SectionHeading
              id="about-title"
              eyebrow="About us"
              title="Over fifty years of helping children grow"
              intro={`Since ${site.established}, ${site.name} has given children with intellectual and developmental disabilities a place to learn, grow and be celebrated.`}
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2" data-reveal>
              <div className="bg-white p-6 shadow-[var(--shadow-soft)]">
                <h3 className="text-lg">Our mission</h3>
                <p className="mt-2 text-muted">
                  To help every child become as independent as they can be — at home, in the community and at work.
                </p>
              </div>
              <div className="bg-white p-6 shadow-[var(--shadow-soft)]">
                <h3 className="text-lg">Our approach</h3>
                <p className="mt-2 text-muted">
                  Small steps, lots of patience, and therapy, learning and skills under one roof.
                </p>
              </div>
            </div>
            <div className="mt-6" data-reveal>
              <h3 className="text-lg">Who we serve</h3>
              <ul className="mt-3 space-y-2">
                {serves.map((s) => (
                  <li key={s} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-24" data-reveal>
          <h3 className="sr-only">Our journey</h3>
          <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
            <span className="absolute left-[1.4rem] top-3 hidden h-[3px] w-[calc(100%-2.8rem)] bg-[repeating-linear-gradient(90deg,#1f5f6b_0_10px,transparent_10px_18px)] opacity-40 md:block" aria-hidden="true" />
            <span className="absolute bottom-0 left-[1.4rem] top-3 w-[3px] bg-[repeating-linear-gradient(180deg,#1f5f6b_0_10px,transparent_10px_18px)] opacity-40 md:hidden" aria-hidden="true" />
            {timeline.map((t, i) => (
              <li key={t.title} className="relative pl-14 md:pl-0 md:pt-12">
                <span
                  className={`absolute left-0 top-0 flex h-[2.8rem] w-[2.8rem] items-center justify-center font-[family-name:var(--font-heading)] text-xs font-semibold ring-4 ring-cream md:-top-2 ${
                    i === timeline.length - 1 ? "bg-marigold text-charcoal" : "bg-teal text-white"
                  }`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <p className="font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-wider text-teal">{t.year}</p>
                <p className="mt-1 font-[family-name:var(--font-heading)] text-lg font-semibold text-teal-deep">{t.title}</p>
                <p className="mt-1 text-muted">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Founder trustees */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:flex-row lg:items-center" data-reveal>
          <div>
            <h3 className="text-xl">Our founder trustees</h3>
            <p className="mt-1 text-muted">The people who started it all in 1972.</p>
          </div>
          <ul className="flex flex-wrap gap-4 sm:gap-6">
            {founderTrustees.map((p, i) => (
              <li key={p.name} className="flex w-24 flex-col items-center text-center">
                <span
                  className={`flex h-16 w-16 items-center justify-center font-[family-name:var(--font-heading)] text-lg font-semibold ring-4 ring-white shadow-[var(--shadow-soft)] ${
                    ["bg-sky text-teal-deep", "bg-lotus-soft text-[#6e2a37]", "bg-marigold-soft text-[#6b3f05]"][i % 3]
                  }`}
                  aria-hidden="true"
                >
                  {initials(p.name)}
                </span>
                <span className="mt-2 text-xs font-semibold leading-snug text-charcoal">{p.name}</span>
              </li>
            ))}
          </ul>
          <Link href="/team/" className="inline-flex items-center gap-2 font-[family-name:var(--font-heading)] font-semibold text-teal hover:gap-3 hover:text-teal-deep">
            Meet our team <ArrowRight className="h-4 w-4 transition-all" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
