import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function PageHeader({
  code,
  pathLabel,
  title,
  subtitle,
  accent = "cyan",
  badge,
}: {
  code: string;
  pathLabel: string;
  title: string;
  subtitle: string;
  accent?: "cyan" | "amber" | "coral";
  badge?: string;
}) {
  const accentColor =
    accent === "amber"
      ? "text-os-amber border-os-amber/40 bg-os-amber/10"
      : accent === "coral"
      ? "text-os-coral border-os-coral/40 bg-os-coral/10"
      : "text-os-cyan border-os-cyan/40 bg-os-cyan/10";

  return (
    <div className="border-b border-os-border bg-[#070a0e]/70">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-os-text-muted">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-os-text-dim transition-colors hover:text-os-cyan"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>CORE</span>
            </Link>
            <span>/</span>
            <span className="text-os-cyan">{code}</span>
            <span>/</span>
            <span>{pathLabel}</span>
          </div>
          {badge && (
            <span
              className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${accentColor}`}
            >
              {badge}
            </span>
          )}
        </div>

        <h1 className="mt-5 font-sans text-3xl font-bold tracking-tight text-os-text sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-os-text-dim sm:text-base">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
