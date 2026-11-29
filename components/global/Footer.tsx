import Image from "next/image";
import Link from "next/link";
import { FileText, Mail, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { divisions, siteConfig } from "@/config/site";

export default function Footer({ active }: { active: "solar" | "construction" }) {
  const d = active === "solar" ? divisions.solar : divisions.construction;
  const isSolar = active === "solar";
  const phone = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;
  const wa = `https://wa.me/${siteConfig.whatsapp}?text=Hi%20Raybuild%20Group,%20I%20am%20interested%20in%20your%20services.%20Please%20contact%20me.`;

  return (
    <footer className="relative overflow-hidden bg-[#0B1117] text-slate-200">
      <div
        className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl ${
          isSolar ? "bg-amber-500/10" : "bg-sky-500/10"
        }`}
        aria-hidden="true"
      />

      <div className="container relative py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <Image
                src="/logo/raybuild-r-logo.svg"
                alt="Raybuild Group"
                width={42}
                height={42}
                referrerPolicy="no-referrer"
                className="h-[42px] w-[42px] rounded-xl transition-transform duration-200 group-hover:scale-105"
              />
              <div>
                <div className="font-display text-lg font-extrabold tracking-tight text-white">
                  RAYBUILD GROUP
                </div>
                <div className="text-xs font-medium text-slate-400">
                  {isSolar ? "Raybuild Solar" : "Raybuild Construction"}
                </div>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Raybuild Group brings together specialized clean-energy and infrastructure
              capabilities under one professional identity.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Division
            </h3>
            <div className="mt-4 grid gap-3 text-sm">
              <Link
                href="/"
                className="text-slate-400 transition-colors hover:text-white"
              >
                Raybuild Group
              </Link>
              <Link
                href="/solar"
                className="text-slate-400 transition-colors hover:text-amber-400"
              >
                Raybuild Solar
              </Link>
              <Link
                href="/construction"
                className="text-slate-400 transition-colors hover:text-sky-400"
              >
                Raybuild Construction
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Explore
            </h3>
            <div className="mt-4 grid gap-3 text-sm">
              <Link
                href={`${d.href}/about`}
                className="text-slate-400 transition-colors hover:text-white"
              >
                About
              </Link>
              <Link
                href={`${d.href}/services`}
                className="text-slate-400 transition-colors hover:text-white"
              >
                Services
              </Link>
              <Link
                href={`${d.href}/projects`}
                className="text-slate-400 transition-colors hover:text-white"
              >
                Projects
              </Link>
              <Link
                href={`${d.href}/contact`}
                className="text-slate-400 transition-colors hover:text-white"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Contact
            </h3>
            <div className="mt-4 grid gap-3 text-sm">
              <a
                href={phone}
                className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
              >
                <Phone size={15} className="shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2.5 break-all text-slate-300 transition-colors hover:text-white"
              >
                <Mail size={15} className="shrink-0 text-slate-400" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-[#25D366]"
              >
                <WhatsAppIcon size={16} className="shrink-0 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
              <span className="inline-flex items-start gap-2.5 text-slate-400">
                <MapPin
                  size={15}
                  className={`mt-1 shrink-0 ${isSolar ? "text-amber-400/90" : "text-sky-400/90"}`}
                  aria-hidden="true"
                />
                <span className="leading-6">{siteConfig.address}</span>
              </span>
              <span className="inline-flex items-center gap-2.5 text-slate-300">
                <FileText
                  size={15}
                  className={`shrink-0 ${isSolar ? "text-amber-400/90" : "text-sky-400/90"}`}
                  aria-hidden="true"
                />
                <span>
                  GSTIN:{" "}
                  <span className="font-mono tracking-wide text-white">{siteConfig.gstNumber}</span>
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-400">
          © 2026 Raybuild Group. All Rights Reserved. A Unit of Raybuild Multi-Sector Enterprises.
        </div>
      </div>
    </footer>
  );
}
