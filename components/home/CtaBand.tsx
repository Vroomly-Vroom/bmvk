import { ArrowRight, CalendarCheck, ClipboardList, Heart } from "lucide-react";
import Link from "next/link";
import { SunRays } from "@/components/ui/SunRays";

const ctas = [
  { href: "/admissions/#visit", title: "Plan a visit", text: "See our classrooms and meet the teachers.", icon: CalendarCheck, style: "bg-white text-teal-deep" },
  { href: "/admissions/", title: "Admissions", text: "Who can join, and how to apply. It is free.", icon: ClipboardList, style: "bg-white text-teal-deep" },
  { href: "/support-us/", title: "Support us", text: "Donate, volunteer, or partner with us.", icon: Heart, style: "bg-marigold text-charcoal" },
];

export function CtaBand({ title = "Visit us, enquire, or support the school" }: { title?: string }) {
  return (
    <section aria-labelledby="cta-title" className="on-dark relative isolate overflow-hidden bg-teal pb-20 pt-20 text-white sm:pb-24">
      <SunRays className="absolute -bottom-40 left-1/2 -z-10 h-[40rem] w-[40rem] -translate-x-1/2" opacity={0.12} />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="cta-title" className="mx-auto max-w-2xl text-center text-[clamp(1.8rem,1.3rem+2vw,2.6rem)] !text-white" data-reveal>
          {title}
        </h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {ctas.map((c, i) => (
            <li key={c.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
              <Link
                href={c.href}
                className={`group flex h-full items-start gap-4 p-6 shadow-[var(--shadow-lift)] transition-all duration-300 hover:-translate-y-1 ${c.style}`}
              >
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center ${i === 2 ? "bg-white/40" : "bg-sky"}`}>
                  <c.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="flex items-center gap-2 font-[family-name:var(--font-heading)] text-xl font-semibold">
                    {c.title}
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block opacity-85">{c.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
