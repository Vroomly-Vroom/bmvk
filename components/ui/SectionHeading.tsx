import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  id,
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  id?: string;
  light?: boolean;
}) {
  const center = align === "center";
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`} data-reveal>
      {eyebrow && (
        <p
          className={`mb-3 inline-flex items-center gap-2 font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-[0.14em] ${
            light ? "text-marigold-light" : "text-teal"
          }`}
        >
          <span className="inline-block h-[3px] w-6 bg-marigold" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={`text-[clamp(1.9rem,1.3rem+2.2vw,2.9rem)] ${light ? "!text-white" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg ${light ? "text-white/85" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}
