"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectCaseStudy from "@/components/ui/ProjectCaseStudy";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects, type Project } from "@/lib/data";
import { cardIn, revealStagger, viewportOnce } from "@/lib/motion";

export default function Projects() {
    const [selected, setSelected] = useState<Project | null>(null);

    return (
        <section id="projects" className="mx-auto max-w-7xl px-6 py-32 md:px-10">
            <SectionHeading
                index="02"
                id="projects"
                title="Selected work."
                lede="Each one framed the way it was built: a problem, a system, a result. Open any card for the full case study."
            />

            <motion.div
                variants={revealStagger(0.1)}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="grid auto-rows-[300px] grid-cols-1 gap-4 md:grid-cols-4"
            >
                {projects.map((project) => (
                    <motion.div key={project.id} variants={cardIn} className={project.className}>
                        <ProjectCard project={project} onOpen={setSelected} />
                    </motion.div>
                ))}
            </motion.div>

            <AnimatePresence>
                {selected && (
                    <ProjectCaseStudy project={selected} onClose={() => setSelected(null)} />
                )}
            </AnimatePresence>
        </section>
    );
}
