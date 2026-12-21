import type { Metadata } from "next";
import Link from "next/link";
import {
  Target,
  Eye,
  ShieldCheck,
  MapPin,
  Globe2,
  CheckCircle2,
  ArrowRight,
  Lock,
  Wrench,
  HeartHandshake,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Injaz Technology Limited",
  description:
    "Learn about Injaz Technology Limited — our mission, vision, laser safety standards, East Africa distribution footprint, and Nairobi HQ at Pintree Plaza, Kaburu Drive, Ngong Rd.",
  openGraph: {
    title: "About Injaz Technology Limited | Nairobi, Kenya",
    description:
      "Advancing minimally invasive 1470nm medical laser technology across Kenya and East Africa with clinical reliability and strict safety standards.",
  },
};

const SAFETY_PILLARS = [
  {
    icon: Lock,
    title: "Hardware Interlock Controls",
    description:
      "Every M2 1470nm system supports remote door interlock integration and emergency shut-off controls aligned with hospital laser-room protocols.",
  },
  {
    icon: ShieldCheck,
    title: "Pre-Dispatch Calibration Checks",
    description:
      "Prior to theatre hire or handover, consoles, foot switches, and connectors undergo visual integrity and readiness checks.",
  },
  {
    icon: Wrench,
    title: "Optical Fibre Integrity",
    description:
      "We supply precision stripping and cleaving tools alongside sterile radial and bare fibres to preserve clean beam delivery.",
  },
  {
    icon: HeartHandshake,
    title: "Clinical Support Orientation",
    description:
      "Dedicated technical onboarding helps nursing, biomedical, and surgical teams operate equipment safely and confidently.",
  },
];

const FOOTPRINT = [
  {
    name: "Kenya (Headquarters)",
    detail:
      "Direct base in Nairobi with scheduled mobile hire across Nairobi metro and logistics to Mombasa, Kisumu, Nakuru, Eldoret, and major referral hubs.",
  },
  {
    name: "Uganda",
    detail:
      "Regional inquiry coordination, institutional capital equipment quotes, and consumables supply for partner hospitals and surgical clinics.",
  },
  {
    name: "Tanzania",
    detail:
      "Cross-border distributor tier support, M2 1470nm package consultation, and long-term fibre replenishment planning.",
  },
  {
    name: "Rwanda & Greater East Africa",
    detail:
      "Structured institutional partnerships enabling broader access to minimally invasive diode laser surgery across the region.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="About Injaz Technology"
        title="Bringing Precision Medical Laser Technology Closer to Every Theatre"
        subtitle="Injaz Technology Limited is a Nairobi-based medical laser technology company advancing minimally invasive surgery across Kenya and East Africa through reliable 1470nm systems, flexible hire, and responsive support."
        breadcrumbs={[{ label: "About Injaz" }]}
      />

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeIn>
              <div className="h-full rounded-2xl bg-slate-soft border border-border-clinical p-7 sm:p-9">
                <div className="h-12 w-12 rounded-xl bg-navy text-white flex items-center justify-center mb-5">
                  <Target className="h-6 w-6" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
                  Our Mission
                </p>
                <h2 className="text-2xl font-extrabold text-navy mb-3">
                  Accessible, Safe &amp; Dependable Laser Care
                </h2>
                <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                  To empower hospitals, outpatient surgical centres, and medical
                  specialists across Kenya and East Africa with trusted 1470nm
                  laser systems, genuine surgical accessories, and flexible
                  on-demand hire models — making minimally invasive patient care
                  more attainable at affordable prices.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="h-full rounded-2xl bg-navy text-white p-7 sm:p-9 relative overflow-hidden">
                <div className="absolute inset-0 clinical-grid-dark opacity-50 pointer-events-none" />
                <div className="relative">
                  <div className="h-12 w-12 rounded-xl bg-white/12 border border-white/15 text-white flex items-center justify-center mb-5">
                    <Eye className="h-6 w-6" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel-light mb-2">
                    Our Vision
                  </p>
                  <h2 className="text-2xl font-extrabold text-white mb-3">
                    East Africa&apos;s Trusted Surgical Laser Partner
                  </h2>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    To be the region&apos;s benchmark partner for minimally
                    invasive medical laser distribution, mobile theatre access,
                    and clinical technology reliability — recognized for safety
                    integrity, rapid responsiveness, and enduring hospital
                    partnerships.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* East Africa Distribution Footprint */}
      <section className="py-16 sm:py-20 bg-slate-soft border-y border-border-clinical">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl mb-12">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
              <Globe2 className="h-3.5 w-3.5" />
              <span>Regional Footprint</span>
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              East Africa Distribution &amp; Hire Reach
            </h2>
            <p className="mt-3 text-base text-charcoal leading-relaxed">
              Coordinated directly from Nairobi, our distribution and equipment
              access model serves both major metropolitan teaching hospitals and
              emerging regional surgical centres.
            </p>
          </FadeIn>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FOOTPRINT.map((region, idx) => (
              <StaggerItem key={region.name}>
                <div className="h-full rounded-2xl bg-white border border-border-clinical p-6 sm:p-7 flex items-start gap-4">
                  <span
                    className={`mt-1.5 h-3 w-3 rounded-full shrink-0 ${
                      idx === 0 ? "bg-laser" : "bg-steel"
                    }`}
                  />
                  <div>
                    <h3 className="text-lg font-extrabold text-navy mb-1.5">
                      {region.name}
                    </h3>
                    <p className="text-sm text-charcoal leading-relaxed">
                      {region.detail}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Safety Standards */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
              Clinical Governance
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              Laser Safety &amp; Readiness Standards
            </h2>
            <p className="mt-3 text-base text-charcoal leading-relaxed">
              Every surgical laser case depends on disciplined safety protocols,
              dependable hardware interlocks, and well-maintained optical
              components.
            </p>
          </FadeIn>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SAFETY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl bg-slate-soft/65 border border-border-clinical p-6">
                    <div className="h-11 w-11 rounded-xl bg-steel-soft text-steel flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-navy mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-charcoal leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Nairobi Headquarters Card */}
      <section className="py-14 sm:py-16 bg-slate-soft border-t border-border-clinical">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-2xl bg-white border border-border-clinical shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-7 sm:p-10 space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-steel-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-steel">
                  <MapPin className="h-3.5 w-3.5 text-laser" />
                  <span>Nairobi Headquarters</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">
                  {COMPANY.fullAddress}
                </h2>
                <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                  Conveniently situated along Ngong Road for swift dispatch to
                  hospitals across Upper Hill, Kilimani, Westlands, Parklands,
                  Karen, and wider Nairobi County.
                </p>
                <ul className="space-y-2 text-sm text-navy font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-steel shrink-0" />
                    <span>{COMPANY.hours}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-steel shrink-0" />
                    <span>{COMPANY.emergencyNote}</span>
                  </li>
                </ul>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-steel transition-colors"
                  >
                    <span>Visit &amp; Contact Us</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/laser-systems"
                    className="inline-flex items-center gap-2 rounded-lg border border-border-clinical px-5 py-3 text-sm font-bold text-navy hover:bg-slate-soft transition-colors"
                  >
                    <span>Explore M2 1470nm</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-[280px] bg-slate-soft border-t lg:border-t-0 lg:border-l border-border-clinical">
                <iframe
                  title="Injaz Technology Limited Location — Pintree Plaza, Ngong Rd, Nairobi"
                  src={COMPANY.mapEmbedUrl}
                  className="w-full h-full min-h-[280px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
