import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { footerLinks, site } from "@/content/site";
import { LogoMark } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
  return (
    <footer className="on-dark relative mt-auto bg-teal-deep text-white/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-10 pt-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <LogoMark className="h-14 w-14" />
            <span className="font-[family-name:var(--font-heading)] text-xl font-semibold leading-tight text-white">
              Bala Mano
              <br />
              Vikasa Kendra
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-white/75">
            Run by the {site.parent} since {site.established}. {site.recognition}.
          </p>
          <ul className="mt-5 flex gap-2">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="inline-flex h-11 w-11 items-center justify-center bg-white/10 text-white transition hover:bg-marigold hover:text-charcoal"
                  aria-label={`${s.label} (opens in a new tab)`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold !text-white">Visit us</h2>
          <address className="mt-4 space-y-1 not-italic">
            <p className="flex gap-2.5">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
              <span>
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.city} {site.address.postcode}
              </span>
            </p>
          </address>
          <a href={mapHref} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-marigold underline-offset-4 hover:underline">
            Get directions <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </div>

        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold !text-white">Contact</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-white">
                <Phone className="h-4 w-4 text-marigold" aria-hidden="true" />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 break-all hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
              <span>{site.visitingHours}</span>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold !text-white">Quick links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 lg:grid-cols-1">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="underline-offset-4 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-sm text-white/65 sm:flex-row sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.parent}, Bengaluru.
          </p>
          <p>We use first names only for current students, to keep children safe.</p>
        </div>
      </div>
    </footer>
  );
}
