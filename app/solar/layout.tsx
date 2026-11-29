import type { Metadata } from "next";
import DivisionLayout from "@/components/layout/DivisionLayout";

export const metadata: Metadata = {
  title: {
    default: "Raybuild Solar | Clean Energy & Rooftop Solar Solutions",
    template: "%s | Raybuild Solar",
  },
  description:
    "Premium Solar Rooftop Solutions for Homes, Businesses, and Farms. Get government subsidy up to ₹78,000 under PM-Surya Ghar Yojana.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DivisionLayout active="solar">{children}</DivisionLayout>;
}
