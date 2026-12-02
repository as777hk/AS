import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add a Studio | StudioSpace",
  alternates: { canonical: "/add-studio" },
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

export default function PrivateRouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
