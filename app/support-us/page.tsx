import type { Metadata } from "next";
import { ArrowRight, Briefcase, Building2, HandHeart, Heart } from "lucide-react";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container, SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Support us",
  description: "Donate, volunteer, partner through CSR, or hire our trained alumni. Help keep education free at BMVK.",
};

const ways = [
  {
    id: "donate",
    icon: Heart,
    title: "Donate",
    text: "Your gift keeps education, meals, therapy and uniforms free for every child.",
    points: ["Sponsor a child's therapy", "Fund the mid-day meal", "Support a scholarship"],
    tone: "bg-marigold text-charcoal",
  },
  {
    id: "volunteer",
    icon: HandHeart,
    title: "Volunteer",
    text: "Share your time and skills — in class, on the sports field, or at events.",
    points: ["Help at events and excursions", "Teach music, art or sport", "Support skills workshops"],
    tone: "bg-lotus-soft text-[#6e2a37]",
  },
  {
    id: "csr",
    icon: Building2,
    title: "CSR partnership",
    text: "Partner with a school recognised by the Government of Karnataka, with 50+ years of impact.",
    points: ["Equipment and infrastructure", "Vocational training programmes", "Employee volunteering days"],
    tone: "bg-sky text-teal-deep",
  },
  {
    id: "employers",
    icon: Briefcase,
    title: "Hire our alumni",
    text: "Our students are trained in tailoring, screen printing, light engineering and more.",
    points: ["16 alumni placed after AEPC training", "Reliable, careful, proud workers", "Skills in sewing, printing and assembly"],
    tone: "bg-teal text-white",
  },
];

const impact = [
  { value: "64", label: "children supported today" },
  { value: "599+", label: "children trained since 1972" },
  { value: "₹0", label: "fees paid by any family" },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Support us"
        title="Help us keep every door open"
        intro="BMVK has never charged a family a fee. That is only possible because of people like you."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#donate" variant="marigold">
            <Heart className="h-4 w-4" aria-hidden="true" /> Donate
          </ButtonLink>
          <ButtonLink href="#get-in-touch" variant="ghost-light">
            Get in touch
          </ButtonLink>
        </div>
      </PageHero>

      <section aria-label="Our impact" className="-mt-2 pb-8">
        <Container>
          <dl className="grid gap-4 sm:grid-cols-3">
            {impact.map((s) => (
              <div key={s.label} className="flex flex-col bg-sky-soft p-6 text-center" data-reveal>
                <dt className="order-2 text-muted">{s.label}</dt>
                <dd className="font-[family-name:var(--font-heading)] text-4xl font-semibold text-teal-deep">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="ways-title" className="py-16 sm:py-20">
        <Container>
          <SectionHeading id="ways-title" eyebrow="Ways to help" title="Choose how you would like to help" align="center" />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {ways.map((w) => (
              <li key={w.id} id={w.id} className="scroll-mt-28 bg-white p-7 shadow-[var(--shadow-soft)] ring-1 ring-teal/8 transition hover:shadow-[var(--shadow-lift)]" data-reveal>
                <span className={`flex h-14 w-14 items-center justify-center ${w.tone}`}>
                  <w.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl">{w.title}</h3>
                <p className="mt-2 text-muted">{w.text}</p>
                <ul className="mt-5 space-y-2">
                  {w.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5">
                      <ArrowRight className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-2xl bg-cream p-5 text-center text-muted">
            Bank details and tax-exemption information will be shared here once confirmed by the school. Until then, please call{" "}
            <a href={site.phoneHref} className="font-semibold text-teal underline">
              {site.phone}
            </a>
            .
          </p>
        </Container>
      </section>

      <section id="get-in-touch" aria-labelledby="touch-title" className="bg-cream pb-20 pt-16 sm:pb-24 sm:pt-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading id="touch-title" eyebrow="Get in touch" title="Let's talk" intro="Tell us how you would like to help, and we will get back to you." />
          <div className="bg-white p-6 shadow-[var(--shadow-lift)] sm:p-8">
            <EnquiryForm defaultReason="Donation or CSR" />
          </div>
        </Container>
      </section>
    </>
  );
}
