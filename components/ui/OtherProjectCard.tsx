"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Project } from "@/lib/data";

interface OtherProjectCardProps {
    project: Project;
    index: number;
    onOpen: (project: Project) => void;
}

export default function OtherProjectCard({ project, index, onOpen }: OtherProjectCardProps) {
    const visibleStack = project.stack.slice(0, 5);
    const extraStack = project.stack.length - 5;

    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="group flex flex-col p-6 rounded-2xl border border-glass-border bg-gradient-to-br from-white/5 to-white/0 hover:border-accent/40 transition-all duration-300"
        >
            {/* Header row */}
            <div className="flex items-start justify-between mb-4">
                <span className="font-mono text-4xl font-bold text-ink-mute group-hover:text-accent/40 transition-colors">
                    {project.index}
                </span>
                <div className="flex flex-wrap gap-1.5 justify-end">
                    <span className="px-2.5 py-1 rounded-md border border-glass-border bg-white/5 text-xs text-ink-dim">
                        {project.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-md border border-glass-border bg-white/5 text-xs text-ink-mute">
                        {project.year}
                    </span>
                </div>
            </div>

            {/* Title & tagline */}
            <h3 className="display text-xl text-ink mb-1.5">{project.title}</h3>
            <p className="text-sm text-ink-dim mb-3">{project.tagline}</p>

            {/* Summary */}
            <p className="text-sm text-ink-dim leading-relaxed mb-4 flex-1">{project.summary}</p>

            {/* Key features snippet (first 2) */}
            {project.keyFeatures.length > 0 && (
                <ul className="space-y-1.5 mb-4">
                    {project.keyFeatures.slice(0, 2).map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-ink-dim">
                            <CheckCircle2 size={13} className="mt-0.5 text-accent shrink-0" />
                            <span>{feat}</span>
                        </li>
                    ))}
                </ul>
            )}

            {/* Tech pills */}
            <div className="flex flex-wrap gap-1.5 mb-5">
                {visibleStack.map((tech) => (
                    <span
                        key={tech}
                        className="px-2 py-0.5 rounded font-mono text-[10px] text-ink-mute border border-glass-border bg-white/5"
                    >
                        {tech}
                    </span>
                ))}
                {extraStack > 0 && (
                    <span className="px-2 py-0.5 rounded font-mono text-[10px] text-ink-mute">
                        +{extraStack} more
                    </span>
                )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-2 mt-auto">
                <button
                    onClick={() => onOpen(project)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-glass-border bg-white/5 text-xs font-medium text-ink hover:border-accent/50 hover:text-accent transition-colors"
                >
                    Case Study <ArrowUpRight size={12} />
                </button>
                {project.links.github && (
                    <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-glass-border bg-white/5 text-xs font-medium text-ink hover:border-accent/50 hover:text-accent transition-colors"
                    >
                        <Github size={12} /> GitHub
                    </a>
                )}
                {project.links.live && (
                    <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-glass-border bg-white/5 text-xs font-medium text-ink hover:border-accent/50 hover:text-accent transition-colors"
                    >
                        <ExternalLink size={12} /> Live
                    </a>
                )}
            </div>
        </motion.article>
    );
}
