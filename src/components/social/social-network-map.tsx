"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { VERIFIED_SOCIALS, type SocialPlatformId } from "@/data/social";
import { cn } from "@/lib/utils";
import { CopyButton } from "./copy-button";
import { SocialIcon } from "./social-icons";

const NODE_POS: Record<SocialPlatformId, { x: number; y: number }> = {
  github: { x: 145, y: 74 },
  linkedin: { x: 655, y: 74 },
  instagram: { x: 145, y: 216 },
  email: { x: 655, y: 216 },
};

export function SocialNetworkMap() {
  const [hovered, setHovered] = useState<SocialPlatformId | null>(null);
  const center = { x: 400, y: 145 };

  return (
    <div className="os-frame overflow-hidden bg-[#06080b]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-os-border bg-[#090d12] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-os-cyan">SIGNAL TOPOLOGY // 4 VERIFIED ENDPOINTS</span>
        <span className="text-os-text-muted">Hover or select any node</span>
      </div>

      {/* Animated Network Connections SVG (desktop/tablet) */}
      <div className="hidden p-4 md:block">
        <svg
          viewBox="0 0 800 290"
          className="h-auto w-full"
          role="img"
          aria-label="Network diagram linking SWATI GRH3 core to GitHub, LinkedIn, Instagram, and Email"
        >
          {/* Concentric telemetry rings */}
          <circle cx={center.x} cy={center.y} r="72" fill="none" stroke="#18222e" strokeWidth="1" />
          <circle cx={center.x} cy={center.y} r="126" fill="none" stroke="#141c26" strokeWidth="1" strokeDasharray="4 6" />

          {/* Edges */}
          {VERIFIED_SOCIALS.map((ch) => {
            const p = NODE_POS[ch.id];
            const isActive = hovered === ch.id;
            const stroke = ch.accent === "amber" ? "#f5a623" : "#00e5c3";
            return (
              <g key={`edge-${ch.id}`}>
                <line
                  x1={center.x}
                  y1={center.y}
                  x2={p.x}
                  y2={p.y}
                  stroke={isActive ? stroke : "#24303e"}
                  strokeWidth={isActive ? "2.4" : "1.2"}
                />
                <line
                  x1={center.x}
                  y1={center.y}
                  x2={p.x}
                  y2={p.y}
                  stroke={stroke}
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                  className="os-flow-line"
                  opacity={isActive ? 1 : hovered ? 0.18 : 0.65}
                />
              </g>
            );
          })}

          {/* Core Identity Node */}
          <g>
            <rect
              x={center.x - 74}
              y={center.y - 32}
              width="148"
              height="64"
              fill="#0b1117"
              stroke="#00e5c3"
              strokeWidth="1.8"
            />
            <text
              x={center.x}
              y={center.y - 4}
              fill="#eceff2"
              fontSize="14"
              fontWeight="700"
              fontFamily="monospace"
              textAnchor="middle"
            >
              SWATI GRH3
            </text>
            <text
              x={center.x}
              y={center.y + 16}
              fill="#00e5c3"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="middle"
            >
              IDENTITY CORE
            </text>
          </g>

          {/* 4 Endpoint Nodes */}
          {VERIFIED_SOCIALS.map((ch) => {
            const p = NODE_POS[ch.id];
            const isActive = hovered === ch.id;
            const stroke = ch.accent === "amber" ? "#f5a623" : "#00e5c3";
            return (
              <a
                key={ch.id}
                href={ch.url}
                target={ch.isExternal ? "_blank" : undefined}
                rel={ch.isExternal ? "noopener noreferrer" : undefined}
                onMouseEnter={() => setHovered(ch.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(ch.id)}
                onBlur={() => setHovered(null)}
                aria-label={`${ch.platform}: ${ch.handle}`}
              >
                <rect
                  x={p.x - 102}
                  y={p.y - 30}
                  width="204"
                  height="60"
                  fill={isActive ? "#101822" : "#090d12"}
                  stroke={isActive ? stroke : "#293545"}
                  strokeWidth={isActive ? "2" : "1.2"}
                />
                <rect
                  x={p.x - 102}
                  y={p.y - 30}
                  width="4"
                  height="60"
                  fill={isActive ? stroke : "#1e2630"}
                />
                <text
                  x={p.x - 86}
                  y={p.y - 6}
                  fill="#eceff2"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {ch.platform}
                </text>
                <text
                  x={p.x + 88}
                  y={p.y - 7}
                  fill={stroke}
                  fontSize="9"
                  fontFamily="monospace"
                  textAnchor="end"
                >
                  {ch.code}
                </text>
                <text
                  x={p.x - 86}
                  y={p.y + 14}
                  fill={isActive ? stroke : "#7f8a96"}
                  fontSize="10.5"
                  fontFamily="monospace"
                >
                  {ch.handle}
                </text>
              </a>
            );
          })}
        </svg>
      </div>

      {/* Responsive Interactive Cards Row */}
      <div className="grid gap-3 border-t border-os-border p-4 sm:grid-cols-2 lg:grid-cols-4">
        {VERIFIED_SOCIALS.map((ch) => {
          const active = hovered === ch.id;
          return (
            <div
              key={ch.id}
              onMouseEnter={() => setHovered(ch.id)}
              onMouseLeave={() => setHovered(null)}
              className={cn(
                "group flex flex-col justify-between border bg-os-surface p-4 transition-colors",
                active
                  ? ch.accent === "amber"
                    ? "border-os-amber bg-os-amber/5"
                    : "border-os-cyan bg-os-cyan/5"
                  : "border-os-border hover:border-os-cyan/60"
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center border",
                      ch.accent === "amber"
                        ? "border-os-amber/40 bg-os-amber/10 text-os-amber"
                        : "border-os-cyan/40 bg-os-cyan/10 text-os-cyan"
                    )}
                  >
                    <SocialIcon platform={ch.id} className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-os-text-muted">
                    {ch.code}
                  </span>
                </div>
                <div className="mt-3 font-sans text-base font-semibold text-os-text">
                  {ch.platform}
                </div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-os-cyan">
                  {ch.handle}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-os-border/60 pt-3">
                <a
                  href={ch.url}
                  target={ch.isExternal ? "_blank" : undefined}
                  rel={ch.isExternal ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-os-text-dim hover:text-os-cyan"
                >
                  <span>{ch.isExternal ? "Open" : "Send Mail"}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <CopyButton
                  value={ch.copyValue}
                  label="Copy"
                  copiedLabel="Copied"
                  compact
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
