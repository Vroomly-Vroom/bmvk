import type { Metadata } from "next";
import { testimonials } from "@/content/testimonials";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/SectionHeading";
import { initials } from "@/lib/utils";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What parents, alumni and volunteers say about Bala Mano Vikasa Kendra.",
};

const cardTones = ["bg-sky-soft", "bg-cream", "bg-lotus-soft", "bg-marigold-soft", "bg-sky-soft"];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero eyebrow="Testimonials" title="In their own words" intro="Parents, alumni and volunteers share what BMVK means to them." />
      <section aria-label="Testimonials" className="py-16 sm:py-24">
        <Container>
          <ul className="columns-1 gap-6 md:columns-2 lg:columns-3">
            {testimonials.map((t, i) => (
              <li key={i} className={`mb-6 break-inside-avoid p-7 ${cardTones[i % cardTones.length]}`} data-reveal>
                <figure>
                  <svg viewBox="0 0 48 36" className="h-8 w-10 text-[#c97585]" aria-hidden="true">
                    <path fill="currentColor" d="M0 36V21C0 9 6 2 18 0l2 5c-7 2-10 6-10 12h9v19zm27 0V21c0-12 6-19 18-21l2 5c-7 2-10 6-10 12h9v19z" />
                  </svg>
                  <blockquote className="mt-4 font-[family-name:var(--font-heading)] text-lg leading-relaxed text-teal-deep">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center bg-white font-[family-name:var(--font-heading)] font-semibold text-teal-deep shadow-[var(--shadow-soft)]" aria-hidden="true">
                      {initials(t.name)}
                    </span>
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      <span className="block text-sm text-muted">{t.relationship}</span>
                    </span>
                    {t.isPlaceholder && <span className="ml-auto bg-white px-2.5 py-0.5 text-xs font-semibold text-muted">Sample</span>}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand title="Would you like to share your story?" />
    </>
  );
}
