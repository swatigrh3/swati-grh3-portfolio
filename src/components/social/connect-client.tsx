"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  CONNECT_COPY,
  CONTACT_EMAIL,
  VERIFIED_SOCIALS,
} from "@/data/social";
import { cn } from "@/lib/utils";
import { CopyButton } from "./copy-button";
import { GitHubLivePanel } from "./github-live-panel";
import { SocialIcon } from "./social-icons";
import { SocialNetworkMap } from "./social-network-map";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ConnectClient() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const linkedin = VERIFIED_SOCIALS.find((s) => s.id === "linkedin")!;
  const github = VERIFIED_SOCIALS.find((s) => s.id === "github")!;
  const instagram = VERIFIED_SOCIALS.find((s) => s.id === "instagram")!;

  const validateClient = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errs.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errs.subject = "Please enter a subject (at least 3 characters).";
    }
    if (form.message.trim().length < 10) {
      errs.message = "Please enter a message (at least 10 characters).";
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validateClient();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setStatus("error");
      setFeedback("Please review the highlighted fields before transmitting.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setFeedback(
          data?.error ||
            `Delivery failed (HTTP ${res.status}). Please email ${CONTACT_EMAIL} directly.`
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message confirmed and sent successfully.");
      setFieldErrors({});
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setFeedback(
        `Unable to reach the mail server. Please email ${CONTACT_EMAIL} directly.`
      );
    }
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-14 px-4 py-10 sm:px-6">
      {/* Interactive Network Topology Hub */}
      <SocialNetworkMap />

      {/* Contact Form + Direct Channels */}
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Secure Contact Form */}
        <div className="os-frame p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-os-border pb-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-os-cyan">
                TRANSMISSION FORM {"//"} RESEND API
              </div>
              <h2 className="mt-1 font-sans text-2xl font-bold text-os-text">
                {CONNECT_COPY.headline}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 border border-os-cyan/40 bg-os-cyan/10 px-2.5 py-1 font-mono text-[10px] text-os-cyan">
              <ShieldCheck className="h-3.5 w-3.5" />
              SERVER-VERIFIED
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-os-text-dim">
            {CONNECT_COPY.supportingText}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {/* Hidden honeypot against automated bots */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={(e) => updateField("website", e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="connect-name"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted"
                >
                  Name *
                </label>
                <input
                  id="connect-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.name)}
                  placeholder="Your name"
                  className={cn(
                    "w-full border bg-os-bg px-3.5 py-2.5 font-mono text-xs text-os-text placeholder:text-os-text-muted/60 focus:outline-none",
                    fieldErrors.name
                      ? "border-os-coral focus:border-os-coral"
                      : "border-os-border focus:border-os-cyan"
                  )}
                />
                {fieldErrors.name && (
                  <p className="mt-1 font-mono text-[10px] text-os-coral">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="connect-email"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted"
                >
                  Email *
                </label>
                <input
                  id="connect-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.email)}
                  placeholder="you@domain.com"
                  className={cn(
                    "w-full border bg-os-bg px-3.5 py-2.5 font-mono text-xs text-os-text placeholder:text-os-text-muted/60 focus:outline-none",
                    fieldErrors.email
                      ? "border-os-coral focus:border-os-coral"
                      : "border-os-border focus:border-os-cyan"
                  )}
                />
                {fieldErrors.email && (
                  <p className="mt-1 font-mono text-[10px] text-os-coral">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="connect-subject"
                className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted"
              >
                Subject *
              </label>
              <input
                id="connect-subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => updateField("subject", e.target.value)}
                aria-invalid={Boolean(fieldErrors.subject)}
                placeholder="Collaboration, speaking invite, project idea..."
                className={cn(
                  "w-full border bg-os-bg px-3.5 py-2.5 font-mono text-xs text-os-text placeholder:text-os-text-muted/60 focus:outline-none",
                  fieldErrors.subject
                    ? "border-os-coral focus:border-os-coral"
                    : "border-os-border focus:border-os-cyan"
                )}
              />
              {fieldErrors.subject && (
                <p className="mt-1 font-mono text-[10px] text-os-coral">
                  {fieldErrors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="connect-message"
                className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted"
              >
                Message *
              </label>
              <textarea
                id="connect-message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                aria-invalid={Boolean(fieldErrors.message)}
                placeholder="Tell me what you're building or would like to discuss..."
                className={cn(
                  "w-full resize-y border bg-os-bg px-3.5 py-2.5 font-mono text-xs leading-relaxed text-os-text placeholder:text-os-text-muted/60 focus:outline-none",
                  fieldErrors.message
                    ? "border-os-coral focus:border-os-coral"
                    : "border-os-border focus:border-os-cyan"
                )}
              />
              {fieldErrors.message && (
                <p className="mt-1 font-mono text-[10px] text-os-coral">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {/* Honest Status Feedback */}
            {status === "success" && (
              <div
                role="status"
                className="flex items-start gap-2.5 border border-os-cyan/60 bg-os-cyan/10 px-4 py-3 font-mono text-xs text-os-cyan"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="flex items-start gap-2.5 border border-os-coral/50 bg-os-coral/10 px-4 py-3 font-mono text-xs text-os-coral"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 border border-os-cyan bg-os-cyan px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#050607] transition-colors hover:bg-[#33f0d3] disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
              <span className="font-mono text-[10px] text-os-text-muted">
                No fake confirmations · Backend-verified delivery
              </span>
            </div>
          </form>
        </div>

        {/* Direct Channel Sidebar */}
        <aside className="space-y-4">
          <div className="border border-os-border bg-os-surface p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-os-cyan">
              Direct Email Endpoint
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-3 block break-all font-mono text-sm font-semibold text-os-text hover:text-os-cyan"
            >
              {CONTACT_EMAIL}
            </a>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 border border-os-cyan bg-os-cyan/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-os-cyan hover:bg-os-cyan hover:text-[#050607]"
              >
                <SocialIcon platform="email" className="h-3.5 w-3.5" />
                <span>Open Mail App</span>
              </a>
              <CopyButton
                value={CONTACT_EMAIL}
                label="Copy Email"
                copiedLabel="Email Copied"
              />
            </div>
          </div>

          {/* LinkedIn Professional Card */}
          <div className="border border-os-border bg-os-surface p-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-os-cyan">
                <SocialIcon platform="linkedin" className="h-4 w-4" />
                <span>LinkedIn</span>
              </span>
              <span className="font-mono text-[10px] text-os-text-muted">
                {linkedin.handle}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-os-text-dim">
              {linkedin.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-os-border-strong bg-os-bg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-os-text hover:border-os-cyan hover:text-os-cyan"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <CopyButton value={linkedin.copyValue} label="Copy URL" compact className="py-1.5" />
            </div>
          </div>

          {/* Instagram Creative Identity Card */}
          <div className="border border-os-border bg-os-surface p-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-os-amber">
                <SocialIcon platform="instagram" className="h-4 w-4" />
                <span>Instagram</span>
              </span>
              <span className="font-mono text-[10px] text-os-text-muted">
                {instagram.handle}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-os-text-dim">
              {instagram.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-os-amber/50 bg-os-amber/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-os-amber hover:bg-os-amber hover:text-[#050607]"
              >
                <span>Open Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <CopyButton value={instagram.copyValue} label="Copy URL" compact className="py-1.5" />
            </div>
          </div>

          {/* Quick GitHub link note */}
          <div className="flex items-center justify-between border border-os-border bg-[#070a0e] px-4 py-3 font-mono text-[11px]">
            <span className="text-os-text-muted">GitHub: {github.handle}</span>
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-os-cyan hover:underline"
            >
              <span>Inspect Profile</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </aside>
      </section>

      {/* Live GitHub REST API Section */}
      <GitHubLivePanel />
    </div>
  );
}
