"use client";

import { useEffect, useRef, useState } from "react";
import {
  FileText,
  ScanSearch,
  Database,
  CheckCircle2,
  Mic,
  ShieldCheck,
  GitBranch,
  Navigation,
  Users,
  Layers,
  Activity,
} from "lucide-react";

export interface RailNode {
  label: string;
  color: string;
  icon:
    | "file"
    | "scan"
    | "db"
    | "check"
    | "mic"
    | "shield"
    | "branch"
    | "nav"
    | "users"
    | "layers"
    | "activity";
}

const ICONS = {
  file: FileText,
  scan: ScanSearch,
  db: Database,
  check: CheckCircle2,
  mic: Mic,
  shield: ShieldCheck,
  branch: GitBranch,
  nav: Navigation,
  users: Users,
  layers: Layers,
  activity: Activity,
};

function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function ParticleRail({
  nodes,
  speed = 0.0042,
}: {
  nodes: RailNode[];
  speed?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [litIndex, setLitIndex] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let raf = 0;
    let progress = 0;
    let lastLit = -1;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const y = 21; // center of 42px square nodes
      const pad = 21;
      const span = Math.max(w - pad * 2, 1);

      // Base hairline track
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(w - pad, y);
      ctx.strokeStyle = "#26292e";
      ctx.lineWidth = 1;
      ctx.stroke();

      if (!prefersReduced) {
        progress = (progress + speed) % 1;

        // Determine active node index
        const count = nodes.length;
        const idx = Math.min(
          count - 1,
          Math.floor(progress * count)
        );
        if (idx !== lastLit) {
          lastLit = idx;
          setLitIndex(idx);
        }

        const color = nodes[idx]?.color ?? "#ff3b30";

        // Draw 2 staggered comet particles along the rail
        for (let p = 0; p < 2; p++) {
          const t = (progress + p * 0.5) % 1;
          const px = pad + t * span;
          const pIdx = Math.min(count - 1, Math.floor(t * count));
          const pColor = nodes[pIdx]?.color ?? color;

          // Comet tail
          const tailLen = 52;
          const grad = ctx.createLinearGradient(px - tailLen, y, px, y);
          grad.addColorStop(0, hexToRgba(pColor, 0));
          grad.addColorStop(1, hexToRgba(pColor, 0.95));

          ctx.beginPath();
          ctx.moveTo(Math.max(pad, px - tailLen), y);
          ctx.lineTo(px, y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.stroke();

          // Glowing head
          ctx.beginPath();
          ctx.arc(px, y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.shadowColor = pColor;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [nodes, speed]);

  return (
    <div className="relative w-full">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[44px] w-full"
      />
      <div className="relative z-10 flex items-start justify-between gap-2">
        {nodes.map((node, idx) => {
          const Icon = ICONS[node.icon];
          const isLit = litIndex === idx;
          return (
            <div
              key={node.label}
              className="flex flex-col items-center text-center"
            >
              <div
                className={`rail-node flex h-[42px] w-[42px] items-center justify-center text-[#9da3ab] ${
                  isLit ? "lit" : ""
                }`}
                style={{ "--node-color": node.color } as React.CSSProperties}
              >
                <Icon className="h-4 w-4 stroke-[1.5]" />
              </div>
              <span className="mt-2 max-w-[82px] font-mono text-[10px] leading-tight text-[#9da3ab]">
                {node.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
