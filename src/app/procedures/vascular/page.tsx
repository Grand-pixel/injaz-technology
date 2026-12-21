import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProcedureBySlug } from "@/data/procedures";
import { ProcedureTemplate } from "@/components/ProcedureTemplate";

export const metadata: Metadata = {
  title: "Vascular Laser — Varicose Veins (EVLA)",
  description:
    "Ultrasound-guided 1470nm Endovenous Laser Ablation (EVLA) for varicose veins using the M2 Laser Machine and 360° Radial Fibre across Kenya and East Africa.",
  openGraph: {
    title: "Varicose Veins (EVLA) Laser | Injaz Technology Limited",
    description:
      "Gentle, walk-in walk-out 1470nm endovenous laser ablation equipment and radial fibres in Nairobi, Kenya.",
  },
};

export default function VascularPage() {
  const procedure = getProcedureBySlug("vascular");
  if (!procedure) notFound();
  return <ProcedureTemplate procedure={procedure} />;
}
