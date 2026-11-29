"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Sun } from "lucide-react";
import { divisions } from "@/config/site";

type Division = "group" | "solar" | "construction";

export default function TopBar({ active }: { active?: "solar" | "construction" | "group" }) {
  const pathname = usePathname();

  const currentDivision: Division =
    active ??
    (pathname.startsWith("/solar")
      ? "solar"
      : pathname.startsWith("/construction")
        ? "construction"
        : "group");

  const isGroup = currentDivision === "group";
  const isSolar = currentDivision === "solar";
  const isConstruction = currentDivision === "construction";

  return (
    <div
      className="relative z-[60] border-b border-white/10 bg-[#0B1117] text-slate-200"
      role="region"
      aria-label="Raybuild Group division switcher"
    >
      <div className="mx-auto flex min-h-[38px] max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-1.5 sm:flex-nowrap sm:px-6 lg:px-8">
        {/* Left: Group Welcome / Active Group Indicator */}
        <Link
          href="/"
          className={`inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide transition-colors duration-200 sm:text-xs whitespace-nowrap ${
            isGroup
              ? "text-white underline decoration-slate-400 decoration-1 underline-offset-4"
              : "text-slate-300 hover:text-white"
          }`}
        >
          <span>Welcome to Raybuild Group</span>
        </Link>

        {/* Right: Interactive Division Switcher Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href={divisions.solar.href}
            aria-current={isSolar ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold transition-all duration-200 sm:px-3 sm:text-xs whitespace-nowrap ${
              isSolar
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm shadow-amber-500/30"
                : "bg-white/5 text-slate-300 hover:bg-amber-500/20 hover:text-amber-300"
            }`}
          >
            <Sun size={13} aria-hidden="true" />
            <span>Visit Solar Division</span>
          </Link>

          <Link
            href={divisions.construction.href}
            aria-current={isConstruction ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold transition-all duration-200 sm:px-3 sm:text-xs whitespace-nowrap ${
              isConstruction
                ? "bg-gradient-to-r from-[#2B4C6F] to-sky-600 text-white shadow-sm shadow-sky-600/30"
                : "bg-white/5 text-slate-300 hover:bg-sky-500/20 hover:text-sky-300"
            }`}
          >
            <Building2 size={13} aria-hidden="true" />
            <span>Visit Construction Division</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
