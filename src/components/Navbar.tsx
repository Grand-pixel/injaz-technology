"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  PhoneCall,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { COMPANY, NAV_ITEMS, getWhatsAppUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [dropdownOpenPath, setDropdownOpenPath] = useState<string | null>(null);
  const [mobileProceduresOpen, setMobileProceduresOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const dropdownOpen = dropdownOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpenPath(null);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpenPath(null);
        setMobileOpenPath(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_4px_24px_-8px_rgba(6,26,64,0.12)] border-b border-border-clinical"
          : "bg-white border-b border-border-clinical/80"
      )}
    >
      {/* Subtle Top Clinical Strip */}
      <div className="bg-navy text-white/90 text-[11px] sm:text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
          <p className="flex items-center gap-2 font-medium tracking-wide">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-laser" />
            <span>M2 1470nm Medical Laser Systems &amp; Hire</span>
            <span className="text-white/40">|</span>
            <span className="text-white/75">{COMPANY.region}</span>
          </p>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors font-medium"
          >
            <PhoneCall className="h-3 w-3 text-laser" />
            <span>WhatsApp: {COMPANY.whatsappDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          <Link
            href="/"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-steel rounded-md"
            aria-label="Injaz Technology Limited Home"
          >
            <BrandLogo variant="light" />
          </Link>

          {/* Desktop 6 Top-Level Links */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);

              if (item.children) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpenPath(pathname)}
                    onMouseLeave={() => setDropdownOpenPath(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setDropdownOpenPath((prev) =>
                          prev === pathname ? null : pathname
                        )
                      }
                      aria-expanded={dropdownOpen}
                      aria-haspopup="menu"
                      className={cn(
                        "relative inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors",
                        active
                          ? "text-navy bg-slate-soft"
                          : "text-charcoal hover:text-navy hover:bg-slate-soft/70"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          dropdownOpen && "rotate-180 text-steel"
                        )}
                      />
                      {active && (
                        <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-laser" />
                      )}
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="absolute left-0 top-full pt-2 w-80 z-50"
                          role="menu"
                        >
                          <div className="bg-white rounded-xl border border-border-clinical shadow-[0_20px_50px_-12px_rgba(6,26,64,0.18)] overflow-hidden">
                            <div className="h-0.5 w-full bg-gradient-to-r from-laser via-steel to-navy" />
                            <div className="p-2">
                              <Link
                                href="/procedures"
                                className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-steel hover:bg-steel-soft/70 transition-colors"
                                role="menuitem"
                              >
                                <span>All Procedures Overview</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                              <div className="my-1.5 border-t border-border-clinical/80" />
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  role="menuitem"
                                  className={cn(
                                    "block px-3.5 py-2.5 rounded-lg transition-colors",
                                    pathname === child.href
                                      ? "bg-slate-soft text-navy"
                                      : "hover:bg-slate-soft/80"
                                  )}
                                >
                                  <span className="flex items-center justify-between text-sm font-semibold text-navy">
                                    {child.label}
                                    {pathname === child.href && (
                                      <span className="h-1.5 w-1.5 rounded-full bg-laser" />
                                    )}
                                  </span>
                                  <span className="block text-xs text-charcoal mt-0.5">
                                    {child.description}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors",
                    active
                      ? "text-navy bg-slate-soft"
                      : "text-charcoal hover:text-navy hover:bg-slate-soft/70"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-laser" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Button */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/pricing?tab=hire"
              className="inline-flex items-center gap-2 rounded-lg bg-laser px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-laser-dark transition-colors"
            >
              <span>Hire Equipment</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() =>
              setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-navy hover:bg-slate-soft transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-border-clinical bg-white shadow-lg"
          >
            <nav
              className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
              aria-label="Mobile Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);

                if (item.children) {
                  return (
                    <div key={item.href} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => setMobileProceduresOpen((p) => !p)}
                        className={cn(
                          "flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-semibold text-left",
                          active
                            ? "bg-slate-soft text-navy"
                            : "text-charcoal hover:bg-slate-soft/60"
                        )}
                      >
                        <span className="flex items-center gap-2">
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-laser" />
                          )}
                          {item.label}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            mobileProceduresOpen && "rotate-180 text-steel"
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {mobileProceduresOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4"
                          >
                            <div className="py-1.5 flex flex-col gap-1 border-l-2 border-border-clinical pl-3">
                              <Link
                                href="/procedures"
                                className="py-2 text-xs font-bold uppercase tracking-wider text-steel"
                              >
                                All Procedures Overview
                              </Link>
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className={cn(
                                    "py-2 text-sm rounded-md",
                                    pathname === child.href
                                      ? "font-semibold text-navy"
                                      : "text-charcoal"
                                  )}
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2 px-3.5 py-3 rounded-lg text-sm font-semibold",
                      active
                        ? "bg-slate-soft text-navy"
                        : "text-charcoal hover:bg-slate-soft/60"
                    )}
                  >
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-laser" />
                    )}
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-border-clinical grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  href="/pricing?tab=hire"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-laser px-4 py-3 text-sm font-semibold text-white"
                >
                  <span>Hire Equipment</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
