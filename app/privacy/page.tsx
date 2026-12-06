import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy & child safety",
  description: "How BMVK protects children's privacy online, and how we use photos and form data.",
};

const sections = [
  {
    title: "Keeping children safe online",
    points: [
      "We use first names only for current students.",
      "We remove location data from every photo before it goes on this website.",
      "We share photos and stories only with the consent of the family.",
    ],
  },
  {
    title: "If you want a photo or story removed",
    points: [
      "Ask us by phone or email, and we will take it down within 48 hours.",
      "You do not need to give a reason.",
    ],
  },
  {
    title: "Information you send us",
    points: [
      "When you send an enquiry, we use your details only to reply to you.",
      "We do not sell or share your details with anyone.",
      "We use simple, privacy-friendly visitor statistics. They do not identify you.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy & child safety" intro="The children's safety comes first — on this website, as in our classrooms." />
      <section className="pb-20 pt-12 sm:pb-24">
        <Container className="max-w-3xl">
          {sections.map((s) => (
            <div key={s.title} className="mb-10">
              <h2 className="text-2xl">{s.title}</h2>
              <ul className="mt-4 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2.5 h-2 w-2 shrink-0 bg-teal" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="bg-sky-soft p-5">
            Questions? Call{" "}
            <a href={site.phoneHref} className="font-semibold text-teal underline">
              {site.phone}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-teal underline">
              {site.email}
            </a>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
