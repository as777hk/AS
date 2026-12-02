import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in | StudioSpace",
  alternates: { canonical: "/login" },
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

export default function PrivateRouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
