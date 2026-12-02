import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My listings | StudioSpace",
  alternates: { canonical: "/my-listings" },
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

export default function PrivateRouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
