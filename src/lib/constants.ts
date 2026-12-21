export const SITE_URL = "https://injaztechnology.co.ke";

export const COMPANY = {
  name: "Injaz Technology Limited",
  shortName: "Injaz Technology",
  tagline: "Precision 1470nm Medical Laser Systems & Minimally Invasive Care",
  whatsappDisplay: "+254 720 669 263",
  whatsappDigits: "254720669263",
  email: "injaztechnologylimited@gmail.com",
  addressLine1: "Pintree Plaza, Kaburu Drive",
  addressLine2: "Ngong Rd, Nairobi, Kenya",
  fullAddress: "Pintree Plaza, Kaburu Drive, Ngong Rd, Nairobi, Kenya",
  region: "Kenya & East Africa",
  hours: "Mon – Fri: 8:00 AM – 6:00 PM | Sat: By Appointment",
  emergencyNote: "24/7 On-Call Theatre Support for Scheduled Laser Cases",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Pintree+Plaza,+Kaburu+Drive,+Ngong+Road,+Nairobi,+Kenya&output=embed",
  mapDirectUrl:
    "https://www.google.com/maps/search/?api=1&query=Pintree+Plaza,+Kaburu+Drive,+Ngong+Road,+Nairobi,+Kenya",
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Injaz Technology Limited, I would like to inquire about your M2 1470nm medical laser systems, equipment hire, or minimally invasive laser procedures.";

export function getWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export function getMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
    description: string;
  }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Laser Systems", href: "/laser-systems" },
  {
    label: "Procedures",
    href: "/procedures",
    children: [
      {
        label: "Proctology",
        href: "/procedures/proctology",
        description: "Haemorrhoids, fistulas & fissures",
      },
      {
        label: "Vascular (EVLA)",
        href: "/procedures/vascular",
        description: "Endovenous varicose vein laser ablation",
      },
      {
        label: "Spine (PLDD)",
        href: "/procedures/pldd",
        description: "Percutaneous laser disc decompression",
      },
      {
        label: "Gynaecology",
        href: "/procedures/gynaecology",
        description: "Minimally invasive gynae laser care",
      },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];
