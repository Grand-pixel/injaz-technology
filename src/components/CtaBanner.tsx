import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import { getWhatsAppUrl, COMPANY } from "@/lib/constants";

interface CtaBannerProps {
  title?: string;
  description?: string;
  whatsappMessage?: string;
}

export function CtaBanner({
  title = "Ready to Schedule the M2 1470nm System or Request a Tailored Quote?",
  description = "Speak directly with our Nairobi team for equipment hire availability, sterile fibre orders, procedure coordination, or institutional purchase quotes across Kenya and East Africa.",
  whatsappMessage,
}: CtaBannerProps) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl bg-navy text-white px-6 py-12 sm:px-12 sm:py-14 shadow-[0_24px_60px_-20px_rgba(6,26,64,0.45)]">
            <div className="absolute inset-0 clinical-grid-dark opacity-70 pointer-events-none" />
            <div
              className="absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-steel/30 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-laser via-steel to-transparent"
              aria-hidden="true"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/75 mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-laser" />
                  <span>Direct Clinical &amp; Theatre Desk</span>
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                  {title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
                <a
                  href={getWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-laser px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-laser-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp {COMPANY.whatsappDisplay}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>Contact Form</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
