"use client";

import { useState } from "react";
import { BadgeCheck, Quote } from "lucide-react";
import { classLevels, programmePanels, progressStory } from "@/content/programmes";
import { Container, SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

const curricula = ["NIMH curriculum", "FACP", "Skill-oriented training"];

export function Programmes() {
  const [active, setActive] = useState(0);
  const level = classLevels[active];

  return (
    <section id="programmes" aria-labelledby="programmes-title" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            id="programmes-title"
            eyebrow="Programmes & curriculum"
            title="Six groups. One child at a time."
            intro="Children move up a clear ladder — from first steps like eye contact and speech, to life skills and making real products."
          />
          <ul className="flex flex-wrap gap-2" data-reveal>
            {curricula.map((c) => (
              <li key={c} className="inline-flex items-center gap-1.5 bg-white px-4 py-2 text-sm font-semibold text-teal-deep shadow-[var(--shadow-soft)]">
                <BadgeCheck className="h-4 w-4 text-teal" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Ladder */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[1.4fr_1fr]" data-reveal>
          <div className="bg-white p-5 shadow-[var(--shadow-soft)] sm:p-8">
            <p id="ladder-hint" className="mb-4 text-sm text-muted">
              Select a group to see what children learn there.
            </p>
            <div role="group" aria-label="Group ladder" aria-describedby="ladder-hint" className="flex h-64 items-end gap-2 sm:h-80 sm:gap-3">
              {classLevels.map((c, i) => {
                const selected = i === active;
                return (
                  <button
                    key={c.level}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(i)}
                    className={`group relative flex flex-1 origin-bottom flex-col justify-start px-1.5 pt-3 text-left transition-all duration-300 animate-[rise_0.8s_cubic-bezier(.2,.7,.2,1)_both] sm:px-3 ${
                      selected ? "bg-teal text-white shadow-[var(--shadow-lift)]" : "bg-sky text-teal-deep hover:bg-[#bcdde5]"
                    }`}
                    style={{ height: `${30 + i * 14}%`, animationDelay: `${i * 90}ms` }}
                  >
                    <span className="block font-[family-name:var(--font-heading)] text-[0.7rem] font-semibold uppercase tracking-wider opacity-80 sm:text-xs">
                      Group
                    </span>
                    <span className="block font-[family-name:var(--font-heading)] text-2xl font-semibold leading-none sm:text-3xl">{c.level}</span>
                    <span className="mt-1 hidden text-xs font-semibold leading-tight sm:block">{c.title}</span>
                    {selected && (
                      <span className="absolute -top-7 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-marigold ring-4 ring-marigold-soft" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex justify-between text-xs font-semibold uppercase tracking-wider text-muted">
              <span>Basic functions</span>
              <span>Life & work skills</span>
            </div>
          </div>

          <div aria-live="polite" className="flex flex-col bg-teal p-6 text-white shadow-[var(--shadow-lift)] sm:p-8">
            <p className="font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-[0.14em] text-marigold-light">Group {level.level}</p>
            <h3 className="mt-2 text-2xl !text-white">{level.title}</h3>
            <p className="mt-3 text-white/85">{level.focus}</p>
            <ul className="mt-5 space-y-2.5">
              {level.skills.map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 shrink-0 bg-marigold" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex gap-1.5 pt-8" aria-hidden="true">
              {classLevels.map((c, i) => (
                <span key={c.level} className={`h-1.5 flex-1 ${i <= active ? "bg-marigold" : "bg-white/20"}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Panels */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {programmePanels.map((p) => (
            <div key={p.title} className="bg-white p-6 shadow-[var(--shadow-soft)]" data-reveal>
              <span className="flex h-12 w-12 items-center justify-center bg-sky text-teal-deep">
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </div>
          ))}
          <figure className="relative bg-lotus-soft p-6" data-reveal>
            <Quote className="h-8 w-8 text-[#c97585]" aria-hidden="true" />
            <blockquote className="mt-3 font-[family-name:var(--font-heading)] text-[1.05rem] leading-relaxed text-[#4a1f28]">
              {progressStory.text}
            </blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-[#6e2a37]">
              A progress story · {progressStory.name}
              {progressStory.isPlaceholder && (
                <span className="ml-2 bg-white px-2 py-0.5 text-xs font-semibold">Sample</span>
              )}
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
