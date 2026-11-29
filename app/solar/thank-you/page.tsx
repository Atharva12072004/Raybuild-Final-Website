import Link from "next/link";
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import { siteConfig } from "@/config/site";

export default function Page() {
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section className="section bg-gradient-to-b from-[#FFFDF4] to-white">
      <div className="container max-w-2xl text-center">
        <Reveal>
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
            <CheckCircle2 size={32} aria-hidden="true" />
          </div>
          <span className="mt-6 block text-xs font-bold tracking-[0.18em] text-amber-700">
            RAYBUILD SOLAR
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Thank You!
          </h1>
          <p className="prose mx-auto mt-4 max-w-xl">
            Thank you for contacting Raybuild. Our team will review your requirement and contact
            you shortly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link className="btn btn-solar" href="/solar">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Website</span>
            </Link>
            <a className="btn btn-secondary" href={phoneHref}>
              <Phone size={16} aria-hidden="true" />
              <span>Call Us</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
