import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldPlus,
  HeartPulse,
  Bone,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Stethoscope,
  Zap,
  Clock,
} from "lucide-react";
import { PROCEDURES } from "@/data/procedures";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Minimally Invasive Laser Procedures",
  description:
    "Explore 1470nm laser procedures supported by Injaz Technology Limited: Proctology (Haemorrhoids, Fistulas & Fissures), Vascular (EVLA), Spine (PLDD), and Gynaecology.",
  openGraph: {
    title: "1470nm Laser Procedures | Injaz Technology Limited",
    description:
      "Multi-specialty minimally invasive surgical laser procedures powered by the M2 1470nm platform across Kenya and East Africa.",
  },
};

const SPECIALTY_ICONS = {
  "shield-plus": ShieldPlus,
  "heart-pulse": HeartPulse,
  bone: Bone,
  sparkles: Sparkles,
} as const;

export default function ProceduresPage() {
  return (
    <>
      <PageHeader
        badge="4 Clinical Specialties"
        title="Minimally Invasive 1470nm Laser Procedures"
        subtitle="Supporting accredited hospitals, surgeons, and patients across Kenya and East Africa with gentle, water-selective 1470nm laser protocols designed for precision and rapid recovery."
        breadcrumbs={[{ label: "Procedures" }]}
      />

      {/* 4 Specialty Cards */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {PROCEDURES.map((proc) => {
              const Icon = SPECIALTY_ICONS[proc.icon];
              return (
                <StaggerItem key={proc.slug}>
                  <article className="group h-full flex flex-col rounded-2xl bg-white border border-border-clinical hover:border-steel/60 hover:shadow-[0_22px_50px_-22px_rgba(6,26,64,0.18)] transition-all overflow-hidden">
                    <div className="h-1 w-full bg-gradient-to-r from-steel via-navy/40 to-transparent group-hover:from-laser group-hover:via-steel transition-colors" />
                    <div className="p-7 sm:p-8 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div className="h-13 w-13 rounded-xl bg-steel-soft text-steel flex items-center justify-center group-hover:bg-navy group-hover:text-white transition-colors">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-soft text-navy/80 border border-border-clinical">
                          {proc.shortTitle}
                        </span>
                      </div>

                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-steel mb-1.5">
                        {proc.badge}
                      </p>
                      <h2 className="text-2xl font-extrabold text-navy mb-3">
                        {proc.title}
                      </h2>
                      <p className="text-sm sm:text-base text-charcoal leading-relaxed mb-5">
                        {proc.summary}
                      </p>

                      <ul className="space-y-2 mb-7 flex-1">
                        {proc.benefits.slice(0, 3).map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-sm text-charcoal"
                          >
                            <CheckCircle2 className="h-4 w-4 text-steel shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      {proc.subSections && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {proc.subSections.map((s) => (
                            <Link
                              key={s.id}
                              href={`${proc.href}#${s.id}`}
                              className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-soft text-navy hover:bg-steel-soft hover:text-steel transition-colors border border-border-clinical"
                            >
                              {s.id === "haemorrhoids"
                                ? "Haemorrhoids"
                                : s.id === "fistulas"
                                  ? "Fistulas"
                                  : "Fissures"}
                            </Link>
                          ))}
                        </div>
                      )}

                      <Link
                        href={proc.href}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-bold text-white group-hover:bg-steel transition-colors"
                      >
                        <span>Explore {proc.shortTitle}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Clinical Workflow Strip */}
      <section className="py-16 sm:py-20 bg-slate-soft border-y border-border-clinical">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
              How We Support Theatres
            </p>
            <h2 className="text-3xl font-extrabold text-navy tracking-tight">
              Coordinated Pathway from Inquiry to Case Completion
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Stethoscope,
                step: "01",
                title: "Specialist Assessment",
                desc: "Your surgeon or hospital team confirms clinical eligibility, procedure type, and required optical fibre configuration.",
              },
              {
                icon: Zap,
                step: "02",
                title: "M2 System & Fibre Dispatch",
                desc: "Injaz Technology prepares and delivers the checked M2 1470nm console with Foot Switch, Interlock, and selected fibres.",
              },
              {
                icon: Clock,
                step: "03",
                title: "Seamless Theatre Readiness",
                desc: "Prompt setup, safety verification, and post-case collection — allowing teams to focus entirely on patient care.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white border border-border-clinical p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-11 w-11 rounded-xl bg-steel-soft text-steel flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-navy/15">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-charcoal leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
