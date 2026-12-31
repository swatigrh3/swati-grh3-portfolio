"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, VERIFIED_SOCIALS } from "@/data/social";
import { CopyButton } from "./copy-button";
import { SocialIcon } from "./social-icons";

export function GlobalFooter() {
  return (
    <footer className="relative z-10 border-t border-os-border bg-[#06080c]/90 pb-16">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 py-7 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-os-text">
            <span className="h-2 w-2 rounded-full bg-os-cyan" />
            <span>SWATI GRH3</span>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-os-text-muted">
            Verified Channels Only · No Fabricated Profiles
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {VERIFIED_SOCIALS.map((ch) => (
            <a
              key={ch.id}
              href={ch.url}
              target={ch.isExternal ? "_blank" : undefined}
              rel={ch.isExternal ? "noopener noreferrer" : undefined}
              className="group inline-flex items-center gap-1.5 border border-os-border bg-os-surface px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-os-text-dim transition-colors hover:border-os-cyan/60 hover:text-os-cyan"
            >
              <SocialIcon platform={ch.id} className="h-3.5 w-3.5" />
              <span>{ch.platform}</span>
              {ch.isExternal && <ArrowUpRight className="h-3 w-3 opacity-60" />}
            </a>
          ))}

          <CopyButton
            value={CONTACT_EMAIL}
            label="Copy Email"
            copiedLabel="Email Copied"
            compact
            className="py-1.5"
          />

          <Link
            href="/connect"
            className="inline-flex items-center gap-1 border border-os-cyan/60 bg-os-cyan/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-os-cyan hover:bg-os-cyan hover:text-[#050607]"
          >
            <span>/connect</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
