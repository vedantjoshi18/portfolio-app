"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
    X, Github, ExternalLink, Target, Lightbulb, TrendingUp, GraduationCap,
    CheckCircle2, ChevronDown,
    Shield, Brain, Cpu, Layers, GitBranch, Sparkles,
    Activity, MapPin, Clock, Code2, Database, Radio, Wrench,
    type LucideIcon,
} from "lucide-react";
import type { Project, HighlightIcon } from "@/lib/data";
import { EASE } from "@/lib/motion";

interface ProjectCaseStudyProps {
    project: Project;
    onClose: () => void;
}

const ICON_MAP: Record<HighlightIcon, LucideIcon> = {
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

function PipelinePanel({ steps, label }: { steps: string[]; label: string }) {
    const [open, setOpen] = useState(true);
    return (
        <div className="rounded-xl overflow-hidden border border-glass-border bg-black/20">
            <button
                onClick={() => setOpen((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-3 border-b border-glass-border hover:bg-white/5 transition-colors"
            >
                <span className="font-mono text-xs uppercase tracking-wider text-accent-bright">{label}</span>
                <ChevronDown size={15} className={`text-ink-mute transition-transform duration-200 ${open ? "" : "-rotate-90"}`} />
            </button>
            {open && (
                <div className="p-4 space-y-1.5">
                    {steps.map((step, i) => (
                        <div key={step}>
                            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 border border-glass-border">
                                <span className="font-mono text-[10px] text-accent-bright opacity-70 shrink-0 w-5">{String(i + 1).padStart(2, "0")}</span>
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

function ArchitecturePanel({ layers, label }: { layers: { layer: string; tech: string }[]; label: string }) {
    const [open, setOpen] = useState(true);
    return (
        <div className="rounded-xl overflow-hidden border border-glass-border bg-black/20">
            <button
                onClick={() => setOpen((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-3 border-b border-glass-border hover:bg-white/5 transition-colors"
            >
                <span className="font-mono text-xs uppercase tracking-wider text-accent-bright">{label}</span>
                <ChevronDown size={15} className={`text-ink-mute transition-transform duration-200 ${open ? "" : "-rotate-90"}`} />
            </button>
            {open && (
                <div className="p-4 space-y-2">
                    {layers.map((row, i) => (
                        <div key={row.layer}>
                            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 border border-glass-border">
                                <span className="text-xs font-medium text-ink">{row.layer}</span>
                                <span className="text-xs font-mono text-accent-bright text-right max-w-[55%]">{row.tech}</span>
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

export default function ProjectCaseStudy({ project, onClose }: ProjectCaseStudyProps) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    const chapters = [
        { icon: Target, label: "Problem", text: project.problem },
        { icon: Lightbulb, label: "Solution", text: project.solution },
        { icon: TrendingUp, label: "Impact", text: project.impact },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
        >
            <motion.article
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{ duration: 0.45, ease: EASE }}
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent
                className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-glass-border bg-[#07070f] shadow-2xl scrollbar-hide"
            >
                {/* Header visual */}
                <div className="relative h-48 w-full md:h-64">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 896px"
                        className="object-cover opacity-50"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07070f] via-transparent to-transparent" />
                    <button
                        onClick={onClose}
                        aria-label="Close case study"
                        className="absolute right-4 top-4 rounded-full border border-glass-border bg-black/50 p-2 text-ink-dim backdrop-blur transition-colors hover:bg-white/10 hover:text-ink"
                    >
                        <X className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-4 left-6 md:left-8">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="font-mono text-sm font-bold text-accent">{project.index}</span>
                            {project.flagship && (
                                <span className="px-2 py-0.5 rounded-md bg-accent/10 border border-accent/30 text-accent text-xs font-medium">
                                    FLAGSHIP
                                </span>
                            )}
                            <span className="eyebrow text-xs text-ink-dim">{project.category} · {project.year}</span>
                        </div>
                        <h3 className="display text-3xl text-ink md:text-4xl">{project.title}</h3>
                        <p className="text-ink-dim text-sm mt-1">{project.tagline}</p>
                    </div>
                </div>

                <div className="p-6 md:p-10 space-y-10">
                    {/* Overview */}
                    <p className="text-base leading-relaxed text-ink-dim">{project.longDescription}</p>

                    {/* Problem → Solution → Impact */}
                    <div>
                        <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">Engineering Narrative</h4>
                        <div className="grid gap-4 md:grid-cols-3">
                            {chapters.map((chapter) => (
                                <div key={chapter.label} className="glass rounded-2xl p-5">
                                    <chapter.icon className="mb-3 h-5 w-5 text-accent-bright" />
                                    <h5 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">{chapter.label}</h5>
                                    <p className="text-sm leading-relaxed text-ink-dim">{chapter.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Key Features */}
                    {project.keyFeatures.length > 0 && (
                        <div>
                            <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">Key Capabilities</h4>
                            <ul className="grid sm:grid-cols-2 gap-2">
                                {project.keyFeatures.map((feat) => (
                                    <li key={feat} className="flex items-start gap-2.5 text-sm text-ink-dim">
                                        <CheckCircle2 size={15} className="mt-0.5 text-accent shrink-0" />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Technical Highlights */}
                    {project.highlights.length > 0 && (
                        <div>
                            <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">Technical Highlights</h4>
                            <div className="grid sm:grid-cols-2 gap-3">
                                {project.highlights.map((h) => {
                                    const Icon = ICON_MAP[h.icon] ?? Activity;
                                    return (
                                        <div key={h.title} className="flex gap-3 p-4 rounded-xl border border-glass-border bg-white/5">
                                            <div className="h-9 w-9 rounded-lg border border-glass-border bg-black/30 flex items-center justify-center text-accent shrink-0">
                                                <Icon size={16} />
                                            </div>
                                            <div>
                                                <h5 className="text-sm font-semibold text-ink mb-1">{h.title}</h5>
                                                <p className="text-xs text-ink-dim leading-relaxed">{h.desc}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Pipeline + Architecture */}
                    <div>
                        <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">Architecture & Data Flow</h4>
                        <div className="grid lg:grid-cols-2 gap-4">
                            <PipelinePanel
                                steps={project.pipeline}
                                label={project.pipelineLabel ?? "Pipeline"}
                            />
                            <ArchitecturePanel
                                layers={project.architecture}
                                label={project.architectureLabel ?? "Architecture"}
                            />
                        </div>
                    </div>

                    {/* Metrics */}
                    <div className="flex flex-wrap gap-8 border-y border-glass-border py-6">
                        {project.metrics.map((metric) => (
                            <div key={metric.label}>
                                <p className="display text-2xl text-accent-bright">{metric.value}</p>
                                <p className="mt-1 text-sm text-ink-mute">{metric.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Stack */}
                    <div>
                        <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">Full Stack</h4>
                        <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-glass-border bg-glass-bg px-3 py-1.5 font-mono text-xs text-ink-dim"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Lessons */}
                    <div className="flex gap-4 rounded-2xl border border-accent/20 bg-accent/5 p-5">
                        <GraduationCap className="h-5 w-5 shrink-0 text-accent-bright" />
                        <div>
                            <h4 className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">What it taught me</h4>
                            <p className="text-sm leading-relaxed text-ink-dim">{project.lessons}</p>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap gap-3 pt-2 border-t border-glass-border">
                        {project.links.github && (
                            <a
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
                            >
                                <Github className="h-4 w-4" /> View source
                            </a>
                        )}
                        {project.links.live && (
                            <a
                                href={project.links.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-full border border-glass-border px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-white/10"
                            >
                                <ExternalLink className="h-4 w-4" /> Live demo
                            </a>
                        )}
                    </div>
                </div>
            </motion.article>
        </motion.div>
    );
}
