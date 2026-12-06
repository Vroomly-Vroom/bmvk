import type { Metadata } from "next";
import { currentTrustees, founderTrustees, staff, type Person } from "@/content/team";
import { PageHero } from "@/components/ui/PageHero";
import { Container, SectionHeading } from "@/components/ui/SectionHeading";
import { initials } from "@/lib/utils";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Our team",
  description: "Meet the founder trustees, current trustees, teachers and therapists of Bala Mano Vikasa Kendra.",
};

const tones = ["bg-sky text-teal-deep", "bg-lotus-soft text-[#6e2a37]", "bg-marigold-soft text-[#6b3f05]", "bg-sky-soft text-teal-deep"];

function PersonCard({ p, i, size = "md" }: { p: Person; i: number; size?: "md" | "lg" }) {
  const placeholderName = p.name === "Staff name" || p.name === "Trustee name";
  return (
    <li
      data-reveal
      style={{ ["--reveal-delay" as string]: `${(i % 4) * 70}ms` }}
      className="group flex flex-col items-center bg-white p-6 text-center shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
    >
      <span
        className={`flex items-center justify-center font-[family-name:var(--font-heading)] font-semibold ring-4 ring-white shadow-[var(--shadow-soft)] ${tones[i % tones.length]} ${
          size === "lg" ? "h-28 w-28 text-3xl" : "h-24 w-24 text-2xl"
        }`}
        role="img"
        aria-label={`Photo placeholder for ${placeholderName ? p.role : p.name}`}
      >
        {placeholderName ? "" : initials(p.name)}
      </span>
      <h3 className={`mt-4 text-lg ${placeholderName ? "!text-muted italic" : ""}`}>{p.name}</h3>
      <p className="text-sm font-semibold text-teal">{p.role}</p>
    </li>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The people behind every small step"
        intro="Trustees who give their time, and 13 staff, a physiotherapist and a speech therapist who give their hearts."
      />
      <section aria-labelledby="founders-title" className="bg-cream py-16 sm:py-20">
        <Container>
          <SectionHeading id="founders-title" eyebrow="Since 1972" title="Founder trustees" intro="They started BMVK in 1972 with one belief: every child can learn." />
          <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {founderTrustees.map((p, i) => (
              <PersonCard key={p.name} p={p} i={i} size="lg" />
            ))}
          </ul>
        </Container>
      </section>
      <section aria-labelledby="trustees-title" className="py-16 sm:py-20">
        <Container>
          <SectionHeading id="trustees-title" eyebrow="2026–27" title="Current trustees" intro="Led by our Hon. President, Dr. Prakash Vasu." />
          <ul className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {currentTrustees.map((p, i) => (
              <PersonCard key={`${p.name}-${i}`} p={p} i={i + 1} />
            ))}
          </ul>
        </Container>
      </section>
      <section aria-labelledby="staff-title" className="bg-sky-soft py-16 sm:py-20">
        <Container>
          <SectionHeading id="staff-title" eyebrow="Teachers & therapists" title="Our staff" intro="Special educators, therapists and support staff who work with the children every day." />
          <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {staff.map((p, i) => (
              <PersonCard key={`${p.role}-${i}`} p={p} i={i + 2} />
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand title="Want to work or volunteer with us?" />
    </>
  );
}
