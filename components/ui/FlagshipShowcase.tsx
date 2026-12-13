"use client";

import ProjectPreview from "./ProjectPreview";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight, Activity } from "lucide-react";
import type { Project } from "@/lib/data";
import { ICON_MAP, PipelinePanel, ArchitecturePanel } from "@/components/ui/TechnicalPanels";

interface FlagshipShowcaseProps {
    projects: Project[];
    onOpen: (project: Project) => void;
}

export default function FlagshipShowcase({ projects, onOpen }: FlagshipShowcaseProps) {
    const [activeId, setActiveId] = useState(projects[0]?.id ?? "");
    const active = projects.find((p) => p.id === activeId) ?? projects[0];

    if (!active) return null;

    return (
        <div>
            {/* Tab switcher */}
            <div className="flex flex-wrap gap-2 mb-6">
                {projects.map((p) => (
                    <button
                        key={p.id}
                        aria-pressed={activeId === p.id}
                        onClick={() => setActiveId(p.id)}
                        className="relative px-4 py-2 rounded-full text-sm font-mono transition-colors duration-200"
                    >
                        {activeId === p.id && (
                            <motion.span
                                layoutId="activeFlagshipTab"
                                className="absolute inset-0 rounded-full bg-accent/20 border border-accent/50"
                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            />
                        )}
                        <span className={`relative z-10 ${activeId === p.id ? "text-accent-bright" : "text-ink-dim hover:text-ink"}`}>
                            {p.index} · {p.title}
                        </span>
                    </button>
                ))}
            </div>

            {/* Showcase card */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="relative rounded-2xl overflow-hidden border border-glass-border bg-gradient-to-br from-white/5 to-white/0"
                >
                    {/* Glow accent */}
                    <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-accent/10 blur-3xl pointer-events-none" aria-hidden />

                    <div className="relative p-6 md:p-10">
                        {/* Top telemetry bar */}
                        <div className="flex flex-wrap items-center gap-3 mb-5">
                            <span className="font-mono text-sm font-bold text-accent">{active.index}</span>
                            <span className="px-2.5 py-1 rounded-md bg-accent/10 border border-accent/30 text-accent text-xs font-medium">
                                FLAGSHIP PROJECT
                            </span>
                            <span className="px-2.5 py-1 rounded-md border border-glass-border bg-white/5 text-xs text-ink-dim">
                                {active.category}
                            </span>
                            <span className="px-2.5 py-1 rounded-md border border-glass-border bg-white/5 text-xs text-ink-mute">
                                {active.year}
                            </span>
                        </div>

                        {/* Title & tagline */}
                        <h3 className="display text-3xl md:text-4xl text-ink mb-2">{active.title}</h3>
                        <p className="text-ink-dim text-base md:text-lg mb-6">{active.tagline}</p>

                        {/* Long description */}
                        <p className="text-ink-dim text-sm md:text-base leading-relaxed mb-8 max-w-3xl">
                            {active.longDescription}
                        </p>

                        {/* Actions */}
                        <div className="mb-6 flex flex-wrap items-center gap-3">
                            <button
                                onClick={() => onOpen(active)}
                                className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-black text-sm font-semibold hover:bg-accent-bright transition-colors"
                            >
                                View Case Study
                                <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </button>
                            {active.links.github && (
                                <a
                                    href={active.links.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-glass-border bg-white/5 text-sm font-medium text-ink hover:border-accent/50 hover:text-accent transition-colors"
                                >
                                    <Github size={15} /> View on GitHub
                                </a>
                            )}
                            {active.links.live && (
                                <a
                                    href={active.links.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-glass-border bg-white/5 text-sm font-medium text-ink hover:border-accent/50 hover:text-accent transition-colors"
                                >
                                    <ExternalLink size={15} /> Live Demo
                                </a>
                            )}
                        </div>

                        <div className="mb-8 max-w-3xl"><ProjectPreview project={active} /></div>
                        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                            {active.highlights.map((h) => {
                                const Icon = ICON_MAP[h.icon] ?? Activity;
                                return (
                                    <div
                                        key={h.title}
                                        className="p-4 rounded-xl border border-glass-border bg-white/5 hover:border-accent/40 transition-colors"
                                    >
                                        <div className="h-9 w-9 rounded-lg border border-glass-border bg-black/30 flex items-center justify-center text-accent mb-3">
                                            <Icon size={16} />
                                        </div>
                                        <h4 className="font-semibold text-ink text-sm mb-1">{h.title}</h4>
                                        <p className="text-xs text-ink-dim leading-relaxed">{h.desc}</p>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Pipeline + Architecture panels */}
                        <div className="hidden lg:grid lg:grid-cols-2 gap-4 mb-8">
                            <PipelinePanel
                                steps={active.pipeline}
                                label={active.pipelineLabel ?? "Pipeline"}
                            />
                            <ArchitecturePanel
                                layers={active.architecture}
                                label={active.architectureLabel ?? "Architecture"}
                            />
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 mb-8">
                            {active.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-2 py-0.5 rounded font-mono text-[10px] text-ink-mute border border-glass-border bg-white/5"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
