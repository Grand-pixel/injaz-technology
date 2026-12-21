"use client";

import { useState } from "react";
import {
  MessageCircle,
  Mail,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl, getMailtoUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";

type InquiryCategory =
  | "Machine Hire"
  | "Equipment Purchase"
  | "Procedure Inquiry";

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

const INQUIRY_OPTIONS: {
  key: InquiryCategory;
  desc: string;
}[] = [
  { key: "Machine Hire", desc: "Scheduled theatre rental & fibres" },
  { key: "Equipment Purchase", desc: "Buy M2 1470nm or distribute" },
  { key: "Procedure Inquiry", desc: "Specialty guidance & bookings" },
];

export function ContactForm() {
  const [category, setCategory] = useState<InquiryCategory>("Machine Hire");
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!phone.trim() && !email.trim()) {
      next.contact = "Please provide a phone/WhatsApp number or email address.";
    } else if (
      email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      next.contact = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please include a brief summary of your inquiry (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildPayload = () => {
    const lines = [
      `Inquiry Category: ${category}`,
      `Full Name: ${name.trim()}`,
      organization.trim() ? `Hospital / Clinic: ${organization.trim()}` : null,
      phone.trim() ? `Phone / WhatsApp: ${phone.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      "",
      "Message:",
      message.trim(),
    ].filter((line): line is string => line !== null);

    return lines.join("\n");
  };

  const handleSubmitVia = (channel: "whatsapp" | "email") => {
    setStatusMessage(null);
    if (!validate()) return;

    const payload = buildPayload();

    if (channel === "whatsapp") {
      const url = getWhatsAppUrl(
        `Hello Injaz Technology Limited,\n\n${payload}`
      );
      window.open(url, "_blank", "noopener,noreferrer");
      setStatusMessage(
        "WhatsApp chat opened with your inquiry details pre-filled."
      );
    } else {
      const subject = `[${category}] Inquiry from ${name.trim()} — Injaz Technology Website`;
      const mailto = getMailtoUrl(subject, payload);
      window.location.href = mailto;
      setStatusMessage(
        `Your email client has been prepared to send to ${COMPANY.email}.`
      );
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-border-clinical shadow-[0_18px_48px_-20px_rgba(6,26,64,0.14)] overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-laser via-steel to-navy" />
      <div className="p-6 sm:p-9">
        <h2 className="text-2xl font-extrabold text-navy tracking-tight">
          Send an Inquiry
        </h2>
        <p className="text-sm text-charcoal mt-1.5 mb-6">
          Choose your inquiry category below, complete the details, and send instantly via WhatsApp or Email.
        </p>

        {/* Split Inquiry Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-7" role="group" aria-label="Inquiry Category">
          {INQUIRY_OPTIONS.map((opt) => {
            const active = category === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setCategory(opt.key)}
                className={cn(
                  "text-left rounded-xl border px-3.5 py-3 transition-all",
                  active
                    ? "bg-navy text-white border-navy shadow-sm"
                    : "bg-slate-soft/65 text-navy border-border-clinical hover:border-steel/60"
                )}
              >
                <span className="block text-xs font-bold">{opt.key}</span>
                <span
                  className={cn(
                    "block text-[11px] mt-0.5 leading-snug",
                    active ? "text-white/75" : "text-charcoal"
                  )}
                >
                  {opt.desc}
                </span>
              </button>
            );
          })}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmitVia("whatsapp");
          }}
          noValidate
          className="space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
              >
                Full Name <span className="text-laser">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                }}
                placeholder="Dr. / Mr. / Ms. Name"
                className={cn(
                  "w-full rounded-lg border px-3.5 py-2.5 text-sm text-navy bg-slate-soft/50 focus:bg-white focus:outline-none focus:ring-2",
                  errors.name
                    ? "border-laser focus:ring-laser/20"
                    : "border-border-clinical focus:border-steel focus:ring-steel/20"
                )}
              />
              {errors.name && (
                <p className="mt-1 flex items-center gap-1 text-xs text-laser font-medium">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-org"
                className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
              >
                Hospital / Clinic (Optional)
              </label>
              <input
                id="contact-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Facility or practice name"
                className="w-full rounded-lg border border-border-clinical px-3.5 py-2.5 text-sm text-navy bg-slate-soft/50 focus:bg-white focus:border-steel focus:outline-none focus:ring-2 focus:ring-steel/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-phone"
                className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
              >
                Phone / WhatsApp
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.contact)
                    setErrors((p) => ({ ...p, contact: undefined }));
                }}
                placeholder="+254 7XX XXX XXX"
                className="w-full rounded-lg border border-border-clinical px-3.5 py-2.5 text-sm text-navy bg-slate-soft/50 focus:bg-white focus:border-steel focus:outline-none focus:ring-2 focus:ring-steel/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.contact)
                    setErrors((p) => ({ ...p, contact: undefined }));
                }}
                placeholder="name@hospital.co.ke"
                className="w-full rounded-lg border border-border-clinical px-3.5 py-2.5 text-sm text-navy bg-slate-soft/50 focus:bg-white focus:border-steel focus:outline-none focus:ring-2 focus:ring-steel/20"
              />
            </div>
          </div>
          {errors.contact && (
            <p className="-mt-3 flex items-center gap-1 text-xs text-laser font-medium">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.contact}
            </p>
          )}

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
            >
              Details &amp; Requirements <span className="text-laser">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message)
                  setErrors((p) => ({ ...p, message: undefined }));
              }}
              placeholder="Tell us about your preferred date, procedure specialty, accessory requirements, or facility location..."
              className={cn(
                "w-full rounded-lg border px-3.5 py-2.5 text-sm text-navy bg-slate-soft/50 focus:bg-white focus:outline-none focus:ring-2",
                errors.message
                  ? "border-laser focus:ring-laser/20"
                  : "border-border-clinical focus:border-steel focus:ring-steel/20"
              )}
            />
            {errors.message && (
              <p className="mt-1 flex items-center gap-1 text-xs text-laser font-medium">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.message}
              </p>
            )}
          </div>

          {statusMessage && (
            <div className="flex items-start gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-laser px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-laser-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Submit via WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => handleSubmitVia("email")}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3.5 text-sm font-bold text-white hover:bg-steel transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>Send via Email</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
