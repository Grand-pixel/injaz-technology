"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface AnchorTab {
  id: string;
  label: string;
}

export function ProcedureAnchorTabs({ tabs }: { tabs: AnchorTab[] }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    tabs.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(id);
            }
          });
        },
        { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [tabs]);

  return (
    <div className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-border-clinical py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-charcoal/70 mr-2 hidden sm:inline">
          Jump to:
        </span>
        {tabs.map((tab) => {
          const isCurrent = active === tab.id;
          return (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-semibold border transition-all",
                isCurrent
                  ? "bg-navy text-white border-navy"
                  : "bg-slate-soft text-navy border-border-clinical hover:border-steel hover:text-steel"
              )}
            >
              {tab.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}
