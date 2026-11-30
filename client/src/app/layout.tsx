import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";

const title = "StudioSpace — Creative spaces, shared";
const description = "Discover and book inspiring photography, film, podcast, music and art spaces.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  metadataBase: new URL("https://as-kappa-six.vercel.app"),
  title,
  description,
  applicationName: "StudioSpace",
  openGraph: {
    title,
    description,
    url: "https://as-kappa-six.vercel.app/",
    siteName: "StudioSpace",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body><Providers>{children}</Providers></body></html>;
}
