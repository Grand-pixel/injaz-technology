import type { Metadata } from "next";
import {
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/MotionPrimitives";
import { COMPANY, getWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact & Bookings",
  description:
    "Contact Injaz Technology Limited at Pintree Plaza, Kaburu Drive, Ngong Rd, Nairobi, Kenya. Reach us on WhatsApp +254 720 669 263 or injaztechnologylimited@gmail.com.",
  openGraph: {
    title: "Contact & Bookings | Injaz Technology Limited",
    description:
      "Book M2 1470nm laser machine hire, inquire about equipment purchases, or coordinate procedures in Nairobi and East Africa.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Direct Desk • Nairobi HQ"
        title="Contact & Bookings"
        subtitle="Reach our team for M2 1470nm machine hire availability, surgical fibre orders, procedure inquiries, or institutional distributor quotes across Kenya and East Africa."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Contact Cards */}
            <FadeIn className="lg:col-span-5 space-y-5">
              {/* WhatsApp Card */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl bg-navy text-white p-6 shadow-md hover:shadow-lg transition-shadow relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-laser" />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-white/12 flex items-center justify-center shrink-0">
                      <MessageCircle className="h-6 w-6 text-[#25D366]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/65">
                        WhatsApp Business (Fastest)
                      </p>
                      <p className="text-xl font-extrabold text-white mt-0.5">
                        {COMPANY.whatsappDisplay}
                      </p>
                      <p className="text-xs text-white/75 mt-1">
                        Direct quotes, fibre orders &amp; theatre scheduling
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-white/50 group-hover:text-white transition-colors shrink-0" />
                </div>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${COMPANY.email}`}
                className="group block rounded-2xl bg-slate-soft border border-border-clinical p-6 hover:border-steel/60 hover:bg-white transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-steel-soft text-steel flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-steel">
                        Email Address
                      </p>
                      <p className="text-sm sm:text-base font-extrabold text-navy mt-0.5 break-all">
                        {COMPANY.email}
                      </p>
                      <p className="text-xs text-charcoal mt-1">
                        Formal quotations, tenders &amp; brochure requests
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-charcoal/40 group-hover:text-steel transition-colors shrink-0" />
                </div>
              </a>

              {/* Address Card */}
              <a
                href={COMPANY.mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl bg-slate-soft border border-border-clinical p-6 hover:border-steel/60 hover:bg-white transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-steel-soft text-steel flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-steel">
                        Nairobi Office
                      </p>
                      <p className="text-base font-extrabold text-navy mt-0.5">
                        {COMPANY.addressLine1}
                      </p>
                      <p className="text-sm font-medium text-charcoal">
                        {COMPANY.addressLine2}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-charcoal/40 group-hover:text-steel transition-colors shrink-0" />
                </div>
              </a>

              {/* Operating Hours */}
              <div className="rounded-2xl bg-white border border-border-clinical p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-navy font-bold text-sm">
                  <Clock className="h-4 w-4 text-steel" />
                  <span>Office Hours &amp; Support</span>
                </div>
                <p className="text-sm text-charcoal">{COMPANY.hours}</p>
                <p className="flex items-center gap-2 text-xs font-semibold text-steel bg-steel-soft/70 rounded-lg px-3 py-2">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>{COMPANY.emergencyNote}</span>
                </p>
              </div>
            </FadeIn>

            {/* Right Split Inquiry Form */}
            <FadeIn delay={0.08} className="lg:col-span-7">
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Embedded Google Map */}
      <section className="pb-16 sm:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-2xl border border-border-clinical overflow-hidden shadow-sm bg-slate-soft">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-6 py-4 bg-white border-b border-border-clinical">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-laser" />
                  <h2 className="text-sm font-bold text-navy">
                    Find Us: {COMPANY.fullAddress}
                  </h2>
                </div>
                <a
                  href={COMPANY.mapDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-steel hover:text-navy transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="w-full h-[360px] sm:h-[420px]">
                <iframe
                  title="Google Map — Pintree Plaza, Kaburu Drive, Ngong Rd, Nairobi, Kenya"
                  src={COMPANY.mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
