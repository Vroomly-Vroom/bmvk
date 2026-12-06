import { Hero } from "@/components/home/Hero";
import { QuickFacts } from "@/components/home/QuickFacts";
import { About } from "@/components/home/About";
import { Facilities } from "@/components/home/Facilities";
import { Programmes } from "@/components/home/Programmes";
import { Achievements } from "@/components/home/Achievements";
import { TestimonialRotator } from "@/components/home/TestimonialRotator";
import { CtaBand } from "@/components/home/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickFacts />
      <About />
      <Facilities />
      <Programmes />
      <Achievements />
      <TestimonialRotator />
      <CtaBand />
    </>
  );
}
