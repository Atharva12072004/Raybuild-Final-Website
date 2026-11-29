import Image from "next/image";
import { FileText, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard, { type ServiceItem } from "@/components/ui/ServiceCard";
import ProjectCard from "@/components/ui/ProjectCard";
import FaqSection from "@/components/ui/FaqSection";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import LeadForm from "@/components/forms/LeadForm";
import CrossPromotion from "@/components/global/CrossPromotion";
import { solarProjects, constructionProjects } from "@/content/projects";
import { siteConfig } from "@/config/site";

export function AboutPage({ type }: { type: "solar" | "construction" }) {
  const solar = type === "solar";

  return (
    <>
      <section
        className={`relative overflow-hidden border-b py-16 sm:py-24 ${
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
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal direction="right" className="lg:col-span-7">
              <span
                className={`text-xs font-bold tracking-[0.18em] ${
                  solar ? "text-amber-700" : "text-sky-700"
                }`}
              >
                ABOUT {solar ? "RAYBUILD SOLAR" : "RAYBUILD CONSTRUCTION"}
              </span>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                {solar ? "About Raybuild Solar" : "About Raybuild Construction"}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {solar
                  ? "Welcome to Raybuild, your premier partner in sustainable green energy systems. Operating Pan India, we assist residential clients, large scale commercial factories, and agricultural farms to pivot smoothly into sustainable solar operations."
                  : "Raybuild Construction delivers dependable civil, structural, and infrastructure engineering across Pan India. From turnkey buildings and industrial facilities to bridge rehabilitation, certified waterproofing, and land development, we combine engineering precision with disciplined on-site execution to build assets engineered to endure."}
              </p>
            </Reveal>

            <Reveal direction="left" delay={0.1} className="lg:col-span-5">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xl">
                <Image
                  src={
                    solar
                      ? "/images/generated/raybuild-solar-about.jpg"
                      : "/images/generated/raybuild-construction-about.jpg"
                  }
                  alt={
                    solar
                      ? "Raybuild Solar engineering inspection team"
                      : "Raybuild Construction civil engineering team on site"
                  }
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

      <section className="section bg-white">
        <div className="container">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading title="Our Approach" tone={type} />
              <p className="prose">
                {solar
                  ? "At Raybuild Solar, our vision is to wipe out your carbon tax liabilities and drop monthly overhead grid power expenses to near zero. We assume full execution duties including customized structural designing, high-altitude heavy mechanical erections, earthing protections, and multi-year AMC maintenance plans. We build high-efficiency generation frameworks designed to last for generations."
                  : "Every Raybuild Construction engagement begins with a detailed site assessment, structural engineering evaluation, and transparent scope planning. Our dedicated civil engineers and project managers oversee material standards, reinforcement accuracy, workplace safety, and milestone-driven delivery—ensuring industrial plants, commercial spaces, civic structures, and residential projects are completed safely, cleanly, and built for decades of reliable service."}
              </p>
            </div>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div
                className={`rounded-2xl p-8 text-white shadow-xl ${
                  solar
                    ? "bg-gradient-to-br from-[#1C1917] to-[#0F172A]"
                    : "bg-gradient-to-br from-[#1E3A5F] to-[#0F1E2E]"
                }`}
              >
                <span
                  className={`text-xs font-bold tracking-[0.16em] ${
                    solar ? "text-amber-400" : "text-sky-300"
                  }`}
                >
                  {solar ? "RAYBUILD SOLAR" : "RAYBUILD CONSTRUCTION"}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  {solar ? "Core Values" : "Engineering Focus"}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {solar
                    ? "Structural Safety · Live Tracking Help · Absolute Transparency"
                    : "Experienced Civil Engineers · Turnkey Structural & Rehabilitation Execution · Quality-First Site Delivery"}
                </p>

                <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-xs sm:text-sm">
                  <div className="flex items-start gap-2.5 text-slate-300">
                    <MapPin
                      size={16}
                      className={`mt-0.5 shrink-0 ${solar ? "text-amber-400" : "text-sky-300"}`}
                      aria-hidden="true"
                    />
                    <span className="leading-6">{siteConfig.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-200">
                    <FileText
                      size={16}
                      className={`shrink-0 ${solar ? "text-amber-400" : "text-sky-300"}`}
                      aria-hidden="true"
                    />
                    <span>
                      GSTIN:{" "}
                      <span className="font-mono font-semibold tracking-wide text-white">
                        {siteConfig.gstNumber}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CrossPromotion active={type} />
    </>
  );
}

export function ServicesPage({
  type,
  services,
}: {
  type: "solar" | "construction";
  services: ServiceItem[];
}) {
  const solar = type === "solar";

  return (
    <>
      <section
        className={`relative overflow-hidden border-b py-16 sm:py-20 ${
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
          <Reveal>
            <span
              className={`text-xs font-bold tracking-[0.18em] ${
                solar ? "text-amber-700" : "text-sky-700"
              }`}
            >
              RAYBUILD {type.toUpperCase()}
            </span>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Services
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Explore the specialized services delivered through this Raybuild division.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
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

      <FaqSection type={type} />

      <CrossPromotion active={type} />
    </>
  );
}

export function ProjectsPage({ type }: { type: "solar" | "construction" }) {
  const solar = type === "solar";
  const projects = solar ? solarProjects : constructionProjects;

  return (
    <>
      <section
        className={`relative overflow-hidden border-b py-16 sm:py-20 ${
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
          <Reveal>
            <span
              className={`text-xs font-bold tracking-[0.18em] ${
                solar ? "text-amber-700" : "text-sky-700"
              }`}
            >
              PORTFOLIO
            </span>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Projects
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              {solar
                ? "Explore our completed rooftop solar systems, highmast installations, and village-scale solar street lighting projects powering homes and communities."
                : "Explore our engineering track record across river bridges, landmark civic buildings, industrial plants, and turnkey civil infrastructure."}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <SectionHeading
            tone={type}
            title="Project Portfolio"
            text={
              solar
                ? "Click any solar installation below to request a custom quote or site survey for a similar system."
                : "Click any construction project below to discuss a similar requirement with our engineering team."
            }
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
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

      <CrossPromotion active={type} />
    </>
  );
}

export function ContactPage({ type }: { type: "solar" | "construction" }) {
  const solar = type === "solar";
  const phoneDisplay = siteConfig.phone;
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;
  const emailDisplay = siteConfig.email;
  const whatsappDisplay = siteConfig.phone;
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=Hi%20Raybuild%20Group,%20I%20am%20interested%20in%20your%20services.%20Please%20contact%20me.`;

  return (
    <>
      <section
        className={`relative overflow-hidden border-b py-16 sm:py-20 ${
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
          <Reveal>
            <span
              className={`text-xs font-bold tracking-[0.18em] ${
                solar ? "text-amber-700" : "text-sky-700"
              }`}
            >
              CONTACT RAYBUILD
            </span>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Let&apos;s discuss your requirement.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Use the enquiry form or direct communication options below.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading title="Contact Information" tone={type} />

              <div className="grid gap-3.5">
                <a
                  href={phoneHref}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-white hover:shadow-sm"
                >
                  <Phone
                    size={18}
                    className="shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{phoneDisplay}</span>
                </a>

                <a
                  href={`mailto:${emailDisplay}`}
                  className="flex items-center gap-3.5 break-all rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-sm"
                >
                  <Mail
                    size={18}
                    className={solar ? "text-amber-600" : "text-sky-700"}
                    aria-hidden="true"
                  />
                  <span>{emailDisplay}</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-white hover:shadow-sm"
                >
                  <WhatsAppIcon size={19} className="shrink-0 text-[#25D366]" />
                  <span>{whatsappDisplay}</span>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-slate-700">
                  <MapPin
                    size={18}
                    className={`mt-0.5 shrink-0 ${solar ? "text-amber-600" : "text-sky-700"}`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                      Registered Office
                    </p>
                    <p className="mt-1 leading-6 text-slate-700">{siteConfig.address}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-slate-700">
                  <FileText
                    size={18}
                    className={`shrink-0 ${solar ? "text-amber-600" : "text-sky-700"}`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                      GST Number
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold tracking-wide text-slate-900">
                      {siteConfig.gstNumber}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <p className="text-xs font-bold tracking-[0.14em] text-slate-500">
                  OFFICE LOCATION
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {siteConfig.address}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  GSTIN: <span className="font-mono text-slate-800">{siteConfig.gstNumber}</span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm sm:p-9">
                <SectionHeading title="Send an Enquiry" tone={type} />
                <LeadForm division={type} formType="Contact Form" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CrossPromotion active={type} />
    </>
  );
}
