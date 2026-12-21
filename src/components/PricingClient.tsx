"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  MessageCircle,
  Layers,
  Package,
  MapPin,
  Stethoscope,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import {
  PRICING_TABS,
  QUOTE_FACTORS,
  QUOTE_ACCESSORY_OPTIONS,
  QUOTE_SERVICE_TYPES,
  type PricingTabKey,
} from "@/data/pricing";
import { getWhatsAppUrl, COMPANY } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/MotionPrimitives";

const FACTOR_ICONS = {
  layers: Layers,
  package: Package,
  "map-pin": MapPin,
  stethoscope: Stethoscope,
} as const;

const VALID_TABS: PricingTabKey[] = ["hire", "procedures", "purchase"];

export function PricingClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramTab = searchParams.get("tab") as PricingTabKey | null;

  const activeTab: PricingTabKey =
    paramTab && VALID_TABS.includes(paramTab) ? paramTab : "hire";

  // Build Your Quote mini-form state
  const [serviceType, setServiceType] = useState<string>(QUOTE_SERVICE_TYPES[0]);
  const [facilityLocation, setFacilityLocation] = useState("");
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([
    "Radial & Haemorrhoids Fibre",
    "Foot Switch",
    "Safety Lock (Interlock)",
  ]);
  const [notes, setNotes] = useState("");

  const handleTabChange = (tab: PricingTabKey) => {
    router.replace(`/pricing?tab=${tab}`, { scroll: false });
  };

  const toggleAccessory = (item: string) => {
    setSelectedAccessories((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Injaz Technology Limited, I would like to request a tailored quote:",
      "",
      `• Service Type: ${serviceType}`,
      `• Facility / Location: ${facilityLocation.trim() || "To be confirmed"}`,
      `• Required Accessories: ${
        selectedAccessories.length > 0
          ? selectedAccessories.join(", ")
          : "None selected yet"
      }`,
    ];
    if (notes.trim()) {
      lines.push(`• Additional Notes: ${notes.trim()}`);
    }
    lines.push("", "Please share availability and package options at affordable prices.");

    window.open(getWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  const currentTab =
    PRICING_TABS.find((t) => t.key === activeTab) ?? PRICING_TABS[0];

  return (
    <div className="space-y-20">
      {/* Interactive 3-Tab Pricing Explorer */}
      <section>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {PRICING_TABS.map((tab) => {
            const isSelected = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleTabChange(tab.key)}
                className={cn(
                  "relative px-5 py-3 rounded-xl text-sm font-bold transition-all border",
                  isSelected
                    ? "bg-navy text-white border-navy shadow-[0_10px_25px_-10px_rgba(6,26,64,0.45)]"
                    : "bg-white text-charcoal border-border-clinical hover:border-steel hover:text-navy"
                )}
                aria-pressed={isSelected}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
                {isSelected && (
                  <span className="absolute -bottom-px left-5 right-5 h-0.5 bg-laser rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
                {currentTab.headline}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-charcoal leading-relaxed">
                {currentTab.description}
              </p>
            </div>

            <div
              className={cn(
                "grid gap-6",
                currentTab.packages.length === 4
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1 md:grid-cols-3"
              )}
            >
              {currentTab.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={cn(
                    "relative flex flex-col rounded-2xl bg-white border p-6 sm:p-7 transition-all",
                    pkg.recommended
                      ? "border-steel shadow-[0_22px_50px_-18px_rgba(15,92,168,0.28)] ring-1 ring-steel/20"
                      : "border-border-clinical hover:border-steel/50 hover:shadow-[0_16px_38px_-18px_rgba(6,26,64,0.16)]"
                  )}
                >
                  {pkg.recommended && (
                    <div className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-full bg-laser px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                      <Sparkles className="h-3 w-3" />
                      <span>Most Requested</span>
                    </div>
                  )}

                  <div className="mb-5">
                    <h3 className="text-xl font-extrabold text-navy">
                      {pkg.name}
                    </h3>
                    <p className="text-sm font-medium text-steel mt-1">
                      {pkg.tagline}
                    </p>
                  </div>

                  {/* Transparent "At affordable prices" badge — NO hardcoded KES figures */}
                  <div className="rounded-xl bg-slate-soft border border-border-clinical px-4 py-3.5 mb-6">
                    <p className="text-lg font-extrabold text-navy tracking-tight">
                      {pkg.priceLabel}
                    </p>
                    <p className="text-xs text-charcoal leading-relaxed mt-1">
                      {pkg.priceNote}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-7 flex-1">
                    {pkg.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-charcoal"
                      >
                        <CheckCircle2 className="h-4 w-4 text-steel shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={getWhatsAppUrl(
                      `Hello Injaz Technology Limited, I would like a tailored quote for "${pkg.whatsappContext}" (at affordable prices). Please share availability and scope details.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-colors",
                      pkg.recommended
                        ? "bg-laser text-white hover:bg-laser-dark"
                        : "bg-navy text-white hover:bg-steel"
                    )}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{pkg.ctaText}</span>
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* What Shapes Your Quote — 4-Icon Strip */}
      <FadeIn>
        <section className="rounded-2xl bg-slate-soft border border-border-clinical p-6 sm:p-10">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel mb-2">
              Transparent Quotation Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              What Shapes Your Quote
            </h2>
            <p className="mt-2 text-sm sm:text-base text-charcoal">
              Every hospital, clinic, and specialist list is unique. We tailor every package — always keeping solutions <strong className="text-navy">at affordable prices</strong> without hidden charges.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {QUOTE_FACTORS.map((factor) => {
              const Icon = FACTOR_ICONS[factor.icon];
              return (
                <div
                  key={factor.title}
                  className="rounded-xl bg-white border border-border-clinical p-5 shadow-xs"
                >
                  <div className="h-10 w-10 rounded-lg bg-steel-soft text-steel flex items-center justify-center mb-3.5">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-navy mb-1.5">
                    {factor.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal leading-relaxed">
                    {factor.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </FadeIn>

      {/* Interactive Build Your Quote Mini-Form */}
      <FadeIn>
        <section
          id="build-quote"
          className="rounded-2xl bg-white border border-border-clinical shadow-[0_20px_50px_-20px_rgba(6,26,64,0.14)] overflow-hidden"
        >
          <div className="h-1 w-full bg-gradient-to-r from-laser via-steel to-navy" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Intro */}
            <div className="lg:col-span-5 bg-navy text-white p-7 sm:p-10 relative overflow-hidden">
              <div className="absolute inset-0 clinical-grid-dark opacity-60 pointer-events-none" />
              <div className="relative h-full flex flex-col justify-between gap-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white/90 mb-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-laser" />
                    Fast WhatsApp Quote Builder
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Build Your Quote
                  </h2>
                  <p className="mt-3 text-sm text-white/80 leading-relaxed">
                    Select your service type, facility location, and required M2 1470nm accessories. We will compile your request into a ready-to-send WhatsApp message directly to our Nairobi desk.
                  </p>
                </div>

                <div className="space-y-3 border-t border-white/15 pt-6 text-xs text-white/80">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-steel-light shrink-0" />
                    <span>Tailored response from {COMPANY.whatsappDisplay}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-steel-light shrink-0" />
                    <span>Flexible pricing for hospitals &amp; regional partners</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-steel-light shrink-0" />
                    <span>Zero obligation — fast availability check</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <form
              onSubmit={handleQuoteSubmit}
              className="lg:col-span-7 p-7 sm:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-xs font-bold uppercase tracking-wider text-navy mb-2"
                  >
                    Service Type
                  </label>
                  <select
                    id="quote-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full rounded-lg border border-border-clinical bg-slate-soft/60 px-3.5 py-3 text-sm font-medium text-navy focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
                  >
                    {QUOTE_SERVICE_TYPES.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-location"
                    className="block text-xs font-bold uppercase tracking-wider text-navy mb-2"
                  >
                    Facility / City Location
                  </label>
                  <input
                    id="quote-location"
                    type="text"
                    value={facilityLocation}
                    onChange={(e) => setFacilityLocation(e.target.value)}
                    placeholder="e.g., Westlands Nairobi, Mombasa, Kampala"
                    className="w-full rounded-lg border border-border-clinical bg-slate-soft/60 px-3.5 py-3 text-sm text-navy placeholder:text-charcoal/50 focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
                  />
                </div>
              </div>

              <div>
                <p className="block text-xs font-bold uppercase tracking-wider text-navy mb-3">
                  Required Accessories &amp; Fibres
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {QUOTE_ACCESSORY_OPTIONS.map((acc) => {
                    const checked = selectedAccessories.includes(acc);
                    return (
                      <label
                        key={acc}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm cursor-pointer transition-all select-none",
                          checked
                            ? "border-steel bg-steel-soft/65 text-navy font-semibold"
                            : "border-border-clinical bg-white text-charcoal hover:border-steel/40"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAccessory(acc)}
                          className="h-4 w-4 rounded border-slate-300 text-steel focus:ring-steel accent-steel"
                        />
                        <span>{acc}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-navy mb-2"
                >
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred theatre date, specialty (e.g., Proctology, EVLA, PLDD), or number of cases..."
                  className="w-full rounded-lg border border-border-clinical bg-slate-soft/60 px-3.5 py-2.5 text-sm text-navy placeholder:text-charcoal/50 focus:border-steel focus:bg-white focus:outline-none focus:ring-2 focus:ring-steel/20"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-lg bg-laser px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-laser-dark transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Quote Request on WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
