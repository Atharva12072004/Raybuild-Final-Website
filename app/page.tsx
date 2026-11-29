import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, FileText, Mail, MapPin, Phone, Sun } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import DivisionPopup from "@/components/forms/DivisionPopup";
import LeadForm from "@/components/forms/LeadForm";
import LeadPopup from "@/components/forms/LeadPopup";
import FloatingActions from "@/components/global/FloatingActions";
import Header from "@/components/global/Header";
import TopBar from "@/components/global/TopBar";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const displayPhone = siteConfig.phone;
  const displayEmail = siteConfig.email;
  const cleanPhoneHref = `tel:${displayPhone.replace(/[^\d+]/g, "")}`;

  return (
    <>
      <TopBar active="group" />
      <Header />
      <main className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-[#0F172A]">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#0B1117] text-white">
          <div className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-70" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="animate-ambient absolute -right-24 -top-28 h-[420px] w-[420px] rounded-full bg-amber-500/20 blur-3xl" />
            <div className="animate-ambient absolute -bottom-36 left-4 h-[400px] w-[400px] rounded-full bg-sky-500/15 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-7xl items-stretch gap-10 px-5 py-16 sm:py-24 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="flex flex-col justify-center lg:col-span-6">
              <Reveal direction="down">
                <p className="mb-4 text-xs font-bold tracking-[0.26em] text-amber-400">
                  RAYBUILD GROUP
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                  Building Tomorrow.
                  <br />
                  Powering Progress.
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                  Raybuild Group brings together clean energy and construction expertise under one
                  connected vision — creating practical, sustainable solutions for homes, businesses
                  and infrastructure.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                  <a
                    href="#divisions"
                    className="group btn btn-solar rounded-xl px-6 py-3.5 text-sm font-bold"
                  >
                    <span>Explore Our Divisions</span>
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="#contact"
                    className="btn rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/10"
                  >
                    Talk to Raybuild
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal className="lg:col-span-6" direction="left" delay={0.14}>
              <div className="group relative h-[320px] w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl sm:h-[420px] lg:h-full lg:min-h-[460px]">
                <Image
                  src="/images/generated/raybuild-group-hero.jpg"
                  alt="Raybuild Group integrated commercial campus with solar arrays and modern construction"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1117]/90 via-[#0B1117]/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="text-xs font-semibold tracking-[0.22em] text-amber-300">
                    Solar · Construction
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                    One Group. Two Divisions.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* About Raybuild Group */}
        <section id="about" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.22em] text-slate-500">
                ABOUT RAYBUILD GROUP
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                One vision. Multiple capabilities.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Raybuild Group operates across two focused divisions — Raybuild Solar and Raybuild
                Construction. Each division brings specialised expertise while working under a
                common group identity.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                [
                  "01",
                  "Integrated Approach",
                  "Energy and infrastructure capabilities connected through one group.",
                ],
                [
                  "02",
                  "Practical Solutions",
                  "Solutions designed around real project requirements and long-term value.",
                ],
                [
                  "03",
                  "Focused Expertise",
                  "Dedicated divisions for solar energy and construction requirements.",
                ],
              ].map(([num, title, text], index) => (
                <Reveal key={title} delay={index * 0.08}>
                  <article className="group h-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:bg-white hover:shadow-lg">
                    <span className="font-mono text-xs font-semibold text-amber-600 tabular-nums">
                      {num}.
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-slate-950">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Our Divisions */}
        <section
          id="divisions"
          className="relative scroll-mt-20 overflow-hidden border-y border-slate-200/80 bg-[#F1F5F9] py-20 sm:py-24"
        >
          <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-60" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.22em] text-slate-500">OUR DIVISIONS</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                Explore Raybuild
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                Choose a specialised Raybuild division based on your project requirements.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {/* Division 01: Raybuild Solar */}
              <Reveal delay={0.04}>
                <Link
                  href="/solar"
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#14171D] text-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src="/images/portfolio/solar/parking-rooftop.jpg"
                      alt="Raybuild Solar rooftop and highmast systems"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#14171D] via-[#14171D]/45 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Sun size={24} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="relative flex flex-1 flex-col p-7 sm:p-9">
                    <p className="text-xs font-bold tracking-[0.22em] text-amber-400">
                      DIVISION 01
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                      RAYBUILD SOLAR
                    </h3>
                    <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                      Solar rooftop systems, agricultural solar pumps, C&amp;I solutions, highmast
                      systems and solar lighting infrastructure.
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-amber-400">
                      <span>Visit Solar Division</span>
                      <ArrowRight
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-1.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>

              {/* Division 02: Raybuild Construction */}
              <Reveal delay={0.12}>
                <Link
                  href="/construction"
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#0F1E2E] text-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src="/images/portfolio/construction/hero-house.jpg"
                      alt="Raybuild Construction civil and structural engineering"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0F1E2E] via-[#0F1E2E]/45 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#0F1E2E] shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Building2 size={24} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="relative flex flex-1 flex-col p-7 sm:p-9">
                    <p className="text-xs font-bold tracking-[0.22em] text-sky-300">DIVISION 02</p>
                    <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                      RAYBUILD CONSTRUCTION
                    </h3>
                    <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                      Civil and structural construction, structural repair, retrofitting,
                      waterproofing and land development solutions.
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-sky-300">
                      <span>Visit Construction Division</span>
                      <ArrowRight
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-1.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Get in Touch — Preserved Info + Integrated Group Lead Form */}
        <section id="contact" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <div className="grid gap-10 overflow-hidden rounded-3xl border border-slate-200 bg-[#0B1117] p-7 text-white shadow-xl sm:p-12 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <p className="text-xs font-bold tracking-[0.22em] text-amber-400">GET IN TOUCH</p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Have a project in mind?
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-7 text-slate-300 sm:text-base">
                    Connect with Raybuild Group and let us understand your requirement.
                  </p>

                  <div className="mt-8 space-y-4 border-t border-white/10 pt-7">
                    <a
                      href={cleanPhoneHref}
                      className="flex items-center gap-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:translate-x-1 hover:text-emerald-300 sm:text-base"
                    >
                      <Phone size={19} className="shrink-0 text-emerald-400" aria-hidden="true" />
                      <span>{displayPhone}</span>
                    </a>
                    <a
                      href={`mailto:${displayEmail}`}
                      className="flex items-center gap-3 break-all text-sm font-medium text-slate-200 transition-all duration-200 hover:translate-x-1 hover:text-amber-300 sm:text-base"
                    >
                      <Mail size={19} className="shrink-0 text-amber-400" aria-hidden="true" />
                      <span>{displayEmail}</span>
                    </a>
                    <div className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                      <MapPin
                        size={19}
                        className="mt-0.5 shrink-0 text-amber-400"
                        aria-hidden="true"
                      />
                      <span>{siteConfig.address}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
                      <FileText size={19} className="shrink-0 text-amber-400" aria-hidden="true" />
                      <span>
                        GSTIN:{" "}
                        <span className="font-mono tracking-wide text-white">
                          {siteConfig.gstNumber}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-6 text-slate-900 shadow-lg sm:p-8 lg:col-span-7">
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    Send an Enquiry
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Share your details and our team will connect you with the right Raybuild
                    division.
                  </p>
                  <LeadForm division="group" formType="Group Contact Form" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Corporate Footer */}
        <footer className="bg-[#0B1117] text-white">
          <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
            <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-12">
              <div className="sm:col-span-2">
                <Link href="/" className="inline-flex items-center gap-3 transition hover:opacity-85">
                  <Image
                    src="/logo/raybuild-r-logo.svg"
                    alt="Raybuild Group"
                    width={42}
                    height={42}
                    referrerPolicy="no-referrer"
                    className="h-[42px] w-[42px] rounded-xl"
                  />
                  <div>
                    <div className="font-display text-xl font-extrabold tracking-[0.12em]">
                      RAYBUILD
                    </div>
                    <div className="text-[11px] font-semibold tracking-[0.28em] text-slate-400">
                      GROUP
                    </div>
                  </div>
                </Link>
                <p className="mt-5 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
                  Raybuild Group brings together specialised capabilities in solar energy and
                  construction under one connected identity.
                </p>
                <div className="mt-5 space-y-2.5 text-sm text-slate-400">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={16}
                      className="mt-1 shrink-0 text-amber-400/90"
                      aria-hidden="true"
                    />
                    <span className="max-w-md leading-6">{siteConfig.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <FileText
                      size={16}
                      className="shrink-0 text-amber-400/90"
                      aria-hidden="true"
                    />
                    <span>
                      GSTIN:{" "}
                      <span className="font-mono text-slate-200">{siteConfig.gstNumber}</span>
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
                  Our Divisions
                </h3>
                <div className="mt-5 space-y-3">
                  <Link
                    href="/solar"
                    className="block text-sm text-slate-400 transition hover:text-amber-400"
                  >
                    Raybuild Solar
                  </Link>
                  <Link
                    href="/construction"
                    className="block text-sm text-slate-400 transition hover:text-sky-400"
                  >
                    Raybuild Construction
                  </Link>
                </div>
              </div>
              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
                  Company
                </h3>
                <div className="mt-5 space-y-3">
                  <a href="#about" className="block text-sm text-slate-400 transition hover:text-white">
                    About
                  </a>
                  <a
                    href="#divisions"
                    className="block text-sm text-slate-400 transition hover:text-white"
                  >
                    Divisions
                  </a>
                  <a
                    href="#contact"
                    className="block text-sm text-slate-400 transition hover:text-white"
                  >
                    Contact
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-12 border-t border-white/10 pt-7">
              <p className="text-xs leading-6 text-slate-500 sm:text-sm">
                © 2026 Raybuild Group. All Rights Reserved. A Unit of Raybuild Multi-Sector
                Enterprises.
              </p>
            </div>
          </div>
        </footer>
      </main>
      <FloatingActions />
      <DivisionPopup />
      <LeadPopup division="group" />
    </>
  );
}
