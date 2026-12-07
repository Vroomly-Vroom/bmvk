/**
 * Single source of truth for school facts, contact details and navigation.
 * Items marked TBC are listed in CONFIRM.md and must be checked with the school.
 */

export const site = {
  name: "Bala Mano Vikasa Kendra",
  shortName: "BMVK",
  parent: "Association for Pre-School Education",
  tagline:
    "Helping every child grow into a self-reliant, confident member of society, since 1972.",
  description:
    "Bala Mano Vikasa Kendra in Malleshwaram, Bengaluru, has supported children with intellectual and developmental disabilities since 1972 — with free education, therapy and skills training.",
  url: "https://bmvk.org", // TBC: final domain
  established: "February 1972",
  address: {
    line1: "#98/1, West Park Road",
    line2: "Between 12th and 13th Cross, Malleshwaram",
    city: "Bengaluru",
    postcode: "560 003",
    region: "Karnataka",
  },
  phone: "080-4219 9578",
  phoneHref: "tel:+918042199578",
  email: "info@bmvk.org", // TBC: real school email
  visitingHours: "Monday to Friday, 10:00 am to 3:00 pm", // TBC
  mapQuery: "Bala Mano Vikasa Kendra, West Park Road, Malleshwaram, Bengaluru",
  documentaryYouTubeId: "", // TBC: add the 4-minute documentary ID
  /** Muted background loop for the homepage hero. Put files in /public, e.g. "/media/hero.mp4". Empty = illustrated placeholder. */
  heroVideo: { src: "", poster: "" },
  social: [
    { label: "Facebook", href: "#" }, // TBC
    { label: "Instagram", href: "#" }, // TBC
    { label: "YouTube", href: "#" }, // TBC
  ],
  recognition: "Recognised and partially supported by the Government of Karnataka",
  curriculum: "NIMH, FACP and skill-oriented", // TBC: FACP vs FA
};

export type QuickFact = { value: number; prefix?: string; suffix?: string; label: string; display?: string };

export const quickFacts: QuickFact[] = [
  { value: 1972, label: "Serving children since", display: "1972" },
  { value: 64, label: "Children learning today" },
  { value: 0, display: "6–18", label: "Age group (years)" }, // TBC
  { value: 15, label: "Staff and therapists" },
  { value: 599, suffix: "+", label: "Children trained so far" },
];

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const mainNav: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Facilities", href: "/#facilities" },
  { label: "Programmes", href: "/#programmes" },
  { label: "Achievements", href: "/#achievements" },
  {
    label: "Life at BMVK",
    href: "/daily-life/",
    children: [
      { label: "Daily Life", href: "/daily-life/" },
      { label: "Gallery", href: "/gallery/" },
      { label: "Our Team", href: "/team/" },
      { label: "Testimonials", href: "/testimonials/" },
    ],
  },
  { label: "Admissions & Contact", href: "/admissions/" },
];

export const supportLink: NavLink = { label: "Support Us", href: "/support-us/" };

export const footerLinks: NavLink[] = [
  { label: "About us", href: "/#about" },
  { label: "Facilities", href: "/#facilities" },
  { label: "Daily life", href: "/daily-life/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Our team", href: "/team/" },
  { label: "Admissions", href: "/admissions/" },
  { label: "Support us", href: "/support-us/" },
  { label: "Privacy policy", href: "/privacy/" },
];
