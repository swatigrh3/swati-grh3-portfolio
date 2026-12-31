"use client";

import { useState } from "react";
import type { ArchEdge, ArchNode } from "@/data/universe";
import { cn } from "@/lib/utils";

export function DomainDiagram({
  nodes,
  edges,
  accent,
}: {
  nodes: ArchNode[];
  edges: ArchEdge[];
  accent: "cyan" | "amber" | "coral";
}) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? "");
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  const strokeHex =
    accent === "amber" ? "#f5a623" : accent === "coral" ? "#ff4d5a" : "#00e5c3";

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="os-frame overflow-hidden bg-[#06080b]">
      <div className="flex items-center justify-between border-b border-os-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
        <span>Interactive Architecture Flow</span>
        <span>Click any node to inspect</span>
      </div>

      <div className="relative w-full p-2 sm:p-4">
        <svg viewBox="0 0 800 280" className="h-auto w-full" role="img" aria-label="Architecture flow diagram">
          <defs>
            <marker
              id="arch-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill={strokeHex} opacity="0.85" />
            </marker>
          </defs>

          {/* Subtle grid */}
          {[70, 140, 210].map((y) => (
            <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#161d26" strokeWidth="1" />
          ))}

          {/* Edges */}
          {edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const x1 = (from.x / 100) * 800;
            const y1 = (from.y / 100) * 280;
            const x2 = (to.x / 100) * 800;
            const y2 = (to.y / 100) * 280;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2 - 14;
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#273342"
                  strokeWidth="2"
                />
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={strokeHex}
                  strokeWidth="1.8"
                  strokeDasharray="6 6"
                  className="os-flow-line"
                  markerEnd="url(#arch-arrow)"
                  opacity="0.8"
                />
                {edge.label && (
                  <text
                    x={mx}
                    y={my}
                    fill="#9aa5b1"
                    fontSize="11"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const cx = (node.x / 100) * 800;
            const cy = (node.y / 100) * 280;
            const isActive = node.id === activeId;
            return (
              <g
                key={node.id}
                onClick={() => setActiveId(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setActiveId(node.id);
                }}
              >
                <rect
                  x={cx - 72}
                  y={cy - 34}
                  width="144"
                  height="68"
                  fill={isActive ? "#101820" : "#0a0e14"}
                  stroke={isActive ? strokeHex : "#2a3646"}
                  strokeWidth={isActive ? "2" : "1.2"}
                />
                <rect
                  x={cx - 72}
                  y={cy - 34}
                  width="144"
                  height="4"
                  fill={isActive ? strokeHex : "#1e2630"}
                />
                <text
                  x={cx}
                  y={cy - 2}
                  fill="#eceff2"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  {node.label}
                </text>
                <text
                  x={cx}
                  y={cy + 18}
                  fill={isActive ? strokeHex : "#7f8a96"}
                  fontSize="11"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {activeNode && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-os-border bg-[#090d12] px-4 py-3 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "px-2 py-0.5 text-[10px] uppercase",
                accent === "amber"
                  ? "bg-os-amber/15 text-os-amber"
                  : accent === "coral"
                  ? "bg-os-coral/15 text-os-coral"
                  : "bg-os-cyan/15 text-os-cyan"
              )}
            >
              {activeNode.layer}
            </span>
            <span className="font-semibold text-os-text">{activeNode.label}</span>
          </div>
          <span className="text-os-text-muted">Role: {activeNode.sublabel}</span>
        </div>
      )}
    </div>
  );
}
