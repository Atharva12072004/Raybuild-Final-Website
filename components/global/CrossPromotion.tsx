import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";

export default function CrossPromotion({ active }: { active: "solar" | "construction" }) {
  const solar = active === "solar";

  return (
    <section
      className={`relative overflow-hidden border-t py-16 sm:py-20 ${
        solar
          ? "border-slate-200 bg-gradient-to-br from-[#F0F5F9] via-white to-[#E6EFF6]"
          : "border-amber-200/60 bg-gradient-to-br from-[#FFFBEB] via-white to-[#FEF3C7]/45"
      }`}
    >
      <div className="container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-slate-200/80 bg-white/90 p-7 shadow-sm sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span
                className={`eyebrow ${solar ? "eyebrow-construction" : ""}`}
              >
                RAYBUILD GROUP
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {solar
                  ? "Looking for Heavy Civil Solutions?"
                  : "Lower Your Infrastructure Operational Costs!"}
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                {solar
                  ? "Explore Raybuild Construction for Turnkey Projects, Engineering, Plot Infrastructure, and Advanced Waterproofing Services."
                  : "Explore Raybuild Solar for Industrial Megawatt Rooftops, Government Subsidy Approval, and Highmast Smart Lighting Setups."}
              </p>
            </div>
            <Link
              href={solar ? "/construction" : "/solar"}
              className={`group btn shrink-0 ${
                solar ? "btn-construction" : "btn-solar"
              }`}
            >
              <span>{solar ? "Go to Construction Website" : "Go to Solar Website"}</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
