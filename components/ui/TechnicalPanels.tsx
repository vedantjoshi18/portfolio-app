"use client";

import { useState } from "react";
import {
    Shield, Brain, Cpu, Layers, GitBranch, Sparkles,
    Activity, MapPin, Clock, Code2, Database, Radio, Wrench,
    ChevronDown, type LucideIcon,
} from "lucide-react";
import type { HighlightIcon } from "@/lib/data";

export const ICON_MAP: Record<HighlightIcon, LucideIcon> = {
    shield: Shield,
    brain: Brain,
    cpu: Cpu,
    layers: Layers,
    "git-branch": GitBranch,
    sparkles: Sparkles,
    activity: Activity,
    "map-pin": MapPin,
    clock: Clock,
    code: Code2,
    database: Database,
    radio: Radio,
    wrench: Wrench,
};

export function PipelinePanel({ steps, label }: { steps: string[]; label: string }) {
    const [open, setOpen] = useState(true);
    return (
        <div className="rounded-xl overflow-hidden border border-glass-border bg-black/20">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="w-full flex items-center justify-between px-4 py-3 border-b border-glass-border hover:bg-white/5 transition-colors"
            >
                <span className="font-mono text-xs uppercase tracking-wider text-accent-bright">{label}</span>
                <ChevronDown
                    size={15}
                    className={`text-ink-mute transition-transform duration-200 ${open ? "" : "-rotate-90"}`}
                />
            </button>
            {open && (
                <div className="p-4 space-y-1.5">
                    {steps.map((step, i) => (
                        <div key={step}>
                            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 border border-glass-border">
                                <span className="font-mono text-[10px] text-accent-bright opacity-70 shrink-0 w-5">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <span className="text-xs text-ink-dim">{step}</span>
                            </div>
                            {i < steps.length - 1 && (
                                <div className="flex justify-center py-0.5">
                                    <span className="text-accent/40 text-xs">↓</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export function ArchitecturePanel({ layers, label }: { layers: { layer: string; tech: string }[]; label: string }) {
    const [open, setOpen] = useState(true);
    return (
        <div className="rounded-xl overflow-hidden border border-glass-border bg-black/20">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="w-full flex items-center justify-between px-4 py-3 border-b border-glass-border hover:bg-white/5 transition-colors"
            >
                <span className="font-mono text-xs uppercase tracking-wider text-accent-bright">{label}</span>
                <ChevronDown
                    size={15}
                    className={`text-ink-mute transition-transform duration-200 ${open ? "" : "-rotate-90"}`}
                />
            </button>
            {open && (
                <div className="p-4 space-y-2">
                    {layers.map((row, i) => (
                        <div key={row.layer}>
                            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 border border-glass-border">
                                <span className="text-xs font-medium text-ink">{row.layer}</span>
                                <span className="text-xs font-mono text-accent-bright text-right max-w-[55%]">
                                    {row.tech}
                                </span>
                            </div>
                            {i < layers.length - 1 && (
                                <div className="flex justify-center py-0.5">
                                    <span className="text-accent/40 text-xs">↓</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
