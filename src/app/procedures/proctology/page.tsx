import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProcedureBySlug } from "@/data/procedures";
import { ProcedureTemplate } from "@/components/ProcedureTemplate";

export const metadata: Metadata = {
  title: "Proctology Laser Procedures (Haemorrhoids, Fistulas & Fissures)",
  description:
    "Sphincter-sparing 1470nm laser treatment for haemorrhoids, anal fistulas, and chronic fissures in Kenya using the M2 Laser Machine and Radial Fibre.",
  openGraph: {
    title: "Proctology Laser Procedures | Injaz Technology Limited",
    description:
      "Minimally invasive 1470nm laser haemorrhoidoplasty, fistula tract closure, and fissure care across Nairobi and East Africa.",
  },
};

export default function ProctologyPage() {
  const procedure = getProcedureBySlug("proctology");
  if (!procedure) notFound();
  return <ProcedureTemplate procedure={procedure} />;
}
