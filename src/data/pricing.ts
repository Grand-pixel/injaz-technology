export type PricingTabKey = "hire" | "procedures" | "purchase";

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  priceLabel: string;
  priceNote: string;
  recommended?: boolean;
  includes: string[];
  ctaText: string;
  whatsappContext: string;
}

export interface PricingTabData {
  key: PricingTabKey;
  label: string;
  shortLabel: string;
  headline: string;
  description: string;
  packages: PricingPackage[];
}

export const PRICING_TABS: PricingTabData[] = [
  {
    key: "hire",
    label: "Machine Hire & Accessories",
    shortLabel: "Machine Hire",
    headline: "On-Demand M2 1470nm Hire Without Capital Lock-In",
    description:
      "Ideal for hospitals, surgical centres, and visiting specialists performing scheduled laser cases across Nairobi, Kenya, and East Africa.",
    packages: [
      {
        id: "base-hire",
        name: "Base Machine Hire",
        tagline: "Portable M2 1470nm Laser Console",
        priceLabel: "At affordable prices",
        priceNote:
          "Tailored quote based on case schedule & facility location — at affordable prices.",
        includes: [
          "Pre-checked, calibrated M2 1470nm Laser Machine",
          "Medical-grade Foot Switch & Safety Lock (Interlock)",
          "Protective transport case ready for theatre transfer",
          "Pre-case readiness checklist & safety briefing notes",
        ],
        ctaText: "Request Hire Quote",
        whatsappContext: "Base Machine Hire (M2 1470nm console)",
      },
      {
        id: "full-case-support",
        name: "Full Case Support Package",
        tagline: "Console + Consumables + On-Site Support",
        priceLabel: "At affordable prices",
        priceNote:
          "Custom bundled quote covering machine, selected fibres & technical support — at affordable prices.",
        recommended: true,
        includes: [
          "M2 1470nm Laser Console + Foot Switch + Interlock",
          "Procedure-matched sterile optical fibre allocation",
          "Delivery, theatre setup & post-case collection",
          "On-site technical assistance & troubleshooting standby",
          "Flexible multi-case list scheduling for hospitals",
        ],
        ctaText: "Book Full Case Support",
        whatsappContext: "Full Case Support Package (Hire + Fibre + Setup)",
      },
      {
        id: "addon-consumables",
        name: "Add-On Consumables & Fibres",
        tagline: "Surgical Fibres & Prep Instruments",
        priceLabel: "At affordable prices",
        priceNote:
          "Flexible per-unit or bulk theatre allocation — at affordable prices.",
        includes: [
          "Radial & Haemorrhoids Fibres (360° emission)",
          "Bare Optical Fibres (PLDD & precision surgery)",
          "Precision Fibre Stripper & Fibre Cleaver kits",
          "Replacement Foot Switches & Interlock connectors",
        ],
        ctaText: "Inquire on Accessories",
        whatsappContext: "Add-On Consumables / Surgical Fibres & Tools",
      },
    ],
  },
  {
    key: "procedures",
    label: "Procedure Packages",
    shortLabel: "Procedures",
    headline: "Coordinated Minimally Invasive Laser Procedure Support",
    description:
      "Streamlined equipment and fibre readiness tailored to each surgical specialty, working seamlessly with your specialist surgeon and accredited facility.",
    packages: [
      {
        id: "pkg-proctology",
        name: "Proctology Laser Package",
        tagline: "Haemorrhoids, Fistulas & Fissures",
        priceLabel: "At affordable prices",
        priceNote:
          "Tailored to single or multi-case theatre lists and fibre type — at affordable prices.",
        recommended: true,
        includes: [
          "M2 1470nm system configured for proctology protocols",
          "360° Radial & Haemorrhoids Fibre or Bare Fibre options",
          "Sphincter-sparing laser delivery readiness",
          "Pre-case coordination with surgical & theatre team",
        ],
        ctaText: "Request Proctology Quote",
        whatsappContext: "Proctology Laser Procedure Package",
      },
      {
        id: "pkg-vascular",
        name: "Vascular / EVLA Package",
        tagline: "Varicose Veins Endovenous Ablation",
        priceLabel: "At affordable prices",
        priceNote:
          "Scoped per unilateral/bilateral case & consumables — at affordable prices.",
        includes: [
          "M2 1470nm console with radial endovenous fibre readiness",
          "Hands-free Foot Switch ideal for ultrasound-guided EVLA",
          "Theatre safety interlock & dispatch coordination",
          "Rapid outpatient turnover support",
        ],
        ctaText: "Request EVLA Quote",
        whatsappContext: "Vascular / EVLA Procedure Package",
      },
      {
        id: "pkg-pldd",
        name: "Spine (PLDD) Package",
        tagline: "Percutaneous Laser Disc Decompression",
        priceLabel: "At affordable prices",
        priceNote:
          "Tailored for specialist spine theatres & imaging suites — at affordable prices.",
        includes: [
          "M2 1470nm pulsed-mode ready laser system",
          "Compatible precision Bare Fibre allocation",
          "Fibre Stripper & Cleaver readiness upon request",
          "Dedicated pre-case technical verification",
        ],
        ctaText: "Request PLDD Quote",
        whatsappContext: "Spine PLDD Procedure Package",
      },
      {
        id: "pkg-gynae",
        name: "Gynaecology Laser Package",
        tagline: "Minimally Invasive Gynae Treatments",
        priceLabel: "At affordable prices",
        priceNote:
          "Customized around specialist protocol & facility requirements — at affordable prices.",
        includes: [
          "M2 1470nm precision soft-tissue laser readiness",
          "Protocol-matched sterile fibre selection",
          "Compact suite setup for outpatient or day-case theatres",
          "Full safety interlock & clinical technical support",
        ],
        ctaText: "Request Gynae Quote",
        whatsappContext: "Minimally Invasive Gynaecology Procedure Package",
      },
    ],
  },
  {
    key: "purchase",
    label: "Purchase & Distribution",
    shortLabel: "Purchase",
    headline: "Capital Equipment Ownership & East Africa Distribution",
    description:
      "Direct acquisition options for hospitals, private surgical clinics, and regional medical distributors seeking dependable 1470nm laser technology.",
    packages: [
      {
        id: "m2-starter",
        name: "M2 Starter Unit",
        tagline: "Core Console for Outpatient Clinics",
        priceLabel: "At affordable prices",
        priceNote:
          "Direct institutional quotation with transparent scope — at affordable prices.",
        includes: [
          "Brand-new M2 1470nm Laser Machine console",
          "Foot Switch, Safety Lock (Interlock) & power kit",
          "Starter technical onboarding & safety guidance",
          "Direct Nairobi WhatsApp & email after-sales line",
        ],
        ctaText: "Request Starter Quote",
        whatsappContext: "M2 Starter Unit Purchase",
      },
      {
        id: "full-hospital-kit",
        name: "Full Hospital Kit",
        tagline: "Multi-Specialty Ready Theatre System",
        priceLabel: "At affordable prices",
        priceNote:
          "Tailored to hospital department mix & fibre volume — at affordable prices.",
        recommended: true,
        includes: [
          "M2 1470nm Laser Machine + hard transport case",
          "Initial bundle of Radial & Bare surgical fibres",
          "Fibre Stripper, Fibre Cleaver & safety interlock kit",
          "Staff orientation & multi-specialty setup support",
          "Priority consumables replenishment from Nairobi",
        ],
        ctaText: "Request Hospital Quote",
        whatsappContext: "Full Hospital Kit Purchase (M2 + Full Accessories)",
      },
      {
        id: "distributor-tier",
        name: "East Africa Distributor Tier",
        tagline: "Regional Hospitals & Supply Partners",
        priceLabel: "At affordable prices",
        priceNote:
          "Volume-based partnership terms across Kenya, Uganda, Tanzania, Rwanda & beyond — at affordable prices.",
        includes: [
          "Multi-unit M2 1470nm procurement pricing structure",
          "Bulk sterile fibre & accessory supply continuity",
          "Regional logistics coordination from Nairobi HQ",
          "Dedicated partner account & technical documentation",
        ],
        ctaText: "Discuss Distribution",
        whatsappContext: "East Africa Distributor Tier Partnership",
      },
    ],
  },
];

