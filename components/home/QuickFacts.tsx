import { quickFacts } from "@/content/site";
import { CountUp } from "@/components/ui/CountUp";

export function QuickFacts() {
  return (
    <section aria-label="BMVK in numbers" className="relative bg-sky">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 sm:pt-4">
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {quickFacts.map((f, i) => (
            <div
              key={f.label}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              className={`flex flex-col bg-white/70 px-5 py-5 text-center ring-1 ring-white backdrop-blur ${
                i === quickFacts.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <dt className="order-2 mt-1 text-sm font-semibold text-muted">{f.label}</dt>
              <dd className="font-[family-name:var(--font-heading)] text-[clamp(2rem,1.6rem+1.6vw,2.75rem)] font-semibold leading-none text-teal-deep">
                {f.display ? f.display : <CountUp to={f.value} suffix={f.suffix} />}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
