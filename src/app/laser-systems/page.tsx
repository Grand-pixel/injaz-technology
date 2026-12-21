import type { Metadata } from "next";
import Link from "next/link";
import {
  Droplets,
  Target,
  Activity,
  Clock,
  Briefcase,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  FileText,
} from "lucide-react";
import { M2_SYSTEM } from "@/data/equipment";
import { getWhatsAppUrl } from "@/lib/constants";
import { PageHeader } from "@/components/PageHeader";
import { M2SystemVisual } from "@/components/M2SystemVisual";
import { AccessoriesShowcase } from "@/components/AccessoriesShowcase";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "M2 Laser 1470nm System & Accessories",
  description:
    "Explore the M2 1470nm Laser Machine, technical overview, clinical wavelength advantages, portability for hospital hire, and all 6 core surgical laser accessories.",
  openGraph: {
    title: "M2 Laser 1470nm & Surgical Accessories | Injaz Technology",
    description:
      "Portable 1470nm surgical diode laser platform with Radial & Haemorrhoids Fibre, Bare Fibre, Foot Switch, Fibre Stripper, Fibre Cleaver, and Safety Lock (Interlock).",
  },
};

const ADVANTAGE_ICONS = {
  droplets: Droplets,
  target: Target,
  activity: Activity,
  clock: Clock,
  briefcase: Briefcase,
  shield: ShieldCheck,
} as const;

export default function LaserSystemsPage() {
  const brochureMessage =
    "Hello Injaz Technology Limited, please send the M2 1470nm Laser Machine technical brochure, exact manufacturer specifications, and a tailored quote.";

  return (
    <>
      <PageHeader
        badge="Flagship Platform • 1470nm Diode"
        title="M2 Laser Machine (1470nm) & Core Accessories"
        subtitle={M2_SYSTEM.tagline}
        breadcrumbs={[{ label: "Laser Systems" }]}
      />

      {/* Primary System Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeIn className="lg:col-span-6">
              <M2SystemVisual compact />
            </FadeIn>

            <FadeIn delay={0.08} className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
                  Primary Surgical System
                </p>
                <h2 className="text-3xl font-extrabold text-navy tracking-tight">
                  {M2_SYSTEM.name} — {M2_SYSTEM.wavelength}
                </h2>
              </div>

              <p className="text-base text-charcoal leading-relaxed">
                {M2_SYSTEM.overview}
              </p>

              {/* Portability Highlights */}
              <div className="rounded-2xl bg-slate-soft border border-border-clinical p-5 sm:p-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy mb-3.5">
                  Engineered for Portability &amp; Hospital Hire
                </h3>
                <ul className="space-y-2.5">
                  {M2_SYSTEM.portabilityPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-charcoal"
                    >
                      <CheckCircle2 className="h-4 w-4 text-steel shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={getWhatsAppUrl(brochureMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-laser px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-laser-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Request Technical Brochure / Quote</span>
                </a>
                <Link
                  href="/pricing?tab=hire"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy/20 px-6 py-3.5 text-sm font-bold text-navy hover:bg-slate-soft transition-colors"
                >
                  <span>Hire Options</span>
                  <ArrowRight className="h-4 w-4 text-steel" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Key Specs Table */}
      <section className="py-16 sm:py-20 bg-slate-soft border-y border-border-clinical">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <FadeIn className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
                System Architecture
              </p>
              <h2 className="text-3xl font-extrabold text-navy tracking-tight">
                Key M2 1470nm Specifications
              </h2>
            </FadeIn>
            <FadeIn delay={0.08}>
              <a
                href={getWhatsAppUrl(brochureMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-steel hover:text-navy transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>Request Full Manufacturer Datasheet</span>
              </a>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {M2_SYSTEM.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl bg-white border border-border-clinical p-5 shadow-xs"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal/65">
                  {spec.label}
                </p>
                <p className="text-base font-extrabold text-navy mt-1">
                  {spec.value}
                </p>
                {spec.note && (
                  <p className="text-xs text-charcoal mt-1.5 leading-snug">
                    {spec.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Advantages of 1470nm */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
              Why 1470nm Wavelength
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              Clinical Advantages of Water-Selective Laser Energy
            </h2>
            <p className="mt-3 text-base text-charcoal leading-relaxed">
              Compared with shorter near-infrared wavelengths, 1470nm is
              strongly absorbed by water inside soft tissues — supporting crisp
              surgical efficiency with gentle thermal control.
            </p>
          </FadeIn>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {M2_SYSTEM.advantages.map((adv) => {
              const Icon = ADVANTAGE_ICONS[adv.icon];
              return (
                <StaggerItem key={adv.title}>
                  <div className="h-full rounded-2xl bg-slate-soft/65 border border-border-clinical p-6 hover:bg-white hover:border-steel/50 transition-all">
                    <div className="h-11 w-11 rounded-xl bg-steel-soft text-steel flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-extrabold text-navy mb-2">
                      {adv.title}
                    </h3>
                    <p className="text-sm text-charcoal leading-relaxed">
                      {adv.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Interactive 6 Accessories Showcase Grid */}
      <section
        id="accessories"
        className="py-16 sm:py-22 bg-slate-soft border-t border-border-clinical scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
              6 Core Accessories
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              Surgical Fibres, Control &amp; Safety Accessories
            </h2>
            <p className="mt-3 text-base text-charcoal leading-relaxed">
              Filter by category or click any accessory to review its clinical
              role and highlights. Specifications are structured to match
              manufacturer datasheets provided with your order.
            </p>
          </FadeIn>

          <AccessoriesShowcase />
        </div>
      </section>

      <CtaBanner
        title="Need the M2 1470nm Brochure, Exact Spec Sheet, or Hire Schedule?"
        description="Reach our Nairobi desk on WhatsApp for datasheet confirmation, sterile fibre stock availability, and tailored quotes at affordable prices."
        whatsappMessage={brochureMessage}
      />
    </>
  );
}
