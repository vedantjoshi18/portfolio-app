"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";

interface ProjectCardProps {
    project: Project;
    onOpen: (project: Project) => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
    const ref = useRef<HTMLButtonElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 });
    const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 });

    // Restrained tilt — depth without seasickness
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            type="button"
            onClick={() => onOpen(project)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            aria-label={`Open case study: ${project.title}`}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="group relative block h-full w-full overflow-hidden rounded-2xl border border-glass-border bg-gradient-to-br from-white/10 to-white/0 text-left transition-shadow duration-500 hover:shadow-2xl hover:shadow-accent/20"
        >
            {/* Visual */}
            <div style={{ transform: "translateZ(40px)" }} className="absolute inset-0">
                {project.image && <Image
                    src={project.image}
                    alt={`${project.title} — ${project.category}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover opacity-50 transition-all duration-700 group-hover:scale-105 group-hover:opacity-35"
                />}
            </div>

            {/* Index + year telemetry */}
            <div
                style={{ transform: "translateZ(60px)" }}
                className="absolute left-5 top-5 flex items-center gap-3 font-mono text-xs text-ink-dim"
            >
                <span className="rounded border border-glass-border bg-black/40 px-2 py-1 backdrop-blur">
                    {project.index}
                </span>
                <span className="opacity-70">{project.year}</span>
            </div>

            {/* Open affordance */}
            <div
                style={{ transform: "translateZ(60px)" }}
                className="absolute right-5 top-5 rounded-full border border-glass-border bg-black/40 p-2 backdrop-blur transition-all duration-300 group-hover:bg-accent group-hover:text-black"
            >
                <ArrowUpRight className="h-4 w-4" />
            </div>

            {/* Content */}
            <div
                style={{ transform: "translateZ(70px)" }}
                className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/95 via-black/75 to-transparent p-6"
            >
                <p className="mb-1 font-mono text-xs uppercase tracking-wider text-accent-bright">
                    {project.category}
                </p>
                <h3 className="display mb-2 text-2xl text-ink transition-colors group-hover:text-accent-bright md:text-3xl">
                    {project.title}
                </h3>
                <p className="mb-3 max-w-md translate-y-3 text-sm leading-relaxed text-ink-dim opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {project.summary}
                </p>
                <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full border border-glass-border bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-ink-dim"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </motion.button>
    );
}
