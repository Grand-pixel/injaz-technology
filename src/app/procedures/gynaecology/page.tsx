import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProcedureBySlug } from "@/data/procedures";
import { ProcedureTemplate } from "@/components/ProcedureTemplate";

export const metadata: Metadata = {
  title: "Minimally Invasive Gynaecology Laser Treatments",
  description:
    "Precision 1470nm surgical laser solutions for minimally invasive gynaecological treatments, outpatient suites, and portable hospital hire across Kenya.",
  openGraph: {
    title: "Gynaecology Laser Procedures | Injaz Technology Limited",
    description:
      "Tissue-sparing 1470nm gynaecological laser equipment and on-demand theatre hire in Nairobi, Kenya.",
  },
};

export default function GynaecologyPage() {
  const procedure = getProcedureBySlug("gynaecology");
  if (!procedure) notFound();
  return <ProcedureTemplate procedure={procedure} />;
}
