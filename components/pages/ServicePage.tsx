import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import LeadForm from "@/components/forms/LeadForm";
import CrossPromotion from "@/components/global/CrossPromotion";
import { type ServiceItem } from "@/components/ui/ServiceCard";
import { solarProjects, constructionProjects } from "@/content/projects";

export default function ServicePage({
  type,
  service,
}: {
  type: "solar" | "construction";
  service: ServiceItem;
}) {
  const solar = type === "solar";
  const exampleProjects = (solar ? solarProjects : constructionProjects).slice(0, 3);

  return (
    <>
      {/* Inner Hero */}
      <section
        className={`relative overflow-hidden border-b py-14 sm:py-20 ${
          solar
            ? "border-amber-200/60 bg-gradient-to-br from-[#FFFDF4] via-white to-[#FEF3C7]/45"
            : "border-slate-200 bg-gradient-to-br from-[#EFF5F9] via-white to-[#E2ECF4]/70"
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55"
          aria-hidden="true"
        />
        <div className="container relative">
          <Link
            href={`/${type}/services`}
            className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition-colors hover:text-slate-950"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to {solar ? "Solar" : "Construction"} Services</span>
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal direction="right" className="lg:col-span-7">
              <span
                className={`text-xs font-bold tracking-[0.18em] ${
                  solar ? "text-amber-700" : "text-sky-700"
                }`}
              >
                RAYBUILD {solar ? "SOLAR" : "CONSTRUCTION"} / SERVICES
              </span>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                {service.description}
              </p>
            </Reveal>

            <Reveal direction="left" delay={0.1} className="lg:col-span-5">
              <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xl">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Overview & Enquiry Form */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionHeading title="Service Overview" tone={type} />
              <p className="prose">{service.description}</p>
              <p className="prose mt-4">{service.details}</p>

              <h3 className="mt-8 font-display text-xl font-bold text-slate-950">
                Key Capabilities
              </h3>
              <ul className="mt-4 grid gap-3.5 text-sm leading-6 text-slate-700 sm:text-base">
                {[
                  "Site assessment and requirement planning",
                  "Engineering-led execution",
                  "Professional installation / site works",
                  "Handover and support aligned to project scope",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className={`mt-0.5 shrink-0 ${
                        solar ? "text-amber-600" : "text-sky-600"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm sm:p-8">
                <span
                  className={`text-xs font-bold tracking-[0.16em] ${
                    solar ? "text-amber-700" : "text-sky-700"
                  }`}
                >
                  ENQUIRE
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-950 sm:text-3xl">
                  Discuss your requirement
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Share the basics and the Raybuild team can review your enquiry.
                </p>
                <LeadForm
                  division={type}
                  formType={`Service Enquiry Form (${service.title})`}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section border-y border-slate-200/80 bg-[#F8FAFC]">
        <div className="container">
          <SectionHeading title="Process" tone={type} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["Requirement", "Site Assessment", "Engineering Plan", "Execution", "Handover"].map(
              (step, i) => (
                <Reveal key={step} delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        solar ? "text-amber-600" : "text-sky-700"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-slate-950">
                      {step}
                    </h3>
                  </div>
                </Reveal>
              )
            )}
          </div>
        </div>
      </section>

      {/* Project Examples (Populated with Real Portfolio Photography) */}
      <section className="section bg-white">
        <div className="container">
          <SectionHeading
            title="Project Examples"
            tone={type}
            text="Selected project highlights from the Raybuild portfolio."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {exampleProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                division={type}
                index={index}
                compact
              />
            ))}
          </div>
        </div>
      </section>

      <CrossPromotion active={type} />
    </>
  );
}
