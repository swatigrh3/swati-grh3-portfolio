import { Camera, Mic, Quote, ShieldAlert, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/os/page-header";
import { HER_UNFILTERED } from "@/data/profile";

export default function SpeakingPage() {
  return (
    <div>
      <PageHeader
        code="02"
        pathLabel="SPEAKING"
        title={HER_UNFILTERED.eventTitle}
        subtitle={`Guest Speaker at ${HER_UNFILTERED.venue} — focused on women empowerment and honest conversations relevant to girls and women.`}
        accent="amber"
        badge="GUEST SPEAKER"
      />

      <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-10 sm:px-6">
        {/* Classification Clarity Notice */}
        <div className="flex items-start gap-3 border border-os-amber/40 bg-os-amber/10 px-4 py-3 font-mono text-xs text-os-amber">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            SEPARATE ENGAGEMENT: {HER_UNFILTERED.classification}. Dedicated speaking experience independent of Rotaract leadership records.
          </span>
        </div>

        {/* Hero Stage Brief */}
        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="os-frame space-y-6 p-7 sm:p-9">
            <div className="inline-flex items-center gap-2 border border-os-amber/40 bg-os-amber/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-os-amber">
              <Mic className="h-3.5 w-3.5" />
              <span>{HER_UNFILTERED.role}</span>
            </div>

            <h2 className="font-sans text-3xl font-bold leading-tight text-os-text sm:text-4xl">
              &ldquo;Her Unfiltered&rdquo;
              <span className="mt-1 block text-lg font-medium text-os-text-dim sm:text-xl">
                {HER_UNFILTERED.venue}
              </span>
            </h2>

            <p className="text-sm leading-relaxed text-os-text-dim sm:text-base">
              {HER_UNFILTERED.summary}
            </p>

            <div className="grid gap-3 border-t border-os-border pt-5 font-mono text-xs sm:grid-cols-2">
              <div className="border border-os-border bg-os-bg p-3.5">
                <div className="text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
                  Event Date
                </div>
                <div className="mt-1 text-os-amber">{HER_UNFILTERED.datePlaceholder}</div>
              </div>
              <div className="border border-os-border bg-os-bg p-3.5">
                <div className="text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
                  Audience Size
                </div>
                <div className="mt-1 text-os-amber">{HER_UNFILTERED.audiencePlaceholder}</div>
              </div>
            </div>
          </div>

          {/* Quote / Highlight Panel */}
          <div className="flex flex-col justify-between border border-os-border bg-os-surface p-7">
            <div>
              <Quote className="h-8 w-8 text-os-amber/70" />
              <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-os-text-muted">
                Authentic Talk Excerpt Slot
              </div>
              <p className="mt-3 font-sans text-xl leading-relaxed text-os-amber/90">
                {HER_UNFILTERED.quotePlaceholder}
              </p>
            </div>
            <div className="mt-8 border-t border-os-border pt-4 font-mono text-[11px] text-os-text-muted">
              THEME // {HER_UNFILTERED.theme}
            </div>
          </div>
        </section>

        {/* Five Speaking Pillars */}
        <section className="space-y-5">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-os-amber">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Session Dimensions</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HER_UNFILTERED.pillars.map((pillar) => (
              <div
                key={pillar.code}
                className="flex flex-col border border-os-border bg-os-surface p-5 transition-colors hover:border-os-amber/60"
              >
                <span className="font-mono text-[10px] text-os-amber">{pillar.code}</span>
                <h3 className="mt-3 font-sans text-lg font-semibold text-os-text">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-os-text-dim">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Authentic Media Slots */}
        <section className="space-y-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-os-text-muted">
            Event Photograph & Media Archive Slots
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {HER_UNFILTERED.mediaSlots.map((slot) => (
              <div
                key={slot}
                className="flex aspect-[4/3] flex-col items-center justify-center gap-2 border border-dashed border-os-border-strong bg-[#070a0e] p-6 text-center"
              >
                <Camera className="h-7 w-7 text-os-amber/60" />
                <span className="font-mono text-[11px] text-os-text-dim">{slot}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
