import type { MetadataRoute } from "next";

const siteUrl = "https://as-kappa-six.vercel.app";

type PublicStudio = {
  _id?: string;
  title?: string;
  isDemo?: boolean;
  updatedAt?: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/studios`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  try {
    const response = await fetch(`${siteUrl}/api/server/studios`, { cache: "no-store" });
    if (!response.ok) return entries;

    const payload = await response.json();
    const studios: PublicStudio[] = Array.isArray(payload?.data) ? payload.data : [];

    const realListings = studios.filter(
      (studio) => studio._id && studio.title && studio.isDemo !== true
    );

    entries.push(
      ...realListings.map((studio) => ({
        url: `${siteUrl}/studios/${encodeURIComponent(studio._id as string)}`,
        lastModified: studio.updatedAt ? new Date(studio.updatedAt) : now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }))
    );
  } catch {
    // Keep known public landing pages in the sitemap if the listings API is temporarily unavailable.
  }

  return entries;
}
