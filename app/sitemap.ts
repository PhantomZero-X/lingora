import type { MetadataRoute } from "next";
import { LANGUAGES } from "@/lib/languages";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/flashcards`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/quiz`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/phrasebook`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/progress`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];
  for (const lang of LANGUAGES) {
    entries.push(
      { url: `${SITE_URL}/learn/${lang.slug}`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/flashcards/${lang.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
      { url: `${SITE_URL}/quiz/${lang.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
      { url: `${SITE_URL}/phrasebook/${lang.slug}`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    );
    for (const lesson of lang.lessons) {
      entries.push({
        url: `${SITE_URL}/learn/${lang.slug}/${lesson.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.85,
      });
    }
  }
  return entries;
}
