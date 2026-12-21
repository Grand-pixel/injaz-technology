"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Radio, Gauge } from "lucide-react";

interface M2SystemVisualProps {
  compact?: boolean;
}

export function M2SystemVisual({ compact = false }: M2SystemVisualProps) {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Ambient Technical Glow */}
      <div
        className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-steel/15 via-transparent to-laser/10 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Console Display Frame */}
      <div className="relative rounded-2xl bg-white border border-border-clinical shadow-[0_24px_60px_-18px_rgba(6,26,64,0.18)] overflow-hidden">
        {/* Top Hardware Bar */}
        <div className="flex items-center justify-between px-5 py-3 bg-navy text-white">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-laser animate-pulse" />
            <span className="text-xs font-bold tracking-[0.16em] uppercase">
              M2 Surgical Diode Console
            </span>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/12 text-white/90">
            1470 nm CW / Pulsed
          </span>
        </div>

        {/* Schematic Stage */}
        <div className={`relative clinical-grid bg-slate-soft/65 ${compact ? "p-5" : "p-6 sm:p-8"}`}>
          <svg
            viewBox="0 0 460 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            role="img"
            aria-label="Schematic representation of the portable M2 1470nm medical laser console with optical surgical fibre"
          >
            {/* Floor shadow */}
            <ellipse cx="220" cy="252" rx="145" ry="12" fill="#061A40" fillOpacity="0.09" />

            {/* Handle / Top Portability Arch */}
            <path
              d="M158 58C158 43 172 34 195 34H245C268 34 282 43 282 58"
              stroke="#061A40"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M158 58C158 43 172 34 195 34H245C268 34 282 43 282 58"
              stroke="#2A4474"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Main Portable Console Chassis */}
            <rect
              x="92"
              y="56"
              width="256"
              height="182"
              rx="20"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            {/* Navy Side Trim */}
            <path
              d="M92 76C92 64.9543 100.954 56 112 56H126V238H112C100.954 238 92 229.046 92 218V76Z"
              fill="#061A40"
            />
            {/* Subtle Laser Red accent stripe */}
            <rect x="122" y="56" width="4" height="182" fill="#D90416" />

            {/* Recessed Touchscreen Display */}
            <rect
              x="144"
              y="76"
              width="180"
              height="104"
              rx="10"
              fill="#061A40"
            />
            <rect
              x="151"
              y="83"
              width="166"
              height="90"
              rx="6"
              fill="#0B2757"
            />

            {/* Screen UI Header */}
            <text
              x="162"
              y="101"
              fill="#93C5FD"
              fontSize="9"
              fontWeight="700"
              letterSpacing="1.2"
            >
              WAVELENGTH • ACTIVE
            </text>
            <circle cx="304" cy="98" r="3.5" fill="#D90416" />

            {/* Big Wavelength Readout */}
            <text
              x="162"
              y="134"
              fill="#FFFFFF"
              fontSize="28"
              fontWeight="800"
              letterSpacing="-0.5"
            >
              1470nm
            </text>
            <text x="273" y="133" fill="#CBD5E1" fontSize="10" fontWeight="600">
              DIODE
            </text>

            {/* Animated Laser Waveform Line */}
            <motion.path
              d="M162 156H192L200 144L209 162L218 148L226 156H306"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0.2, opacity: 0.6 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            />

            {/* Bottom Front Controls */}
            <rect x="144" y="194" width="60" height="24" rx="6" fill="#F1F5F9" stroke="#CBD5E1" />
            <text x="155" y="210" fill="#061A40" fontSize="8.5" fontWeight="700">
              CW / PULSE
            </text>

            <rect x="214" y="194" width="54" height="24" rx="6" fill="#E8F1FA" stroke="#0F5CA8" strokeOpacity="0.4" />
            <text x="225" y="210" fill="#0F5CA8" fontSize="8.5" fontWeight="700">
              STANDBY
            </text>

            {/* Emergency Stop Button */}
            <circle cx="305" cy="206" r="14" fill="#FEE2E2" stroke="#D90416" strokeWidth="1.5" />
            <circle cx="305" cy="206" r="8.5" fill="#D90416" />
            <rect x="301" y="205" width="8" height="2" rx="1" fill="#FFFFFF" />

            {/* Rubber Feet */}
            <rect x="114" y="238" width="28" height="10" rx="4" fill="#1E293B" />
            <rect x="298" y="238" width="28" height="10" rx="4" fill="#1E293B" />

            {/* SMA-905 Port & Surgical Fibre Arc */}
            <rect x="348" y="140" width="16" height="22" rx="3" fill="#0F5CA8" />
            <rect x="364" y="145" width="12" height="12" rx="2" fill="#475569" />
            <path
              d="M376 151C410 151 428 175 426 205C424 232 396 246 376 236"
              stroke="#0F5CA8"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <motion.circle
              cx="374"
              cy="235"
              r="5"
              fill="#D90416"
              animate={{ scale: [1, 1.45, 1], opacity: [0.95, 0.55, 0.95] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
            <circle cx="374" cy="235" r="2.2" fill="#FFFFFF" />

            {/* Technical Callout Tags */}
            <g>
              <line x1="358" y1="138" x2="386" y2="108" stroke="#061A40" strokeWidth="1" strokeDasharray="3 2" />
              <rect x="358" y="84" width="90" height="24" rx="5" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x="367" y="99" fill="#061A40" fontSize="8.5" fontWeight="700">
                SMA-905 PORT
              </text>
            </g>

            <g>
              <rect x="14" y="114" width="66" height="24" rx="5" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x="23" y="129" fill="#061A40" fontSize="8.5" fontWeight="700">
                INTERLOCK
              </text>
              <line x1="80" y1="126" x2="92" y2="126" stroke="#061A40" strokeWidth="1" strokeDasharray="3 2" />
            </g>

            {/* Bottom Console Spec Caption */}
            <text x="108" y="70" fill="#FFFFFF" fontSize="8.5" fontWeight="800">
              M2
            </text>
          </svg>

          {/* Note indicating illustrative diagram */}
          <p className="text-[11px] text-charcoal/70 text-center mt-2">
            Illustrative M2 1470nm architecture schematic — full manufacturer datasheet available on request.
          </p>
        </div>

        {/* Bottom 4 Quick Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 divide-x divide-border-clinical border-t border-border-clinical bg-white">
          {[
            { icon: Zap, label: "Wavelength", value: "1470 nm" },
            { icon: Radio, label: "Fibres", value: "Radial & Bare" },
            { icon: Gauge, label: "Deployment", value: "Theatre-Ready" },
            { icon: ShieldCheck, label: "Safety", value: "Interlock Kit" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="px-3.5 py-3 text-center">
              <Icon className="h-4 w-4 text-steel mx-auto mb-1" />
              <p className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/75">
                {label}
              </p>
              <p className="text-xs font-bold text-navy mt-0.5">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
