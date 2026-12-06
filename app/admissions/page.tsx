import type { Metadata } from "next";
import { CalendarCheck, CheckCircle2, Clock, FileText, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container, SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Admissions & contact",
  description: "Who can join BMVK, how to apply, documents needed, visiting hours and how to reach us. Education at BMVK is free.",
};

const eligibility = [
  "Children aged 6 to 18 years",
  "With an intellectual or developmental disability",
  "Living in or near Bengaluru, able to travel to Malleshwaram each day",
];

const steps = [
  { title: "Call or send an enquiry", text: "Tell us a little about your child. We will call you back." },
  { title: "Visit with your child", text: "See the classrooms and meet our teachers and therapists." },
  { title: "Gentle assessment", text: "Our team spends time with your child to understand their needs." },
  { title: "Join a class", text: "Your child starts in the class that suits them best." },
];

/** TBC with the school. */
const documents = [
  "Child's birth certificate",
  "Disability certificate or medical assessment, if available",
  "Aadhaar card of the child and a parent",
  "Two recent passport-size photos",
  "Previous school records, if any",
];

export default function AdmissionsPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=16&output=embed`;
  return (
    <>
      <PageHero
        eyebrow="Admissions & contact"
        title="Joining BMVK"
        intro="We welcome families to visit, ask questions and apply. There are no fees — education at BMVK is completely free."
      >
        <div className="mt-8 inline-flex flex-wrap items-center gap-3 bg-white/10 p-2 pr-5 ring-1 ring-white/20">
          <span className="bg-marigold px-4 py-2 font-[family-name:var(--font-heading)] text-lg font-semibold text-charcoal">₹0 fees</span>
          <span className="text-white/90">Free education, uniforms, books, medicines and mid-day meal.</span>
        </div>
      </PageHero>

      <section aria-labelledby="who-title" className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="bg-cream p-7" data-reveal>
            <h2 id="who-title" className="text-2xl">Who can apply</h2>
            <ul className="mt-5 space-y-3">
              {eligibility.map((e) => (
                <li key={e} className="flex gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2" data-reveal>
            <h2 className="text-2xl">How to apply</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4 bg-white p-5 shadow-[var(--shadow-soft)] ring-1 ring-teal/8">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-teal font-[family-name:var(--font-heading)] text-lg font-semibold text-white" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-[family-name:var(--font-heading)] font-semibold text-teal-deep">{s.title}</span>
                    <span className="mt-1 block text-muted">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
        <Container className="mt-10">
          <div className="flex flex-col gap-6 border-2 border-dashed border-sky p-7 md:flex-row" data-reveal>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-sky text-teal-deep">
              <FileText className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-2xl">Documents to bring</h2>
              <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {documents.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span className="mt-2.5 h-2 w-2 shrink-0 bg-marigold" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">Do not worry if you do not have every document. Talk to us, and we will help.</p>
            </div>
          </div>
        </Container>
      </section>

      <section id="visit" aria-labelledby="visit-title" className="bg-sky-soft py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading id="visit-title" eyebrow="Plan a visit" title="Come and see us" intro="Please call before you visit, so a teacher can show you around." />
            <ul className="mt-8 space-y-5">
              <li className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-white text-teal shadow-[var(--shadow-soft)]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <address className="not-italic">
                  <span className="block font-semibold text-teal-deep">Address</span>
                  {site.address.line1}, {site.address.line2}, {site.address.city} {site.address.postcode}
                </address>
              </li>
              <li className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-white text-teal shadow-[var(--shadow-soft)]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-teal-deep">Phone</span>
                  <a href={site.phoneHref} className="underline decoration-marigold decoration-2 underline-offset-4">
                    {site.phone}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-white text-teal shadow-[var(--shadow-soft)]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-teal-deep">Email</span>
                  <a href={`mailto:${site.email}`} className="underline decoration-marigold decoration-2 underline-offset-4">
                    {site.email}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-white text-teal shadow-[var(--shadow-soft)]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-teal-deep">Visiting hours</span>
                  {site.visitingHours}
                </span>
              </li>
            </ul>
          </div>
          <div className="overflow-hidden bg-white shadow-[var(--shadow-lift)]" data-reveal>
            <iframe
              title={`Map showing ${site.name}, Malleshwaram`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[22rem] w-full border-0"
            />
          </div>
        </Container>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-title" className="pb-20 pt-16 sm:pb-24 sm:pt-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading id="enquiry-title" eyebrow="Enquiry" title="Send us a message" intro="Ask about admission, a visit, or anything else." />
            <div className="mt-8 flex items-center gap-4 bg-marigold-soft p-5">
              <CalendarCheck className="h-8 w-8 shrink-0 text-[#8a5410]" aria-hidden="true" />
              <p className="text-[#4d3a1f]">
                Prefer to talk? Call <a href={site.phoneHref} className="font-semibold underline">{site.phone}</a> during visiting hours.
              </p>
            </div>
          </div>
          <div className="bg-white p-6 shadow-[var(--shadow-lift)] ring-1 ring-teal/8 sm:p-8">
            <EnquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
