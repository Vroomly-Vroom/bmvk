import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { SunRays } from "./SunRays";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-teal text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_0%,#2b7a88_0%,#1f5f6b_50%,#174a54_100%)]" aria-hidden="true" />
      <SunRays className="absolute -right-20 -top-32 -z-10 h-[26rem] w-[26rem]" opacity={0.13} />
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-sm text-white/80">
            <li>
              <Link href="/" className="hover:text-white hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-4 w-4" />
            </li>
            <li aria-current="page" className="font-semibold text-white">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,1.5rem+2.8vw,3.5rem)] !text-white">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/85 sm:text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
