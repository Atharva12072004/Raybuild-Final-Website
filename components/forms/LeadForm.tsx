"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useRef, useState } from "react";

type Division = "group" | "solar" | "construction";

interface LeadFormProps {
  division: Division;
  formType?: string;
  defaultService?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

export default function LeadForm({
  division,
  formType = "Contact Form",
  defaultService = "",
  onSuccess,
  compact = false,
}: LeadFormProps) {
  const pathname = usePathname();
  const isGroup = division === "group";
  const isSolar = division === "solar";
  const isConstruction = division === "construction";

  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const startedAtRef = useRef<number>(Date.now());
  const inFlightRef = useRef<boolean>(false);

  const inputVariantClass = isConstruction
    ? "rb-input rb-input-construction"
    : isGroup
      ? "rb-input rb-input-group"
      : "rb-input";

  const buttonVariantClass = isSolar
    ? "btn btn-solar"
    : isConstruction
      ? "btn btn-construction"
      : "btn btn-primary";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlightRef.current || isSubmitting) return;

    setError("");

    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());

    const customerName = String(raw.customer_name || "").trim();
    const contactNumber = String(raw.contact_number || "").trim();
    const email = String(raw.email || "").trim();

    if (customerName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[+]?[\d\s()-]{8,18}$/.test(contactNumber)) {
      setError("Please enter a valid contact number (e.g. +91 9876543210).");
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    inFlightRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...raw,
          division,
          source_page: pathname || "/",
          form_type: formType,
          form_started_at: startedAtRef.current,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        throw new Error(
          result.error || "We could not submit your enquiry. Please call or WhatsApp us."
        );
      }

      form.reset();
      startedAtRef.current = Date.now();

      if (onSuccess) {
        onSuccess();
      } else {
        setSent(true);
      }
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : "We could not submit your enquiry. Please call or WhatsApp us.";
      setError(message);
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-slate-900"
        role="status"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900">Thank You!</h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">
              Your enquiry has been received. Our team will review your requirement and contact you
              shortly.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {!isGroup && (
                <Link className={buttonVariantClass} href={`/${division}/thank-you`}>
                  <span>Continue</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setSent(false)}
                className="btn btn-secondary"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  const options = isGroup
    ? [
        "Raybuild Solar Enquiry",
        "Raybuild Construction Enquiry",
        "Integrated Solar + Construction Project",
        "General Business Enquiry",
      ]
    : isSolar
      ? [
          "Residential Rooftop",
          "C&I Setup",
          "Solar Pumps",
          "Highmast Infrastructure",
          "Solar Street Lights",
          "Solar Highmast Maintenance",
        ]
      : [
          "New Construction",
          "Repair & Retrofit",
          "Waterproofing",
          "Land Development",
          "Plot Erection",
          "Road Construction",
          "Industrial Flooring",
          "Water & Utility Infrastructure",
        ];

  return (
    <form className="mt-4" onSubmit={submit} noValidate>
      {/* Hidden honeypot field for spam protection */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        <label htmlFor={`company-website-${division}-${formType}`}>Company Website</label>
        <input
          id={`company-website-${division}-${formType}`}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          suppressHydrationWarning
        />
      </div>

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
        <label className="grid gap-1.5 text-xs font-semibold text-slate-700">
          <span>Name *</span>
          <input
            name="customer_name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={inputVariantClass}
            required
            disabled={isSubmitting}
            suppressHydrationWarning
          />
        </label>

        <label className="grid gap-1.5 text-xs font-semibold text-slate-700">
          <span>Contact *</span>
          <input
            name="contact_number"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 98765 43210"
            className={inputVariantClass}
            required
            disabled={isSubmitting}
            suppressHydrationWarning
          />
        </label>

        {isGroup ? (
          <>
            <label className="grid gap-1.5 text-xs font-semibold text-slate-700">
              <span>Email Address *</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                className={inputVariantClass}
                required
                disabled={isSubmitting}
                suppressHydrationWarning
              />
            </label>

            <label className="grid gap-1.5 text-xs font-semibold text-slate-700">
              <span>Division / Service Interest</span>
              <select
                name="service_type"
                defaultValue={defaultService || options[0]}
                className={inputVariantClass}
                disabled={isSubmitting}
                suppressHydrationWarning
              >
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5 text-xs font-semibold text-slate-700 sm:col-span-2">
              <span>Message *</span>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your project, location, and requirements..."
                className={`${inputVariantClass} min-h-[104px] resize-y`}
                required
                disabled={isSubmitting}
                suppressHydrationWarning
              />
            </label>
          </>
        ) : (
          <>
            <label className="grid gap-1.5 text-xs font-semibold text-slate-700">
              <span>{isSolar ? "Location / City *" : "Project Site Location *"}</span>
              <input
                name="location"
                type="text"
                autoComplete="address-level2"
                placeholder={isSolar ? "e.g. Mumbai, Pune, Raigad" : "e.g. Navi Mumbai, Indore"}
                className={inputVariantClass}
                required
                disabled={isSubmitting}
                suppressHydrationWarning
              />
            </label>

            <label className="grid gap-1.5 text-xs font-semibold text-slate-700">
              <span>Email Address (Optional)</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={inputVariantClass}
                disabled={isSubmitting}
                suppressHydrationWarning
              />
            </label>

            {isSolar ? (
              <>
                <label className="grid gap-1.5 text-xs font-semibold text-slate-700">
                  <span>Average Monthly Bill (₹) *</span>
                  <input
                    name="monthly_bill"
                    type="number"
                    min="0"
                    inputMode="numeric"
                    placeholder="e.g. 4500"
                    className={`${inputVariantClass} tabular-nums`}
                    required
                    disabled={isSubmitting}
                    suppressHydrationWarning
                  />
                </label>

                <label className="grid gap-1.5 text-xs font-semibold text-slate-700">
                  <span>Roof Space (sq. ft.) *</span>
                  <input
                    name="roof_space"
                    type="number"
                    min="0"
                    inputMode="numeric"
                    placeholder="e.g. 600"
                    className={`${inputVariantClass} tabular-nums`}
                    required
                    disabled={isSubmitting}
                    suppressHydrationWarning
                  />
                </label>
              </>
            ) : (
              <label className="grid gap-1.5 text-xs font-semibold text-slate-700 sm:col-span-2">
                <span>Total Area / Plot Size (sq. ft.) *</span>
                <input
                  name="project_area"
                  type="number"
                  min="0"
                  inputMode="numeric"
                  placeholder="e.g. 2500"
                  className={`${inputVariantClass} tabular-nums`}
                  required
                  disabled={isSubmitting}
                  suppressHydrationWarning
                />
              </label>
            )}

            <label className="grid gap-1.5 text-xs font-semibold text-slate-700 sm:col-span-2">
              <span>{isSolar ? "Solar Requirement *" : "Project Requirement *"}</span>
              <select
                name="service_type"
                defaultValue={defaultService || ""}
                className={inputVariantClass}
                required
                disabled={isSubmitting}
                suppressHydrationWarning
              >
                <option value="" disabled>
                  Select an option
                </option>
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            {!compact && (
              <label className="grid gap-1.5 text-xs font-semibold text-slate-700 sm:col-span-2">
                <span>Additional Details (Optional)</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Share any site notes, timeline, or questions..."
                  className={`${inputVariantClass} min-h-[84px] resize-y`}
                  disabled={isSubmitting}
                  suppressHydrationWarning
                />
              </label>
            )}
          </>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <button
        className={`${buttonVariantClass} mt-5 w-full`}
        type="submit"
        disabled={isSubmitting}
        suppressHydrationWarning
      >
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            <span>Submitting Enquiry…</span>
          </>
        ) : (
          <>
            <span>{isGroup ? "Send Enquiry" : "Request a Callback"}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
