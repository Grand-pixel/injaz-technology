import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { COMPANY, SITE_URL } from "@/lib/constants";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#061A40",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.name} | M2 1470nm Medical Laser Systems Kenya`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Injaz Technology Limited supplies M2 1470nm medical laser machines, surgical fibres, on-demand hospital machine hire, and minimally invasive laser procedure support across Nairobi, Kenya, and East Africa.",
  keywords: [
    "Injaz Technology Limited",
    "M2 Laser 1470nm Kenya",
    "medical laser hire Nairobi",
    "laser haemorrhoidoplasty Kenya",
    "varicose veins EVLA Nairobi",
    "PLDD spine laser Kenya",
    "gynaecology laser Kenya",
    "medical laser equipment East Africa",
  ],
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: SITE_URL,
    siteName: COMPANY.name,
    title: `${COMPANY.name} | M2 1470nm Medical Laser Systems`,
    description:
      "Minimally invasive 1470nm laser surgery equipment, on-demand machine hire, and procedure support across Kenya and East Africa.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | M2 1470nm Medical Laser Systems`,
    description:
      "Medical laser equipment distribution, theatre machine hire, and 1470nm surgical procedure solutions in Nairobi, Kenya.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-charcoal font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
