import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { work } from "@/content/work";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${profile.siteUrl}/`, priority: 1 },
    { url: `${profile.siteUrl}/colophon/`, priority: 0.5 },
    ...work.map((item) => ({ url: `${profile.siteUrl}/work/${item.slug}/`, priority: 0.8 })),
  ];
}
