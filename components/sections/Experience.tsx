"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences, type ExperienceEntry } from "@/lib/data";
import { EASE, cardIn, revealStagger, viewportOnce } from "@/lib/motion";

function TimelineNode({
    experience,
    isLast,
    expanded,
    onToggle,
}: {
    experience: ExperienceEntry;
    isLast: boolean;
    expanded: boolean;
    onToggle: () => void;
}) {
    return (
        <motion.div variants={cardIn} className="relative flex gap-6 pb-10 md:gap-8">
            {!isLast && (
                <div className="absolute left-[11px] top-8 bottom-0 w-px bg-gradient-to-b from-accent/50 to-transparent" />
            )}

            {/* Node */}
            <div className="relative mt-2 shrink-0">
                <div className="z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-accent bg-background">
                    <span
                        className={`h-2 w-2 rounded-full ${
                            experience.current
                                ? "bg-terminal-green shadow-[0_0_10px_#4ade80]"
                                : "bg-accent shadow-[0_0_10px_#4f8ef7]"
                        }`}
                    />
                </div>
            </div>

            {/* Card */}
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={expanded}
                className="glass glass-hover group flex-1 rounded-2xl p-6 text-left"
            >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold text-ink transition-colors group-hover:text-accent-bright">
                        {experience.org}
                    </h3>
                    <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 font-mono text-xs text-accent-bright">
                        {experience.period}
                    </span>
                </div>
                <p className="mb-1 font-medium text-ink-dim">
                    {experience.role} <span className="text-ink-mute">· {experience.context}</span>
                </p>
                <p className="text-sm leading-relaxed text-ink-mute">{experience.summary}</p>

                <AnimatePresence initial={false}>
                    {expanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            className="overflow-hidden"
                        >
                            <ul className="mt-4 space-y-2 border-t border-glass-border pt-4">
                                {experience.highlights.map((highlight) => (
                                    <li key={highlight} className="flex items-start gap-2 text-sm text-ink-dim">
                                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-bright" />
                                        {highlight}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {experience.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full border border-glass-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-mute"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <span className="mt-3 flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-mute transition-colors group-hover:text-ink-dim">
                    {expanded ? "Collapse" : "Details"}
                    <ChevronDown
                        className={`h-3 w-3 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                    />
                </span>
            </button>
        </motion.div>
    );
}

export default function Experience() {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    return (
        <section id="experience" className="mx-auto max-w-4xl px-6 py-32 md:px-10">
            <SectionHeading
                index="04"
                id="experience"
                title="Where I show up."
                lede="Leadership and community roles that taught me to run things — teams, events, rooms full of people."
            />

            <motion.div
                variants={revealStagger(0.08)}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="relative"
            >
                {experiences.map((exp, index) => (
                    <TimelineNode
                        key={exp.id}
                        experience={exp}
                        isLast={index === experiences.length - 1}
                        expanded={expandedId === exp.id}
                        onToggle={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                    />
                ))}
            </motion.div>
        </section>
    );
}
