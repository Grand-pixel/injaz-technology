"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Radio,
  Minus,
  Footprints,
  Scissors,
  Slice,
  Lock,
  CheckCircle2,
  MessageCircle,
  X,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import {
  ACCESSORIES,
  ACCESSORY_CATEGORIES,
  type AccessoryCategory,
  type AccessoryItem,
} from "@/data/equipment";
import { getWhatsAppUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  radio: Radio,
  minus: Minus,
  footprints: Footprints,
  scissors: Scissors,
  slice: Slice,
  lock: Lock,
} as const;

export function AccessoriesShowcase() {
  const [category, setCategory] = useState<AccessoryCategory>("All");
  const [selected, setSelected] = useState<AccessoryItem | null>(null);

  const filtered =
    category === "All"
      ? ACCESSORIES
      : ACCESSORIES.filter((item) => item.category === category);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {ACCESSORY_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold transition-all border",
                active
                  ? "bg-navy text-white border-navy shadow-sm"
                  : "bg-white text-charcoal border-border-clinical hover:border-steel hover:text-navy"
              )}
            >
              {cat}
              <span
                className={cn(
                  "ml-1.5 text-xs",
                  active ? "text-white/75" : "text-charcoal/55"
                )}
              >
                (
                {cat === "All"
                  ? ACCESSORIES.length
                  : ACCESSORIES.filter((a) => a.category === cat).length}
                )
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="group flex flex-col rounded-2xl bg-white border border-border-clinical hover:border-steel/60 hover:shadow-[0_18px_40px_-18px_rgba(6,26,64,0.18)] transition-all overflow-hidden"
              >
                <div className="h-1 w-full bg-gradient-to-r from-steel via-navy/40 to-transparent group-hover:from-laser group-hover:via-steel transition-colors" />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="h-12 w-12 rounded-xl bg-steel-soft text-steel flex items-center justify-center group-hover:bg-navy group-hover:text-white transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-soft text-[11px] font-bold uppercase tracking-wider text-navy/80 border border-border-clinical">
                      {item.category}
                    </span>
                  </div>

                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-steel mb-1">
                    {item.shortLabel}
                  </p>
                  <h3 className="text-lg font-bold text-navy mb-2.5 leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-sm text-charcoal leading-relaxed mb-5 flex-1">
                    {item.summary}
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-border-clinical/80">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-steel hover:text-navy transition-colors"
                    >
                      <span>View Clinical Specs</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Hello Injaz Technology Limited, I would like to request availability and a quote for the ${item.name} (M2 1470nm accessory).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-slate-soft text-navy hover:bg-laser hover:text-white transition-colors"
                      aria-label={`Inquire about ${item.name} on WhatsApp`}
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Clinical Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-xs"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="accessory-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-border-clinical overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-laser via-steel to-navy" />
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-steel-soft text-[11px] font-bold uppercase tracking-wider text-steel mb-2.5">
                      {selected.category}
                    </span>
                    <h3
                      id="accessory-modal-title"
                      className="text-2xl font-extrabold text-navy"
                    >
                      {selected.name}
                    </h3>
                    <p className="text-sm font-medium text-steel mt-0.5">
                      {selected.shortLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="p-2 rounded-lg text-charcoal hover:bg-slate-soft hover:text-navy transition-colors"
                    aria-label="Close specifications modal"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="text-sm sm:text-base text-charcoal leading-relaxed mb-5">
                  {selected.clinicalRole}
                </p>

                <div className="rounded-xl bg-slate-soft border border-border-clinical p-5 mb-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy mb-3">
                    Key Clinical Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {selected.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-charcoal"
                      >
                        <CheckCircle2 className="h-4 w-4 text-steel shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-steel-soft/55 border border-steel/20 p-4 mb-6">
                  <FileText className="h-4 w-4 text-steel shrink-0 mt-0.5" />
                  <p className="text-xs text-navy/85 leading-relaxed">
                    <strong className="font-semibold">Manufacturer Spec Note: </strong>
                    {selected.specPlaceholder}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={getWhatsAppUrl(
                      `Hello Injaz Technology Limited, please send the technical specs and quote for the ${selected.name} compatible with the M2 1470nm Laser Machine.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-laser px-5 py-3 text-sm font-bold text-white hover:bg-laser-dark transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Request Quote via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="px-5 py-3 rounded-lg border border-border-clinical text-sm font-semibold text-navy hover:bg-slate-soft transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
