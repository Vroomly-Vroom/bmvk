"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Clock, Heart, Menu, Phone, X } from "lucide-react";
import { mainNav, site, supportLink, type NavItem } from "@/content/site";
import { LogoMark } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";
import { TextSizeToggle } from "./TextSizeToggle";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      {/* Utility bar (desktop) */}
      <div className="on-dark hidden bg-teal-deep text-sm text-white/90 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-8 py-1.5">
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-marigold" aria-hidden="true" />
            Visiting hours: {site.visitingHours}
          </p>
          <div className="flex items-center gap-5">
            <a href={site.phoneHref} className="flex items-center gap-2 font-semibold hover:text-marigold">
              <Phone className="h-4 w-4 text-marigold" aria-hidden="true" />
              {site.phone}
            </a>
            <TextSizeToggle dark />
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40">
      <div
        className={`border-b transition-all duration-300 ${
          scrolled ? "border-teal/10 bg-white/95 shadow-[var(--shadow-soft)] backdrop-blur" : "border-transparent bg-white"
        }`}
      >
        <div className={`mx-auto flex max-w-7xl items-center gap-4 px-5 transition-all duration-300 sm:px-8 ${scrolled ? "py-2" : "py-3.5"}`}>
          <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label={`${site.name}, home`}>
            <LogoMark className={`shrink-0 transition-all duration-300 ${scrolled ? "h-10 w-10" : "h-11 w-11 sm:h-12 sm:w-12"}`} />
            <span className="min-w-0 leading-tight">
              <span className="block font-[family-name:var(--font-heading)] text-[1.05rem] font-semibold text-teal-deep sm:text-lg">
                Bala Mano <br className="hidden xl:inline" />
                Vikasa Kendra
              </span>
              <span className="block truncate text-xs text-muted sm:text-sm xl:hidden">Since 1972 · Malleshwaram, Bengaluru</span>
            </span>
          </Link>

          <nav aria-label="Main" className="desktop-nav ml-auto hidden xl:block">
            <ul className="flex items-center gap-0.5 whitespace-nowrap">
              {mainNav.map((item) =>
                item.children ? (
                  <li key={item.label}>
                    <Dropdown item={item} pathname={pathname} />
                  </li>
                ) : (
                  <li key={item.label}>
                    <NavA href={item.href} active={isActive(pathname, item.href)}>
                      {item.label}
                    </NavA>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 xl:ml-2">
            <TextSizeToggle className="max-md:!hidden lg:!hidden" />
            <a
              href={site.phoneHref}
              className="inline-flex h-11 items-center gap-2 bg-sky-soft px-3 font-semibold text-teal-deep lg:hidden"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{site.phone}</span>
              <span className="sr-only sm:hidden">Call {site.phone}</span>
            </a>
            <Link href={supportLink.href} className={buttonClass("marigold", "whitespace-nowrap !px-5 max-md:!hidden")}>
              <Heart className="h-4 w-4" aria-hidden="true" />
              {supportLink.label}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="menu-btn inline-flex h-11 w-11 items-center justify-center bg-teal text-white xl:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </>
  );
}

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href || pathname === href.replace(/\/$/, "");
}

function NavA({ href, active, children }: { href: string; active?: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative px-2.5 py-2 font-[family-name:var(--font-heading)] text-[0.9rem] font-medium transition-colors hover:bg-sky-soft hover:text-teal-deep ${
        active ? "bg-sky-soft text-teal-deep" : "text-charcoal"
      }`}
    >
      {children}
    </Link>
  );
}

function Dropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = item.children?.some((c) => isActive(pathname, c.href));

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="life-menu"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1 px-2.5 py-2 font-[family-name:var(--font-heading)] text-[0.9rem] font-medium transition-colors hover:bg-sky-soft hover:text-teal-deep ${
          active ? "bg-sky-soft text-teal-deep" : "text-charcoal"
        }`}
      >
        {item.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div className={`absolute left-1/2 top-full -translate-x-1/2 pt-2 ${open ? "" : "hidden"}`}>
        <ul id="life-menu" className="w-56 border border-teal/10 bg-white p-2 shadow-[var(--shadow-lift)]">
          {item.children!.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                aria-current={isActive(pathname, c.href) ? "page" : undefined}
                className="block px-4 py-2.5 font-medium text-charcoal transition hover:bg-sky-soft hover:text-teal-deep aria-[current=page]:bg-sky-soft aria-[current=page]:text-teal-deep"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white p-0 shadow-2xl"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-teal/10 px-5 py-4">
          <span className="flex items-center gap-3">
            <LogoMark className="h-10 w-10" />
            <span className="font-[family-name:var(--font-heading)] font-semibold text-teal-deep">Menu</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center bg-sky-soft text-teal-deep"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Main" className="flex-1 overflow-y-auto px-5 py-4">
          <ul className="space-y-1">
            {mainNav.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <p className="mt-3 px-3 pb-1 text-sm font-semibold uppercase tracking-wider text-muted">{item.label}</p>
                    <ul className="space-y-1">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <MobileLink href={c.href} active={isActive(pathname, c.href)} onClick={onClose}>
                            {c.label}
                          </MobileLink>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <MobileLink href={item.href} active={isActive(pathname, item.href)} onClick={onClose}>
                    {item.label}
                  </MobileLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3 border-t border-teal/10 bg-cream px-5 py-5">
          <Link href={supportLink.href} onClick={onClose} className={buttonClass("marigold", "w-full")}>
            <Heart className="h-4 w-4" aria-hidden="true" />
            {supportLink.label}
          </Link>
          <a href={site.phoneHref} className={buttonClass("outline", "w-full")}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {site.phone}
          </a>
          <div className="flex justify-center pt-1">
            <TextSizeToggle />
          </div>
        </div>
      </div>
    </dialog>
  );
}

function MobileLink({
  href,
  active,
  onClick,
  children,
}: {
  href: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`block px-3 py-3 font-[family-name:var(--font-heading)] text-lg font-medium transition hover:bg-sky-soft ${
        active ? "bg-sky-soft text-teal-deep" : "text-charcoal"
      }`}
    >
      {children}
    </Link>
  );
}
