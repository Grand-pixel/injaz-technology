export type AccessoryCategory = "All" | "Fibres" | "Control & Safety" | "Preparation Tools";

export interface LaserSpec {
  label: string;
  value: string;
  note?: string;
}

export interface LaserAdvantage {
  title: string;
  description: string;
  icon: "droplets" | "shield" | "clock" | "briefcase" | "target" | "activity";
}

export interface AccessoryItem {
  id: string;
  name: string;
  shortLabel: string;
  category: Exclude<AccessoryCategory, "All">;
  summary: string;
  clinicalRole: string;
  highlights: string[];
  specPlaceholder: string;
  icon: "radio" | "minus" | "footprints" | "scissors" | "slice" | "lock";
  image?: string;
}

export const M2_SYSTEM = {
  name: "M2 Laser Machine",
  wavelength: "1470nm",
  tagline: "Compact 1470nm Surgical Diode Laser Platform for Multi-Specialty Care",
  overview:
    "Engineered for precision soft-tissue ablation, coagulation, and endovenous closure, the M2 1470nm Laser Machine delivers highly water-selective laser energy for minimally invasive procedures across proctology, vascular surgery, spine, and gynaecology. Its portable theatre-ready footprint makes it equally suited for permanent hospital installation and on-demand mobile hire across Kenya and East Africa.",
  specs: [
    {
      label: "Wavelength",
      value: "1470 nm",
      note: "Peak water-absorption diode wavelength",
    },
    {
      label: "Emission Modes",
      value: "Continuous Wave & Pulsed",
      note: "Adjustable pulse duration & interval",
    },
    {
      label: "Aiming Beam",
      value: "Visible Red Diode (635–650nm)",
      note: "Adjustable brightness for clear fibre guidance",
    },
    {
      label: "Fibre Connector",
      value: "Standard SMA-905 Interface",
      note: "Compatible with radial & bare surgical fibres",
    },
    {
      label: "Form Factor",
      value: "Compact Portable Console",
      note: "Rapid transport & theatre setup for hire",
    },
    {
      label: "Control Interface",
      value: "Digital Touchscreen + Foot Switch",
      note: "Multi-specialty preset readiness",
    },
    {
      label: "Power Output",
      value: "Manufacturer Spec Sheet",
      note: "Confirmed per unit configuration & brochure",
    },
    {
      label: "Safety Compliance",
      value: "Interlock & Emergency Stop",
      note: "Integrated key/interlock & audible laser alerts",
    },
  ] satisfies LaserSpec[],
  advantages: [
    {
      title: "High Water Absorption (1470nm)",
      description:
        "Energy is preferentially absorbed by intracellular and interstitial water, enabling precise tissue vaporization and shrinkage with shallow penetration depth.",
      icon: "droplets",
    },
    {
      title: "Minimal Collateral Thermal Spread",
      description:
        "Targeted energy delivery preserves adjacent healthy mucosa, nerve structures, and vessel walls — supporting safer outcomes and reduced postoperative discomfort.",
      icon: "target",
    },
    {
      title: "Reduced Intraoperative Bleeding",
      description:
        "Simultaneous micro-vessel coagulation keeps the surgical field clear and often reduces reliance on sutures, packing, or prolonged theatre time.",
      icon: "activity",
    },
    {
      title: "Day-Case & Rapid Recovery",
      description:
        "Supports minimally invasive, incision-free or micro-puncture protocols that can allow quicker mobilization and shorter hospital stays where clinically appropriate.",
      icon: "clock",
    },
    {
      title: "Built for Mobile Theatre Hire",
      description:
        "Lightweight, durable transport case design lets Injaz Technology deploy the M2 console swiftly to partner hospitals and outpatient surgical centres.",
      icon: "briefcase",
    },
    {
      title: "Comprehensive Laser Safety",
      description:
        "Remote door interlock support, emergency shut-off, protective eyewear protocols, and clear emission status indicators protect surgeons and theatre staff.",
      icon: "shield",
    },
  ] satisfies LaserAdvantage[],
  portabilityPoints: [
    "Pre-checked and calibrated prior to every theatre dispatch",
    "Compact carry-case footprint for seamless elevator & OR transfer",
    "Standard single-phase clinical power compatibility",
    "Supplied with compatible foot switch, interlock & fibre options",
    "Optional on-site technical setup assistance across Nairobi & regional hubs",
  ],
};

