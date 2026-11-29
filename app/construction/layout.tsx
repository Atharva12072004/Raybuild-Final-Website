import type { Metadata } from "next";
import DivisionLayout from "@/components/layout/DivisionLayout";

export const metadata: Metadata = {
  title: {
    default: "Raybuild Construction | Civil, Structural & Turnkey Infrastructure",
    template: "%s | Raybuild Construction",
  },
  description:
    "Specialists in New Structural Civil Construction, Advanced Structural Repairs, Industrial Land Development, Plot Layouts, and Certified Waterproofing Systems.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DivisionLayout active="construction">{children}</DivisionLayout>;
}
