import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Edit studio | StudioSpace",
  alternates: { canonical: "/studios/edit" },
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

export default function PrivateRouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
