"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { Expand } from "lucide-react";
import { differentiators, facilityCategories, type Facility, type FacilityCategory } from "@/content/facilities";
import { Container, SectionHeading } from "@/components/ui/SectionHeading";
import { Placeholder } from "@/components/ui/Placeholder";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";

const toneChip: Record<FacilityCategory["tone"], string> = {
  teal: "bg-teal text-white",
  sky: "bg-sky text-teal-deep",
  marigold: "bg-marigold text-charcoal",
  lotus: "bg-lotus-soft text-[#6e2a37]",
};

export function Facilities() {
  const [active, setActive] = useState(0);
  const [viewing, setViewing] = useState<{ item: Facility; cat: FacilityCategory } | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const close = useCallback(() => setViewing(null), []);
  const cat = facilityCategories[active];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = facilityCategories.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section id="facilities" aria-labelledby="facilities-title" className="relative bg-white py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="facilities-title"
            eyebrow="Facilities"
            title="Everything a child needs, under one roof"
            intro="Therapy, learning, work skills, sport and daily support — all free, all in one safe building in Malleshwaram."
          />
        </div>

        {/* What makes us different */}
        <div className="mt-12 bg-gradient-to-br from-teal to-teal-deep p-6 text-white shadow-[var(--shadow-lift)] sm:p-8" data-reveal>
          <h3 className="font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-[0.14em] !text-marigold-light">
            What makes BMVK different
          </h3>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((d) => (
              <li key={d.title} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-white/12 ring-1 ring-white/20">
                  <Icon name={d.icon} className="h-6 w-6 text-marigold" />
                </span>
                <span>
                  <span className="block font-[family-name:var(--font-heading)] font-semibold text-white">{d.title}</span>
                  <span className="mt-0.5 block text-[0.95rem] leading-snug text-white/80">{d.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Facility categories"
          onKeyDown={onKey}
          className="-mx-5 mt-14 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {facilityCategories.map((c, i) => {
            const selected = i === active;
            return (
              <button
                key={c.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={selected}
                aria-controls={`panel-${c.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`shrink-0 px-5 py-2.5 font-[family-name:var(--font-heading)] text-[0.95rem] font-semibold transition-all ${
                  selected ? "bg-teal text-white shadow-[var(--shadow-soft)]" : "bg-sky-soft text-teal-deep hover:bg-sky"
                }`}
              >
                {c.label}
                <span className={`ml-2 inline-flex h-6 min-w-6 items-center justify-center px-1.5 text-xs ${selected ? "bg-white/20" : "bg-white"}`}>
                  {c.items.length}
                </span>
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id={`panel-${cat.id}`} aria-labelledby={`tab-${cat.id}`} tabIndex={0} className="mt-8 ">
          <p className="max-w-2xl text-lg text-muted">{cat.intro}</p>
          <ul key={cat.id} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cat.items.map((item, i) => (
              <li
                key={item.id}
                className="animate-[fadeIn_0.5s_ease_both]"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setViewing({ item, cat })}
                  className="group flex h-full w-full flex-col overflow-hidden bg-white text-left shadow-[var(--shadow-soft)] ring-1 ring-teal/8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
                  aria-label={`${item.title}: view photo and details`}
                >
                  <div className="relative">
                    <Placeholder label={cat.label} alt={item.photoAlt} src={item.photo} tone={cat.tone} variant={i} ratio="16/10" showLabel={false} className="transition-transform duration-500 group-hover:scale-[1.03]" />
                    <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-white/90 text-teal-deep opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="relative flex flex-1 flex-col px-6 pb-6 pt-9">
                    <span className={`absolute -top-6 left-6 flex h-12 w-12 items-center justify-center shadow-[var(--shadow-soft)] ring-4 ring-white ${toneChip[cat.tone]}`}>
                      <Icon name={item.icon} className="h-6 w-6" />
                    </span>
                    <span className="font-[family-name:var(--font-heading)] text-lg font-semibold leading-snug text-teal-deep">{item.title}</span>
                    <span className="mt-2 text-muted">{item.summary}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
          {cat.id === "campus" && (
            <p className="mt-8 text-sm italic text-muted">More facilities, such as a playground or transport, will be added once confirmed by the school.</p>
          )}
        </div>
      </Container>

      <Modal open={!!viewing} onClose={close} label={viewing?.item.title ?? "Facility"} wide>
        {viewing && (
          <div className="grid md:grid-cols-[1.3fr_1fr]">
            <Placeholder
              label={viewing.cat.label}
              alt={viewing.item.photoAlt}
              src={viewing.item.photo}
              tone={viewing.cat.tone}
              ratio="4/3"
            />
            <div className="p-6 sm:p-8">
              <span className={`inline-flex h-12 w-12 items-center justify-center ${toneChip[viewing.cat.tone]}`}>
                <Icon name={viewing.item.icon} className="h-6 w-6" />
              </span>
              <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-teal">{viewing.cat.label}</p>
              <h2 className="mt-1 text-2xl">{viewing.item.title}</h2>
              <p className="mt-3 text-lg">{viewing.item.summary}</p>
              <p className="mt-3 text-muted">{viewing.item.detail}</p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
