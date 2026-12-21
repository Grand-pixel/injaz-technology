export interface ProcedureSubSection {
  id: string;
  title: string;
  subtitle: string;
  conditionOverview: string;
  laserApproach: string;
  highlights: string[];
  fibreNote: string;
}

export interface ProcedureSpecialty {
  slug: "proctology" | "vascular" | "pldd" | "gynaecology";
  href: string;
  title: string;
  shortTitle: string;
  badge: string;
  summary: string;
  heroSubtitle: string;
  conditionOverview: string;
  howItWorks: string[];
  benefits: string[];
  idealAccessories: string[];
  clinicalNote: string;
  whatsappMessage: string;
  icon: "shield-plus" | "heart-pulse" | "bone" | "sparkles";
  subSections?: ProcedureSubSection[];
}

export const PROCEDURES: ProcedureSpecialty[] = [
  {
    slug: "proctology",
    href: "/procedures/proctology",
    title: "Proctology Laser Procedures",
    shortTitle: "Proctology",
    badge: "Haemorrhoids • Fistulas • Fissures",
    summary:
      "Sphincter-preserving 1470nm laser care for haemorrhoids, anal fistulas, and chronic fissures with reduced postoperative pain and quicker recovery.",
    heroSubtitle:
      "Minimally invasive, mucosa-sparing laser protocols tailored for modern outpatient proctology across Kenya and East Africa.",
    conditionOverview:
      "Common anorectal conditions such as symptomatic internal haemorrhoids, complex anal fistulas, and chronic anal fissures frequently impair quality of life and carry concerns over pain, bleeding, and sphincter injury after conventional open surgery.",
    howItWorks: [
      "Preoperative assessment defines the haemorrhoidal plexus, fistula tract pathway, or fissure margins under appropriate anaesthesia.",
      "A fine 1470nm radial or bare optical fibre delivers controlled, water-selective thermal energy directly to the targeted tissue.",
      "In haemorrhoids and fistulas, radial 360° emission promotes uniform submucosal shrinkage or gentle tract closure from within — preserving the anal sphincter.",
      "Minimal tissue trauma reduces postoperative swelling and dressing burden, supporting timely return to daily routines as advised by the surgeon.",
    ],
    benefits: [
      "Sphincter-sparing approach protecting long-term continence",
      "Minimal intraoperative bleeding and reduced postoperative pain",
      "No large open incisions or heavy external suturing in typical cases",
      "Supports day-case or short-stay surgical workflows",
      "Low thermal spread preserves surrounding healthy mucosa",
      "Compatible with single-use sterile radial & bare fibres",
    ],
    idealAccessories: [
      "Radial & Haemorrhoids Fibre (360° emission)",
      "Bare Fibre (precision margin applications)",
      "Foot Switch & Safety Lock (Interlock)",
    ],
    clinicalNote:
      "Treatment suitability, grade eligibility, and anaesthesia options are determined by a qualified surgeon or proctologist following clinical examination.",
    whatsappMessage:
      "Hello Injaz Technology Limited, I would like to inquire about Proctology laser procedures (Haemorrhoids / Fistulas / Fissures) or hiring the M2 1470nm system for a proctology case.",
    icon: "shield-plus",
    subSections: [
      {
        id: "haemorrhoids",
        title: "Haemorrhoids (Laser Haemorrhoidoplasty)",
        subtitle: "Minimally invasive shrinkage of Grade II–III internal haemorrhoids",
        conditionOverview:
          "Haemorrhoids occur when vascular cushions in the lower rectum and anal canal become swollen, leading to painless or painful bleeding, prolapse, itching, or discomfort during bowel movements.",
        laserApproach:
          "Through a tiny entry point at the base of the haemorrhoidal pile, the 1470nm Radial & Haemorrhoids Fibre delivers controlled circumferential energy inside the submucosal cushion. This gently closes the feeding arterial branches and induces progressive fibrosis and shrinkage while leaving the overlying sensitive mucosa intact.",
        highlights: [
          "Avoids open excisional wounds and extensive internal stitches",
          "Preserves natural anorectal anatomy and cushion function",
          "Typically shorter theatre time with reduced postoperative discomfort",
          "Often performed as a day-case procedure under regional or general anaesthesia",
        ],
        fibreNote: "Primary Fibre: Radial & Haemorrhoids Fibre (360° conical tip)",
      },
      {
        id: "fistulas",
        title: "Anal Fistulas (Laser Tract Closure)",
        subtitle: "Sphincter-preserving ablation of simple & recurrent fistula tracts",
        conditionOverview:
          "An anal fistula is an abnormal tunnel connecting the inside of the anal canal to the skin outside, often causing persistent discharge, swelling, recurrent abscesses, and localized pain.",
        laserApproach:
          "After thorough tract identification and cleaning (and prior drainage/seton preparation where indicated), a flexible radial 1470nm fibre is introduced along the fistula channel and slowly withdrawn while delivering calibrated 360° energy. The heat gently denatures the tract lining and collapses the lumen symmetrically without cutting the anal sphincter muscle.",
        highlights: [
          "Zero mechanical division of the anal sphincter muscle",
          "Suitable for navigating curved or narrow fistula pathways",
          "Minimal external wound size and simplified postoperative hygiene",
          "Can be integrated into staged management for complex tracts",
        ],
        fibreNote: "Primary Fibre: Radial Fibre (smooth tract withdrawal)",
      },
      {
        id: "fissures",
        title: "Anal Fissures (Laser-Assisted Management)",
        subtitle: "Targeted coagulation & tissue remodeling for chronic non-healing fissures",
        conditionOverview:
          "An anal fissure is a small tear in the delicate lining of the anal canal causing sharp pain during and after defecation, occasional bright red bleeding, and protective muscle spasm that delays healing.",
        laserApproach:
          "When conservative dietary and topical therapies fail to resolve chronic fissures, focused 1470nm bare-fibre laser energy can be used to gently debride fibrotic fissure margins, address associated sentinel tags, and support controlled tissue regeneration with minimal thermal impact on nearby healthy structures.",
        highlights: [
          "Pinpoint optical precision around delicate anoderm tissue",
          "Reduced bleeding and cleaner healing margins",
          "Can be paired with individualized sphincter-relaxation protocols",
          "Fast outpatient turnaround under specialist guidance",
        ],
        fibreNote: "Primary Fibre: Bare Fibre (precision linear delivery)",
      },
    ],
  },
  {
    slug: "vascular",
    href: "/procedures/vascular",
    title: "Vascular Laser (Varicose Veins / EVLA)",
    shortTitle: "Vascular (EVLA)",
    badge: "Endovenous Laser Ablation",
    summary:
      "Ultrasound-guided 1470nm Endovenous Laser Ablation (EVLA) to close refluxing varicose veins gently without traditional surgical vein stripping.",
    heroSubtitle:
      "High water-absorption 1470nm energy engineered for smooth, comfortable endovenous closure with minimal bruising and rapid return to walking.",
    conditionOverview:
      "Varicose veins develop when weakened valves inside the superficial leg veins allow blood to pool and flow backward (venous reflux). Symptoms range from visible bulging veins to aching, heaviness, ankle swelling, skin discoloration, and venous ulcers if left untreated.",
    howItWorks: [
      "Duplex ultrasound mapping pinpoints the incompetent truncal vein (such as the Great or Small Saphenous Vein) and entry site.",
      "Under local tumescent anaesthesia, a slender needle puncture introduces the 1470nm radial fibre up the target vein to the planned junction.",
      "As the fibre is steadily withdrawn, 360° water-selective 1470nm energy heats the vein wall evenly, causing immediate collagen contraction and secure closure.",
      "Blood naturally reroutes through healthy deep veins while patients typically wear compression stockings and resume gentle walking soon after the procedure.",
    ],
    benefits: [
      "Walk-in, walk-out local-anaesthesia outpatient workflow",
      "No groin incision or surgical vein stripping required",
      "1470nm radial energy reduces risk of perforation, bruising & bruising-related pain",
      "Excellent cosmetic outcomes with a tiny needle entry mark",
      "High reported anatomical vein-closure efficacy in modern vascular practice",
      "Faster return to work and daily mobility compared to open surgery",
    ],
    idealAccessories: [
      "Radial Fibre (uniform 360° vein-wall contact)",
      "Foot Switch (hands-free firing while guiding ultrasound)",
      "Safety Lock (Interlock)",
    ],
    clinicalNote:
      "Comprehensive duplex ultrasound evaluation by a vascular specialist is essential before planning EVLA treatment or combination adjuncts such as sclerotherapy or micro-phlebectomy.",
    whatsappMessage:
      "Hello Injaz Technology Limited, I would like to inquire about Vascular Laser / EVLA (Varicose Veins) equipment hire or procedure coordination using the M2 1470nm system.",
    icon: "heart-pulse",
  },
  {
    slug: "pldd",
    href: "/procedures/pldd",
    title: "Spine — PLDD (Laser Disc Decompression)",
    shortTitle: "Spine (PLDD)",
    badge: "Percutaneous Laser Disc Decompression",
    summary:
      "Image-guided percutaneous 1470nm laser decompression for selected contained lumbar or cervical disc herniations — no open laminectomy.",
    heroSubtitle:
      "Targeted micro-invasive pressure relief inside the intervertebral disc using a precision optical bare fibre under fluoroscopic or CT guidance.",
    conditionOverview:
      "A herniated or bulging intervertebral disc can press against nearby spinal nerve roots, causing persistent sciatica, radiating leg or arm pain, tingling, or lower back discomfort that sometimes fails to improve with medication and physiotherapy alone.",
    howItWorks: [
      "Careful MRI correlation confirms a contained disc protrusion suitable for percutaneous decompression rather than open surgery.",
      "Under local anaesthesia and fluoroscopic (C-arm) or CT imaging, a fine introducer needle is guided accurately into the centre of the disc nucleus.",
      "A slender bare optical fibre connected to the M2 1470nm laser delivers carefully metered pulsed energy to vaporize a small volume of nucleus water.",
      "That tiny reduction in intradiscal volume produces a disproportionate drop in intradiscal pressure, relieving nerve-root compression without removing bone or muscle.",
    ],
    benefits: [
      "Tiny needle-puncture access — no skin incision or bone resection",
      "Preserves spinal stability, ligaments, and paraspinal musculature",
      "Performed under local anaesthesia allowing real-time patient feedback",
      "Lower risk of epidural scarring compared to open disc surgery",
      "Short procedure duration and brief observation window",
      "Leaves future surgical options open if ever required",
    ],
    idealAccessories: [
      "Bare Fibre (precision forward pulsed emission)",
      "Fibre Stripper & Fibre Cleaver (tip quality maintenance)",
      "Foot Switch & Safety Lock (Interlock)",
    ],
    clinicalNote:
      "PLDD is reserved for carefully selected, non-sequestered contained disc herniations assessed by a spine surgeon, neurosurgeon, or interventional pain specialist using recent MRI imaging.",
    whatsappMessage:
      "Hello Injaz Technology Limited, I would like to inquire about Spine PLDD (Percutaneous Laser Disc Decompression) support, bare fibres, or M2 1470nm machine hire.",
    icon: "bone",
  },
  {
    slug: "gynaecology",
    href: "/procedures/gynaecology",
    title: "Minimally Invasive Gynaecology Laser",
    shortTitle: "Gynaecology",
    badge: "Outpatient Gynae Laser Care",
    summary:
      "Precision 1470nm optical laser solutions supporting gentle, tissue-sparing gynaecological interventions with rapid recovery and minimal bleeding.",
    heroSubtitle:
      "Supporting obstetricians and gynaecologists across Kenya with reliable, portable 1470nm surgical laser capability for delicate soft-tissue applications.",
    conditionOverview:
      "Modern gynaecological practice increasingly favours minimally invasive, organ- and tissue-sparing modalities that reduce bleeding, minimize scarring, preserve healthy surrounding structures, and shorten clinic or hospital recovery times.",
    howItWorks: [
      "Specialist gynaecological evaluation identifies the appropriate laser protocol and compatible handpiece or optical fibre configuration.",
      "Calibrated 1470nm energy targets tissue water selectively, enabling gentle coagulation, vaporization, or controlled submucosal remodeling.",
      "Clean optical delivery minimizes lateral thermal diffusion, helping safeguard adjacent sensitive anatomical layers.",
      "Procedures are typically performed in well-equipped outpatient suites or day-case theatres with minimal postoperative downtime.",
    ],
    benefits: [
      "Controlled shallow thermal depth protects surrounding healthy tissue",
      "Effective micro-vascular coagulation keeps visibility crisp",
      "Minimal scarring and gentle healing profile",
      "Versatile platform supporting multiple specialist workflows",
      "Compatible with portable on-demand hire for scheduled theatre lists",
      "Supported by Injaz Technology safety accessories & technical setup",
    ],
    idealAccessories: [
      "Radial & Bare Optical Fibres (protocol-dependent)",
      "Foot Switch (ergonomic sterile control)",
      "Safety Lock (Interlock)",
    ],
    clinicalNote:
      "Specific gynaecological indications, fibre selection, and treatment protocols are determined exclusively by a qualified gynaecologist following individual patient evaluation.",
    whatsappMessage:
      "Hello Injaz Technology Limited, I would like to inquire about Minimally Invasive Gynaecology laser capability or hiring the M2 1470nm system for a theatre list.",
    icon: "sparkles",
  },
];

export function getProcedureBySlug(slug: string): ProcedureSpecialty | undefined {
  return PROCEDURES.find((p) => p.slug === slug);
}
