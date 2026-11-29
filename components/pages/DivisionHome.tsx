import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import ProjectCard from "@/components/ui/ProjectCard";
import FaqSection from "@/components/ui/FaqSection";
import CrossPromotion from "@/components/global/CrossPromotion";
import { solarServices } from "@/content/solar";
import { constructionServices } from "@/content/construction";
import { solarProjects, constructionProjects } from "@/content/projects";

export default function DivisionHome({ type }: { type: "solar" | "construction" }) {
  const solar = type === "solar";
  const services = solar ? solarServices : constructionServices;
  const featuredProjects = (solar ? solarProjects : constructionProjects).slice(0, 3);

  const features = solar
    ? ["Certified Experts", "Top-Quality Hardware", "End-to-End Service", "Affordable Financing"]
    : ["Engineering Focus", "End-to-End Execution", "Structural Reliability", "Transparent Scope"];

  const featureCopy = solar
    ? [
        "A dedicated team of highly experienced electrical engineers and MNRE certified solar installers.",
        "We deploy tier-1 high-efficiency Mono PERC/Bifacial panels and smart remote-monitoring inverters with up to 25 years warranty.",
        "Complete ownership from initial shadowing analysis, civil structures engineering, net-metering approvals to direct subsidy processing.",
        "Hassle-free custom EMI options and green energy loan assistance available.",
      ]
    : [
        "Engineering-led planning for new civil and structural work.",
        "Total site execution with precise tracking from layouts to final works.",
        "Structural repair, retrofitting, waterproofing and infrastructure capabilities.",
        "Clear bills of quantities, structured schedules, and milestone-based reporting from foundation to handover.",
      ];

  return (
    <>
      {/* Division Hero */}
      <section
        className={`relative overflow-hidden border-b ${
          solar
            ? "border-amber-200/60 bg-gradient-to-br from-[#FFFDF4] via-white to-[#FEF3C7]/40"
            : "border-slate-200 bg-gradient-to-br from-[#EFF5F9] via-white to-[#E2ECF4]/70"
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55"
          aria-hidden="true"
        />
        <div
          className={`animate-ambient pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl ${
            solar ? "bg-amber-400/20" : "bg-sky-500/15"
          }`}
          aria-hidden="true"
        />

        <div className="container relative py-14 sm:py-20 lg:py-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal direction="right" className="flex flex-col justify-center lg:col-span-6">
              <span
                className={`text-xs font-bold tracking-[0.18em] ${
                  solar ? "text-amber-700" : "text-sky-700"
                }`}
              >
                {solar
                  ? "RAYBUILD SOLAR · CLEAN ENERGY"
                  : "RAYBUILD CONSTRUCTION · ENGINEERING"}
              </span>

              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-slate-950 sm:text-5xl lg:text-[54px]">
                {solar
                  ? "Switch to Clean Energy with Raybuild. Save Big on Electricity Bills!"
                  : "Engineering Trust. Building Reality. Turnkey Infrastructure by Raybuild."}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {solar
                  ? "Premium Solar Rooftop Solutions for Homes, Businesses, and Farms. Get government subsidy up to ₹78,000 under PM-Surya Ghar Yojana."
                  : "Specialists in New Structural Civil Construction, Advanced Structural Repairs, Industrial Land Development, Plot Layouts, and Certified Waterproofing Systems."}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  className={`group btn ${solar ? "btn-solar" : "btn-construction"}`}
                  href={`/${type}/contact`}
                >
                  <span>{solar ? "Get a Free Quote Today" : "Request a Free Site Survey"}</span>
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link className="btn btn-secondary" href={`/${type}/contact`}>
                  {solar ? "Book Free Site Survey" : "Consult Our Engineer"}
                </Link>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.12} className="lg:col-span-6">
              <div className="group relative h-[300px] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 shadow-2xl sm:h-[390px] lg:h-full lg:min-h-[430px]">
                <Image
                  src={
                    solar
                      ? "/images/generated/raybuild-solar-hero.jpg"
                      : "/images/generated/raybuild-construction-hero.jpg"
                  }
                  alt={
                    solar
                      ? "Raybuild Solar rooftop photovoltaic installation"
                      : "Raybuild Construction civil and structural engineering project"
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Raybuild */}
      <section className="section bg-white">
        <div className="container">
          <SectionHeading
            eyebrow="WHY RAYBUILD"
            tone={type}
            title={
              solar
                ? "A technical partner from planning to execution."
                : "Built around engineering discipline and execution."
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Reveal key={feature} delay={index * 0.06} className="h-full">
                <article
                  className={`group flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-lg ${
                    solar ? "hover:border-amber-300/80" : "hover:border-sky-300/80"
                  }`}
                >
                  <div
                    className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                      solar
                        ? "bg-amber-100 text-amber-700"
                        : "bg-sky-100 text-[#1E3A5F]"
                    }`}
                  >
                    <CheckCircle2 size={22} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-950">{feature}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">{featureCopy[index]}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section border-y border-slate-200/80 bg-[#F8FAFC]">
        <div className="container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="SERVICES"
              tone={type}
              title={
                solar
                  ? "Specialized Solar & Lighting Systems"
                  : "Construction & Infrastructure Capabilities"
              }
            />
            <Link
              href={`/${type}/services`}
              className={`mb-10 inline-flex items-center gap-1.5 text-sm font-bold whitespace-nowrap transition-colors ${
                solar
                  ? "text-amber-700 hover:text-orange-600"
                  : "text-[#1E3A5F] hover:text-sky-600"
              }`}
            >
              <span>All Services</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                base={`/${type}`}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects Preview (Using Real Existing Portfolio Photos) */}
      <section className="section bg-white">
        <div className="container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="PORTFOLIO"
              tone={type}
              title={solar ? "Recent Solar Installations" : "Featured Construction Works"}
            />
            <Link
              href={`/${type}/projects`}
              className={`mb-10 inline-flex items-center gap-1.5 text-sm font-bold whitespace-nowrap transition-colors ${
                solar
                  ? "text-amber-700 hover:text-orange-600"
                  : "text-[#1E3A5F] hover:text-sky-600"
              }`}
            >
              <span>Explore All Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                division={type}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <FaqSection type={type} />

      {/* Dark CTA Band */}
      <section
        className={`relative overflow-hidden py-16 sm:py-20 ${
          solar
            ? "bg-gradient-to-br from-[#1C1917] via-[#111827] to-[#0B1117]"
            : "bg-gradient-to-br from-[#0F1E2E] via-[#172A3A] to-[#0B1117]"
        }`}
      >
        <div
          className={`pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full blur-3xl ${
            solar ? "bg-amber-500/20" : "bg-sky-500/20"
          }`}
          aria-hidden="true"
        />
        <div className="container relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <SectionHeading
            light
            tone={type}
            eyebrow="START A CONVERSATION"
            title={
              solar
                ? "Tell us what you want your solar system to achieve."
                : "Bring your site requirement to our engineering team."
            }
          />
          <Link className="group btn btn-light shrink-0" href={`/${type}/contact`}>
            <span>{solar ? "Talk to an Expert" : "Talk to Our Team"}</span>
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      <CrossPromotion active={type} />
    </>
  );
}
