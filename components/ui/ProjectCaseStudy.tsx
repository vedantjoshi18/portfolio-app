"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { X, Github, ExternalLink, Target, Lightbulb, TrendingUp, GraduationCap } from "lucide-react";
import type { Project } from "@/lib/data";
import { EASE } from "@/lib/motion";

interface ProjectCaseStudyProps {
    project: Project;
    onClose: () => void;
}

/** Full case-study overlay — each project presented like a product launch. */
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
                <div className="relative h-56 w-full md:h-72">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 896px"
                        className="object-cover opacity-60"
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
                    <div className="absolute bottom-5 left-6 md:left-10">
                        <p className="eyebrow mb-2">
                            [ {project.index} · {project.year} · {project.category} ]
                        </p>
                        <h3 className="display text-4xl text-ink md:text-5xl">{project.title}</h3>
                    </div>
                </div>

                <div className="p-6 md:p-10">
                    <p className="mb-10 max-w-2xl text-lg leading-relaxed text-ink-dim">
                        {project.summary}
                    </p>

                    {/* Problem → Solution → Impact */}
                    <div className="mb-10 grid gap-6 md:grid-cols-3">
                        {chapters.map((chapter) => (
                            <div key={chapter.label} className="glass rounded-2xl p-6">
                                <chapter.icon className="mb-3 h-5 w-5 text-accent-bright" />
                                <h4 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">
                                    {chapter.label}
                                </h4>
                                <p className="text-sm leading-relaxed text-ink-dim">{chapter.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* Metrics */}
                    <div className="mb-10 flex flex-wrap gap-8 border-y border-glass-border py-6">
                        {project.metrics.map((metric) => (
                            <div key={metric.label}>
                                <p className="display text-2xl text-accent-bright">{metric.value}</p>
                                <p className="mt-1 text-sm text-ink-mute">{metric.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Stack */}
                    <div className="mb-10">
                        <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">
                            Architecture & stack
                        </h4>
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
                    <div className="mb-10 flex gap-4 rounded-2xl border border-accent/20 bg-accent/5 p-6">
                        <GraduationCap className="h-5 w-5 shrink-0 text-accent-bright" />
                        <div>
                            <h4 className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">
                                What it taught me
                            </h4>
                            <p className="text-sm leading-relaxed text-ink-dim">{project.lessons}</p>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap gap-3">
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
