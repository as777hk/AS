import type { MetadataRoute } from "next";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://as-kappa-six.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [{ url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 }];
}
