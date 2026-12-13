"use client";

import { motion } from "framer-motion";
import {
    Trophy, Cpu, Users, Mic, Medal, Music, Shield, Sparkles,
    type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { achievements, type Achievement } from "@/lib/data";
import { cardIn, revealStagger, viewportOnce } from "@/lib/motion";

const ICONS: Record<Achievement["icon"], LucideIcon> = {
    trophy: Trophy,
    cpu: Cpu,
    users: Users,
    mic: Mic,
    medal: Medal,
    music: Music,
    shield: Shield,
    sparkles: Sparkles,
};

export default function Achievements() {
    return (
        <section id="achievements" className="mx-auto max-w-6xl px-6 py-16 md:py-32 md:px-10">
            <SectionHeading
                index="05"
                id="achievements"
                title="Beyond the editor."
                lede="Committees, stages, courts and competitions — the range matters as much as the code."
            />

            <motion.div
                variants={revealStagger(0.07)}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
            >
                {achievements.map((achievement) => {
                    const Icon = ICONS[achievement.icon];
                    return (
                        <motion.div
                            key={achievement.id}
                            variants={cardIn}
                            className={`glass glass-hover group relative overflow-hidden rounded-2xl p-7 ${achievement.className ?? ""}`}
                        >
                            {/* Quiet spotlight on hover */}
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(400px_circle_at_20%_0%,rgba(79,142,247,0.08),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                            <div className="relative z-10">
                                <div className="mb-5 flex items-center justify-between">
                                    <span className="rounded-xl border border-glass-border bg-black/30 p-2.5">
                                        <Icon className="h-5 w-5 text-accent-bright" />
                                    </span>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-mute">
                                        {achievement.category}
                                    </span>
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-ink">{achievement.title}</h3>
                                <p className="text-sm leading-relaxed text-ink-mute">{achievement.detail}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </section>
    );
}
