import type { Metadata } from "next";
import { cache } from "react";

const siteUrl = "https://as-kappa-six.vercel.app";

const getStudio = cache(async (id: string) => {
  try {
    const response = await fetch(
      `${siteUrl}/api/server/studios/${encodeURIComponent(id)}`,
      { cache: "no-store" }
    );
    if (!response.ok) return null;
    const payload = await response.json();
    return payload?.data && typeof payload.data === "object" ? payload.data : null;
  } catch {
    return null;
  }
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const studio = await getStudio(id);

  if (!studio) {
    return {
      title: "Studio not found | StudioSpace",
      robots: { index: false, follow: true },
    };
  }

  const isDemo = studio.isDemo === true;
  const title = `${studio.title} | ${studio.category} in ${studio.location} | StudioSpace`;
  const description = String(
    studio.overview ||
    `Explore ${studio.title}, a ${studio.category} creative space in ${studio.location}. Check availability and booking details on StudioSpace.`
  ).replace(/\s+/g, " ").slice(0, 160);
  const canonical = `${siteUrl}/studios/${encodeURIComponent(id)}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "StudioSpace",
      type: "website",
      images: studio.imageUrl ? [{ url: studio.imageUrl, alt: studio.title }] : undefined,
    },
    twitter: {
      card: studio.imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      images: studio.imageUrl ? [studio.imageUrl] : undefined,
    },
    robots: {
      index: !isDemo,
      follow: true,
      googleBot: { index: !isDemo, follow: true, "max-image-preview": "large" },
    },
  };
}

export default async function StudioDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const studio = await getStudio(id);

  if (!studio || studio.isDemo === true) {
    return children;
  }

  const canonical = `${siteUrl}/studios/${encodeURIComponent(id)}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Place",
        "@id": `${canonical}#place`,
        name: studio.title,
        description: studio.overview,
        url: canonical,
        image: studio.imageUrl || undefined,
        address: {
          "@type": "PostalAddress",
          addressLocality: studio.location,
          addressCountry: "BD",
        },
        maximumAttendeeCapacity: Number(studio.maxCapacity) || undefined,
        amenityFeature: Array.isArray(studio.amenities)
          ? studio.amenities.map((name: string) => ({
              "@type": "LocationFeatureSpecification",
              name,
              value: true,
            }))
          : undefined,
        additionalProperty: [
          { "@type": "PropertyValue", name: "Hourly rate (BDT)", value: Number(studio.hourlyRate) || undefined },
          { "@type": "PropertyValue", name: "Security deposit (BDT)", value: Number(studio.securityDeposit) || undefined },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Studios", item: `${siteUrl}/studios` },
          { "@type": "ListItem", position: 3, name: studio.title, item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      {children}
    </>
  );
}
