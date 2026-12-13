"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillDomains, learningRoadmap, projects, type Skill } from "@/lib/data";
import { EASE } from "@/lib/motion";

const projectTitle = (id: string) => projects.find((p) => p.id === id)?.title ?? id;

/** Five-segment proficiency meter. */
function LevelMeter({ level, hue }: { level: number; hue: string }) {
    return (
        <div className="flex gap-1" role="meter" aria-valuenow={level} aria-valuemin={1} aria-valuemax={5} aria-label={`Proficiency ${level} of 5`}>
            {[1, 2, 3, 4, 5].map((step) => (
                <span
                    key={step}
                    className="h-1.5 w-5 rounded-full transition-colors"
                    style={{ backgroundColor: step <= level ? hue : "rgba(244,246,251,0.1)" }}
                />
            ))}
        </div>
    );
}

/** Radial constellation for one domain — hub center, skills orbiting. */
function Constellation({
    skills,
    hue,
    label,
    active,
    onSelect,
}: {
    skills: readonly Skill[];
    hue: string;
    label: string;
    active: Skill | null;
    onSelect: (skill: Skill) => void;
}) {
    const nodes = useMemo(() => {
        const cx = 50;
        const cy = 50;
        const r = 36;
        return skills.map((skill, i) => {
            // Slight radius variation keeps the orbit organic, not mechanical
            const angle = (i / skills.length) * Math.PI * 2 - Math.PI / 2;
            const radius = r + (i % 2 === 0 ? 0 : 6);
            return {
                skill,
                x: cx + radius * Math.cos(angle),
                y: cy + radius * Math.sin(angle),
            };
        });
    }, [skills]);

    return (
        <div className="relative hidden aspect-square w-full max-w-lg md:block">
            {/* Connection lines */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                {nodes.map((node, i) => (
                    <motion.line
                        key={node.skill.name}
                        x1="50"
                        y1="50"
                        x2={node.x}
                        y2={node.y}
                        stroke={hue}
                        strokeWidth={active?.name === node.skill.name ? 0.5 : 0.2}
                        strokeOpacity={active?.name === node.skill.name ? 0.9 : 0.35}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.7, delay: i * 0.05, ease: EASE }}
                    />
                ))}
                <circle cx="50" cy="50" r="1.2" fill={hue} />
                <circle cx="50" cy="50" r="3" fill="none" stroke={hue} strokeOpacity="0.3" strokeWidth="0.3">
                    <animate attributeName="r" values="3;4.5;3" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="stroke-opacity" values="0.3;0.05;0.3" dur="3s" repeatCount="indefinite" />
                </circle>
            </svg>

            {/* Hub label */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pt-8 text-center">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-mute">{label}</span>
            </div>

            {/* Skill nodes */}
            {nodes.map((node, i) => {
                const isActive = active?.name === node.skill.name;
                return (
                    <motion.button
                        key={node.skill.name}
                        type="button"
                        onMouseEnter={() => onSelect(node.skill)}
                        onFocus={() => onSelect(node.skill)}
                        onClick={() => onSelect(node.skill)}
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.15 + i * 0.05, ease: EASE }}
                        style={{
                            left: `${node.x}%`,
                            top: `${node.y}%`,
                            // Hue-tinted fill only on the active node
                            backgroundColor: isActive ? hue : undefined,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-xs backdrop-blur transition-all duration-300 ${
                            isActive
                                ? "scale-110 border-transparent text-black"
                                : "border-glass-border bg-black/40 text-ink-dim hover:text-ink"
                        }`}
                    >
                        {node.skill.name}
                        {node.skill.learning && (
                            <span className="ml-1.5 text-[9px] opacity-70">↗</span>
                        )}
                    </motion.button>
                );
            })}
        </div>
    );
}

export default function Skills() {
    const [domainId, setDomainId] = useState(skillDomains[0].id);
    const domain = skillDomains.find((d) => d.id === domainId)!;
    const [activeSkill, setActiveSkill] = useState<Skill | null>(domain.skills[0]);

    const selectDomain = (id: string) => {
        setDomainId(id);
        const next = skillDomains.find((d) => d.id === id)!;
        setActiveSkill(next.skills[0]);
    };

    return (
        <section id="skills" className="mx-auto max-w-6xl px-6 py-16 md:py-32 md:px-10">
            <SectionHeading
                index="03"
                id="skills"
                title="The ecosystem."
                lede="Not a wall of badges — each skill mapped to the level I actually work at and the projects it shipped in."
            />

            {/* Domain selector */}
            <div className="mb-12 flex flex-wrap gap-2 rounded-2xl border border-glass-border bg-glass-bg p-1.5 backdrop-blur-md md:inline-flex">
                {skillDomains.map((d) => (
                    <button
                        key={d.id}
                        onClick={() => selectDomain(d.id)}
                        className={`relative rounded-xl px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                            domainId === d.id ? "text-ink" : "text-ink-mute hover:text-ink"
                        }`}
                    >
                        {domainId === d.id && (
                            <motion.span
                                layoutId="active-domain"
                                className="absolute inset-0 rounded-xl border border-glass-border bg-white/5"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: d.hue }} />
                            {d.label}
                        </span>
                    </button>
                ))}
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(280px,380px)]">
                {/* Constellation (desktop) */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={domain.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex justify-center"
                    >
                        <Constellation
                            skills={domain.skills}
                            hue={domain.hue}
                            label={domain.label}
                            active={activeSkill}
                            onSelect={setActiveSkill}
                        />
                        {/* Mobile fallback — clean tappable list */}
                        <div className="grid w-full grid-cols-2 gap-3 md:hidden">
                            {domain.skills.map((skill) => (
                                <button
                                    key={skill.name}
                                    onClick={() => setActiveSkill(skill)}
                                    className={`rounded-xl border p-3 text-left font-mono text-xs transition-colors ${
                                        activeSkill?.name === skill.name
                                            ? "border-accent/50 bg-accent/10 text-ink"
                                            : "border-glass-border bg-glass-bg text-ink-dim"
                                    }`}
                                >
                                    {skill.name}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Detail panel */}
                <div className="glass min-h-[220px] rounded-2xl p-7">
                    <AnimatePresence mode="wait">
                        {activeSkill && (
                            <motion.div
                                key={activeSkill.name}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25, ease: EASE }}
                            >
                                <p className="eyebrow mb-3">[ {domain.label} ]</p>
                                <h3 className="display mb-4 text-3xl text-ink">{activeSkill.name}</h3>
                                <div className="mb-5">
                                    <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-mute">
                                        Working level
                                    </p>
                                    <LevelMeter level={activeSkill.level} hue={domain.hue} />
                                </div>
                                {activeSkill.projects.length > 0 ? (
                                    <div>
                                        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-mute">
                                            Shipped in
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {activeSkill.projects.map((id) => (
                                                <span
                                                    key={id}
                                                    className="rounded-full border border-glass-border px-3 py-1 font-mono text-xs text-ink-dim"
                                                >
                                                    {projectTitle(id)}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-sm text-ink-mute">
                                        {activeSkill.learning
                                            ? "Actively learning — next on the roadmap to ship with."
                                            : "Used across coursework and experiments."}
                                    </p>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Learning roadmap */}
            <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-glass-border pt-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-mute">
                    Learning roadmap →
                </span>
                {learningRoadmap.map((item) => (
                    <span key={item} className="flex items-center gap-2 text-sm text-ink-dim">
                        <span className="h-1 w-1 rounded-full bg-terminal-green" />
                        {item}
                    </span>
                ))}
            </div>
        </section>
    );
}
