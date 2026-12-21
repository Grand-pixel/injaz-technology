import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/laser-systems", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/procedures", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/procedures/proctology", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/procedures/vascular", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/procedures/pldd", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/procedures/gynaecology", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/pricing", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
