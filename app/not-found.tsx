import { ButtonLink } from "@/components/ui/Button";
import { SunRays } from "@/components/ui/SunRays";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-24 text-center">
      <SunRays className="absolute left-1/2 top-0 -z-10 h-[28rem] w-[28rem] -translate-x-1/2" opacity={0.2} />
      <p className="font-[family-name:var(--font-heading)] text-6xl font-semibold text-teal">404</p>
      <h1 className="mt-4 text-3xl">We could not find that page</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">The page may have moved. Try the home page, or call us if you need help.</p>
      <div className="mt-8">
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </div>
    </section>
  );
}
