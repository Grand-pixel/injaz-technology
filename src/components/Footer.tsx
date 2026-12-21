import Link from "next/link";
import { Mail, MapPin, PhoneCall, ArrowUpRight, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { COMPANY, getWhatsAppUrl } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-navy text-white relative">
      {/* Crisp Laser Accent Rule */}
      <div className="h-1 w-full bg-gradient-to-r from-laser via-steel to-navy-light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="Injaz Technology Limited">
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              Advancing minimally invasive surgical care across Kenya and East Africa
              with the portable <strong className="text-white">M2 1470nm Laser Machine</strong>,
              on-demand theatre hire, precision optical fibres, and dependable technical support.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/90">
              <ShieldCheck className="h-4 w-4 text-steel-light" />
              <span>Clinical-Grade 1470nm Laser Solutions</span>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/55 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Injaz", href: "/about" },
                { label: "M2 Laser Systems", href: "/laser-systems" },
                { label: "Packages & Pricing", href: "/pricing" },
                { label: "Contact & Bookings", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Procedures Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/55 mb-4">
              Laser Procedures
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "All Procedures Overview", href: "/procedures" },
                { label: "Proctology (Haemorrhoids, Fistulas & Fissures)", href: "/procedures/proctology" },
                { label: "Vascular (Varicose Veins / EVLA)", href: "/procedures/vascular" },
                { label: "Spine (PLDD Disc Decompression)", href: "/procedures/pldd" },
                { label: "Minimally Invasive Gynaecology", href: "/procedures/gynaecology" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/55 mb-4">
              Nairobi Headquarters
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/85 hover:text-white transition-colors group"
                >
                  <PhoneCall className="h-4 w-4 text-laser shrink-0 mt-0.5" />
                  <span>
                    <span className="block font-semibold text-white group-hover:underline">
                      {COMPANY.whatsappDisplay}
                    </span>
                    <span className="text-xs text-white/60">WhatsApp Business Line</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-3 text-white/85 hover:text-white transition-colors group break-all"
                >
                  <Mail className="h-4 w-4 text-steel-light shrink-0 mt-0.5" />
                  <span className="group-hover:underline">{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.mapDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/80 hover:text-white transition-colors group"
                >
                  <MapPin className="h-4 w-4 text-steel-light shrink-0 mt-0.5" />
                  <span>
                    <span className="block">{COMPANY.addressLine1}</span>
                    <span className="block">{COMPANY.addressLine2}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-steel-light mt-1 group-hover:underline">
                      View on Google Maps
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
          <p>© 2026 {COMPANY.name}. All rights reserved.</p>
          <p className="text-white/55">
            Clinical information is educational; treatment suitability is determined by a qualified medical specialist.
          </p>
        </div>
      </div>
    </footer>
  );
}
