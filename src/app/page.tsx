import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Truck,
  Activity,
  ShieldPlus,
  HeartPulse,
  Bone,
  Sparkles,
  ShieldCheck,
  Globe2,
  MapPin,
  Clock,
  CheckCircle2,
  Stethoscope,
} from "lucide-react";
import { M2SystemVisual } from "@/components/M2SystemVisual";
import { CtaBanner } from "@/components/CtaBanner";
import {
  FadeIn,
  StaggerGroup,
  StaggerItem,
  LaserLine,
} from "@/components/MotionPrimitives";
import { PROCEDURES } from "@/data/procedures";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${COMPANY.name} | M2 1470nm Medical Laser Systems & Hire`,
  description:
    "Nairobi-based medical laser technology partner supplying the M2 1470nm Laser Machine, surgical fibres, on-demand hospital hire, and minimally invasive procedures across Kenya and East Africa.",
  openGraph: {
    title: `${COMPANY.name} | M2 1470nm Medical Laser Systems`,
    description:
      "Minimally invasive 1470nm surgical laser equipment, mobile machine hire, and specialty procedures across Kenya and East Africa.",
  },
};

const SERVICE_PILLARS = [
  {
    icon: Building2,
    title: "Equipment Distribution & Sales",
    description:
      "Supplying hospitals, surgical clinics, and East African partners with the M2 1470nm Laser Machine, optical fibres, and safety accessories — at affordable prices.",
    href: "/laser-systems",
    cta: "Explore M2 System",
  },
  {
    icon: Truck,
    title: "On-Demand Machine & Accessory Hire",
    description:
      "Flexible case-by-case or theatre-list rental of our portable M2 1470nm console with Foot Switch, Interlock, and procedure-matched sterile fibres — no capital lock-in.",
    href: "/pricing?tab=hire",
    cta: "View Hire Packages",
  },
  {
    icon: Activity,
    title: "Minimally Invasive Laser Procedures",
    description:
      "Coordinated clinical laser capability supporting specialists in Proctology, Vascular (EVLA), Spine (PLDD), and Gynaecology with gentle 1470nm precision.",
    href: "/procedures",
    cta: "Explore Procedures",
  },
];

const SPECIALTY_ICONS = {
  "shield-plus": ShieldPlus,
  "heart-pulse": HeartPulse,
  bone: Bone,
  sparkles: Sparkles,
} as const;

const COVERAGE_REGIONS = [
  { country: "Kenya", note: "Nairobi HQ • Nationwide Dispatch" },
  { country: "Uganda", note: "Partner Hospitals & Distributors" },
  { country: "Tanzania", note: "Regional Equipment Supply" },
  { country: "Rwanda", note: "East Africa Supply Network" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-soft via-white to-white border-b border-border-clinical">
        <div className="absolute inset-0 clinical-grid opacity-65 pointer-events-none" />
        <div
          className="absolute right-0 top-10 h-96 w-96 rounded-full bg-steel/8 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <FadeIn y={12}>
                <div className="inline-flex items-center gap-2 rounded-full bg-white border border-border-clinical px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-navy shadow-xs">
                  <span className="h-2 w-2 rounded-full bg-laser animate-pulse" />
                  <span>M2 Laser Machine • 1470nm Wavelength</span>
                </div>
              </FadeIn>

              <FadeIn delay={0.05} y={14}>
                <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-navy leading-[1.09]">
                  Precision{" "}
                  <span className="text-steel">1470nm Laser</span> Technology
                  for Modern Surgery
                </h1>
              </FadeIn>

              <LaserLine className="w-32" />

              <FadeIn delay={0.1} y={14}>
                <p className="text-base sm:text-lg text-charcoal leading-relaxed max-w-xl">
                  <strong className="text-navy font-semibold">
                    Injaz Technology Limited
                  </strong>{" "}
                  equips hospitals and surgeons across Kenya and East Africa
                  with minimally invasive M2 1470nm laser systems, flexible
                  on-demand theatre hire, and precision surgical fibres.
                </p>
              </FadeIn>

              {/* Split Primary CTAs */}
              <FadeIn delay={0.15} y={14}>
                <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                  <Link
                    href="/pricing?tab=hire"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-laser px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(217,4,22,0.55)] hover:bg-laser-dark transition-colors"
                  >
                    <span>Hire Equipment</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/procedures"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-white border border-navy/20 px-6 py-3.5 text-sm font-bold text-navy hover:border-steel hover:bg-steel-soft/45 transition-colors"
                  >
                    <span>Explore Procedures</span>
                    <ArrowRight className="h-4 w-4 text-steel" />
                  </Link>
                </div>
              </FadeIn>

              {/* Trust Micro-Badges */}
              <FadeIn delay={0.2} y={12}>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-4 text-xs sm:text-sm font-medium text-charcoal">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-steel" />
                    <span>Nairobi HQ &amp; East Africa Supply</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-steel" />
                    <span>At Affordable Prices</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-steel" />
                    <span>Interlock &amp; Safety Compliant</span>
                  </span>
                </div>
              </FadeIn>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-6">
              <FadeIn delay={0.12} y={20}>
                <M2SystemVisual />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Service Pillars */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-steel mb-2">
              What We Deliver
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              Three Pillars of Laser Surgical Support
            </h2>
            <p className="mt-3 text-base text-charcoal leading-relaxed">
              Whether your facility is acquiring capital equipment, scheduling an
              on-demand theatre case, or expanding minimally invasive specialty
              offerings, Injaz Technology delivers reliable clinical readiness.
            </p>
          </FadeIn>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <article className="group h-full flex flex-col rounded-2xl bg-slate-soft/60 border border-border-clinical p-7 hover:bg-white hover:border-steel/50 hover:shadow-[0_20px_44px_-20px_rgba(6,26,64,0.16)] transition-all">
                    <div className="h-12 w-12 rounded-xl bg-navy text-white flex items-center justify-center mb-5 group-hover:bg-steel transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-extrabold text-navy mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-charcoal leading-relaxed flex-1 mb-6">
                      {pillar.description}
                    </p>
                    <Link
                      href={pillar.href}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-steel group-hover:text-laser transition-colors"
                    >
                      <span>{pillar.cta}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Quick Specialty Grid (4 Procedure Pages) */}
      <section className="py-16 sm:py-22 bg-slate-soft border-y border-border-clinical">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <FadeIn className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-steel mb-2">
                Clinical Specialties
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
                Minimally Invasive 1470nm Procedures
              </h2>
              <p className="mt-3 text-base text-charcoal leading-relaxed">
                High water-absorption 1470nm diode energy supports gentle,
                targeted treatment across four major surgical disciplines.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Link
                href="/procedures"
                className="inline-flex items-center gap-2 rounded-lg bg-white border border-border-clinical px-5 py-2.5 text-sm font-bold text-navy hover:border-steel transition-colors shadow-xs shrink-0"
              >
                <span>View All Procedures</span>
                <ArrowRight className="h-4 w-4 text-steel" />
              </Link>
            </FadeIn>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCEDURES.map((proc) => {
              const Icon = SPECIALTY_ICONS[proc.icon];
              return (
                <StaggerItem key={proc.slug}>
                  <Link
                    href={proc.href}
                    className="group h-full flex flex-col rounded-2xl bg-white border border-border-clinical p-6 hover:border-steel/60 hover:shadow-[0_18px_38px_-18px_rgba(6,26,64,0.18)] transition-all"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-11 w-11 rounded-xl bg-steel-soft text-steel flex items-center justify-center group-hover:bg-navy group-hover:text-white transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-charcoal/40 group-hover:text-laser group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-steel mb-1">
                      {proc.badge}
                    </p>
                    <h3 className="text-lg font-extrabold text-navy mb-2">
                      {proc.shortTitle}
                    </h3>
                    <p className="text-sm text-charcoal leading-relaxed flex-1">
                      {proc.summary}
                    </p>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* East Africa Coverage & Clinical Trust Strip */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeIn className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-steel">
                Regional Reach &amp; Clinical Trust
              </p>
              <h2 className="text-3xl font-extrabold text-navy tracking-tight leading-tight">
                Headquartered in Nairobi, Serving East Africa
              </h2>
              <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                From our operations base at{" "}
                <strong className="text-navy">{COMPANY.fullAddress}</strong>, we
                coordinate dependable M2 1470nm equipment supply, sterile fibre
                replenishment, and rapid theatre hire for accredited healthcare
                institutions across the region.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { icon: ShieldCheck, text: "Interlock & safety-checked units" },
                  { icon: Stethoscope, text: "Surgeon-first theatre workflow" },
                  { icon: Clock, text: "Rapid Nairobi dispatch readiness" },
                  { icon: Globe2, text: "Regional distribution tiers" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-2.5 text-sm font-semibold text-navy"
                  >
                    <Icon className="h-4 w-4 text-steel shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-7">
              <div className="rounded-2xl bg-navy text-white p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute inset-0 clinical-grid-dark opacity-60 pointer-events-none" />
                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-laser" />
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/90">
                        East Africa Coverage Network
                      </span>
                    </div>
                    <Link
                      href="/about"
                      className="text-xs font-bold text-steel-light hover:text-white inline-flex items-center gap-1"
                    >
                      <span>About Injaz Technology</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {COVERAGE_REGIONS.map((region, idx) => (
                      <div
                        key={region.country}
                        className="rounded-xl bg-white/8 border border-white/15 p-4 flex items-start gap-3"
                      >
                        <span
                          className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${
                            idx === 0 ? "bg-laser" : "bg-steel-light"
                          }`}
                        />
                        <div>
                          <p className="font-bold text-white text-base">
                            {region.country}
                          </p>
                          <p className="text-xs text-white/75 mt-0.5">
                            {region.note}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
