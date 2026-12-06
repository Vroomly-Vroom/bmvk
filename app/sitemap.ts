import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/daily-life/", "/team/", "/gallery/", "/testimonials/", "/admissions/", "/support-us/", "/privacy/"];
  return routes.map((r) => ({ url: `${site.url}${r || "/"}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.7 }));
}
