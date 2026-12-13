"use client";

import { motion } from "framer-motion";
import { Compass, Sparkles, Radar } from "lucide-react";
import TerminalWindow from "../ui/TerminalWindow";
import SectionHeading from "../ui/SectionHeading";
import { about, profile } from "@/lib/data";
import { cardIn, reveal, revealStagger, viewportOnce } from "@/lib/motion";

export default function About() {
    return (
        <section id="about" className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 md:py-32 md:px-10">
            <SectionHeading
                index="04"
                id="about"
                title="Built by shipping."
                lede="Not a list of adjectives — a record of things that had to work for real people."
            />

            {/* Editorial story lede */}
            <motion.div
                variants={revealStagger(0.12)}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="mb-16 max-w-3xl space-y-6"
            >
                {about.story.map((paragraph) => (
                    <motion.p
                        key={paragraph.slice(0, 24)}
                        variants={reveal}
                        className="text-xl leading-relaxed text-ink-dim md:text-2xl"
                    >
                        {paragraph}
                    </motion.p>
                ))}
            </motion.div>

            {/* Storytelling bento */}
            <motion.div
                variants={revealStagger(0.1)}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="grid grid-cols-1 gap-4 md:grid-cols-3"
            >
                {/* Identity terminal */}
                <motion.div variants={cardIn} className="md:col-span-2">
                    <TerminalWindow title={`vedant@${profile.social.githubUser}:~`} className="h-full">
                        <div className="space-y-5 text-sm md:text-base">
                            {about.terminal.map((line) => (
                                <div key={line.key}>
                                    <p className="flex gap-2 text-ink-mute">
                                        <span className="select-none text-terminal-green">➜</span>
                                        <span className="text-accent-bright">~</span>
                                        <span className="text-ink">{line.key}</span>
                                    </p>
                                    <p className="mt-1 pl-6 text-ink-dim">{line.value}</p>
                                </div>
                            ))}
                            <p className="animate-pulse text-terminal-green">_</p>
                        </div>
                    </TerminalWindow>
                </motion.div>

                {/* Currently exploring */}
                <motion.div
                    variants={cardIn}
                    className="glass glass-hover flex flex-col rounded-2xl p-7"
                >
                    <Radar className="mb-4 h-5 w-5 text-accent-bright" />
                    <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">
                        {about.currentFocus.title}
                    </h3>
                    <ul className="space-y-3">
                        {about.currentFocus.items.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm text-ink-dim">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-bright" />
                                {item}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-auto pt-6 font-mono text-xs text-terminal-green">
                        status: always learning
                    </p>
                </motion.div>

                {/* Engineering philosophy */}
                <motion.div
                    variants={cardIn}
                    className="glass glass-hover rounded-2xl p-7 md:col-span-2"
                >
                    <Compass className="mb-4 h-5 w-5 text-accent-bright" />
                    <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">
                        {about.philosophy.title}
                    </h3>
                    <div className="grid gap-6 sm:grid-cols-3">
                        {about.philosophy.points.map((point) => (
                            <div key={point.name}>
                                <p className="mb-2 font-medium text-ink">{point.name}</p>
                                <p className="text-sm leading-relaxed text-ink-mute">{point.detail}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Off the clock */}
                <motion.div variants={cardIn} className="glass glass-hover rounded-2xl p-7">
                    <Sparkles className="mb-4 h-5 w-5 text-accent-bright" />
                    <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">
                        Off the clock
                    </h3>
                    <ul className="space-y-3">
                        {about.funFacts.map((fact) => (
                            <li key={fact} className="text-sm leading-relaxed text-ink-dim">
                                {fact}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </motion.div>
        </section>
    );
}
