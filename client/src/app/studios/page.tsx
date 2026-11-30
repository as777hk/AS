import type { Metadata } from "next";
import { Suspense } from "react";
import StudiosClient from "./studios-client";

export const metadata: Metadata = {
  title: "Find Creative Studios",
  description: "Discover photography studios, sound stages, podcast rooms, music suites and creative workspaces on StudioSpace.",
  alternates: { canonical: "/studios" },
};

export default function StudiosPage() {
  return <Suspense fallback={<main className="container section"><div className="skeleton-hero"/><div className="skeleton-line"/></main>}><StudiosClient /></Suspense>;
}
