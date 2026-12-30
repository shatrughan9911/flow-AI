"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/flowData";
import { FlowLogo } from "./FlowLogo";
import { Reveal } from "./MotionPrimitives";

interface ContactSectionProps {
  preselectedService: string;
  prefilledDescription?: string;
}

interface FormState {
  fullName: string;
  businessEmail: string;
  companyName: string;
  serviceRequired: string;
  projectDescription: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES_DATA.map((s) => s.shortTitle),
  "Multiple Services / End-to-End Transformation",
];

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "";
const IS_STATIC_PAGES = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";

export function ContactSection({
  preselectedService,
  prefilledDescription,
}: ContactSectionProps) {
  const prefersReduced = useReducedMotion();

  const [form, setForm] = useState<FormState>({
    fullName: "",
    businessEmail: "",
    companyName: "",
    serviceRequired: preselectedService || SERVICE_OPTIONS[0],
    projectDescription: prefilledDescription || "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [signalConfirmed, setSignalConfirmed] = useState(false);
  const [copiedDetails, setCopiedDetails] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: "success" | "pending" | "static_unavailable" | "error";
    message: string;
    referenceId?: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, serviceRequired: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledDescription) {
      setForm((prev) => ({ ...prev, projectDescription: prefilledDescription }));
    }
  }, [prefilledDescription]);

  // Count completed fields (0..4) to light up nodes on the Signal FLOW AI logo
  const completedNodesCount = useMemo(() => {
    let count = 0;
    if (form.fullName.trim().length >= 2) count += 1;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) count += 1;
    if (form.companyName.trim().length >= 2) count += 1;
    if (form.projectDescription.trim().length >= 15) count += 1;
    return count;
  }, [form.fullName, form.businessEmail, form.companyName, form.projectDescription]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) {
      errors.businessEmail = "Please enter a valid business email address.";
    }
    if (form.companyName.trim().length < 2) {
      errors.companyName = "Please enter your company name.";
    }
    if (!form.serviceRequired.trim()) {
      errors.serviceRequired = "Please select a service.";
    }
    if (form.projectDescription.trim().length < 15) {
      errors.projectDescription =
        "Please provide at least 15 characters describing your needs.";
    }
    return errors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (signalConfirmed) {
      setSignalConfirmed(false);
    }
    if (submitResult?.type === "error") {
      setSubmitResult(null);
    }
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);
    setSignalConfirmed(false);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitResult({
        type: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setSubmitting(true);
    setFieldErrors({});

    // Static hosting (GitHub Pages) without an external endpoint cannot execute /api/contact
    if (IS_STATIC_PAGES && !CONTACT_ENDPOINT) {
      setSubmitting(false);
      setSignalConfirmed(false);
      setSubmitResult({
        type: "static_unavailable",
        message:
          "Enquiry validated. Direct form submission is inactive on static GitHub Pages until a form endpoint is configured — send directly via your email app below or copy your details.",
      });
      return;
    }

    const targetUrl = CONTACT_ENDPOINT || "/api/contact";

    try {
      const response = await fetch(targetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (response.status === 404 || response.status === 405) {
        setSignalConfirmed(false);
        setSubmitResult({
          type: "static_unavailable",
          message:
            "Enquiry validated, but no backend server endpoint is active in this static hosting environment. Send directly via your email app below or configure NEXT_PUBLIC_CONTACT_ENDPOINT.",
        });
        return;
      }

      if (!response.ok || (data && data.ok === false)) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSignalConfirmed(false);
        setSubmitResult({
          type: "error",
          message:
            data?.error ||
            "Unable to submit your enquiry. Please check your details and try again.",
        });
        return;
      }

      const isPendingIntegration =
        data?.integrationStatus === "pending_external_integration";

      setSignalConfirmed(true);
      setSubmitResult({
        type: isPendingIntegration ? "pending" : "success",
        message:
          data?.message ||
          "Thank you. Your project enquiry has been received by FLOW AI.",
        referenceId: data?.id,
      });

      setForm({
        fullName: "",
        businessEmail: "",
        companyName: "",
        serviceRequired: preselectedService || SERVICE_OPTIONS[0],
        projectDescription: "",
      });
    } catch {
      setSignalConfirmed(false);
      setSubmitResult({
        type: "error",
        message:
          "Network error while contacting the enquiry endpoint. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `FLOW AI Enquiry: ${form.serviceRequired || "Automation"} — ${form.companyName || "New Project"}`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${form.fullName}`,
        `Business Email: ${form.businessEmail}`,
        `Company: ${form.companyName}`,
        `Service Required: ${form.serviceRequired}`,
        "",
        "Project Description:",
        form.projectDescription,
      ].join("\n")
    );
    return `mailto:hello@flowai-company.placeholder?subject=${subject}&body=${body}`;
  }, [form]);

  const handleCopyDetails = async () => {
    const text = `Full Name: ${form.fullName}\nBusiness Email: ${form.businessEmail}\nCompany: ${form.companyName}\nService Required: ${form.serviceRequired}\n\nProject Description:\n${form.projectDescription}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDetails(true);
      window.setTimeout(() => setCopiedDetails(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const signalStatusText = submitting
    ? "Sending signal..."
    : signalConfirmed
    ? "Message received"
    : submitResult?.type === "error"
    ? "Delivery paused"
    : `${completedNodesCount}/4 nodes ready`;

  const lineStroke = submitResult?.type === "error"
    ? "#EF4444"
    : submitting
    ? "#F4B400"
    : signalConfirmed || completedNodesCount > 0
    ? "#159B68"
    : "#D5E0D9";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-[#E7ECE9] bg-[#F5F8F6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Direct Contact Details (Placeholders clearly marked) */}
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#159B68] uppercase">
                Contact FLOW AI
              </p>
              <h2
                id="contact-heading"
                className="font-heading mt-3 text-[2rem] leading-[1.14] font-bold tracking-[-0.03em] text-[#17221C] sm:text-[2.45rem]"
              >
                Start a Conversation About Your Operations.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#65736B]">
                Share your manual workflows, software goals, or integration
                challenges. We&apos;ll help scope a clear, practical path forward.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-[#E7ECE9] bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F8F6] text-[#159B68]">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-heading text-[14px] font-semibold text-[#17221C]">
                        Business Email
                      </p>
                      <span className="rounded-full bg-[#F5F8F6] px-2 py-0.5 text-[10px] font-semibold text-[#65736B] uppercase">
                        Placeholder
                      </span>
                    </div>
                    <p className="mt-1 text-[13.5px] text-[#65736B] break-all">
                      hello@flowai-company.placeholder
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#E7ECE9] bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F8F6] text-[#159B68]">
                    <Phone className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-heading text-[14px] font-semibold text-[#17221C]">
                        Phone Number
                      </p>
                      <span className="rounded-full bg-[#F5F8F6] px-2 py-0.5 text-[10px] font-semibold text-[#65736B] uppercase">
                        Placeholder
                      </span>
                    </div>
                    <p className="mt-1 text-[13.5px] text-[#65736B]">
                      +00 000 000 0000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#E7ECE9] bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F8F6] text-[#159B68]">
                    <MessageCircle className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-heading text-[14px] font-semibold text-[#17221C]">
                        WhatsApp Business
                      </p>
                      <span className="rounded-full bg-[#F5F8F6] px-2 py-0.5 text-[10px] font-semibold text-[#65736B] uppercase">
                        Placeholder
                      </span>
                    </div>
                    <p className="mt-1 text-[13.5px] text-[#65736B]">
                      WhatsApp consultation line pending official number
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Signal to FLOW AI + Validated Contact Form */}
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              {/* Mobile: Signal logo above form with short vertical circuit line. Desktop (md+): small FLOW AI logo beside form joined by horizontal circuit line */}
              <div className="flex flex-col md:flex-row-reverse md:items-center">
                {/* Signal to FLOW AI Receiver Node */}
                <div className="flex flex-col items-center">
                  <div
                    className={`flex flex-col items-center rounded-2xl border bg-white px-5 py-4 text-center transition-all duration-200 md:w-[164px] ${
                      submitting
                        ? "border-[#F4B400] shadow-[0_14px_30px_-14px_rgba(244,180,0,0.38)]"
                        : signalConfirmed
                        ? "border-[#159B68] shadow-[0_14px_30px_-14px_rgba(21,155,104,0.35)]"
                        : submitResult?.type === "error"
                        ? "border-red-300"
                        : "border-[#E7ECE9]"
                    }`}
                  >
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-[#65736B] uppercase">
                      Signal to FLOW AI
                    </span>

                    <div className="my-3">
                      <FlowLogo
                        size="lg"
                        hideWordmark
                        continuousGear={!signalConfirmed}
                        litNodesCount={signalConfirmed ? 4 : completedNodesCount}
                        spinning={submitting}
                        confirmed={signalConfirmed}
                      />
                    </div>

                    <p
                      aria-live="polite"
                      className={`font-heading text-[12px] font-semibold ${
                        signalConfirmed
                          ? "text-[#159B68]"
                          : submitting
                          ? "text-[#B58322]"
                          : submitResult?.type === "error"
                          ? "text-red-600"
                          : "text-[#17221C]"
                      }`}
                    >
                      {signalStatusText}
                    </p>
                  </div>

                  {/* Mobile Short Vertical Circuit Line */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 40"
                    className="h-10 w-6 md:hidden"
                    fill="none"
                  >
                    <path
                      d="M12 40 V0"
                      stroke={lineStroke}
                      strokeWidth="2"
                      strokeDasharray={submitting ? "none" : "4 4"}
                    />
                    {submitting && !prefersReduced && (
                      <circle r="4" fill="#F4B400">
                        <animateMotion
                          dur="0.7s"
                          repeatCount="indefinite"
                          path="M12 40 V0"
                        />
                      </circle>
                    )}
                  </svg>
                </div>

                {/* Desktop Horizontal Circuit Line Joining Form to Logo */}
                <div
                  aria-hidden="true"
                  className="hidden shrink-0 items-center justify-center md:flex"
                >
                  <svg viewBox="0 0 56 24" className="h-6 w-14" fill="none">
                    <path
                      d="M0 12 H56"
                      stroke={lineStroke}
                      strokeWidth="2"
                      strokeDasharray={submitting ? "none" : "4 4"}
                    />
                    <circle cx="4" cy="12" r="3" fill={lineStroke} />
                    <circle cx="52" cy="12" r="3" fill={lineStroke} />
                    {submitting && !prefersReduced && (
                      <circle r="4.2" fill="#F4B400">
                        <animateMotion
                          dur="0.75s"
                          repeatCount="indefinite"
                          path="M0 12 H56"
                        />
                      </circle>
                    )}
                  </svg>
                </div>

                {/* Validated Form */}
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="min-w-0 flex-1 rounded-3xl border border-[#E7ECE9] bg-white p-6 shadow-[0_24px_50px_-28px_rgba(23,34,28,0.12)] sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7ECE9] pb-5">
                    <div>
                      <h3 className="font-heading text-[1.25rem] font-bold text-[#17221C]">
                        Project &amp; Automation Enquiry
                      </h3>
                      <p className="mt-1 text-[13px] text-[#65736B]">
                        Tell us what process or digital system you want to improve.
                      </p>
                    </div>
                    <span className="rounded-full border border-[#B9E8D1] bg-[#F5F8F6] px-3 py-1 text-[11px] font-semibold text-[#159B68]">
                      Validated Intake
                    </span>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[13px] font-semibold text-[#17221C]"
                      >
                        Full name <span className="text-[#159B68]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Alex Morgan"
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        className={`mt-2 w-full rounded-xl border bg-[#F5F8F6]/50 px-4 py-3 text-[14.5px] text-[#17221C] placeholder-[#65736B]/60 transition-colors focus:bg-white ${
                          fieldErrors.fullName
                            ? "border-red-500"
                            : "border-[#E7ECE9] focus:border-[#159B68]"
                        }`}
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Business Email */}
                    <div>
                      <label
                        htmlFor="businessEmail"
                        className="block text-[13px] font-semibold text-[#17221C]"
                      >
                        Business email <span className="text-[#159B68]">*</span>
                      </label>
                      <input
                        id="businessEmail"
                        name="businessEmail"
                        type="email"
                        required
                        value={form.businessEmail}
                        onChange={handleChange}
                        placeholder="alex@company.com"
                        aria-invalid={Boolean(fieldErrors.businessEmail)}
                        className={`mt-2 w-full rounded-xl border bg-[#F5F8F6]/50 px-4 py-3 text-[14.5px] text-[#17221C] placeholder-[#65736B]/60 transition-colors focus:bg-white ${
                          fieldErrors.businessEmail
                            ? "border-red-500"
                            : "border-[#E7ECE9] focus:border-[#159B68]"
                        }`}
                      />
                      {fieldErrors.businessEmail && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {fieldErrors.businessEmail}
                        </p>
                      )}
                    </div>

                    {/* Company Name */}
                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-[13px] font-semibold text-[#17221C]"
                      >
                        Company name <span className="text-[#159B68]">*</span>
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="Northstar Operations Ltd"
                        aria-invalid={Boolean(fieldErrors.companyName)}
                        className={`mt-2 w-full rounded-xl border bg-[#F5F8F6]/50 px-4 py-3 text-[14.5px] text-[#17221C] placeholder-[#65736B]/60 transition-colors focus:bg-white ${
                          fieldErrors.companyName
                            ? "border-red-500"
                            : "border-[#E7ECE9] focus:border-[#159B68]"
                        }`}
                      />
                      {fieldErrors.companyName && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {fieldErrors.companyName}
                        </p>
                      )}
                    </div>

                    {/* Service Required */}
                    <div>
                      <label
                        htmlFor="serviceRequired"
                        className="block text-[13px] font-semibold text-[#17221C]"
                      >
                        Service required <span className="text-[#159B68]">*</span>
                      </label>
                      <select
                        id="serviceRequired"
                        name="serviceRequired"
                        value={form.serviceRequired}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.serviceRequired)}
                        className={`mt-2 w-full rounded-xl border bg-[#F5F8F6]/50 px-4 py-3 text-[14.5px] text-[#17221C] transition-colors focus:bg-white ${
                          fieldErrors.serviceRequired
                            ? "border-red-500"
                            : "border-[#E7ECE9] focus:border-[#159B68]"
                        }`}
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.serviceRequired && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {fieldErrors.serviceRequired}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="mt-5">
                    <label
                      htmlFor="projectDescription"
                      className="block text-[13px] font-semibold text-[#17221C]"
                    >
                      Project description <span className="text-[#159B68]">*</span>
                    </label>
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      rows={4}
                      required
                      value={form.projectDescription}
                      onChange={handleChange}
                      placeholder="Briefly describe your current workflow, repetitive tasks, or the custom digital solution you would like to build..."
                      aria-invalid={Boolean(fieldErrors.projectDescription)}
                      className={`mt-2 w-full rounded-xl border bg-[#F5F8F6]/50 px-4 py-3 text-[14.5px] text-[#17221C] placeholder-[#65736B]/60 transition-colors focus:bg-white ${
                        fieldErrors.projectDescription
                          ? "border-red-500"
                          : "border-[#E7ECE9] focus:border-[#159B68]"
                      }`}
                    />
                    {fieldErrors.projectDescription && (
                      <p className="mt-1.5 text-[12px] text-red-600">
                        {fieldErrors.projectDescription}
                      </p>
                    )}
                  </div>

                  {/* Honest Status Feedback */}
                  {submitResult && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`mt-5 flex items-start gap-3 rounded-2xl border p-4 text-[13.5px] leading-relaxed ${
                        submitResult.type === "error"
                          ? "border-red-200 bg-red-50 text-red-800"
                          : submitResult.type === "pending" ||
                            submitResult.type === "static_unavailable"
                          ? "border-amber-200 bg-amber-50/80 text-[#17221C]"
                          : "border-[#B9E8D1] bg-[#F5F8F6] text-[#17221C]"
                      }`}
                    >
                      {submitResult.type === "error" ||
                      submitResult.type === "static_unavailable" ? (
                        <AlertCircle
                          className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                            submitResult.type === "error"
                              ? "text-red-600"
                              : "text-amber-600"
                          }`}
                        />
                      ) : (
                        <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#159B68]" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{submitResult.message}</p>
                        {submitResult.type === "pending" && (
                          <p className="mt-1 text-[12px] text-[#65736B]">
                            Status: Saved to local server intake queue (
                            <code>/api/contact</code>) — configure{" "}
                            <code>FLOW_CONTACT_WEBHOOK_URL</code> to enable live
                            email/CRM dispatch.
                          </p>
                        )}
                        {submitResult.type === "static_unavailable" && (
                          <div className="mt-3 flex flex-wrap items-center gap-2.5">
                            <a
                              href={mailtoHref}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#159B68] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#118257]"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Open Email Draft</span>
                            </a>
                            <button
                              type="button"
                              onClick={handleCopyDetails}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E6DC] bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[#17221C] transition-colors hover:border-[#159B68]"
                            >
                              {copiedDetails ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[#159B68]" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5 text-[#159B68]" />
                                  <span>Copy Details</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-[12px] text-[#65736B]">
                      {CONTACT_ENDPOINT ? (
                        <>
                          Connected via{" "}
                          <span className="font-medium text-[#17221C]">
                            External Form Endpoint
                          </span>
                        </>
                      ) : IS_STATIC_PAGES ? (
                        <>
                          Static export mode — set{" "}
                          <span className="font-medium text-[#17221C]">
                            NEXT_PUBLIC_CONTACT_ENDPOINT
                          </span>{" "}
                          for direct cloud delivery
                        </>
                      ) : (
                        <>
                          Server-validated via{" "}
                          <span className="font-medium text-[#17221C]">
                            /api/contact
                          </span>
                        </>
                      )}
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-emerald-gradient inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[14.5px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Submitting Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit enquiry</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
