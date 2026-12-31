import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="border border-os-coral/50 bg-os-coral/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-os-coral">
        ERROR 404 // ROUTE UNMAPPED
      </div>
      <h1 className="mt-6 font-sans text-4xl font-bold text-os-text">
        Node Not Found
      </h1>
      <p className="mt-3 text-sm text-os-text-dim">
        The requested coordinate does not exist in the SWATI GRH3 system directory.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-os-cyan bg-os-cyan px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#050607]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Core</span>
        </Link>
        <Link
          href="/terminal"
          className="inline-flex items-center gap-2 border border-os-border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-os-text-dim hover:border-os-cyan hover:text-os-cyan"
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>Open CLI</span>
        </Link>
      </div>
    </div>
  );
}
