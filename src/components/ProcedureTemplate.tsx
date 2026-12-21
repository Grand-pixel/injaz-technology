import Link from "next/link";
import {
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  AlertCircle,
  Wrench,
} from "lucide-react";
import type { ProcedureSpecialty } from "@/data/procedures";
import { PROCEDURES } from "@/data/procedures";
import { getWhatsAppUrl } from "@/lib/constants";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeIn } from "@/components/MotionPrimitives";
import { ProcedureAnchorTabs } from "@/components/ProcedureAnchorTabs";

export function ProcedureTemplate({
  procedure,
}: {
  procedure: ProcedureSpecialty;
}) {
  const otherProcedures = PROCEDURES.filter((p) => p.slug !== procedure.slug);

  return (
    <>
      <PageHeader
        badge={procedure.badge}
        title={procedure.title}
        subtitle={procedure.heroSubtitle}
        breadcrumbs={[
          { label: "Procedures", href: "/procedures" },
          { label: procedure.shortTitle },
        ]}
      />

      {procedure.subSections && procedure.subSections.length > 0 && (
        <ProcedureAnchorTabs
          tabs={procedure.subSections.map((s) => ({
            id: s.id,
            label:
              s.id === "haemorrhoids"
                ? "Haemorrhoids"
                : s.id === "fistulas"
                  ? "Fistulas"
                  : "Fissures",
          }))}
        />
      )}

      {/* Main Clinical Overview */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Clinical Narrative */}
            <div className="lg:col-span-8 space-y-10">
              <FadeIn>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
                    Understanding the Condition
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mb-4">
                    Clinical Overview
                  </h2>
                  <p className="text-base text-charcoal leading-relaxed">
                    {procedure.conditionOverview}
                  </p>
                </div>
              </FadeIn>

              {/* How 1470nm Works */}
              <FadeIn delay={0.05}>
                <div className="rounded-2xl bg-slate-soft border border-border-clinical p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
                    M2 1470nm Mechanism
                  </p>
                  <h2 className="text-2xl font-extrabold text-navy mb-6">
                    How 1470nm Laser Treatment Works
                  </h2>
                  <ol className="space-y-4">
                    {procedure.howItWorks.map((step, index) => (
                      <li key={step} className="flex items-start gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-white text-xs font-extrabold">
                          0{index + 1}
                        </span>
                        <p className="text-sm sm:text-base text-charcoal leading-relaxed pt-0.5">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </FadeIn>

              {/* Sub-sections (e.g., Haemorrhoids, Fistulas, Fissures) */}
              {procedure.subSections && procedure.subSections.length > 0 && (
                <div className="space-y-8 pt-2">
                  {procedure.subSections.map((sub, idx) => (
                    <FadeIn key={sub.id} delay={idx * 0.04}>
                      <article
                        id={sub.id}
                        className="scroll-mt-36 rounded-2xl bg-white border border-border-clinical shadow-[0_12px_32px_-20px_rgba(6,26,64,0.16)] overflow-hidden"
                      >
                        <div className="h-1 w-full bg-gradient-to-r from-laser via-steel to-navy/30" />
                        <div className="p-6 sm:p-8">
                          <p className="text-xs font-bold uppercase tracking-[0.14em] text-steel mb-1">
                            {sub.fibreNote}
                          </p>
                          <h3 className="text-xl sm:text-2xl font-extrabold text-navy">
                            {sub.title}
                          </h3>
                          <p className="text-sm font-medium text-charcoal/80 mt-1 mb-5">
                            {sub.subtitle}
                          </p>

                          <div className="space-y-4 text-sm sm:text-base text-charcoal leading-relaxed mb-6">
                            <p>
                              <strong className="text-navy">The Condition: </strong>
                              {sub.conditionOverview}
                            </p>
                            <p>
                              <strong className="text-navy">1470nm Laser Approach: </strong>
                              {sub.laserApproach}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-border-clinical">
                            {sub.highlights.map((h) => (
                              <div
                                key={h}
                                className="flex items-start gap-2.5 text-sm text-charcoal"
                              >
                                <CheckCircle2 className="h-4 w-4 text-steel shrink-0 mt-0.5" />
                                <span>{h}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </article>
                    </FadeIn>
                  ))}
                </div>
              )}

              {/* Patient & Clinical Benefits */}
              <FadeIn>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
                    Clinical Advantages
                  </p>
                  <h2 className="text-2xl font-extrabold text-navy mb-5">
                    Key Patient &amp; Surgical Benefits
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {procedure.benefits.map((benefit) => (
                      <div
                        key={benefit}
                        className="flex items-start gap-3 rounded-xl bg-slate-soft/75 border border-border-clinical p-4"
                      >
                        <CheckCircle2 className="h-5 w-5 text-steel shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-navy/90 leading-snug">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Clinical Notice */}
              <div className="flex items-start gap-3 rounded-xl bg-steel-soft/55 border border-steel/20 p-5">
                <AlertCircle className="h-5 w-5 text-steel shrink-0 mt-0.5" />
                <p className="text-sm text-navy/85 leading-relaxed">
                  <strong className="font-bold">Clinical Suitability Note: </strong>
                  {procedure.clinicalNote}
                </p>
              </div>
            </div>

            {/* Right Sticky Action Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-2xl bg-navy text-white p-6 sm:p-7 shadow-lg overflow-hidden relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-laser" />
                <h3 className="text-xl font-extrabold text-white mb-2">
                  Inquire About {procedure.shortTitle}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed mb-6">
                  Book the portable M2 1470nm machine for your hospital theatre, order compatible fibres, or inquire about procedure coordination — at affordable prices.
                </p>
                <div className="space-y-3">
                  <a
                    href={getWhatsAppUrl(procedure.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-laser px-5 py-3 text-sm font-bold text-white hover:bg-laser-dark transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                  <Link
                    href="/pricing?tab=procedures"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-white/12 hover:bg-white/20 border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>View Procedure Packages</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-soft border border-border-clinical p-6">
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy mb-4">
                  <Wrench className="h-4 w-4 text-steel" />
                  <span>Recommended Setup</span>
                </h3>
                <ul className="space-y-2.5 text-sm text-charcoal mb-5">
                  {procedure.idealAccessories.map((acc) => (
                    <li key={acc} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-steel mt-2 shrink-0" />
                      <span>{acc}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/laser-systems#accessories"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-steel hover:text-navy transition-colors"
                >
                  <span>Explore M2 &amp; Accessories</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-2xl bg-white border border-border-clinical p-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal/70 mb-3">
                  Other Specialties
                </h3>
                <ul className="space-y-2">
                  {otherProcedures.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={item.href}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-navy hover:bg-slate-soft transition-colors"
                      >
                        <span>{item.shortTitle}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-steel" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBanner whatsappMessage={procedure.whatsappMessage} />
    </>
  );
}
