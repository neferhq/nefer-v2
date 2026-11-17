import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://nefer.id", lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: "https://nefer.id/lab", lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: "https://nefer.id/services", lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
  ];
}