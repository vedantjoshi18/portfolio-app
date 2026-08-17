"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowDown, FileText } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { profile, heroStats, heroTech } from "@/lib/data";
import { EASE, lineReveal, reveal, revealStagger } from "@/lib/motion";

/** Rotates through focus areas with a crossfade + blur. */
function RotatingFocus() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(
            () => setIndex((i) => (i + 1) % profile.focusAreas.length),
            2800,
        );
        return () => clearInterval(id);
    }, []);

    return (
        <span className="relative inline-grid">
            {/* Invisible sizer — reserves width of the longest phrase */}
            <span className="invisible col-start-1 row-start-1 whitespace-nowrap">
                {profile.focusAreas.reduce((a, b) => (a.length >= b.length ? a : b), "")}
            </span>
            <AnimatePresence mode="wait">
                <motion.span
                    key={index}
                    initial={{ opacity: 0, filter: "blur(8px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, filter: "blur(8px)" }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="col-start-1 row-start-1 whitespace-nowrap text-ink"
                >
                    {profile.focusAreas[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}

export default function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 md:px-16 lg:px-24"
        >
            {/* Ambient wash — one blue family only */}
            <div className="absolute inset-0 -z-10 aurora" />
            <div className="absolute left-1/4 top-1/4 -z-10 h-80 w-80 rounded-full bg-accent/15 blur-[120px] animate-blob" />
            <div className="absolute bottom-1/4 right-1/5 -z-10 h-72 w-72 rounded-full bg-accent-indigo/10 blur-[110px] animate-blob animation-delay-2000" />

            <motion.div
                variants={revealStagger(0.12, 0.15)}
                initial="hidden"
                animate="show"
                className="mx-auto w-full max-w-6xl"
            >
                {/* Live availability */}
                <motion.div variants={reveal} className="mb-8 flex items-center gap-4">
                    <a
                        href="#contact"
                        className="group inline-flex items-center gap-2.5 rounded-full glass px-4 py-2 text-xs font-mono tracking-wide text-ink-dim transition-colors hover:text-ink"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="h-2 w-2 rounded-full bg-terminal-green animate-pulse-dot" />
                        </span>
                        {profile.availability.status}
                        <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                </motion.div>

                {/* Telemetry eyebrow */}
                <motion.p variants={reveal} className="eyebrow mb-6">
                    [ {profile.education.degree} · {profile.education.honors} · {profile.education.elective} ]
                </motion.p>

                {/* Masked-line display headline */}
                <h1 className="display display-hero mb-8 text-ink">
                    <span className="block overflow-hidden pb-[0.08em]">
                        <motion.span variants={lineReveal} className="block">
                            Vedant
                        </motion.span>
                    </span>
                    <span className="block overflow-hidden pb-[0.08em]">
                        <motion.span
                            variants={lineReveal}
                            className="block bg-gradient-to-r from-accent-bright to-accent-indigo bg-clip-text text-transparent"
                        >
                            Joshi
                        </motion.span>
                    </span>
                </h1>

                {/* Dynamic subtitle */}
                <motion.p
                    variants={reveal}
                    className="mb-4 max-w-2xl text-xl leading-relaxed text-ink-dim md:text-2xl"
                >
                    I design and ship <RotatingFocus /> — from the database schema to the last easing curve.
                </motion.p>

                <motion.p variants={reveal} className="mb-10 max-w-xl text-base leading-relaxed text-ink-mute">
                    Engineering student at {profile.education.institution} who treats every project
                    like a product: real users, real constraints, owned end to end.
                </motion.p>

                {/* CTA hierarchy */}
                <motion.div variants={reveal} className="mb-14 flex flex-wrap items-center gap-4">
                    <a href="#projects" aria-label="View selected projects">
                        <MagneticButton className="group relative overflow-hidden rounded-full bg-ink px-8 py-4 font-medium text-black transition-transform hover:scale-[1.03]">
                            <span className="relative z-10 flex items-center gap-2">
                                View the work
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </span>
                        </MagneticButton>
                    </a>
                    <a href={profile.resumeUrl} download aria-label="Download resume as PDF">
                        <MagneticButton className="rounded-full border border-glass-border bg-glass-bg px-8 py-4 font-medium text-ink backdrop-blur-sm transition-colors hover:bg-white/10">
                            <span className="flex items-center gap-2">
                                <FileText className="h-4 w-4" />
                                Resume
                            </span>
                        </MagneticButton>
                    </a>
                    <a
                        href="#contact"
                        className="px-2 py-4 font-mono text-sm text-ink-mute underline-offset-4 transition-colors hover:text-accent-bright hover:underline"
                    >
                        or say hello →
                    </a>
                </motion.div>

                {/* Stats + current stack strip */}
                <motion.div
                    variants={reveal}
                    className="flex flex-wrap items-end justify-between gap-8 border-t border-glass-border pt-8"
                >
                    <div className="flex flex-wrap gap-10">
                        {heroStats.map((stat) => (
                            <div key={stat.label}>
                                <p className="display text-3xl text-ink">{stat.value}</p>
                                <p className="mt-1 text-sm text-ink-dim">{stat.label}</p>
                                <p className="font-mono text-xs text-ink-mute">{stat.detail}</p>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-col items-start gap-2 md:items-end">
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-mute">
                            current stack
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {heroTech.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-glass-border px-3 py-1 font-mono text-xs text-ink-dim"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Scroll cue */}
            <motion.a
                href="#about"
                aria-label="Scroll to about section"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-mute transition-colors hover:text-ink"
            >
                <motion.span
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    className="block"
                >
                    <ArrowDown className="h-5 w-5" />
                </motion.span>
            </motion.a>
        </section>
    );
}
