import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProcedureBySlug } from "@/data/procedures";
import { ProcedureTemplate } from "@/components/ProcedureTemplate";

export const metadata: Metadata = {
  title: "Spine — PLDD (Percutaneous Laser Disc Decompression)",
  description:
    "Image-guided 1470nm Percutaneous Laser Disc Decompression (PLDD) equipment hire and precision bare optical fibres for spine specialists in Kenya.",
  openGraph: {
    title: "Spine PLDD Laser | Injaz Technology Limited",
    description:
      "Micro-invasive 1470nm laser disc decompression support and bare fibres across Nairobi and East Africa.",
  },
};

export default function PlddPage() {
  const procedure = getProcedureBySlug("pldd");
  if (!procedure) notFound();
  return <ProcedureTemplate procedure={procedure} />;
}