export interface QuoteFactor {
  title: string;
  description: string;
  icon: "layers" | "package" | "map-pin" | "stethoscope";
}

export const QUOTE_FACTORS: QuoteFactor[] = [
  {
    title: "Case Volume",
    description:
      "Single-case hire, multi-patient theatre lists, or ongoing monthly partnership arrangements.",
    icon: "layers",
  },
  {
    title: "Consumables Needed",
    description:
      "Choice and quantity of Radial, Haemorrhoids, or Bare fibres plus preparation tools.",
    icon: "package",
  },
  {
    title: "Facility Location",
    description:
      "Nairobi metro dispatch, upcountry Kenyan hospitals, or regional East African delivery.",
    icon: "map-pin",
  },
  {
    title: "Clinical Complexity",
    description:
      "Specialty protocol, technical support level, and optional on-site theatre setup.",
    icon: "stethoscope",
  },
];

export const QUOTE_ACCESSORY_OPTIONS = [
  "Radial & Haemorrhoids Fibre",
  "Bare Fibre",
  "Foot Switch",
  "Fibre Stripper",
  "Fibre Cleaver",
  "Safety Lock (Interlock)",
] as const;

export const QUOTE_SERVICE_TYPES = [
  "Machine Hire (Single Case)",
  "Machine Hire (Multi-Case List)",
  "Procedure Package Inquiry",
  "Equipment Purchase (M2 System)",
  "East Africa Distribution Partnership",
] as const;
