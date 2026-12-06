import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container, SectionHeading } from "@/components/ui/SectionHeading";
import { VideoEmbed } from "@/components/ui/VideoButton";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Watch the BMVK documentary and browse photos of events, sports, classrooms and skill work.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments from BMVK" intro="Our documentary, and photos from classrooms, workshops, sports fields and celebrations." />
      <section aria-label="Documentary" className="pb-8 pt-4">
        <Container>
          <div className="mx-auto max-w-4xl overflow-hidden bg-white shadow-[var(--shadow-lift)] ring-1 ring-teal/10" data-reveal>
            <VideoEmbed />
          </div>
        </Container>
      </section>
      <section aria-labelledby="albums-title" className="pb-20 pt-12 sm:pb-24">
        <Container>
          <SectionHeading id="albums-title" eyebrow="Albums" title="Photo albums" intro="We share first names only, and remove location data from every photo." />
          <div className="mt-8">
            <GalleryGrid />
          </div>
        </Container>
      </section>
    </>
  );
}
