import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { PricingClient } from "@/components/PricingClient";

export const metadata: Metadata = {
  title: "Flexible Packages & Pricing",
  description:
    "Explore flexible M2 1470nm machine hire, procedure packages, and purchase/distribution tiers — tailored to your facility at affordable prices.",
  openGraph: {
    title: "Flexible Packages & Pricing | Injaz Technology Limited",
    description:
      "Transparent, tailored quotes for M2 1470nm machine hire, surgical fibres, procedures, and hospital purchase across Kenya and East Africa — at affordable prices.",
  },
};

function PricingFallback() {
  return (
    <div className="space-y-8 animate-pulse" aria-hidden="true">
      <div className="flex justify-center gap-3">
        <div className="h-12 w-44 rounded-xl bg-slate-soft" />
        <div className="h-12 w-40 rounded-xl bg-slate-soft" />
        <div className="h-12 w-44 rounded-xl bg-slate-soft" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-96 rounded-2xl bg-slate-soft" />
        <div className="h-96 rounded-2xl bg-slate-soft" />
        <div className="h-96 rounded-2xl bg-slate-soft" />
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHeader
        badge="Transparent & Flexible"
        title="Flexible Packages & Pricing — At Affordable Prices"
        subtitle="Compare on-demand M2 1470nm machine hire, specialty procedure packages, and capital equipment ownership tiers. Every quotation is tailored precisely to your clinical scope and facility requirements."
        breadcrumbs={[{ label: "Pricing" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<PricingFallback />}>
            <PricingClient />
          </Suspense>
        </div>
      </section>
    </>
  );
}
