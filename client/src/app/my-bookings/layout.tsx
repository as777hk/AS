import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My bookings | StudioSpace",
  alternates: { canonical: "/my-bookings" },
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

export default function PrivateRouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
