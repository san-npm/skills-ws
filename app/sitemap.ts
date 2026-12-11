import { MetadataRoute } from "next";
import { getSkills } from "@/lib/skills";

const BASE = "https://www.skills.ws";

export default function sitemap(): MetadataRoute.Sitemap {
  const skills = getSkills();
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/docs`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/cli`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/faq`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${BASE}/skills/category/${cat}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const skillPages: MetadataRoute.Sitemap = skills.map((s) => ({
    url: `${BASE}/skills/${s.name}`,
    lastModified: s.revised,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...categoryPages, ...skillPages];
}
