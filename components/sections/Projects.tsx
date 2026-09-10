"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import FlagshipShowcase from "@/components/ui/FlagshipShowcase";
import OtherProjectCard from "@/components/ui/OtherProjectCard";
import ProjectCaseStudy from "@/components/ui/ProjectCaseStudy";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects, type Project } from "@/lib/data";

export default function Projects() {
    const [selected, setSelected] = useState<Project | null>(null);

    const flagshipProjects = projects.filter((p) => p.flagship);
    const otherProjects = projects.filter((p) => !p.flagship);

    return (
        <section id="projects" className="mx-auto max-w-7xl px-6 py-32 md:px-10">
            <SectionHeading
                index="02"
                id="projects"
                title="Selected work."
                lede="Featured systems and engineering builds. Each one framed the way it was built: a problem, a system, a result. Open any card for the full case study."
            />

            {/* Flagship Showcase — ERGrid & SentinelAI */}
            <div className="mb-16">
                <FlagshipShowcase projects={flagshipProjects} onOpen={setSelected} />
            </div>

            {/* Other Engineering Builds */}
            {otherProjects.length > 0 && (
                <div>
                    <div className="mb-8 flex items-center gap-4">
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">
                            Other Engineering Builds
                        </span>
                        <span className="font-mono text-xs text-accent-bright">
                            {String(otherProjects.length).padStart(2, "0")}
                        </span>
                        <div className="flex-1 h-px bg-glass-border" />
                    </div>
                    <div className="grid gap-5 md:grid-cols-2">
                        {otherProjects.map((project, i) => (
                            <OtherProjectCard
                                key={project.id}
                                project={project}
                                index={i}
                                onOpen={setSelected}
                            />
                        ))}
                    </div>
                </div>
            )}

            <AnimatePresence>
                {selected && (
                    <ProjectCaseStudy project={selected} onClose={() => setSelected(null)} />
                )}
            </AnimatePresence>
        </section>
    );
}
