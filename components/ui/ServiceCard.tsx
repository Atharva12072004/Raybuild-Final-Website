"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";

export interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  details: string;
  image: string;
}

export default function ServiceCard({
  service,
  base,
  index = 0,
}: {
  service: ServiceItem;
  base: string;
  index?: number;
}) {
  const isConstruction = base.includes("construction");
  const division = isConstruction ? "construction" : "solar";

  const handleQuickEnquire = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    window.dispatchEvent(new Event(`raybuild-open-${division}-lead-popup`));
  };

  return (
    <Reveal delay={(index % 3) * 0.06} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-xl">
        <Link
          href={`${base}/services/${service.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100"
        >
          <Image
            src={service.image}
            alt={service.title}
            fill
            quality={75}
            sizes="(max-width: 640px) 95vw, (max-width: 1024px) 48vw, 32vw"
            referrerPolicy="no-referrer"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
            aria-hidden="true"
          />
        </Link>

        <div className="flex flex-1 flex-col p-6">
          <Link href={`${base}/services/${service.slug}`}>
            <h3
              className={`font-display text-xl font-bold leading-snug tracking-tight text-slate-950 transition-colors duration-200 ${
                isConstruction
                  ? "group-hover:text-sky-700"
                  : "group-hover:text-amber-700"
              }`}
            >
              {service.title}
            </h3>
          </Link>

          <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-5 mt-6">
            <Link
              href={`${base}/services/${service.slug}`}
              className={`inline-flex items-center gap-1.5 text-sm font-bold whitespace-nowrap transition-colors ${
                isConstruction
                  ? "text-[#1E3A5F] hover:text-sky-600"
                  : "text-amber-700 hover:text-orange-600"
              }`}
            >
              <span>View Details</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              suppressHydrationWarning
              onClick={handleQuickEnquire}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950"
            >
              Quick Enquire
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}