export const ACCESSORIES: AccessoryItem[] = [
  {
    id: "radial-haemorrhoids-fibre",
    name: "Radial & Haemorrhoids Fibre",
    shortLabel: "360° Radial Emission",
    category: "Fibres",
    summary:
      "Conical-tip optical fibre engineered to distribute 1470nm laser energy radially (360°) for uniform thermal shrinkage without forward tissue charring.",
    clinicalRole:
      "Widely used in Laser Haemorrhoidoplasty (LHP), fistula tract closure (FiLaC-style protocols), and Endovenous Laser Ablation (EVLA) where circumferential energy distribution protects adjacent tissue.",
    highlights: [
      "Uniform 360° circumferential energy delivery",
      "Minimizes risk of mucosal perforation or forward burn",
      "Available in single-use sterile surgical configurations",
      "Standard SMA-905 connector for seamless M2 docking",
    ],
    specPlaceholder:
      "Core diameter, sheath OD, working length & sterile lot specifications provided per manufacturer datasheet upon quote.",
    icon: "radio",
  },
  {
    id: "bare-fibre",
    name: "Bare Fibre",
    shortLabel: "Direct Linear Tip",
    category: "Fibres",
    summary:
      "Precision flat-tip silica optical fibre delivering concentrated forward-directed 1470nm energy for cutting, vaporization, and targeted decompression.",
    clinicalRole:
      "Ideal for Percutaneous Laser Disc Decompression (PLDD), delicate excision/incision applications, anal fissure procedures, and specialized multi-disciplinary surgical access.",
    highlights: [
      "Focused linear energy for controlled pinpoint ablation",
      "Slim flexible profile suitable for cannula or needle guidance",
      "Compatible with precision stripping and cleaving maintenance",
      "SMA-905 connector ensures stable optical transmission",
    ],
    specPlaceholder:
      "Standard 400μm / 600μm class options — exact core size and length confirmed per specialty order.",
    icon: "minus",
  },
  {
    id: "foot-switch",
    name: "Foot Switch",
    shortLabel: "Hands-Free Activation",
    category: "Control & Safety",
    summary:
      "Medical-grade ergonomic pedal giving surgeons responsive, hands-free laser firing control while keeping both hands steady on the handpiece or ultrasound probe.",
    clinicalRole:
      "Essential in sterile operating environments where uninterrupted focus and aseptic control are critical during EVLA, proctology, spine, and gynaecological procedures.",
    highlights: [
      "Weighted non-slip base with protective top shroud",
      "Immediate tactile feedback to prevent accidental firing",
      "Sealed moisture-resistant housing for easy theatre wipe-down",
      "Quick-lock cable connection into the M2 console",
    ],
    specPlaceholder:
      "IP ingress rating, cable length & dual/single pedal configuration per manufacturer specification.",
    icon: "footprints",
  },
  {
    id: "fibre-stripper",
    name: "Fibre Stripper",
    shortLabel: "Coating Preparation",
    category: "Preparation Tools",
    summary:
      "Calibrated precision stripping tool designed to remove the protective polymer jacket from surgical bare fibres cleanly without nicking the silica core.",
    clinicalRole:
      "Supports safe, consistent tip preparation prior to cleaving so optical power output remains clean, concentric, and free of scatter losses.",
    highlights: [
      "Precision-ground jaws prevent glass core micro-fractures",
      "Ergonomic non-slip grip for gloved handling",
      "Consistent jacket removal length for repeatable prep",
      "Durable stainless construction suited to clinical care",
    ],
    specPlaceholder:
      "Matched gauge sizing for compatible silica core diameters — detailed datasheet included in kit documentation.",
    icon: "scissors",
  },
  {
    id: "fibre-cleaver",
    name: "Fibre Cleaver",
    shortLabel: "Optical Tip Finishing",
    category: "Preparation Tools",
    summary:
      "Precision optical cleaving instrument used to score and produce a smooth, perpendicular flat end-face on bare laser fibres for optimal beam integrity.",
    clinicalRole:
      "A clean 90° cleave maintains efficient energy delivery, minimizes tip overheating, and ensures accurate aiming-beam geometry during delicate procedures.",
    highlights: [
      "Sharp scoring edge engineered for hard-clad medical fibres",
      "Promotes crisp flat tip geometry with minimal light scatter",
      "Compact pocket profile fits neatly in the M2 accessory case",
      "Essential companion tool alongside the fibre stripper",
    ],
    specPlaceholder:
      "Blade material (diamond/carbide) & cleave angle tolerance confirmed per manufacturer kit sheet.",
    icon: "slice",
  },
  {
    id: "safety-lock",
    name: "Safety Lock (Interlock)",
    shortLabel: "Access Interlock Plug",
    category: "Control & Safety",
    summary:
      "Dedicated hardware safety interlock mechanism that prevents laser emission unless theatre access controls are verified and the interlock circuit is closed.",
    clinicalRole:
      "Core component of hospital Class 4 medical laser safety compliance — protecting surgical teams, nursing staff, and patients from unintended door-entry exposure.",
    highlights: [
      "Instant emission cutoff when remote door circuit opens",
      "Supports hospital laser-room compliance audits",
      "Plug-and-play rear connector on the M2 Laser Machine",
      "Robust industrial connector designed for frequent transport",
    ],
    specPlaceholder:
      "Connector pinout & remote theatre door-switch wiring guidance provided with full unit technical manual.",
    icon: "lock",
  },
];

export const ACCESSORY_CATEGORIES: AccessoryCategory[] = [
  "All",
  "Fibres",
  "Control & Safety",
  "Preparation Tools",
];
