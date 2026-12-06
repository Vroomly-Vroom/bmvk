import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "marigold" | "outline" | "ghost-light" | "light";

const base =
  "inline-flex items-center justify-center gap-2 px-6 py-3 font-[family-name:var(--font-heading)] text-[0.95rem] font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 min-h-12";

const variants: Record<Variant, string> = {
  primary: "bg-teal text-white shadow-[var(--shadow-soft)] hover:bg-teal-dark hover:shadow-[var(--shadow-lift)]",
  marigold:
    "bg-marigold text-charcoal shadow-[0_6px_20px_-6px_rgb(242_163_58/0.7)] hover:bg-[#f5b04f] hover:shadow-[0_10px_28px_-8px_rgb(242_163_58/0.8)]",
  outline: "border-2 border-teal text-teal hover:bg-teal hover:text-white",
  "ghost-light": "border-2 border-white/80 text-white hover:bg-white hover:text-teal-deep",
  light: "bg-white text-teal-deep shadow-[var(--shadow-soft)] hover:bg-cream",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: { href: string; variant?: Variant; className?: string; children: ReactNode } & Omit<
  ComponentProps<typeof Link>,
  "href" | "className"
>) {
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  if (external) {
    return (
      <a href={href} className={buttonClass(variant, className)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {children}
    </Link>
  );
}
